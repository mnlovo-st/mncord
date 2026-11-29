// Free profile cosmetics (everyone gets them): avatar decorations, profile effects, display-name styles,
// nameplates and tags. Everything is vector art + CSS (styles/cosmetics.css): crisp at any size, no downloads.
// Decorations are drawn in a 120×120 box around a 100×100 avatar; anything outside the box (wings, ears) is
// "ink overflow", so it never makes a list scroll.
import type { ProfileStyle } from '@mncord/shared';
import { Cat, Crown, Diamond, Flame, Gamepad2, Gem, Ghost, Heart, Leaf, Moon, Music, Rocket, Shield, Skull, Snowflake, Sparkles, Star, Sun, Swords, Target, Trophy, Zap } from 'lucide-react';
import { useId, type CSSProperties, type ReactNode } from 'react';
import { cn } from './cn';

type L = { en: string; ar: string };

// ── catalogue ──────────────────────────────────────────────────────────────────────────────────────────────
export const DECORATION_INFO: Record<string, L> = {
  'aurora-ring': { en: 'Aurora Ring', ar: 'حلقة الشفق' },
  gilded: { en: 'Gilded', ar: 'مذهّب' },
  'neon-pulse': { en: 'Neon Pulse', ar: 'نبض النيون' },
  prism: { en: 'Prism', ar: 'منشور' },
  frost: { en: 'Frost Crystal', ar: 'بلورة الصقيع' },
  ember: { en: 'Ember Blaze', ar: 'لهيب الجمر' },
  sakura: { en: 'Sakura', ar: 'ساكورا' },
  thorns: { en: 'Thorned Rose', ar: 'وردة الشوك' },
  laurel: { en: 'Laurel Wreath', ar: 'إكليل الغار' },
  orbit: { en: 'Orbit', ar: 'مدار' },
  halo: { en: 'Halo', ar: 'هالة' },
  crown: { en: 'Royal Crown', ar: 'التاج الملكي' },
  angel: { en: 'Angel Wings', ar: 'أجنحة ملاك' },
  demon: { en: 'Demon Lord', ar: 'سيد الظلام' },
  cat: { en: 'Kitty Ears', ar: 'أذان قطة' },
  headset: { en: 'Gamer Headset', ar: 'سماعة قيمر' },
  hex: { en: 'Hex Tech', ar: 'تقنية سداسية' },
  storm: { en: 'Storm Surge', ar: 'العاصفة' },
  galaxy: { en: 'Galaxy', ar: 'مجرة' },
  hearts: { en: 'Lovestruck', ar: 'قلوب' },
  bubbles: { en: 'Bubbles', ar: 'فقاعات' },
  butterflies: { en: 'Butterflies', ar: 'فراشات' },
  pixel: { en: '8-Bit', ar: '8 بت' },
  toxic: { en: 'Toxic Drip', ar: 'سائل سام' },
};
export const EFFECT_INFO: Record<string, L> = {
  aurora: { en: 'Aurora', ar: 'شفق' },
  nebula: { en: 'Nebula', ar: 'سديم' },
  starfield: { en: 'Starfield', ar: 'سماء النجوم' },
  sparkles: { en: 'Sparkles', ar: 'لمعان' },
  snow: { en: 'Snowfall', ar: 'ثلج' },
  sakura: { en: 'Sakura Petals', ar: 'بتلات ساكورا' },
  embers: { en: 'Embers', ar: 'جمر' },
  rain: { en: 'Night Rain', ar: 'مطر الليل' },
  bubbles: { en: 'Bubbles', ar: 'فقاعات' },
  confetti: { en: 'Confetti', ar: 'احتفال' },
  fireflies: { en: 'Fireflies', ar: 'يراعات' },
  hearts: { en: 'Floating Hearts', ar: 'قلوب طائرة' },
  lightning: { en: 'Thunderstorm', ar: 'برق ورعد' },
  matrix: { en: 'Matrix', ar: 'ماتريكس' },
  sunbeams: { en: 'Sunbeams', ar: 'أشعة الشمس' },
};
export const NAME_STYLE_INFO: Record<string, L> = {
  aurora: { en: 'Aurora', ar: 'شفق' },
  sunset: { en: 'Sunset', ar: 'غروب' },
  ocean: { en: 'Ocean', ar: 'محيط' },
  candy: { en: 'Candy', ar: 'حلاوة' },
  gold: { en: 'Liquid Gold', ar: 'ذهب سائل' },
  chrome: { en: 'Chrome', ar: 'كروم' },
  holo: { en: 'Holographic', ar: 'هولوغرام' },
  neon: { en: 'Neon Sign', ar: 'لافتة نيون' },
  fire: { en: 'Inferno', ar: 'جحيم' },
  ice: { en: 'Glacier', ar: 'جليد' },
  toxic: { en: 'Toxic', ar: 'سام' },
  galaxy: { en: 'Galaxy', ar: 'مجرة' },
  pop: { en: 'Pop 3D', ar: 'بوب ثلاثي' },
  toon: { en: 'Toon', ar: 'كرتون' },
  retro: { en: 'Retrowave', ar: 'ريترو' },
  glitch: { en: 'Glitch', ar: 'خلل' },
  mono: { en: 'Terminal', ar: 'تيرمنال' },
  royal: { en: 'Royal', ar: 'ملكي' },
};
export const NAMEPLATE_INFO: Record<string, L> = {
  aurora: { en: 'Northern Lights', ar: 'الشفق القطبي' },
  sunset: { en: 'Golden Hour', ar: 'الساعة الذهبية' },
  ocean: { en: 'Deep Ocean', ar: 'المحيط العميق' },
  galaxy: { en: 'Galaxy', ar: 'مجرة' },
  stars: { en: 'Starry Night', ar: 'ليلة النجوم' },
  sakura: { en: 'Sakura', ar: 'ساكورا' },
  flames: { en: 'Flames', ar: 'لهب' },
  circuit: { en: 'Circuit', ar: 'دوائر' },
  waves: { en: 'Waves', ar: 'أمواج' },
  hex: { en: 'Hexgrid', ar: 'شبكة سداسية' },
  clouds: { en: 'Dreamy Clouds', ar: 'غيوم حالمة' },
  toxic: { en: 'Toxic', ar: 'سام' },
  royal: { en: 'Royal Velvet', ar: 'مخمل ملكي' },
  midnight: { en: 'Midnight', ar: 'منتصف الليل' },
  holo: { en: 'Holo', ar: 'هولو' },
  rose: { en: 'Rose Garden', ar: 'حديقة الورد' },
};
export const DECORATIONS = Object.keys(DECORATION_INFO);
export const EFFECTS = Object.keys(EFFECT_INFO);
export const NAME_STYLES = Object.keys(NAME_STYLE_INFO);
export const NAMEPLATES = Object.keys(NAMEPLATE_INFO);
const INFO = { decoration: DECORATION_INFO, effect: EFFECT_INFO, nameStyle: NAME_STYLE_INFO, nameplate: NAMEPLATE_INFO };
export const cosLabel = (group: keyof typeof INFO, id: string, lang: string) => INFO[group][id]?.[lang === 'ar' ? 'ar' : 'en'] ?? id;

