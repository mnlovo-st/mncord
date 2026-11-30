import { latest } from '../../lib/latest.js';

// /api/latest -> { version, size, date, url, notes } for the download button label
export async function onRequestGet() {
  const info = await latest().catch(() => null);
  return new Response(JSON.stringify(info ?? {}), {
    status: info ? 200 : 503,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=300' },
  });
}
