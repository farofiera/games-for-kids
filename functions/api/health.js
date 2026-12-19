// Cloudflare Pages Function: GET /api/health
const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function onRequestGet(context) {
  const hasDb = Boolean(context.env && context.env.DB);
  let tableCount = 0;
  if (hasDb) {
    try {
      const res = await context.env.DB.prepare(
        "SELECT COUNT(*) AS cnt FROM sqlite_master WHERE type='table' AND name IN ('families','children','played_games','journal_entries')"
      ).first();
      tableCount = res ? Number(res.cnt) : 0;
    } catch (err) {
      return Response.json(
        { ok: false, d1Bound: true, error: err.message },
        { status: 500, headers: NO_STORE_HEADERS }
      );
    }
  }
  return Response.json(
    {
      ok: hasDb && tableCount === 4,
      d1Bound: hasDb,
      tablesReady: tableCount,
      timestamp: new Date().toISOString()
    },
    { headers: NO_STORE_HEADERS }
  );
}
