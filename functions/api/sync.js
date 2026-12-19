// Cloudflare Pages Function: GET & POST /api/sync
// Synchronizes family profiles, birthdates, non-repeating played history, favorites, and journal with Cloudflare D1.

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };
const MAX_STATE_BYTES = 512 * 1024;

function jsonResponse(payload, status = 200) {
  return Response.json(payload, { status, headers: NO_STORE_HEADERS });
}

function normalizeKey(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 48);
}

function pushChunkedInsert(batch, db, sqlPrefix, rowPlaceholder, rows, maxRowsPerQuery, extraSuffix = '') {
  for (let i = 0; i < rows.length; i += maxRowsPerQuery) {
    const chunk = rows.slice(i, i + maxRowsPerQuery);
    const placeholders = chunk.map(() => rowPlaceholder).join(', ');
    const params = [];
    for (const row of chunk) {
      for (const val of row) params.push(val);
    }
    batch.push(db.prepare(`${sqlPrefix} ${placeholders}${extraSuffix}`).bind(...params));
  }
}

export async function onRequestGet(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return jsonResponse({ ok: false, error: 'Chưa gắn kết Cloudflare D1 (binding DB).' }, 503);
  }

  const url = new URL(context.request.url);
  const familyKey = normalizeKey(url.searchParams.get('familyKey'));
  if (!familyKey || familyKey.length < 4) {
    return jsonResponse({ ok: false, error: 'Mã gia đình phải có ít nhất 4 ký tự.' }, 400);
  }

  try {
    const row = await db.prepare(
      'SELECT state_json, updated_at FROM families WHERE family_key = ?'
    ).bind(familyKey).first();

    if (!row) {
      return jsonResponse({ ok: true, found: false, familyKey });
    }

    return jsonResponse({
      ok: true,
      found: true,
      familyKey,
      updatedAt: row.updated_at,
      state: JSON.parse(row.state_json)
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message }, 500);
  }
}

export async function onRequestPost(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return jsonResponse({ ok: false, error: 'Chưa gắn kết Cloudflare D1 (binding DB).' }, 503);
  }

  let body;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'JSON gửi lên không hợp lệ.' }, 400);
  }

  const familyKey = normalizeKey(body && body.familyKey);
  const state = body && body.state;

  if (!familyKey || familyKey.length < 4 || !state || !Array.isArray(state.children)) {
    return jsonResponse({ ok: false, error: 'Dữ liệu đồng bộ không hợp lệ.' }, 400);
  }

  const stateJson = JSON.stringify(state);
  if (stateJson.length > MAX_STATE_BYTES) {
    return jsonResponse({ ok: false, error: 'Dữ liệu đồng bộ vượt quá dung lượng cho phép.' }, 413);
  }

  try {
    const now = new Date().toISOString();
    const batch = [];

    // 1. Upsert full family snapshot
    batch.push(
      db.prepare(
        `INSERT INTO families (family_key, state_json, updated_at)
         VALUES (?, ?, ?)
         ON CONFLICT(family_key) DO UPDATE SET state_json = excluded.state_json, updated_at = excluded.updated_at`
      ).bind(familyKey, stateJson, now)
    );

    // 2. Replace family-scoped relational rows atomically inside the same D1 batch transaction
    batch.push(db.prepare('DELETE FROM played_games WHERE family_key = ?').bind(familyKey));
    batch.push(db.prepare('DELETE FROM journal_entries WHERE family_key = ?').bind(familyKey));
    batch.push(db.prepare('DELETE FROM children WHERE family_key = ?').bind(familyKey));

    const childRows = [];
    const seenChildIds = new Set();
    const playedRows = [];
    const seenPlayedKeys = new Set();
    const journalRows = [];
    const seenJournalIds = new Set();

    for (const child of state.children) {
      if (!child || !child.id) continue;
      const childId = String(child.id).slice(0, 128);
      if (seenChildIds.has(childId)) continue;
      seenChildIds.add(childId);

      childRows.push([
        familyKey,
        childId,
        String(child.name || 'Bé nhà mình').slice(0, 120),
        child.birthDate ? String(child.birthDate).slice(0, 32) : null,
        child.ageMode === 'year' ? 'year' : 'month',
        Number(child.ageValue) || 14,
        child.autoAge === false ? 0 : 1,
        now
      ]);

      for (const rawGameId of (Array.isArray(child.playedIds) ? child.playedIds : [])) {
        const gameId = String(rawGameId || '').slice(0, 64);
        if (!gameId) continue;
        const playedKey = `${childId}\0${gameId}`;
        if (seenPlayedKeys.has(playedKey)) continue;
        seenPlayedKeys.add(playedKey);
        playedRows.push([familyKey, childId, gameId, now]);
      }

      for (const note of (Array.isArray(child.journal) ? child.journal : [])) {
        if (!note || !note.id) continue;
        const noteId = String(note.id).slice(0, 128);
        if (seenJournalIds.has(noteId)) continue;
        seenJournalIds.add(noteId);
        journalRows.push([
          familyKey,
          noteId,
          childId,
          String(note.date || now.slice(0, 10)).slice(0, 32),
          String(note.gameTitle || '').slice(0, 200),
          String(note.text || '').slice(0, 4000),
          now
        ]);
      }
    }

    pushChunkedInsert(
      batch,
      db,
      'INSERT INTO children (family_key, id, name, birth_date, age_mode, age_value, auto_age, updated_at) VALUES',
      '(?, ?, ?, ?, ?, ?, ?, ?)',
      childRows,
      10
    );

    pushChunkedInsert(
      batch,
      db,
      'INSERT OR IGNORE INTO played_games (family_key, child_id, game_id, played_at) VALUES',
      '(?, ?, ?, ?)',
      playedRows,
      20
    );

    pushChunkedInsert(
      batch,
      db,
      'INSERT INTO journal_entries (family_key, id, child_id, entry_date, game_title, note_text, created_at) VALUES',
      '(?, ?, ?, ?, ?, ?, ?)',
      journalRows,
      12
    );

    await db.batch(batch);

    return jsonResponse({
      ok: true,
      familyKey,
      updatedAt: now,
      counts: {
        children: childRows.length,
        playedGames: playedRows.length,
        journalEntries: journalRows.length
      }
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message }, 500);
  }
}
