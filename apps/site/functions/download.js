import { latest, FALLBACK } from '../lib/latest.js';

// /download -> the newest Windows installer
export async function onRequestGet() {
  const info = await latest().catch(() => null);
  return Response.redirect(info?.url ?? FALLBACK, 302);
}