const known = (list: readonly string[], v?: string | null) => (v && list.includes(v) ? v : null);

// ── avatar decorations ─────────────────────────────────────────────────────────────────────────────────────
const C = 60; // centre of the 120 box; the avatar has radius 50
const pt = (deg: number, r: number) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)] as const;
const spin = (dur: number, rev = false) => <animateTransform attributeName="transform" type="rotate" from={`${rev ? 360 : 0} 60 60`} to={`${rev ? 0 : 360} 60 60`} dur={`${dur}s`} repeatCount="indefinite" />;
const pulse = (attr: string, values: string, dur: number) => <animate attributeName={attr} values={values} dur={`${dur}s`} repeatCount="indefinite" />;

type Draw = (u: (n: string) => string) => ReactNode;
const glowFilter = (id: string, sd = 1.6) => (
  <filter id={id} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={sd} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
);
const lin = (id: string, stops: [number, string][], x2 = 0, y2 = 1) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
);
const ring = (stroke: string, w: number, r = 53, extra: Record<string, unknown> = {}) => <circle cx={C} cy={C} r={r} fill="none" stroke={stroke} strokeWidth={w} {...extra} />;
const feather = (flip: boolean, fill: string, stroke: string) => (
  <g transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
    <path d="M14 62 C-4 52 -22 30 -26 6 C-14 14 -4 18 6 20 C-6 8 -10 -6 -8 -16 C2 -4 12 6 20 14 C16 2 16 -8 20 -16 C26 -2 30 12 30 30 C34 40 30 54 14 62 Z" fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M14 58 C4 44 -8 30 -16 14 M16 52 C8 36 2 22 -2 4 M20 44 C16 30 16 18 18 2" stroke={stroke} strokeWidth="0.8" fill="none" opacity=".55" />
  </g>
);

