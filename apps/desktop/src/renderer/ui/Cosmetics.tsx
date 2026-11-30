// Free profile cosmetics (everyone gets them): avatar decorations, profile effects, display-name styles,
// nameplates and tags. Everything is vector art + CSS (styles/cosmetics.css): crisp at any size, no downloads.
// Decorations are drawn in a 120×120 box around a 100×100 avatar; anything outside the box (wings, ears) is
// "ink overflow", so it never makes a list scroll.
import type { ProfileStyle } from '@mncord/shared';
import { Cat, Crown, Diamond, Flame, Gamepad2, Gem, Ghost, Heart, Leaf, Moon, Music, Rocket, Shield, Skull, Snowflake, Sparkles, Star, Sun, Swords, Target, Trophy, Zap } from 'lucide-react';
import { type CSSProperties, type ReactNode } from 'react';
import { cn } from './cn';

type L = { en: string; ar: string };

// ── catalogue ──────────────────────────────────────────────────────────────────────────────────────────────
// Painted artwork (generated for mncord, stored with the app): decorations are transparent WebP drawn around
// the avatar (the transparent hole in the middle is the avatar), effects float over the profile card,
// nameplates sit behind your name in lists.
const deco = import.meta.glob('../assets/cosmetics/deco/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const fx = import.meta.glob('../assets/cosmetics/fx/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const plate = import.meta.glob('../assets/cosmetics/plate/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const byId = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k.split('/').pop()!.replace(/\.webp$/, ''), v]));
const DECO_URL = byId(deco);
const FX_URL = byId(fx);
const PLATE_URL = byId(plate);

export const DECORATION_INFO: Record<string, L> = {
  'seraph-wings': { en: 'Seraph Wings', ar: 'أجنحة سيرافيم' },
  'nightshade-wings': { en: 'Fallen Angel', ar: 'الملاك الساقط' },
  'phoenix-wings': { en: 'Phoenix Wings', ar: 'أجنحة العنقاء' },
  'frost-wings': { en: 'Frost Wings', ar: 'أجنحة الصقيع' },
  'bat-wings': { en: 'Vampire Wings', ar: 'أجنحة مصاص دماء' },
  'demon-horns': { en: 'Demon Horns', ar: 'قرون شيطان' },
  kitsune: { en: 'Kitsune', ar: 'كيتسوني' },
  'neko-bow': { en: 'Neko Bows', ar: 'قطة بفيونكة' },
  'bunny-ears': { en: 'Bunny Ears', ar: 'أذان أرنب' },
  'royal-crown': { en: 'Royal Crown', ar: 'التاج الملكي' },
  'thorn-crown': { en: 'Crown of Thorns', ar: 'تاج الشوك' },
  'crystal-crown': { en: 'Amethyst Crown', ar: 'تاج الجمشت' },
  'golden-halo': { en: 'Golden Halo', ar: 'الهالة الذهبية' },
  'broken-halo': { en: 'Broken Halo', ar: 'الهالة المكسورة' },
  'white-roses': { en: 'White Roses', ar: 'ورود بيضاء' },
  'blue-roses': { en: 'Blue Roses', ar: 'ورود زرقاء' },
  'sakura-branch': { en: 'Sakura Branch', ar: 'غصن ساكورا' },
  'enchanted-vines': { en: 'Enchanted Vines', ar: 'كروم مسحورة' },
  'purple-flames': { en: 'Violet Flames', ar: 'لهب بنفسجي' },
  'blue-soulfire': { en: 'Soulfire', ar: 'نار الأرواح' },
  'hellfire-skulls': { en: 'Hellfire Skulls', ar: 'جماجم الجحيم' },
  'blood-moon': { en: 'Blood Moon', ar: 'القمر الدموي' },
  'silver-moon': { en: 'Silver Moon', ar: 'القمر الفضي' },
  'lunar-orbit': { en: 'Lunar Orbit', ar: 'مدار القمر' },
  'nebula-orb': { en: 'Nebula', ar: 'سديم' },
  'storm-ring': { en: 'Storm Ring', ar: 'حلقة العاصفة' },
  'golden-ring': { en: 'Golden Aura', ar: 'الهالة الذهبية المزدوجة' },
  'starlight-ring': { en: 'Starlight', ar: 'ضوء النجوم' },
  'celestial-arch': { en: 'Celestial Arch', ar: 'القوس السماوي' },
  butterflies: { en: 'Moth Flight', ar: 'سرب فراشات' },
  'heart-crystal': { en: 'Crystal Heart', ar: 'قلب كريستالي' },
  'dragon-coil': { en: 'Jade Dragon', ar: 'تنين اليشم' },
  serpent: { en: 'Lilac Serpent', ar: 'الأفعى الليلكية' },
  'shark-jaws': { en: 'Shark Bite', ar: 'فك القرش' },
  'sun-corona': { en: 'Solar Corona', ar: 'هالة الشمس' },
  'cyber-hud': { en: 'Cyber HUD', ar: 'واجهة سايبر' },
  'ramadan-lantern': { en: 'Ramadan Lantern', ar: 'فانوس رمضان' },
  'falcon-wings': { en: 'Falcon Wings', ar: 'أجنحة الصقر' },
  'desert-gold': { en: 'Desert Gold', ar: 'ذهب الصحراء' },
  'pumpkin-night': { en: 'Pumpkin Night', ar: 'ليلة اليقطين' },
  'simple-ring': { en: 'Simple Ring', ar: 'حلقة بسيطة' },
  'pastel-hearts': { en: 'Pastel Hearts', ar: 'قلوب باستيل' },
  'tiny-stars': { en: 'Tiny Stars', ar: 'نجوم صغيرة' },
  'flat-cat-ears': { en: 'Cat Ears', ar: 'أذان قطة' },
  'soft-clouds': { en: 'Soft Clouds', ar: 'غيوم ناعمة' },
  'rainbow-ring': { en: 'Rainbow Ring', ar: 'حلقة قوس قزح' },
  'bubbles': { en: 'Bubbles', ar: 'فقاعات' },
  'sprout': { en: 'Sprout', ar: 'نبتة' },
  'music-notes': { en: 'Music Notes', ar: 'نوتات موسيقية' },
  'pixel-hearts': { en: 'Pixel Hearts', ar: 'قلوب بكسل' },
  'headphones': { en: 'Headphones', ar: 'سماعات' },
  'neon-horns': { en: 'Neon Horns', ar: 'قرون نيون' },
  'neon-halo': { en: 'Neon Halo', ar: 'هالة نيون' },
  'angel-devil': { en: 'Angel & Devil', ar: 'ملاك وشيطان' },
  'koi-fish': { en: 'Koi', ar: 'أسماك الكوي' },
  'crossed-katanas': { en: 'Katanas', ar: 'سيوف كاتانا' },
  'game-controller': { en: 'Gamer', ar: 'قيمر' },
  'lotus': { en: 'Lotus', ar: 'زهرة اللوتس' },
  'christmas-wreath': { en: 'Winter Wreath', ar: 'إكليل الشتاء' },
  'witch-hat': { en: 'Witch Hat', ar: 'قبعة ساحرة' },
  'cute-ghosts': { en: 'Cute Ghosts', ar: 'أشباح لطيفة' },
  'frog-friend': { en: 'Froggy', ar: 'الضفدع' },
  'strawberries': { en: 'Strawberries', ar: 'فراولة' },
  'cosmic-wings': { en: 'Cosmic Wings', ar: 'أجنحة كونية' },
  's-ring-gold': { en: 'Gold Ring', ar: 'حلقة ذهبية' },
  's-ring-silver': { en: 'Silver Ring', ar: 'حلقة فضية' },
  's-ring-rose': { en: 'Rose Ring', ar: 'حلقة وردية' },
  's-neon-cyan': { en: 'Cyan Neon', ar: 'نيون سماوي' },
  's-neon-pink': { en: 'Pink Neon', ar: 'نيون وردي' },
  's-neon-lime': { en: 'Lime Neon', ar: 'نيون ليموني' },
  's-rainbow': { en: 'Rainbow', ar: 'قوس قزح' },
  's-pearls': { en: 'Pearls', ar: 'لؤلؤ' },
  's-hearts': { en: 'Heart Orbit', ar: 'مدار القلوب' },
  's-stars': { en: 'Star Orbit', ar: 'مدار النجوم' },
  's-twinkle': { en: 'Twinkle', ar: 'وميض' },
  's-dashes': { en: 'Pastel Dashes', ar: 'خطوط باستيل' },
  's-double': { en: 'Double Ring', ar: 'حلقة مزدوجة' },
  's-petals': { en: 'Petals', ar: 'بتلات' },
  's-sunburst': { en: 'Sunburst', ar: 'أشعة الشمس' },
  's-flowers': { en: 'Flower Ring', ar: 'حلقة زهور' },
  's-laurel': { en: 'Laurel', ar: 'إكليل الغار' },
  's-snowflakes': { en: 'Snowflakes', ar: 'ندف الثلج' },
  's-moon': { en: 'Moon & Stars', ar: 'قمر ونجوم' },
  's-cat-ears': { en: 'Kitty Ears', ar: 'أذان بسة' },
  's-fox-ears': { en: 'Fox Ears', ar: 'أذان ثعلب' },
  's-halo': { en: 'Halo', ar: 'هالة' },
  's-crown': { en: 'Little Crown', ar: 'تاج صغير' },
  's-bow': { en: 'Bow', ar: 'فيونكة' },
  's-chain': { en: 'Chain', ar: 'سلسلة' },
  's-sunset-ring': { en: 'Sunset Ring', ar: 'حلقة الغروب' },
  's-ocean-ring': { en: 'Ocean Ring', ar: 'حلقة المحيط' },
  's-candy-ring': { en: 'Candy Ring', ar: 'حلقة حلاوة' },
  's-waves': { en: 'Waves', ar: 'أمواج' },
  's-zigzag': { en: 'Zap', ar: 'صعقة' },
  's-candy-dots': { en: 'Candy Dots', ar: 'نقاط ملونة' },
  's-pixels': { en: '8-Bit', ar: '8 بت' },
  's-sprinkles': { en: 'Sprinkles', ar: 'حلاوة ملونة' },
  's-thorns': { en: 'Thorns', ar: 'أشواك' },
  's-orbit': { en: 'Planet Orbit', ar: 'مدار كوكب' },
  's-notes': { en: 'Melody', ar: 'لحن' },
  's-flames': { en: 'Flame Ring', ar: 'حلقة لهب' },
  's-paws': { en: 'Paw Prints', ar: 'آثار مخالب' },
  's-gems': { en: 'Gems', ar: 'جواهر' },
  's-bats': { en: 'Bats', ar: 'خفافيش' },
  's-ghosts': { en: 'Boo', ar: 'أشباح' },
  's-mushrooms': { en: 'Mushrooms', ar: 'فطر' },
  's-cherries': { en: 'Cherries', ar: 'كرز' },
  's-bolts': { en: 'Bolts', ar: 'صواعق' },
  's-planets': { en: 'Planets', ar: 'كواكب' },
  's-crosses': { en: 'Pluses', ar: 'زائد' },
  's-diamonds': { en: 'Diamonds', ar: 'ألماس' },
  's-dandelion': { en: 'Dandelion', ar: 'هندباء' },
  's-devil': { en: 'Little Devil', ar: 'شيطان صغير' },
  's-wings': { en: 'Angel Wings', ar: 'أجنحة ملاك' },
  's-sun-moon': { en: 'Sun & Moon', ar: 'شمس وقمر' },
  's-ribbon': { en: 'Ribbon', ar: 'شريط' },
  's-bubble-ring': { en: 'Bubble Ring', ar: 'حلقة فقاعات' },
  's-star-crown': { en: 'Star Crown', ar: 'تاج نجوم' },
  's-galaxy': { en: 'Galaxy Dust', ar: 'غبار المجرة' },
};
export const EFFECT_INFO: Record<string, L> = {
  'rose-garland': { en: 'Rose Garland', ar: 'إكليل الورود' },
  'storm-clouds': { en: 'Ink Clouds', ar: 'غيوم الحبر' },
  'sakura-rain': { en: 'Sakura Rain', ar: 'مطر الساكورا' },
  'purple-inferno': { en: 'Violet Inferno', ar: 'جحيم بنفسجي' },
  'frozen-crown': { en: 'Frozen Crown', ar: 'التاج المتجمد' },
  'gilded-frame': { en: 'Gilded Frame', ar: 'إطار مذهّب' },
  starfall: { en: 'Starfall', ar: 'تساقط النجوم' },
  'night-bats': { en: 'Night Bats', ar: 'خفافيش الليل' },
  'butterfly-swarm': { en: 'Butterfly Swarm', ar: 'سرب الفراشات' },
  'neon-circuit': { en: 'Neon Circuit', ar: 'دوائر نيون' },
  thunder: { en: 'Thunderstrike', ar: 'ضربة البرق' },
  lanterns: { en: 'Lantern Night', ar: 'ليلة الفوانيس' },
  autumn: { en: 'Autumn Leaves', ar: 'أوراق الخريف' },
  'ghost-mist': { en: 'Ghost Mist', ar: 'ضباب الأشباح' },
  'dragon-smoke': { en: 'Dragon Smoke', ar: 'دخان التنين' },
  'crystal-cave': { en: 'Crystal Cave', ar: 'كهف الكريستال' },
  'sparkles': { en: 'Sparkles', ar: 'لمعات' },
  'floating-hearts': { en: 'Floating Hearts', ar: 'قلوب طائرة' },
  'snowfall': { en: 'Snowfall', ar: 'تساقط الثلج' },
  'confetti': { en: 'Confetti', ar: 'قصاصات احتفال' },
  'soap-bubbles': { en: 'Bubbles', ar: 'فقاعات' },
  'fireflies': { en: 'Fireflies', ar: 'يراعات' },
  'koi-pond': { en: 'Koi Pond', ar: 'بركة الكوي' },
  'feathers': { en: 'Feathers', ar: 'ريش' },
  'blue-flames': { en: 'Blue Flames', ar: 'لهب أزرق' },
  'golden-petals': { en: 'Golden Petals', ar: 'بتلات ذهبية' },
  'sunset-clouds': { en: 'Sunset Clouds', ar: 'غيوم الغروب' },
  'pixel-stars': { en: 'Pixel Stars', ar: 'نجوم بكسل' },
  'crescent-night': { en: 'Crescent Night', ar: 'ليلة الهلال' },
  'cherry-moon': { en: 'Cherry Moon', ar: 'قمر الساكورا' },
  'electric-purple': { en: 'Purple Spark', ar: 'شرارة بنفسجية' },
  's-sparkle-dust': { en: 'Sparkle Dust', ar: 'غبار لامع' },
  's-gold-dust': { en: 'Gold Dust', ar: 'غبار ذهبي' },
  's-snow': { en: 'Light Snow', ar: 'ثلج خفيف' },
  's-confetti': { en: 'Party', ar: 'حفلة' },
  's-bubbles': { en: 'Soft Bubbles', ar: 'فقاعات ناعمة' },
  's-hearts': { en: 'Little Hearts', ar: 'قلوب صغيرة' },
  's-night-stars': { en: 'Night Stars', ar: 'نجوم الليل' },
  's-rain': { en: 'Rain', ar: 'مطر' },
  's-aurora-soft': { en: 'Soft Aurora', ar: 'شفق ناعم' },
  's-sunset-soft': { en: 'Soft Sunset', ar: 'غروب ناعم' },
  's-fireflies': { en: 'Fireflies', ar: 'يراعات' },
  's-petals': { en: 'Falling Petals', ar: 'بتلات متساقطة' },
  's-leaves': { en: 'Autumn', ar: 'خريف' },
  's-notes': { en: 'Melody', ar: 'لحن' },
  's-gold-stars': { en: 'Gold Stars', ar: 'نجوم ذهبية' },
  's-balloons': { en: 'Balloons', ar: 'بالونات' },
  's-embers': { en: 'Embers', ar: 'جمر' },
  's-butterflies': { en: 'Butterflies', ar: 'فراشات' },
  's-geo': { en: 'Geometric', ar: 'هندسي' },
  's-pixel-dust': { en: 'Pixel Dust', ar: 'غبار بكسل' },
  's-lightning': { en: 'Lightning', ar: 'برق' },
  's-clouds': { en: 'Clouds', ar: 'غيوم' },
  's-ribbons': { en: 'Ribbons', ar: 'شرائط' },
  's-nebula': { en: 'Nebula', ar: 'سديم' },
  's-crescent': { en: 'Crescent', ar: 'هلال' },
  's-paws': { en: 'Paw Prints', ar: 'آثار مخالب' },
  's-gems': { en: 'Gems', ar: 'جواهر' },
  's-bats': { en: 'Bats', ar: 'خفافيش' },
  's-ghosts': { en: 'Boo', ar: 'أشباح' },
  's-snowflakes': { en: 'Snowflakes', ar: 'ندف الثلج' },
  's-cherries': { en: 'Cherries', ar: 'كرز' },
  's-bolts': { en: 'Bolts', ar: 'صواعق' },
  's-flowers': { en: 'Flowers', ar: 'زهور' },
  's-neon-rings': { en: 'Neon Rings', ar: 'حلقات نيون' },
  's-shooting': { en: 'Shooting Stars', ar: 'شهب' },
  's-spotlights': { en: 'Spotlights', ar: 'أضواء مسرح' },
  's-smoke': { en: 'Smoke', ar: 'دخان' },
  's-branch': { en: 'Sakura Branch', ar: 'غصن ساكورا' },
  's-plasma': { en: 'Plasma', ar: 'بلازما' },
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
  rosegold: { en: 'Rose Gold', ar: 'ذهبي وردي' },
  emerald: { en: 'Emerald', ar: 'زمرد' },
  ruby: { en: 'Ruby', ar: 'ياقوت أحمر' },
  sapphire: { en: 'Sapphire', ar: 'ياقوت أزرق' },
  pastel: { en: 'Pastel', ar: 'باستيل' },
  mint: { en: 'Mint', ar: 'نعناع' },
  lava: { en: 'Lava', ar: 'حمم' },
  rainbow: { en: 'Rainbow', ar: 'قوس قزح' },
  outline: { en: 'Outline', ar: 'محدد' },
  shadow: { en: 'Drop Shadow', ar: 'ظل' },
  cyber: { en: 'Cyber', ar: 'سايبر' },
  sakura: { en: 'Sakura', ar: 'ساكورا' },
  vintage: { en: 'Vintage', ar: 'كلاسيكي' },
  midnight: { en: 'Midnight', ar: 'منتصف الليل' },
  gamer: { en: 'RGB Gamer', ar: 'قيمر RGB' },
  glow: { en: 'Glow', ar: 'توهج' },
  bronze: { en: 'Bronze', ar: 'برونزي' },
  silver: { en: 'Silver', ar: 'فضي' },
  copper: { en: 'Copper', ar: 'نحاسي' },
  peach: { en: 'Peach', ar: 'خوخي' },
  lavender: { en: 'Lavender', ar: 'لافندر' },
  cotton: { en: 'Cotton Candy', ar: 'غزل البنات' },
  electric: { en: 'Electric', ar: 'كهربائي' },
  blood: { en: 'Blood Moon', ar: 'قمر دموي' },
  matrix: { en: 'Matrix', ar: 'ماتريكس' },
  sunflower: { en: 'Sunflower', ar: 'دوار الشمس' },
  ghost: { en: 'Ghost', ar: 'شبح' },
  frost: { en: 'Frost', ar: 'صقيع' },
  ocean2: { en: 'Deep Sea', ar: 'أعماق البحر' },
  comic: { en: 'Comic', ar: 'كوميك' },
  'cherry': { en: 'Cherry', ar: 'كرزي' },
  'tropical': { en: 'Tropical', ar: 'استوائي' },
  'dusk': { en: 'Dusk', ar: 'شفق المغيب' },
  'citrus': { en: 'Citrus', ar: 'حمضيات' },
  'berry': { en: 'Berry', ar: 'توتي' },
  'arctic': { en: 'Arctic', ar: 'قطبي' },
  'platinum': { en: 'Platinum', ar: 'بلاتيني' },
  'obsidian': { en: 'Obsidian', ar: 'سبج' },
  'pinkneon': { en: 'Pink Neon', ar: 'نيون وردي' },
  'greenneon': { en: 'Green Neon', ar: 'نيون أخضر' },
  'orangeneon': { en: 'Orange Neon', ar: 'نيون برتقالي' },
  'bubble': { en: 'Bubble', ar: 'فقاعة' },
  'arcade': { en: 'Arcade', ar: 'أركيد' },
  'script': { en: 'Handwritten', ar: 'خط يد' },
  'impact': { en: 'Meme', ar: 'ميم' },
  'typewriter': { en: 'Typewriter', ar: 'آلة كاتبة' },
  'emboss': { en: 'Embossed', ar: 'بارز' },
  'candycane': { en: 'Candy Cane', ar: 'عصا الحلوى' },
  'storm': { en: 'Storm', ar: 'عاصفة' },
  'heartbeat': { en: 'Heartbeat', ar: 'نبض' },
  'sparkle': { en: 'Sparkle', ar: 'لمعان' },
  'sunrise': { en: 'Sunrise', ar: 'شروق' },
  'deepspace': { en: 'Deep Space', ar: 'الفضاء العميق' },
  'golden-glow': { en: 'Golden Glow', ar: 'توهج ذهبي' },
};
export const NAMEPLATE_INFO: Record<string, L> = {
  'violet-blaze': { en: 'Violet Blaze', ar: 'لهب بنفسجي' },
  'neon-scratch-pink': { en: 'Scratch Marks (Pink)', ar: 'خدوش نيون (وردي)' },
  'neon-scratch-cyan': { en: 'Scratch Marks (Cyan)', ar: 'خدوش نيون (سماوي)' },
  'neon-scratch-red': { en: 'Scratch Marks (Red)', ar: 'خدوش نيون (أحمر)' },
  'crimson-moon': { en: 'Crimson Moon', ar: 'القمر القرمزي' },
  'silver-night': { en: 'Silver Night', ar: 'الليلة الفضية' },
  galaxy: { en: 'Galaxy', ar: 'مجرة' },
  sakura: { en: 'Sakura Dusk', ar: 'غروب الساكورا' },
  ocean: { en: 'Moonlit Ocean', ar: 'المحيط تحت القمر' },
  aurora: { en: 'Aurora', ar: 'الشفق القطبي' },
  'gold-marble': { en: 'Gold Marble', ar: 'رخام ذهبي' },
  lava: { en: 'Lava', ar: 'حمم' },
  toxic: { en: 'Toxic', ar: 'سام' },
  ice: { en: 'Frostbite', ar: 'لسعة الصقيع' },
  'desert-night': { en: 'Desert Night', ar: 'ليلة الصحراء' },
  'cyber-city': { en: 'Cyber City', ar: 'مدينة سايبر' },
  'blood-web': { en: 'Blood Web', ar: 'الشبكة الدموية' },
  storm: { en: 'Storm', ar: 'العاصفة' },
  'synthwave': { en: 'Synthwave', ar: 'سينث ويف' },
  'forest-mist': { en: 'Forest Mist', ar: 'ضباب الغابة' },
  'pastel-sky': { en: 'Pastel Sky', ar: 'سماء باستيل' },
  'starry-night': { en: 'Starry Night', ar: 'ليلة النجوم' },
  'hearts': { en: 'Hearts', ar: 'قلوب' },
  'mountains': { en: 'Mountains', ar: 'جبال' },
  'underwater': { en: 'Underwater', ar: 'تحت الماء' },
  'pixel-world': { en: 'Pixel World', ar: 'عالم البكسل' },
  'emerald': { en: 'Emerald', ar: 'زمرد' },
  'fireworks': { en: 'Fireworks', ar: 'ألعاب نارية' },
  'grad-sunset': { en: 'Sunset', ar: 'غروب' },
  'grad-ocean': { en: 'Ocean', ar: 'محيط' },
  'grad-mint': { en: 'Mint', ar: 'نعناع' },
  'grad-rose': { en: 'Rose', ar: 'وردي' },
  'grad-violet': { en: 'Violet', ar: 'بنفسجي' },
  'grad-gold': { en: 'Gold', ar: 'ذهبي' },
  'grad-mono': { en: 'Mono', ar: 'رمادي' },
  'grad-candy': { en: 'Candy', ar: 'حلاوة' },
  'grad-forest': { en: 'Forest', ar: 'غابة' },
  'grad-crimson': { en: 'Crimson', ar: 'قرمزي' },
  'grad-night': { en: 'Night', ar: 'ليل' },
  'grad-peach': { en: 'Peach', ar: 'خوخي' },
  'p-stripes': { en: 'Stripes', ar: 'خطوط' },
  'p-polka': { en: 'Polka Dots', ar: 'منقط' },
  'p-synthgrid': { en: 'Synthwave', ar: 'سينث ويف' },
  'p-waves': { en: 'Waves', ar: 'أمواج' },
  'p-peaks': { en: 'Sunset Peaks', ar: 'جبال الغروب' },
  'p-stars': { en: 'Starfield', ar: 'سماء نجوم' },
  'p-aurora': { en: 'Northern Lights', ar: 'الشفق القطبي' },
  'p-honeycomb': { en: 'Honeycomb', ar: 'خلية نحل' },
  'p-bokeh': { en: 'Bokeh', ar: 'أضواء ضبابية' },
  'p-topo': { en: 'Topographic', ar: 'خريطة طبوغرافية' },
  'p-liquid': { en: 'Liquid', ar: 'سائل' },
  'p-carbon': { en: 'Carbon', ar: 'كاربون' },
  'p-hearts': { en: 'Hearts', ar: 'قلوب' },
  'p-city': { en: 'Night City', ar: 'مدينة الليل' },
  'p-circuit': { en: 'Circuit', ar: 'دوائر إلكترونية' },
  'p-sakura': { en: 'Sakura Branch', ar: 'غصن ساكورا' },
  'p-confetti': { en: 'Confetti', ar: 'قصاصات' },
  'p-checker': { en: 'Checker', ar: 'مربعات' },
  'p-camo': { en: 'Camo', ar: 'تمويه' },
  'p-dunes': { en: 'Dunes', ar: 'كثبان' },
  'p-forest': { en: 'Forest', ar: 'غابة' },
  'p-sunrays': { en: 'Sun Rays', ar: 'أشعة الشمس' },
  'p-plaid': { en: 'Plaid', ar: 'كاروهات' },
  'p-chevron': { en: 'Chevron', ar: 'متعرج' },
  'p-marble': { en: 'Marble', ar: 'رخام' },
  'p-retro': { en: 'Retro Sunset', ar: 'غروب ريترو' },
  'p-moon': { en: 'Full Moon', ar: 'بدر' },
  'p-argyle': { en: 'Argyle', ar: 'معيّنات' },
  'p-lava': { en: 'Lava', ar: 'حمم' },
  'p-ice': { en: 'Ice Crystals', ar: 'بلورات ثلج' },
  'p-equalizer': { en: 'Equalizer', ar: 'معادل صوت' },
  'p-pixel': { en: 'Pixel Land', ar: 'أرض بكسل' },
};
export const DECORATIONS = Object.keys(DECORATION_INFO).filter((k) => DECO_URL[k]);
export const EFFECTS = Object.keys(EFFECT_INFO).filter((k) => FX_URL[k]);
export const NAME_STYLES = Object.keys(NAME_STYLE_INFO);
export const NAMEPLATES = Object.keys(NAMEPLATE_INFO).filter((k) => PLATE_URL[k]);
const INFO = { decoration: DECORATION_INFO, effect: EFFECT_INFO, nameStyle: NAME_STYLE_INFO, nameplate: NAMEPLATE_INFO };
export const cosLabel = (group: keyof typeof INFO, id: string, lang: string) => INFO[group][id]?.[lang === 'ar' ? 'ar' : 'en'] ?? id;

const known = (list: readonly string[], v?: string | null) => (v && list.includes(v) ? v : null);

// ── avatar decorations ─────────────────────────────────────────────────────────────────────────────────────
/** The decoration around an avatar (the art's transparent middle is exactly the avatar). Put it inside a
 *  relatively positioned box the size of the avatar. */
export function Decoration({ id, size }: { id?: string | null; size: number }) {
  const d = known(DECORATIONS, id);
  if (!d) return null;
  return <img aria-hidden alt="" src={DECO_URL[d]} draggable={false} className="cx-deco pointer-events-none absolute max-w-none select-none" style={{ left: -size * 0.3, top: -size * 0.3, width: size * 1.6, height: size * 1.6 }} />;
}

// ── profile effects ────────────────────────────────────────────────────────────────────────────────────────
/** Animated layer over a profile card. */
export function ProfileEffect({ id }: { id?: string | null }) {
  const e = known(EFFECTS, id);
  if (!e) return null;
  return (
    <span aria-hidden className="cx-fx pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <img alt="" src={FX_URL[e]} draggable={false} className="cx-fx-art absolute inset-0 size-full object-cover object-top" />
      <img alt="" src={FX_URL[e]} draggable={false} className="cx-fx-glow absolute inset-0 size-full object-cover object-top" />
    </span>
  );
}

// nameplate artwork: one CSS rule per plate, injected once
if (typeof document !== 'undefined' && !document.getElementById('cx-plates')) {
  const st = document.createElement('style');
  st.id = 'cx-plates';
  st.textContent = Object.entries(PLATE_URL).map(([k, u]) => `.cx-plate-${k}::before{background-image:url("${u}")}`).join('\n');
  document.head.appendChild(st);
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
