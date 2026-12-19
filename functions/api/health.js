// Cloudflare Pages Function: GET /api/health
export async function onRequestGet(context) {
  const hasDb = Boolean(context.env && context.env.DB);
  let tableCount = 0;
  if (hasDb) {
    try {
      const res = await context.env.DB.prepare(
        "SELECT COUNT(*) AS cnt FROM sqlite_master WHERE type='table' AND name IN ('families','children','played_games','journal_entries')"
      ).first();
      tableCount = res ? res.cnt : 0;
    } catch (err) {
      return Response.json({ ok: false, d1Bound: true, error: err.message }, { status: 500 });
    }
  }
  return Response.json({
    ok: hasDb && tableCount >= 1,
    d1Bound: hasDb,
    tablesReady: tableCount,
    timestamp: new Date().toISOString()
  });
}