const DRAW: Record<string, Draw> = {
  'aurora-ring': (u) => (
    <>
      <defs>
        <linearGradient id={u('a')} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="120"><stop offset="0" stopColor="#34d399" /><stop offset=".5" stopColor="#60a5fa" /><stop offset="1" stopColor="#c084fc" />{spin(6)}</linearGradient>
        {glowFilter(u('g'), 2)}
      </defs>
      <g filter={`url(#${u('g')})`}>{ring(`url(#${u('a')})`, 3.2)}{ring(`url(#${u('a')})`, 1, 57.5, { opacity: 0.6, strokeDasharray: '2 5' })}</g>
    </>
  ),
  gilded: (u) => (
    <>
      <defs>{lin(u('g'), [[0, '#fff6c9'], [0.45, '#e9b949'], [0.55, '#a6741a'], [1, '#f8de8a']])}</defs>
      {ring(`url(#${u('g')})`, 4.5)}
      {ring('#5b3d0c', 0.8, 55.6)}
      {ring('#5b3d0c', 0.8, 50.6)}
      {Array.from({ length: 8 }, (_, i) => {
        const [x, y] = pt(i * 45 - 90, 53);
        return <path key={i} d={`M${x} ${y - 5} L${x + 3.4} ${y} L${x} ${y + 5} L${x - 3.4} ${y} Z`} fill={i % 2 ? '#38bdf8' : '#ef4444'} stroke="#fff6c9" strokeWidth=".8" />;
      })}
    </>
  ),
  'neon-pulse': (u) => (
    <>
      <defs>{glowFilter(u('g'), 2.4)}</defs>
      <g filter={`url(#${u('g')})`}>
        {ring('#22d3ee', 2.2, 52.5)}
        <circle cx={C} cy={C} r="57" fill="none" stroke="#f0abfc" strokeWidth="1.6">{pulse('r', '56;58.5;56', 1.6)}{pulse('opacity', '1;.35;1', 1.6)}</circle>
      </g>
    </>
  ),
  prism: (u) => (
    <>
      <defs>
        <linearGradient id={u('p')} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="120" y2="60"><stop offset="0" stopColor="#ff4d6d" /><stop offset=".2" stopColor="#ffb703" /><stop offset=".4" stopColor="#8ac926" /><stop offset=".6" stopColor="#1982c4" /><stop offset=".8" stopColor="#6a4c93" /><stop offset="1" stopColor="#ff4d6d" />{spin(5)}</linearGradient>
      </defs>
      {ring(`url(#${u('p')})`, 4)}
      <g opacity=".85">{Array.from({ length: 4 }, (_, i) => { const [x, y] = pt(i * 90 - 45, 53); return <path key={i} d={`M${x} ${y - 4} L${x + 1.2} ${y - 1.2} L${x + 4} ${y} L${x + 1.2} ${y + 1.2} L${x} ${y + 4} L${x - 1.2} ${y + 1.2} L${x - 4} ${y} L${x - 1.2} ${y - 1.2} Z`} fill="#fff">{pulse('opacity', '1;.2;1', 1.4 + i * 0.3)}</path>; })}</g>
    </>
  ),
  frost: (u) => (
    <>
      <defs>{lin(u('i'), [[0, '#ffffff'], [0.5, '#7dd3fc'], [1, '#0ea5e9']])}{glowFilter(u('g'), 1.4)}</defs>
      {ring(`url(#${u('i')})`, 3, 53, { opacity: 0.9 })}
      <g filter={`url(#${u('g')})`}>
        {[-90, -30, 30, 90, 150, 210].map((a, i) => {
          const len = i % 2 ? 9 : 14;
          return <g key={a} transform={`rotate(${a + 90} 60 60)`}><path d={`M60 ${7 - len + 6} L63 7 L60 12 L57 7 Z`} fill={`url(#${u('i')})`} stroke="#e0f2fe" strokeWidth=".6" /></g>;
        })}
      </g>
    </>
  ),
  ember: (u) => (
    <>
      <defs>{lin(u('f'), [[0, '#fef08a'], [0.4, '#fb923c'], [1, '#dc2626']], 0, -1)}{glowFilter(u('g'), 2)}</defs>
      {ring('#7c2d12', 3.5)}
      {ring('#f97316', 1.2, 53)}
      <g filter={`url(#${u('g')})`}>
        {[110, 90, 70, 130, 50].map((a, i) => {
          const [x, y] = pt(a, 52);
          const h = [16, 22, 16, 11, 11][i]!;
          return (
            <path key={a} d={`M${x - 5} ${y} C${x - 6} ${y - h * 0.5} ${x - 1} ${y - h * 0.7} ${x} ${y - h} C${x + 2} ${y - h * 0.6} ${x + 6} ${y - h * 0.45} ${x + 5} ${y} Z`} fill={`url(#${u('f')})`} transform={`rotate(${a - 90 + 180} ${x} ${y})`}>
              {pulse('opacity', '1;.75;1', 0.6 + i * 0.13)}
            </path>
          );
        })}
      </g>
    </>
  ),
  sakura: () => {
    const flower = (a: number, s: number, c: string) => {
      const [x, y] = pt(a, 54);
      return (
        <g key={a} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((r) => <path key={r} d="M0 0 C-3 -4 -3 -8 0 -10 C3 -8 3 -4 0 0 Z" fill={c} stroke="#fff" strokeWidth=".5" transform={`rotate(${r})`} />)}
          <circle r="1.6" fill="#fde047" />
        </g>
      );
    };
    return (
      <>
        {ring('#fbcfe8', 2, 53, { opacity: 0.9 })}
        <path d="M14 30 C26 18 40 10 60 7" fill="none" stroke="#7c2d12" strokeWidth="1.6" strokeLinecap="round" />
        {flower(-150, 1, '#f9a8d4')}{flower(-120, 0.8, '#fbcfe8')}{flower(-100, 0.6, '#f472b6')}{flower(40, 0.9, '#f9a8d4')}{flower(60, 0.65, '#fbcfe8')}
      </>
    );
  },
  thorns: (u) => (
    <>
      <defs>{lin(u('r'), [[0, '#fb7185'], [1, '#9f1239']])}</defs>
      {ring('#14532d', 2.6, 53)}
      {Array.from({ length: 16 }, (_, i) => {
        const a = i * 22.5;
        const [x, y] = pt(a, 54.5);
        return <path key={i} d={`M${x} ${y} l2 -1 l-1 5 Z`} fill="#166534" transform={`rotate(${a} ${x} ${y})`} />;
      })}
      <g transform="translate(96 92)">
        {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} rx="5.5" ry="7.5" fill={`url(#${u('r')})`} stroke="#4c0519" strokeWidth=".6" transform={`rotate(${r}) translate(0 -3)`} />)}
        <circle r="3.2" fill="#881337" />
        <path d="M-12 6 C-8 2 -4 2 0 4" stroke="#166534" strokeWidth="2" fill="none" />
        <path d="M-10 4 C-14 0 -16 4 -12 8 Z" fill="#22c55e" />
      </g>
    </>
  ),
  laurel: (u) => {
    const side = (flip: boolean) => (
      <g transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
        <path d="M58 113 C26 106 8 86 10 54" fill="none" stroke="#a16207" strokeWidth="1.4" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = 100 + i * 14;
          const [x, y] = pt(a, 52);
          return <ellipse key={i} cx={x} cy={y} rx="3.2" ry="7" fill={`url(#${u('l')})`} stroke="#713f12" strokeWidth=".5" transform={`rotate(${a + 25} ${x} ${y})`} />;
        })}
      </g>
    );
    return <><defs>{lin(u('l'), [[0, '#fef3c7'], [0.5, '#eab308'], [1, '#a16207']])}</defs>{side(false)}{side(true)}<circle cx={C} cy="113" r="3" fill="#dc2626" stroke="#fef3c7" strokeWidth=".8" /></>;
  },
  orbit: (u) => (
    <>
      <defs><radialGradient id={u('p')} cx=".35" cy=".35"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#ea580c" /></radialGradient></defs>
      <ellipse cx={C} cy={C} rx="58" ry="20" fill="none" stroke="#93c5fd" strokeWidth="1" opacity=".55" transform="rotate(-20 60 60)" />
      {ring('#60a5fa', 1.2, 53, { opacity: 0.5, strokeDasharray: '1 3' })}
      <g>{spin(7)}<circle cx="113" cy="60" r="6" fill={`url(#${u('p')})`} /><ellipse cx="113" cy="60" rx="10" ry="2.6" fill="none" stroke="#fcd34d" strokeWidth="1.1" transform="rotate(-20 113 60)" /></g>
      <g>{spin(4, true)}<circle cx="7" cy="60" r="2.6" fill="#e5e7eb" /></g>
    </>
  ),
  halo: (u) => (
    <>
      <defs>{glowFilter(u('g'), 2.2)}{lin(u('h'), [[0, '#fffbeb'], [1, '#fbbf24']])}</defs>
      {ring('#fde68a', 1.2, 53, { opacity: 0.6 })}
      <g filter={`url(#${u('g')})`}>
        <ellipse cx={C} cy="-2" rx="34" ry="8" fill="none" stroke={`url(#${u('h')})`} strokeWidth="4">{pulse('cy', '-2;-5;-2', 2.4)}</ellipse>
      </g>
    </>
  ),
  crown: (u) => (
    <>
      <defs>{lin(u('c'), [[0, '#fff6c9'], [0.5, '#f5c542'], [1, '#9a6400']])}{glowFilter(u('g'), 1.2)}</defs>
      {ring(`url(#${u('c')})`, 2.6)}
      <g transform="translate(30 -24) scale(.5)" filter={`url(#${u('g')})`}>
        <path d="M10 60 L4 16 L34 38 L60 4 L86 38 L116 16 L110 60 Z" fill={`url(#${u('c')})`} stroke="#5c3a00" strokeWidth="3" strokeLinejoin="round" />
        <rect x="8" y="58" width="104" height="12" rx="3" fill={`url(#${u('c')})`} stroke="#5c3a00" strokeWidth="3" />
        <circle cx="60" cy="40" r="7" fill="#e11d48" stroke="#fff" strokeWidth="2" /><circle cx="30" cy="48" r="5" fill="#0ea5e9" stroke="#fff" strokeWidth="1.5" /><circle cx="90" cy="48" r="5" fill="#0ea5e9" stroke="#fff" strokeWidth="1.5" />
        <circle cx="4" cy="14" r="4" fill="#fff6c9" /><circle cx="60" cy="3" r="4.5" fill="#fff6c9" /><circle cx="116" cy="14" r="4" fill="#fff6c9" />
      </g>
    </>
  ),
  angel: (u) => (
    <>
      <defs>{lin(u('w'), [[0, '#ffffff'], [1, '#c7d2fe']])}{glowFilter(u('g'), 1.6)}</defs>
      <g filter={`url(#${u('g')})`}>{feather(false, `url(#${u('w')})`, '#818cf8')}{feather(true, `url(#${u('w')})`, '#818cf8')}</g>
      <ellipse cx={C} cy="-1" rx="26" ry="6" fill="none" stroke="#fde68a" strokeWidth="3" opacity=".9" />
    </>
  ),
  demon: (u) => (
    <>
      <defs>{lin(u('d'), [[0, '#4c1d95'], [1, '#0f0a1e']])}{lin(u('h'), [[0, '#fca5a5'], [0.5, '#b91c1c'], [1, '#450a0a']])}</defs>
      {feather(false, `url(#${u('d')})`, '#a855f7')}{feather(true, `url(#${u('d')})`, '#a855f7')}
      <path d="M30 18 C20 8 20 -6 30 -12 C28 -2 32 8 40 12 Z M90 18 C100 8 100 -6 90 -12 C92 -2 88 8 80 12 Z" fill={`url(#${u('h')})`} stroke="#2a0505" strokeWidth="1" />
      {ring('#7e22ce', 2, 53, { opacity: 0.8 })}
    </>
  ),
  cat: (u) => (
    <>
      <defs>{lin(u('e'), [[0, '#3f3f46'], [1, '#18181b']])}</defs>
      <path d="M18 34 C16 18 18 4 24 -4 C34 4 42 14 46 22 Z M102 34 C104 18 102 4 96 -4 C86 4 78 14 74 22 Z" fill={`url(#${u('e')})`} stroke="#71717a" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M23 26 C23 16 24 8 26 4 C31 10 36 16 39 21 Z M97 26 C97 16 96 8 94 4 C89 10 84 16 81 21 Z" fill="#f9a8d4" />
    </>
  ),
  headset: (u) => (
    <>
      <defs>{lin(u('h'), [[0, '#52525b'], [1, '#18181b']])}{glowFilter(u('g'), 1.4)}</defs>
      <path d="M8 62 C8 18 30 2 60 2 C90 2 112 18 112 62" fill="none" stroke={`url(#${u('h')})`} strokeWidth="7" strokeLinecap="round" />
      <path d="M8 62 C8 18 30 2 60 2 C90 2 112 18 112 62" fill="none" stroke="#22d3ee" strokeWidth="1.2" opacity=".8" filter={`url(#${u('g')})`} />
      <rect x="-4" y="50" width="16" height="28" rx="6" fill={`url(#${u('h')})`} stroke="#22d3ee" strokeWidth="1.2" />
      <rect x="108" y="50" width="16" height="28" rx="6" fill={`url(#${u('h')})`} stroke="#22d3ee" strokeWidth="1.2" />
      <path d="M4 74 C6 96 22 106 40 108" fill="none" stroke="#3f3f46" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="108" r="3.5" fill="#22d3ee" filter={`url(#${u('g')})`} />
    </>
  ),
  hex: (u) => {
    const hex = Array.from({ length: 6 }, (_, i) => pt(i * 60 - 90, 57).join(',')).join(' ');
    return (
      <>
        <defs>{glowFilter(u('g'), 1.5)}</defs>
        <g filter={`url(#${u('g')})`}>
          <polygon points={hex} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" />
          {Array.from({ length: 6 }, (_, i) => { const [x, y] = pt(i * 60 - 90, 57); return <circle key={i} cx={x} cy={y} r="2.6" fill="#0e7490" stroke="#67e8f9" strokeWidth="1">{pulse('fill', '#0e7490;#67e8f9;#0e7490', 1.2 + i * 0.25)}</circle>; })}
          <circle cx={C} cy={C} r="53" fill="none" stroke="#22d3ee" strokeWidth=".8" strokeDasharray="10 6" opacity=".7">{spin(14)}</circle>
        </g>
      </>
    );
  },
  storm: (u) => (
    <>
      <defs>{glowFilter(u('g'), 1.8)}</defs>
      {ring('#1e3a8a', 2.5)}
      <g filter={`url(#${u('g')})`} stroke="#bfdbfe" strokeWidth="1.6" fill="none" strokeLinejoin="round">
        <polyline points="20,14 28,24 22,26 32,38">{pulse('opacity', '0;1;0;0;0', 1.7)}</polyline>
        <polyline points="104,20 96,32 102,34 92,46">{pulse('opacity', '0;0;1;0;0', 2.1)}</polyline>
        <polyline points="100,104 90,96 94,92 82,86">{pulse('opacity', '0;0;0;1;0', 1.9)}</polyline>
      </g>
      <circle cx={C} cy={C} r="53" fill="none" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="3 9">{spin(3)}</circle>
    </>
  ),
  galaxy: (u) => (
    <>
      <defs>
        <linearGradient id={u('n')} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="120"><stop offset="0" stopColor="#7c3aed" /><stop offset=".5" stopColor="#ec4899" /><stop offset="1" stopColor="#06b6d4" />{spin(10)}</linearGradient>
        {glowFilter(u('g'), 1)}
      </defs>
      {ring(`url(#${u('n')})`, 6, 54, { opacity: 0.95 })}
      <g filter={`url(#${u('g')})`}>{Array.from({ length: 12 }, (_, i) => { const [x, y] = pt(i * 30 + 7, 54 + ((i * 7) % 5) - 2); return <circle key={i} cx={x} cy={y} r={i % 3 ? 0.7 : 1.2} fill="#fff">{pulse('opacity', '1;.2;1', 1 + (i % 4) * 0.4)}</circle>; })}</g>
    </>
  ),
  hearts: (u) => {
    const heart = (x: number, y: number, s: number, c: string) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 6 C-10 -2 -7 -10 0 -5 C7 -10 10 -2 0 6 Z" fill={c} stroke="#fff" strokeWidth=".6" />;
    return (
      <>
        <defs>{glowFilter(u('g'), 1.4)}</defs>
        {ring('#fda4af', 1.6, 53, { opacity: 0.7 })}
        <g filter={`url(#${u('g')})`}>{spin(9)}{heart(60, 3, 0.9, '#fb7185')}{heart(110, 72, 0.7, '#f472b6')}{heart(16, 92, 0.65, '#e879f9')}{heart(30, 18, 0.45, '#fda4af')}</g>
      </>
    );
  },
  bubbles: () => (
    <>
      {ring('#7dd3fc', 1.4, 53, { opacity: 0.6 })}
      {[[10, 96, 8, 3.2], [106, 104, 6, 2.6], [112, 30, 7, 3.6], [14, 28, 5, 2.2], [60, 118, 5.5, 3]].map(([x, y, r, d], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="rgba(186,230,253,.18)" stroke="#bae6fd" strokeWidth=".9">{pulse('cy', `${y};${y! - 10};${y}`, d!)}</circle>
      ))}
    </>
  ),
  butterflies: (u) => {
    const fly = (x: number, y: number, s: number, c1: string, c2: string, d: number) => (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g>
          <path d="M0 0 C-10 -12 -16 -2 -10 4 C-14 10 -6 12 0 4 Z" fill={`url(#${u(c1)})`} stroke="#1e1b4b" strokeWidth=".6"><animateTransform attributeName="transform" type="scale" values="1 1;.3 1;1 1" dur={`${d}s`} repeatCount="indefinite" /></path>
          <path d="M0 0 C10 -12 16 -2 10 4 C14 10 6 12 0 4 Z" fill={`url(#${u(c2)})`} stroke="#1e1b4b" strokeWidth=".6"><animateTransform attributeName="transform" type="scale" values="1 1;.3 1;1 1" dur={`${d}s`} repeatCount="indefinite" /></path>
          <rect x="-.6" y="-3" width="1.2" height="9" rx=".6" fill="#1e1b4b" />
        </g>
      </g>
    );
    return <><defs>{lin(u('a'), [[0, '#a5f3fc'], [1, '#6366f1']])}{lin(u('b'), [[0, '#fbcfe8'], [1, '#c026d3']])}</defs>{ring('#c4b5fd', 1.2, 53, { opacity: 0.6 })}{fly(12, 16, 1.7, 'a', 'a', 0.5)}{fly(110, 98, 1.35, 'b', 'b', 0.42)}</>;
  },
  pixel: () => {
    const cells: ReactNode[] = [];
    const px = 6;
    for (let i = 0; i < 120 / px; i++) {
      const c = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'][i % 5];
      cells.push(<rect key={`t${i}`} x={i * px} y={0} width={px} height={px} fill={c} />, <rect key={`b${i}`} x={i * px} y={120 - px} width={px} height={px} fill={c} />);
      cells.push(<rect key={`l${i}`} x={0} y={i * px} width={px} height={px} fill={c} />, <rect key={`r${i}`} x={120 - px} y={i * px} width={px} height={px} fill={c} />);
    }
    return <g shapeRendering="crispEdges" opacity=".95">{cells}<rect x="6" y="6" width="108" height="108" fill="none" stroke="#111827" strokeWidth="1" /></g>;
  },
  toxic: (u) => (
    <>
      <defs>{lin(u('t'), [[0, '#d9f99d'], [0.5, '#84cc16'], [1, '#3f6212']])}{glowFilter(u('g'), 1.6)}</defs>
      <g filter={`url(#${u('g')})`}>
        {ring(`url(#${u('t')})`, 4)}
        {[[70, 10, 2.6], [96, 14, 3.2], [118, 8, 2.2], [50, 12, 2.9]].map(([a, len, d], i) => {
          const [x, y] = pt(a!, 55);
          return <path key={i} d={`M${x - 2.4} ${y} C${x - 2.4} ${y + len! * 0.6} ${x - 3} ${y + len!} ${x} ${y + len!} C${x + 3} ${y + len!} ${x + 2.4} ${y + len! * 0.6} ${x + 2.4} ${y} Z`} fill="#a3e635">{pulse('opacity', '1;.6;1', d!)}</path>;
        })}
      </g>
    </>
  ),
};

