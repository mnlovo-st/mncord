// Free profile cosmetics (everyone gets them): avatar decorations, profile effects, name styles and
// nameplates. All drawn with CSS (app.css → .deco-*, .fx-*, .name-*, .plate-*), no images to download.
import type { ProfileStyle } from '@mncord/shared';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from './cn';

export const DECORATIONS = ['glow', 'rainbow', 'gold', 'neon', 'fire', 'frost', 'galaxy', 'toxic', 'rose', 'ocean', 'sunset', 'silver', 'blood', 'mint', 'lava', 'void', 'crown', 'cat', 'horns', 'halo', 'wings', 'flowers', 'flames', 'stars', 'hearts', 'bunny'] as const;
export const EFFECTS = ['sparkles', 'snow', 'hearts', 'embers', 'aurora', 'stars', 'bubbles', 'confetti', 'rain', 'petals', 'fireflies', 'lightning', 'matrix'] as const;
export const NAME_STYLES = ['aurora', 'sunset', 'gold', 'neon', 'ocean', 'candy', 'chrome', 'fire', 'toxic', 'ice', 'blood', 'royal', 'mint', 'rainbow', 'shadow', 'glitch', 'outline', 'pink', 'sky', 'lava'] as const;
export const NAMEPLATES = ['aurora', 'sunset', 'ocean', 'ember', 'galaxy', 'forest', 'rose', 'gold', 'ice', 'toxic', 'royal', 'midnight', 'stripes', 'dots', 'grid', 'flame'] as const;

const known = (list: readonly string[], v?: string | null) => (v && list.includes(v) ? v : null);

/** Ring drawn around an avatar. Put it inside a relatively positioned box the size of the avatar. */
export function Decoration({ id, size }: { id?: string | null; size: number }) {
  const d = known(DECORATIONS, id);
  if (!d) return null;
  if (SHAPES[d]) return <span aria-hidden className="pointer-events-none absolute inset-0">{SHAPES[d](size)}</span>;
  const pad = Math.max(3, Math.round(size * 0.1));
  return <span aria-hidden className={cn('deco pointer-events-none absolute rounded-full', `deco-${d}`)} style={{ inset: -pad, '--deco-w': `${Math.max(2, Math.round(size * 0.06))}px` } as CSSProperties} />;
}

/** Animated layer over a profile card. */
export function ProfileEffect({ id }: { id?: string | null }) {
  const e = known(EFFECTS, id);
  if (!e) return null;
  return (
    <span aria-hidden className={cn('fx pointer-events-none absolute inset-0 z-10 overflow-hidden', `fx-${e}`)}>
      {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}
    </span>
  );
}

/** A display name in the person's chosen style. */
export function StyledName({ style, children, className }: { style?: ProfileStyle | null; children: ReactNode; className?: string }) {
  const n = known(NAME_STYLES, style?.nameStyle);
  return <span className={cn(n && `name-styled name-${n}`, className)}>{children}</span>;
}

export const nameplateClass = (style?: ProfileStyle | null) => {
  const p = known(NAMEPLATES, style?.nameplate);
  return p ? `plate plate-${p}` : '';
};

/** a short tag next to your name (like a clan / server tag) */
export function UserTag({ tag }: { tag?: { text: string; color: string } | null }) {
  if (!tag?.text) return null;
  return (
    <span className="inline-flex h-[18px] shrink-0 items-center rounded-[5px] px-1.5 font-display text-[10px] font-extrabold uppercase tracking-wide text-white" style={{ background: tag.color, boxShadow: `0 0 8px ${tag.color}80` }}>
      {tag.text}
    </span>
  );
}

