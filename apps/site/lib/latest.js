// Reads the newest release from the auto-updater feed on GitHub, so the site never needs a redeploy per version.
const REPO = 'https://github.com/mnlovo-st/mncord';

export async function latest() {
  const res = await fetch(`${REPO}/releases/latest/download/latest.yml`, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!res.ok) return null;
  const yml = await res.text();
  const pick = (k) => (yml.match(new RegExp(`^${k}:\\s*'?([^'\\n]+)'?`, 'm')) || [])[1]?.trim();
  const version = pick('version');
  const file = pick('path');
  const size = Number((yml.match(/^\s+size:\s*(\d+)/m) || [])[1]) || null;
  if (!version || !file) return null;
  return { version, size, date: pick('releaseDate'), url: `${REPO}/releases/download/v${version}/${file}`, notes: `${REPO}/releases/tag/v${version}` };
}

export const FALLBACK = `${REPO}/releases/latest`;