/** The decoration around an avatar. Put it inside a relatively positioned box the size of the avatar. */
export function Decoration({ id, size }: { id?: string | null; size: number }) {
  const uid = useId().replace(/:/g, '');
  const d = known(DECORATIONS, id);
  if (!d) return null;
  const u = (n: string) => `${uid}${n}`;
  return (
    <svg aria-hidden viewBox="0 0 120 120" overflow="visible" className="pointer-events-none absolute" style={{ left: -size * 0.1, top: -size * 0.1, width: size * 1.2, height: size * 1.2 }}>
      {DRAW[d]!(u)}
    </svg>
  );
}

// ── profile effects ────────────────────────────────────────────────────────────────────────────────────────
/** deterministic "random" so every card looks the same for everyone */
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const PARTICLES: Record<string, { n: number; min: number; max: number; dur: number; text?: string }> = {
  starfield: { n: 34, min: 1, max: 2.6, dur: 3 },
  sparkles: { n: 14, min: 6, max: 13, dur: 2.6 },
  snow: { n: 26, min: 4, max: 10, dur: 9 },
  sakura: { n: 16, min: 8, max: 13, dur: 10 },
  embers: { n: 22, min: 2, max: 5, dur: 5 },
  rain: { n: 40, min: 10, max: 18, dur: 0.9 },
  bubbles: { n: 16, min: 6, max: 16, dur: 8 },
  confetti: { n: 30, min: 5, max: 9, dur: 5 },
  fireflies: { n: 16, min: 3, max: 5, dur: 6 },
  hearts: { n: 14, min: 8, max: 14, dur: 7 },
  matrix: { n: 18, min: 10, max: 13, dur: 4, text: 'アカサタナハマヤラワ0123456789' },
};

