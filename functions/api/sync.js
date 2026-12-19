// Cloudflare Pages Function: GET & POST /api/sync
// Synchronizes family profiles, birthdates, non-repeating played history, favorites, and journal with Cloudflare D1.

function normalizeKey(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 48);
}

export async function onRequestGet(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return Response.json({ ok: false, error: 'Chưa gắn kết Cloudflare D1 (binding DB).' }, { status: 503 });
  }

  const url = new URL(context.request.url);
  const familyKey = normalizeKey(url.searchParams.get('familyKey'));
  if (!familyKey || familyKey.length < 4) {
    return Response.json({ ok: false, error: 'Mã gia đình phải có ít nhất 4 ký tự.' }, { status: 400 });
  }

  try {
    const row = await db.prepare(
      'SELECT state_json, updated_at FROM families WHERE family_key = ?'
    ).bind(familyKey).first();

    if (!row) {
      return Response.json({ ok: true, found: false, familyKey });
    }

    return Response.json({
      ok: true,
      found: true,
      familyKey,
      updatedAt: row.updated_at,
      state: JSON.parse(row.state_json)
    });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return Response.json({ ok: false, error: 'Chưa gắn kết Cloudflare D1 (binding DB).' }, { status: 503 });
  }

  try {
    const body = await context.request.json();
    const familyKey = normalizeKey(body && body.familyKey);
    const state = body && body.state;

    if (!familyKey || familyKey.length < 4 || !state || !Array.isArray(state.children)) {
      return Response.json({ ok: false, error: 'Dữ liệu đồng bộ không hợp lệ.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const batch = [];

    // 1. Upsert full family snapshot
    batch.push(
      db.prepare(
        `INSERT INTO families (family_key, state_json, updated_at)
         VALUES (?, ?, ?)
         ON CONFLICT(family_key) DO UPDATE SET state_json = excluded.state_json, updated_at = excluded.updated_at`
      ).bind(familyKey, JSON.stringify(state), now)
    );

    // 2. Sync relational children, played_games, and journal_entries for SQL analytics/queries
    for (const child of state.children) {
      batch.push(
        db.prepare(
          `INSERT INTO children (id, family_key, name, birth_date, age_mode, age_value, auto_age, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             name = excluded.name,
             birth_date = excluded.birth_date,
             age_mode = excluded.age_mode,
             age_value = excluded.age_value,
             auto_age = excluded.auto_age,
             updated_at = excluded.updated_at`
        ).bind(
          String(child.id),
          familyKey,
          String(child.name || 'Bé nhà mình'),
          child.birthDate || null,
          child.ageMode === 'year' ? 'year' : 'month',
          Number(child.ageValue) || 14,
          child.autoAge === false ? 0 : 1,
          now
        )
      );

      for (const gameId of (child.playedIds || [])) {
        batch.push(
          db.prepare(
            `INSERT OR IGNORE INTO played_games (family_key, child_id, game_id, played_at)
             VALUES (?, ?, ?, ?)`
          ).bind(familyKey, String(child.id), String(gameId), now)
        );
      }

      for (const note of (child.journal || [])) {
        batch.push(
          db.prepare(
            `INSERT OR REPLACE INTO journal_entries (id, family_key, child_id, entry_date, game_title, note_text, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            String(note.id),
            familyKey,
            String(child.id),
            String(note.date || now.slice(0, 10)),
            String(note.gameTitle || ''),
            String(note.text || ''),
            now
          )
        );
      }
    }

    await db.batch(batch);

    return Response.json({ ok: true, familyKey, updatedAt: now });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
