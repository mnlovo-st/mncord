// Free profile cosmetics (everyone gets them): avatar decorations, profile effects, name styles and
// nameplates. All drawn with CSS (app.css → .deco-*, .fx-*, .name-*, .plate-*), no images to download.
import type { ProfileStyle } from '@mncord/shared';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from './cn';

export const DECORATIONS = ['glow', 'rainbow', 'gold', 'neon', 'fire', 'frost', 'galaxy', 'toxic', 'rose', 'ocean', 'sunset', 'silver', 'blood', 'mint', 'lava', 'void'] as const;
export const EFFECTS = ['sparkles', 'snow', 'hearts', 'embers', 'aurora', 'stars', 'bubbles', 'confetti', 'rain', 'petals'] as const;
export const NAME_STYLES = ['aurora', 'sunset', 'gold', 'neon', 'ocean', 'candy', 'chrome', 'fire', 'toxic', 'ice', 'blood', 'royal', 'mint', 'rainbow', 'shadow', 'glitch'] as const;
export const NAMEPLATES = ['aurora', 'sunset', 'ocean', 'ember', 'galaxy', 'forest', 'rose', 'gold', 'ice', 'toxic', 'royal', 'midnight'] as const;

const known = (list: readonly string[], v?: string | null) => (v && list.includes(v) ? v : null);

/** Ring drawn around an avatar. Put it inside a relatively positioned box the size of the avatar. */
export function Decoration({ id, size }: { id?: string | null; size: number }) {
  const d = known(DECORATIONS, id);
  if (!d) return null;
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