/** Animated layer over a profile card. */
export function ProfileEffect({ id }: { id?: string | null }) {
  const e = known(EFFECTS, id);
  if (!e) return null;
  const p = PARTICLES[e];
  return (
    <span aria-hidden className={cn('cx-fx pointer-events-none absolute inset-0 z-10 overflow-hidden', `cx-fx-${e}`)}>
      {!p && <span className="cx-fx-layer" />}
      {!p && <span className="cx-fx-layer cx-fx-layer2" />}
      {p &&
        Array.from({ length: p.n }, (_, i) => {
          const size = p.min + rnd(i, 1) * (p.max - p.min);
          const dur = p.dur * (0.7 + rnd(i, 2) * 0.7);
          const style = { left: `${rnd(i, 3) * 100}%`, top: `${rnd(i, 4) * 100}%`, width: size, height: size, fontSize: size, animationDuration: `${dur}s`, animationDelay: `${-rnd(i, 5) * dur}s`, '--h': Math.round(rnd(i, 6) * 360), '--sway': `${(rnd(i, 7) - 0.5) * 40}px`, '--o': 0.45 + rnd(i, 8) * 0.55 } as CSSProperties;
          return <i key={i} style={style}>{p.text ? p.text[Math.floor(rnd(i, 9) * p.text.length)] : null}</i>;
        })}
    </span>
  );
}