export const LINK_TYPES = ['instagram', 'youtube', 'tiktok', 'playstation', 'xbox', 'steam', 'twitch', 'x', 'snapchat', 'github', 'spotify', 'epic', 'website'] as const;
const LINK_URL: Record<string, (h: string) => string | null> = {
  instagram: (h) => `https://instagram.com/${h.replace(/^@/, '')}`,
  youtube: (h) => (h.startsWith('http') ? h : `https://youtube.com/@${h.replace(/^@/, '')}`),
  tiktok: (h) => `https://tiktok.com/@${h.replace(/^@/, '')}`,
  twitch: (h) => `https://twitch.tv/${h}`,
  x: (h) => `https://x.com/${h.replace(/^@/, '')}`,
  github: (h) => `https://github.com/${h}`,
  steam: (h) => (h.startsWith('http') ? h : `https://steamcommunity.com/id/${h}`),
  snapchat: (h) => `https://snapchat.com/add/${h}`,
  spotify: (h) => (h.startsWith('http') ? h : null),
  website: (h) => (h.startsWith('http') ? h : `https://${h}`),
  playstation: () => null,
  xbox: () => null,
  epic: () => null,
};
export const LINK_LABEL: Record<string, string> = { instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', playstation: 'PlayStation', xbox: 'Xbox', steam: 'Steam', twitch: 'Twitch', x: 'X', snapchat: 'Snapchat', github: 'GitHub', spotify: 'Spotify', epic: 'Epic Games', website: 'Website' };
const LINK_COLOR: Record<string, string> = { instagram: '#e1306c', youtube: '#ff0000', tiktok: '#25f4ee', playstation: '#0070d1', xbox: '#107c10', steam: '#66c0f4', twitch: '#9146ff', x: '#e7e9ea', snapchat: '#fffc00', github: '#e6edf3', spotify: '#1db954', epic: '#cccccc', website: '#8ab4f8' };

/** connected accounts on a profile, like Discord's Connections */
export function ProfileLinks({ links }: { links?: { type: string; handle: string }[] }) {
  if (!links?.length) return null;
  return (
    <div className="mb-3 flex flex-col gap-1.5">
      {links.map((l, i) => {
        const url = LINK_URL[l.type]?.(l.handle) ?? null;
        const inner = (
          <>
            <span className="grid size-6 shrink-0 place-items-center rounded-md text-[10px] font-black text-black" style={{ background: LINK_COLOR[l.type] ?? '#999' }}>{(LINK_LABEL[l.type] ?? l.type).slice(0, 2)}</span>
            <span className="min-w-0"><span className="block text-2xs text-faint">{LINK_LABEL[l.type] ?? l.type}</span><span className="block truncate text-sm font-medium" dir="auto">{l.handle}</span></span>
          </>
        );
        return url ? (
          <a key={i} href={url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md border border-border px-2 py-1.5 hover:bg-surface-hover">{inner}<span className="ms-auto text-faint">↗</span></a>
        ) : (
          <div key={i} className="flex items-center gap-2 rounded-md border border-border px-2 py-1.5">{inner}</div>
        );
      })}
    </div>
  );
}

/** shaped decorations: vector art with gradients and a soft glow (no emoji) */
const G = ({ id, a, b, c }: { id: string; a: string; b: string; c?: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} />{c && <stop offset=".55" stopColor={c} />}<stop offset="1" stopColor={b} /></linearGradient>
);
const svg = (_s: number, box: string, style: CSSProperties, body: ReactNode, cls = '') => (
  <svg className={`deco-shape ${cls}`} viewBox={box} style={{ ...style, filter: 'drop-shadow(0 2px 3px rgb(0 0 0 / .45))' }}>{body}</svg>
);
const SHAPES: Record<string, (size: number) => ReactNode> = {
  crown: (s) => svg(s, '0 0 120 70', { width: s * 0.62, left: s * 0.19, top: -s * 0.4 }, <>
    <defs><G id="cg" a="#fff7c2" c="#f5c542" b="#a86b00" /></defs>
    <path d="M10 60 L4 16 L34 38 L60 6 L86 38 L116 16 L110 60 Z" fill="url(#cg)" stroke="#5c3a00" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="10" y="56" width="100" height="10" rx="3" fill="url(#cg)" stroke="#5c3a00" strokeWidth="2.5" />
    <circle cx="60" cy="40" r="6" fill="#e11d48" stroke="#fff" strokeWidth="1.5" /><circle cx="32" cy="46" r="4" fill="#38bdf8" /><circle cx="88" cy="46" r="4" fill="#38bdf8" />
  </>, 'deco-bob'),
  cat: (s) => svg(s, '0 0 120 50', { width: s * 1.04, left: -s * 0.02, top: -s * 0.24 }, <>
    <defs><G id="ce" a="#3f3f46" b="#18181b" /></defs>
    <path d="M10 48 C12 26 18 10 26 4 C34 14 44 28 50 40 Z M110 48 C108 26 102 10 94 4 C86 14 76 28 70 40 Z" fill="url(#ce)" stroke="#a1a1aa" strokeWidth="1.5" />
    <path d="M20 40 C22 28 25 18 27 13 C32 22 37 30 40 37 Z M100 40 C98 28 95 18 93 13 C88 22 83 30 80 37 Z" fill="#f9a8d4" />
  </>),
  bunny: (s) => svg(s, '0 0 120 90', { width: s * 0.78, left: s * 0.11, top: -s * 0.6 }, <>
    <defs><G id="be" a="#ffffff" b="#e5e7eb" /></defs>
    <path d="M38 88 C24 60 22 18 36 4 C50 18 52 60 46 88 Z M82 88 C96 60 98 18 84 4 C70 18 68 60 74 88 Z" fill="url(#be)" stroke="#d1d5db" strokeWidth="1.5" />
    <path d="M40 80 C32 58 31 28 37 16 C43 28 45 58 43 80 Z M80 80 C88 58 89 28 83 16 C77 28 75 58 77 80 Z" fill="#fbcfe8" />
  </>),
  horns: (s) => svg(s, '0 0 120 60', { width: s * 1.12, left: -s * 0.06, top: -s * 0.3 }, <>
    <defs><G id="hg" a="#fecaca" c="#dc2626" b="#450a0a" /></defs>
    <path d="M16 58 C4 40 2 14 22 2 C18 18 22 34 36 48 Z M104 58 C116 40 118 14 98 2 C102 18 98 34 84 48 Z" fill="url(#hg)" stroke="#2a0505" strokeWidth="2" />
  </>),
  halo: (s) => svg(s, '0 0 120 40', { width: s * 0.8, left: s * 0.1, top: -s * 0.28 }, <>
    <defs><radialGradient id="ha"><stop offset=".6" stopColor="#fff7c2" stopOpacity="0" /><stop offset=".8" stopColor="#fde047" /><stop offset="1" stopColor="#fde047" stopOpacity="0" /></radialGradient></defs>
    <ellipse cx="60" cy="20" rx="54" ry="14" fill="none" stroke="#fde68a" strokeWidth="6" style={{ filter: 'drop-shadow(0 0 6px #facc15)' }} />
    <ellipse cx="60" cy="20" rx="54" ry="14" fill="none" stroke="#fffbeb" strokeWidth="2" />
  </>, 'deco-bob'),
  wings: (s) => {
    const wing = (flip: boolean) => svg(s, '0 0 100 120', { width: s * 0.62, top: s * 0.02, [flip ? 'right' : 'left']: -s * 0.52, transform: flip ? 'scaleX(-1)' : undefined }, <>
      <defs><G id={flip ? 'w2' : 'w1'} a="#ffffff" c="#c7d2fe" b="#6366f1" /></defs>
      <path d="M96 30 C70 10 30 4 4 14 C22 20 34 26 40 34 C20 34 8 42 2 54 C22 50 36 52 44 58 C28 64 20 76 18 90 C36 78 52 74 64 76 C60 88 62 104 70 116 C78 96 88 70 96 30 Z" fill={`url(#${flip ? 'w2' : 'w1'})`} stroke="#4338ca" strokeWidth="1.5" strokeLinejoin="round" />
    </>, 'deco-bob');
    return <>{wing(false)}{wing(true)}</>;
  },
  flowers: (s) => {
    const flower = (x: number, y: number, r: number, c: string) => (
      <g transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx={r * 0.55} ry={r} fill={c} transform={`rotate(${a}) translate(0 ${-r * 0.8})`} />)}<circle r={r * 0.45} fill="#fde047" /></g>
    );
    return svg(s, '0 0 120 120', { width: s * 1.3, left: -s * 0.15, top: -s * 0.15 }, <>{flower(18, 22, 9, '#f9a8d4')}{flower(104, 92, 8, '#fda4af')}{flower(26, 102, 6, '#c4b5fd')}</>);
  },
  flames: (s) => svg(s, '0 0 120 60', { width: s * 1.1, left: -s * 0.05, bottom: -s * 0.22 }, <>
    <defs><G id="fl" a="#fef08a" c="#f97316" b="#b91c1c" /></defs>
    <path d="M6 58 C10 40 18 34 22 22 C28 34 30 42 38 46 C40 32 48 24 50 10 C58 26 62 36 70 42 C72 30 78 24 82 14 C88 30 92 40 100 44 C104 36 108 32 112 26 C116 40 116 50 114 58 Z" fill="url(#fl)" className="deco-flicker-anim" style={{ filter: 'drop-shadow(0 0 6px #f97316)' }} />
  </>, 'deco-bob'),
  stars: (s) => {
    const star = (x: number, y: number, r: number, c: string) => <path transform={`translate(${x} ${y}) scale(${r / 10})`} d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6 Z" fill={c} style={{ filter: `drop-shadow(0 0 3px ${c})` }} />;
    return <span className="deco-shape deco-orbit inset-0">{svg(s, '0 0 120 120', { width: s * 1.3, left: -s * 0.15, top: -s * 0.15, filter: 'none' }, <>{star(60, 6, 9, '#fde047')}{star(10, 84, 7, '#a5f3fc')}{star(110, 90, 6, '#f0abfc')}</>)}</span>;
  },
  hearts: (s) => {
    const heart = (x: number, y: number, r: number, c: string) => <path transform={`translate(${x} ${y}) scale(${r / 10})`} d="M0 8 C-12 -2 -8 -12 0 -6 C8 -12 12 -2 0 8 Z" fill={c} style={{ filter: `drop-shadow(0 0 3px ${c})` }} />;
    return <span className="deco-shape deco-orbit inset-0">{svg(s, '0 0 120 120', { width: s * 1.3, left: -s * 0.15, top: -s * 0.15, filter: 'none' }, <>{heart(60, 8, 9, '#fb7185')}{heart(12, 88, 7, '#f472b6')}{heart(108, 84, 6, '#e879f9')}</>)}</span>;
  },
};
