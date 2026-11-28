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

/** shaped decorations drawn around the avatar (crown, ears, horns, halo, wings…) */
const e = (ch: string, style: CSSProperties, cls = '') => <span className={`deco-shape ${cls}`} style={style}>{ch}</span>;
const SHAPES: Record<string, (size: number) => ReactNode> = {
  crown: (s) => e('👑', { fontSize: s * 0.45, left: '50%', top: -s * 0.36, transform: 'translateX(-50%) rotate(-12deg)' }, 'deco-bob'),
  cat: (s) => (
    <svg className="deco-shape" viewBox="0 0 100 40" style={{ width: s * 1.05, left: -s * 0.025, top: -s * 0.2 }}>
      <path d="M8 38 L18 2 L40 30 Z M92 38 L82 2 L60 30 Z" fill="#f472b6" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  ),
  bunny: (s) => (
    <svg className="deco-shape" viewBox="0 0 100 60" style={{ width: s * 0.8, left: s * 0.1, top: -s * 0.5 }}>
      <ellipse cx="32" cy="30" rx="11" ry="29" fill="#fff" /><ellipse cx="32" cy="32" rx="5" ry="20" fill="#fbcfe8" />
      <ellipse cx="68" cy="30" rx="11" ry="29" fill="#fff" /><ellipse cx="68" cy="32" rx="5" ry="20" fill="#fbcfe8" />
    </svg>
  ),
  horns: (s) => (
    <svg className="deco-shape" viewBox="0 0 100 40" style={{ width: s * 1.1, left: -s * 0.05, top: -s * 0.22 }}>
      <path d="M14 38 C2 22 6 6 22 2 C16 14 20 26 30 34 Z M86 38 C98 22 94 6 78 2 C84 14 80 26 70 34 Z" fill="#dc2626" stroke="#450a0a" strokeWidth="2" />
    </svg>
  ),
  halo: (s) => <span className="deco-shape deco-bob rounded-[50%]" style={{ width: s * 0.7, height: s * 0.18, left: s * 0.15, top: -s * 0.2, border: `${Math.max(2, s * 0.05)}px solid #fde68a`, boxShadow: '0 0 10px #fde047' }} />,
  wings: (s) => (
    <>
      {e('🪽', { fontSize: s * 0.6, left: -s * 0.45, top: s * 0.15, transform: 'scaleX(-1)' }, 'deco-bob')}
      {e('🪽', { fontSize: s * 0.6, right: -s * 0.45, top: s * 0.15 }, 'deco-bob')}
    </>
  ),
  flowers: (s) => (
    <>
      {e('🌸', { fontSize: s * 0.3, left: -s * 0.08, top: -s * 0.05 })}
      {e('🌺', { fontSize: s * 0.26, right: -s * 0.06, bottom: s * 0.02 })}
      {e('🌼', { fontSize: s * 0.22, left: s * 0.05, bottom: -s * 0.08 })}
    </>
  ),
  flames: (s) => e('🔥🔥🔥', { fontSize: s * 0.28, left: '50%', bottom: -s * 0.18, transform: 'translateX(-50%)', letterSpacing: -s * 0.06 }, 'deco-bob'),
  stars: (s) => <span className="deco-shape deco-orbit inset-0">{e('✦', { fontSize: s * 0.22, color: '#fde047', left: '50%', top: -s * 0.12 })}{e('✦', { fontSize: s * 0.16, color: '#a5f3fc', left: -s * 0.08, bottom: s * 0.1 })}{e('✦', { fontSize: s * 0.18, color: '#f0abfc', right: -s * 0.08, bottom: s * 0.15 })}</span>,
  hearts: (s) => <span className="deco-shape deco-orbit inset-0">{e('💖', { fontSize: s * 0.22, left: '50%', top: -s * 0.14 })}{e('💕', { fontSize: s * 0.2, left: -s * 0.12, bottom: s * 0.05 })}</span>,
};