// ── display-name styles ────────────────────────────────────────────────────────────────────────────────────
/** A display name in the person's chosen style. */
export function StyledName({ style, children, className }: { style?: ProfileStyle | null; children: ReactNode; className?: string }) {
  const n = known(NAME_STYLES, style?.nameStyle);
  return <span className={cn(n && `cx-name cx-name-${n}`, className)} data-text={n === 'glitch' && typeof children === 'string' ? children : undefined}>{children}</span>;
}

export const nameplateClass = (style?: ProfileStyle | null) => {
  const p = known(NAMEPLATES, style?.nameplate);
  return p ? `cx-plate cx-plate-${p}` : '';
};

// ── tags ───────────────────────────────────────────────────────────────────────────────────────────────────
export const TAG_ICONS = { crown: Crown, flame: Flame, star: Star, bolt: Zap, gem: Gem, diamond: Diamond, heart: Heart, skull: Skull, moon: Moon, sun: Sun, swords: Swords, shield: Shield, leaf: Leaf, ghost: Ghost, gamepad: Gamepad2, music: Music, rocket: Rocket, trophy: Trophy, snow: Snowflake, sparkle: Sparkles, target: Target, cat: Cat } as const;
export type TagLook = 'solid' | 'gradient' | 'glass' | 'outline';
export const TAG_LOOKS: TagLook[] = ['solid', 'gradient', 'glass', 'outline'];
export const TAG_COLORS = ['#7c3aed', '#2563eb', '#0891b2', '#059669', '#65a30d', '#ca8a04', '#ea580c', '#dc2626', '#db2777', '#475569', '#111827', '#d4a017'];

/** a short tag next to your name (like a clan / server tag): icon + up to 6 characters */
export function UserTag({ tag, size = 'sm' }: { tag?: { text: string; color: string; icon?: string | null; look?: string | null } | null; size?: 'sm' | 'md' }) {
  if (!tag || (!tag.text && !tag.icon)) return null;
  const Icon = tag.icon ? TAG_ICONS[tag.icon as keyof typeof TAG_ICONS] : null;
  const look = (tag.look ?? 'solid') as TagLook;
  const c = tag.color;
  const style: CSSProperties =
    look === 'gradient' ? { background: `linear-gradient(135deg, color-mix(in srgb, ${c} 55%, #fff), ${c} 45%, color-mix(in srgb, ${c} 60%, #000))`, boxShadow: `0 0 10px ${c}70, inset 0 1px 0 rgb(255 255 255 / .35)` }
    : look === 'glass' ? { background: `color-mix(in srgb, ${c} 28%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${c} 70%, #fff), 0 0 8px ${c}55`, backdropFilter: 'blur(4px)' }
    : look === 'outline' ? { background: 'transparent', boxShadow: `inset 0 0 0 1.5px ${c}`, color: `color-mix(in srgb, ${c} 70%, #fff)` }
    : { background: c, boxShadow: 'inset 0 1px 0 rgb(255 255 255 / .25)' };
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-1 rounded-[6px] font-display font-extrabold uppercase leading-none tracking-wide text-white [text-shadow:0_1px_1px_rgb(0_0_0/.35)]', size === 'md' ? 'h-[22px] px-2 text-[11px]' : 'h-[18px] px-1.5 text-[10px]')} style={style}>
      {Icon && <Icon aria-hidden className={size === 'md' ? 'size-3.5' : 'size-3'} strokeWidth={2.6} />}
      {tag.text}
    </span>
  );
}

// ── connections ────────────────────────────────────────────────────────────────────────────────────────────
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
