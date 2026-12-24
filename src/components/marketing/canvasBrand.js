// Shared Canvas 2D drawing utilities for InviteWithFlux marketing assets.
// Every preset and miniature card matches real InviteWithFlux themes & palettes.

export const BRAND_COLORS = {
  obsidian: '#0E0D0B',
  obsidianDeep: '#070605',
  charcoal: '#1A1713',
  gold: '#D4AF37',
  goldBright: '#F0D484',
  goldMuted: '#A8893A',
  goldDeep: '#7A5E1D',
  ivory: '#FAF6EE',
  ivoryMuted: '#CFC6B4',
  stone: '#8D8576',
};

// 13 cohesive marketing themes inspired directly by real invitation themes
export const ASSET_THEMES = {
  ivory: {
    id: 'ivory',
    label: 'Ivory Linen',
    source: 'Royal Classic',
    isDark: false,
    bgTop: '#FAF7F1',
    bgMid: '#F4EFE4',
    bgBottom: '#EAE2D2',
    glow: 'rgba(140, 106, 46, 0.14)',
    surface: 'rgba(255, 255, 255, 0.84)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(29, 59, 46, 0.22)',
    borderStrong: '#1D3B2E',
    ink: '#1E1B16',
    inkMuted: '#5B5449',
    accent: '#1D3B2E',
    accentAlt: '#8C6A2E',
    ctaBg: '#1D3B2E',
    ctaText: '#FAF7F1',
    swatch: '#F4EFE4',
  },
  paper: {
    id: 'paper',
    label: 'Paper Editorial',
    source: 'Paper Minimal',
    isDark: false,
    bgTop: '#FFFFFF',
    bgMid: '#F8F8F5',
    bgBottom: '#ECECE7',
    glow: 'rgba(30, 75, 133, 0.08)',
    surface: 'rgba(255, 255, 255, 0.92)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(20, 20, 20, 0.16)',
    borderStrong: '#1E4B85',
    ink: '#141414',
    inkMuted: '#525252',
    accent: '#1E4B85',
    accentAlt: '#141414',
    ctaBg: '#141414',
    ctaText: '#FFFFFF',
    swatch: '#FFFFFF',
  },
  coastal: {
    id: 'coastal',
    label: 'Coastal Mist',
    source: 'Coastal Linen',
    isDark: false,
    bgTop: '#F7FAFB',
    bgMid: '#EBF2F5',
    bgBottom: '#DDE7EC',
    glow: 'rgba(36, 86, 117, 0.12)',
    surface: 'rgba(255, 255, 255, 0.84)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(36, 86, 117, 0.22)',
    borderStrong: '#245675',
    ink: '#142A3A',
    inkMuted: '#4A6373',
    accent: '#245675',
    accentAlt: '#735837',
    ctaBg: '#245675',
    ctaText: '#F7FAFB',
    swatch: '#EBF2F5',
  },
  marble: {
    id: 'marble',
    label: 'Marble & Teal',
    source: 'Deco Atelier',
    isDark: false,
    bgTop: '#F7F8F6',
    bgMid: '#EFF2EE',
    bgBottom: '#E3E9E4',
    glow: 'rgba(13, 59, 64, 0.10)',
    surface: 'rgba(255, 255, 255, 0.88)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(13, 59, 64, 0.24)',
    borderStrong: '#0D3B40',
    ink: '#0E292C',
    inkMuted: '#496163',
    accent: '#0D3B40',
    accentAlt: '#A88234',
    ctaBg: '#0D3B40',
    ctaText: '#F7F4EC',
    swatch: '#0D3B40',
  },
  sage: {
    id: 'sage',
    label: 'Botanical Sage',
    source: 'Botanical Editorial',
    isDark: false,
    bgTop: '#F7F9F5',
    bgMid: '#EEF2EA',
    bgBottom: '#E1E7DA',
    glow: 'rgba(79, 110, 82, 0.13)',
    surface: 'rgba(255, 255, 255, 0.84)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(79, 110, 82, 0.24)',
    borderStrong: '#4F6E52',
    ink: '#222F23',
    inkMuted: '#536454',
    accent: '#4F6E52',
    accentAlt: '#A85032',
    ctaBg: '#4F6E52',
    ctaText: '#FAFBF8',
    swatch: '#4F6E52',
  },
  terracotta: {
    id: 'terracotta',
    label: 'Terracotta Botanica',
    source: 'Botanical Editorial',
    isDark: false,
    bgTop: '#FCF7F3',
    bgMid: '#F6EAE1',
    bgBottom: '#EAD7C8',
    glow: 'rgba(168, 80, 50, 0.14)',
    surface: 'rgba(255, 255, 255, 0.84)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(168, 80, 50, 0.24)',
    borderStrong: '#A85032',
    ink: '#361E14',
    inkMuted: '#724E3F',
    accent: '#A85032',
    accentAlt: '#7A4B33',
    ctaBg: '#A85032',
    ctaText: '#FCF7F3',
    swatch: '#A85032',
  },
  blush: {
    id: 'blush',
    label: 'Silk Blush',
    source: 'Celestial Pearl',
    isDark: false,
    bgTop: '#FDF8F9',
    bgMid: '#F7ECEE',
    bgBottom: '#EDDCE0',
    glow: 'rgba(186, 132, 144, 0.16)',
    surface: 'rgba(255, 255, 255, 0.86)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(160, 80, 105, 0.22)',
    borderStrong: '#A05069',
    ink: '#381F27',
    inkMuted: '#704B57',
    accent: '#A05069',
    accentAlt: '#C9AE7C',
    ctaBg: '#A05069',
    ctaText: '#FDF8F9',
    swatch: '#D89AA9',
  },
  pearl: {
    id: 'pearl',
    label: 'Celestial Pearl',
    source: 'Celestial Pearl',
    isDark: false,
    bgTop: '#FDFCF9',
    bgMid: '#F6F1E8',
    bgBottom: '#ECE3D3',
    glow: 'rgba(183, 155, 104, 0.16)',
    surface: 'rgba(255, 255, 255, 0.86)',
    surfaceHighlight: '#FFFFFF',
    border: 'rgba(139, 114, 70, 0.24)',
    borderStrong: '#9A7D49',
    ink: '#2D251A',
    inkMuted: '#6A5D4B',
    accent: '#8E7140',
    accentAlt: '#6F869D',
    ctaBg: '#2D251A',
    ctaText: '#FDFCF9',
    swatch: '#E5D9C3',
  },
  navy: {
    id: 'navy',
    label: 'Royal Navy',
    source: 'Royal Classic',
    isDark: true,
    bgTop: '#162842',
    bgMid: '#101E33',
    bgBottom: '#0A1322',
    glow: 'rgba(229, 207, 168, 0.20)',
    surface: 'rgba(255, 255, 255, 0.06)',
    surfaceHighlight: 'rgba(229, 207, 168, 0.14)',
    border: 'rgba(229, 207, 168, 0.28)',
    borderStrong: '#E5CFA8',
    ink: '#F8F5EE',
    inkMuted: '#C4CEDC',
    accent: '#E5CFA8',
    accentAlt: '#CBD5E1',
    ctaBg: '#E5CFA8',
    ctaText: '#101E33',
    swatch: '#1D3252',
  },
  velvet: {
    id: 'velvet',
    label: 'Velvet Claret',
    source: 'Velvet Noir',
    isDark: true,
    bgTop: '#381620',
    bgMid: '#260E16',
    bgBottom: '#16080D',
    glow: 'rgba(217, 182, 117, 0.20)',
    surface: 'rgba(255, 245, 235, 0.06)',
    surfaceHighlight: 'rgba(217, 182, 117, 0.16)',
    border: 'rgba(217, 182, 117, 0.28)',
    borderStrong: '#E4C687',
    ink: '#FAF3EC',
    inkMuted: '#D6C2BE',
    accent: '#E4C687',
    accentAlt: '#C9966B',
    ctaBg: '#E4C687',
    ctaText: '#260E16',
    swatch: '#5A1E2B',
  },
  heritage: {
    id: 'heritage',
    label: 'Heritage Keraton',
    source: 'Heritage Minimalist',
    isDark: true,
    bgTop: '#2B1D12',
    bgMid: '#1F140C',
    bgBottom: '#130C07',
    glow: 'rgba(212, 160, 55, 0.20)',
    surface: 'rgba(250, 241, 223, 0.06)',
    surfaceHighlight: 'rgba(212, 160, 55, 0.15)',
    border: 'rgba(212, 160, 55, 0.30)',
    borderStrong: '#E2B653',
    ink: '#FAF1DF',
    inkMuted: '#D6C3A1',
    accent: '#E2B653',
    accentAlt: '#B4762C',
    ctaBg: '#E2B653',
    ctaText: '#1F140C',
    swatch: '#5C3A1D',
  },
  espresso: {
    id: 'espresso',
    label: 'Espresso Editorial',
    source: 'Urban Modern',
    isDark: true,
    bgTop: '#26211D',
    bgMid: '#1B1714',
    bgBottom: '#110E0C',
    glow: 'rgba(226, 194, 137, 0.18)',
    surface: 'rgba(255, 250, 242, 0.055)',
    surfaceHighlight: 'rgba(226, 194, 137, 0.14)',
    border: 'rgba(226, 194, 137, 0.26)',
    borderStrong: '#E2C289',
    ink: '#F8F4EC',
    inkMuted: '#C9BFB3',
    accent: '#E2C289',
    accentAlt: '#D28A96',
    ctaBg: '#E2C289',
    ctaText: '#1B1714',
    swatch: '#3D3129',
  },
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian Gold',
    source: 'Luxury Dark',
    isDark: true,
    bgTop: '#16130E',
    bgMid: '#0E0D0B',
    bgBottom: '#070605',
    glow: 'rgba(212, 175, 55, 0.22)',
    surface: 'rgba(255, 255, 255, 0.045)',
    surfaceHighlight: 'rgba(212, 175, 55, 0.14)',
    border: 'rgba(212, 175, 55, 0.28)',
    borderStrong: '#F0D484',
    ink: '#FAF6EE',
    inkMuted: '#CFC6B4',
    accent: '#F0D484',
    accentAlt: '#D4AF37',
    ctaBg: '#D4AF37',
    ctaText: '#0E0D0B',
    swatch: '#0E0D0B',
  },
};

export const ASSET_THEME_LIST = Object.values(ASSET_THEMES);

// Exact palettes for all 10 InviteWithFlux themes (synced with tierConfig.js)
export const THEME_SHOWCASE_DATA = [
  {
    id: 'luxury',
    name: 'Luxury Dark',
    tier: 'Basic',
    mode: 'dark',
    palettes: [
      { id: 'gold', name: 'Gold', hex: '#D4AF37', bg: '#14120E', bg2: '#070605', ink: '#FAF6EE' },
      { id: 'silver', name: 'Silver', hex: '#CBD5E1', bg: '#14181F', bg2: '#080A0D', ink: '#F8FAFC' },
      { id: 'champagne', name: 'Champagne', hex: '#E5CFA8', bg: '#1A1510', bg2: '#0A0806', ink: '#FBF7EF' },
      { id: 'rose-gold', name: 'Rose Gold', hex: '#E5989B', bg: '#1D1114', bg2: '#0B0708', ink: '#FDF5F5' },
      { id: 'emerald-noir', name: 'Emerald Noir', hex: '#10B981', bg: '#0C1A15', bg2: '#050B09', ink: '#F0FDF8' },
    ],
  },
  {
    id: 'classic',
    name: 'Royal Classic',
    tier: 'Basic',
    mode: 'light',
    palettes: [
      { id: 'emerald', name: 'Deep Forest', hex: '#1D3B2E', bg: '#F8F4EC', bg2: '#E7EFE9', ink: '#1D2922' },
      { id: 'sapphire', name: 'Royal Navy', hex: '#1D3252', bg: '#F6F4EF', bg2: '#E2E7F2', ink: '#1A2433' },
      { id: 'gold', name: 'Warm Gold', hex: '#8C6A2E', bg: '#FAF5EC', bg2: '#F2E5CC', ink: '#2B2316' },
      { id: 'monochrome', name: 'Charcoal', hex: '#262421', bg: '#F7F5F2', bg2: '#E5E2DC', ink: '#1E1D1B' },
      { id: 'sage', name: 'Antique Sage', hex: '#536655', bg: '#F5F6F2', bg2: '#E1E9E2', ink: '#263027' },
      { id: 'mocha', name: 'Warm Mocha', hex: '#5C4332', bg: '#F8F4EF', bg2: '#EDE0D2', ink: '#2F221A' },
      { id: 'ruby', name: 'Burgundy', hex: '#562430', bg: '#FAF4F4', bg2: '#F0DFE3', ink: '#32181E' },
    ],
  },
  {
    id: 'paper',
    name: 'Paper Minimal',
    tier: 'Basic',
    mode: 'light',
    palettes: [
      { id: 'alabaster', name: 'Alabaster Mono', hex: '#141414', bg: '#FFFFFF', bg2: '#ECEAE5', ink: '#141414' },
      { id: 'inkblue', name: 'Cobalt Print', hex: '#1E4B85', bg: '#FAFBFC', bg2: '#E0EAF6', ink: '#162840' },
      { id: 'graphite', name: 'Warm Graphite', hex: '#3A3E44', bg: '#F9F9F8', bg2: '#E7E8EA', ink: '#26292E' },
      { id: 'vermilion', name: 'Kyoto Seal', hex: '#A63A2E', bg: '#FCFAF8', bg2: '#F6E5E2', ink: '#2B1B18' },
      { id: 'pine', name: 'Pine Litho', hex: '#214C3D', bg: '#F9FAF8', bg2: '#E0EFE8', ink: '#193027' },
    ],
  },
  {
    id: 'botanical',
    name: 'Botanical Editorial',
    tier: 'Premium',
    mode: 'light',
    palettes: [
      { id: 'sage', name: 'Sage Leaf', hex: '#4F6E52', bg: '#F6F8F3', bg2: '#E1ECDF', ink: '#253326' },
      { id: 'terracotta', name: 'Terracotta', hex: '#A85032', bg: '#FBF5F1', bg2: '#F3DFD3', ink: '#3D2218' },
      { id: 'blush', name: 'Dusty Blush', hex: '#A05069', bg: '#FBF5F7', bg2: '#F2DCE3', ink: '#3A1F28' },
      { id: 'olive', name: 'Deep Olive', hex: '#5E6831', bg: '#F7F8F1', bg2: '#E7ECD4', ink: '#2D311A' },
      { id: 'eucalyptus', name: 'Eucalyptus', hex: '#4E6D6E', bg: '#F3F7F7', bg2: '#DCEBEB', ink: '#1E3132' },
      { id: 'cinnamon', name: 'Cinnamon', hex: '#7A4B33', bg: '#F9F4F0', bg2: '#EEDCCF', ink: '#342016' },
    ],
  },
  {
    id: 'modern',
    name: 'Urban Modern',
    tier: 'Premium',
    mode: 'dark',
    palettes: [
      { id: 'amber', name: 'Champagne', hex: '#E2C289', bg: '#181511', bg2: '#090908', ink: '#FAF6EE' },
      { id: 'slate', name: 'Mist Slate', hex: '#C8D1DC', bg: '#131820', bg2: '#090B0E', ink: '#F3F6FA' },
      { id: 'indigo', name: 'Soft Indigo', hex: '#B5C0F0', bg: '#141726', bg2: '#090A12', ink: '#F4F6FD' },
      { id: 'rose', name: 'Dusty Rose', hex: '#E5B5C0', bg: '#1F1317', bg2: '#0D080A', ink: '#FCF4F6' },
      { id: 'ivory', name: 'Warm Ivory', hex: '#EFE8DB', bg: '#1B1915', bg2: '#0A0908', ink: '#FAF7F2' },
      { id: 'teal', name: 'Sea Glass', hex: '#A6D3CB', bg: '#0F1C1A', bg2: '#070C0B', ink: '#F1FAF8' },
      { id: 'burgundy', name: 'Velvet Wine', hex: '#D28A96', bg: '#211115', bg2: '#0C0708', ink: '#FDF5F6' },
    ],
  },
  {
    id: 'celestial',
    name: 'Celestial Pearl',
    tier: 'Premium',
    mode: 'light',
    palettes: [
      { id: 'pearl', name: 'Pearl Gold', hex: '#C9AE7C', bg: '#FCFBF8', bg2: '#F2EADE', ink: '#3A3224' },
      { id: 'moonlight', name: 'Moonlight Blue', hex: '#6F869D', bg: '#F7F9FC', bg2: '#DFE9F4', ink: '#23313E' },
      { id: 'blossom', name: 'Silk Blush', hex: '#BA8490', bg: '#FCF7F8', bg2: '#F4DFE5', ink: '#3E262B' },
      { id: 'lavender', name: 'Misty Lavender', hex: '#867BA2', bg: '#F9F7FC', bg2: '#E7E1F4', ink: '#2B253A' },
    ],
  },
  {
    id: 'coastal',
    name: 'Coastal Linen',
    tier: 'Premium',
    mode: 'light',
    palettes: [
      { id: 'aegean', name: 'Aegean Blue', hex: '#245675', bg: '#F6F9FB', bg2: '#D5E4EE', ink: '#142F40' },
      { id: 'seaglass', name: 'Sea Glass', hex: '#29635C', bg: '#F5FAF9', bg2: '#D3EAE7', ink: '#163632' },
      { id: 'sandstone', name: 'Sandstone', hex: '#735837', bg: '#FAF7F1', bg2: '#EDE0CD', ink: '#342617' },
      { id: 'driftwood', name: 'Driftwood Slate', hex: '#3C4E5D', bg: '#F6F8FA', bg2: '#DCE3EB', ink: '#1E2933' },
      { id: 'coral', name: 'Muted Coral', hex: '#8D463E', bg: '#FCF6F5', bg2: '#F4DBD7', ink: '#3B1D1A' },
    ],
  },
  {
    id: 'heritage',
    name: 'Heritage Minimalist',
    tier: 'Exclusive',
    mode: 'dark',
    palettes: [
      { id: 'teak', name: 'Jati & Emas', hex: '#B4762C', bg: '#2A1B10', bg2: '#130C07', ink: '#FAF1DF' },
      { id: 'ivory-gold', name: 'Gading Keraton', hex: '#D4A037', bg: '#332816', bg2: '#1B150B', ink: '#FCF6E6' },
      { id: 'indigo-batik', name: 'Indigo Batik', hex: '#5A76B8', bg: '#152038', bg2: '#0A0F1A', ink: '#F2F5FC' },
      { id: 'maroon', name: 'Soga Maroon', hex: '#9E3838', bg: '#2F1315', bg2: '#16090A', ink: '#FCF1F1' },
      { id: 'emerald-keraton', name: 'Hijau Keraton', hex: '#2F6E57', bg: '#122820', bg2: '#08130F', ink: '#EFFAF5' },
    ],
  },
  {
    id: 'velvet',
    name: 'Velvet Noir',
    tier: 'Exclusive',
    mode: 'dark',
    palettes: [
      { id: 'obsidian', name: 'Obsidian Gold', hex: '#C9A45C', bg: '#171512', bg2: '#070606', ink: '#FAF5EB' },
      { id: 'emerald', name: 'Velvet Emerald', hex: '#2A7A5E', bg: '#102B21', bg2: '#06140F', ink: '#F2FAF6' },
      { id: 'burgundy', name: 'Bordeaux Wine', hex: '#963A4E', bg: '#301119', bg2: '#15070B', ink: '#FDF3F5' },
      { id: 'plum', name: 'Midnight Plum', hex: '#7A4F8E', bg: '#26142F', bg2: '#100814', ink: '#F8F2FB' },
    ],
  },
  {
    id: 'deco',
    name: 'Deco Atelier',
    tier: 'Exclusive',
    mode: 'light',
    palettes: [
      { id: 'alabaster', name: 'Marble & Teal', hex: '#0D3B40', bg: '#F7F7F5', bg2: '#DAEAEA', ink: '#0E2C30' },
      { id: 'claret', name: 'Cartier Claret', hex: '#5E1E2C', bg: '#F8F6F4', bg2: '#F1DFE3', ink: '#3B121B' },
      { id: 'bronze', name: 'Bronze Marquetry', hex: '#522F1C', bg: '#F8F5F0', bg2: '#EDE0D2', ink: '#331D11' },
      { id: 'tuxedo', name: 'Tuxedo Ivory', hex: '#131315', bg: '#F8F7F4', bg2: '#E4E4E1', ink: '#131315' },
    ],
  },
];

export const FONT_SERIF = '"Playfair Display", Georgia, serif';
export const FONT_SANS = '"Montserrat", system-ui, -apple-system, sans-serif';

export function clamp01(t) {
  return Math.max(0, Math.min(1, t));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function segmentProgress(time, start, end) {
  if (end <= start) return time >= end ? 1 : 0;
  return clamp01((time - start) / (end - start));
}

export function easeOutCubic(t) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeInOutQuart(t) {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

export function easeOutExpo(t) {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

export function easeOutBack(t) {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function hexToRgb(hex) {
  const clean = String(hex || '#000000').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

export function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function lerpHex(hexA, hexB, t) {
  const k = clamp01(t);
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(lerp(a.r, b.r, k));
  const g = Math.round(lerp(a.g, b.g, k));
  const bl = Math.round(lerp(a.b, b.b, k));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${bl.toString(16).padStart(2, '0')}`;
}

export function blendPalette(palA, palB, t) {
  const k = clamp01(t);
  return {
    id: k < 0.5 ? palA.id : palB.id,
    name: k < 0.5 ? palA.name : palB.name,
    hex: lerpHex(palA.hex, palB.hex, k),
    bg: lerpHex(palA.bg, palB.bg, k),
    bg2: lerpHex(palA.bg2, palB.bg2, k),
    ink: lerpHex(palA.ink, palB.ink, k),
  };
}

// Morph between two full ASSET_THEMES (only hex colors morph; rgba falls back smoothly)
export function blendAssetThemes(themeA, themeB, t) {
  const k = clamp01(t);
  if (k <= 0.001) return themeA;
  if (k >= 0.999) return themeB;
  const inkHex = lerpHex(themeA.ink, themeB.ink, k);
  const accentHex = lerpHex(themeA.accent, themeB.accent, k);
  return {
    ...themeA,
    isDark: k < 0.5 ? themeA.isDark : themeB.isDark,
    bgTop: lerpHex(themeA.bgTop, themeB.bgTop, k),
    bgMid: lerpHex(themeA.bgMid, themeB.bgMid, k),
    bgBottom: lerpHex(themeA.bgBottom, themeB.bgBottom, k),
    glow: k < 0.5 ? themeA.glow : themeB.glow,
    border: rgba(accentHex, 0.24),
    ink: inkHex,
    inkMuted: lerpHex(themeA.inkMuted, themeB.inkMuted, k),
    accent: accentHex,
    accentAlt: lerpHex(themeA.accentAlt || themeA.accent, themeB.accentAlt || themeB.accent, k),
  };
}

export function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function drawFluxEmblem(ctx, cx, cy, size, options = {}) {
  const {
    dark = true,
    strokeColor = dark ? BRAND_COLORS.gold : '#1D3B2E',
    brightColor = dark ? BRAND_COLORS.goldBright : '#8C6A2E',
    fillColor = dark ? BRAND_COLORS.obsidian : '#FAF7F1',
    drawFrame = true,
    flapOpen = 0,
    crestScale = 1,
    alpha = 1,
  } = options;

  const openT = clamp01(flapOpen);
  const s = size / 48;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(s, s);

  if (drawFrame) {
    drawRoundedRectPath(ctx, 2.2, 2.2, 43.6, 43.6, 11);
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.globalAlpha *= 0.85;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.globalAlpha = alpha;
  }

  // When envelope opens (`openT > 0`), back triangle + rising invitation card appear behind front pocket
  if (openT > 0.02) {
    const apexY = lerp(29.4, 9.8, openT);
    // Open back flap fill + outline
    ctx.beginPath();
    ctx.moveTo(11.2, 20.1);
    ctx.lineTo(24, apexY);
    ctx.lineTo(36.8, 20.1);
    ctx.closePath();
    ctx.fillStyle = rgba(brightColor, 0.12 * openT);
    ctx.fill();
    ctx.strokeStyle = brightColor;
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Inner invitation sheet rising smoothly out of the envelope pocket
    const cardLift = lerp(0, 7.6, easeOutCubic(openT));
    const cardTop = 19.6 - cardLift;
    const cardBottom = 35.5 - cardLift * 0.45;
    ctx.save();
    // Clip above envelope top edge & inside card pocket so bottom cleanly tucks into envelope
    ctx.beginPath();
    ctx.rect(12, 8, 24, 12.2);
    ctx.clip();
    drawRoundedRectPath(ctx, 13.4, cardTop, 21.2, cardBottom - cardTop, 1.6);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = brightColor;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    // Tiny invitation lines on emerging card
    ctx.strokeStyle = rgba(strokeColor, 0.55);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(18, cardTop + 3.4);
    ctx.lineTo(30, cardTop + 3.4);
    ctx.moveTo(20, cardTop + 5.9);
    ctx.lineTo(28, cardTop + 5.9);
    ctx.stroke();
    ctx.restore();
  }

  // 4-point celestial crest: gracefully elevates & rotates above open flap so it is NEVER covered!
  if (crestScale > 0.02) {
    const crestY = lerp(13, 3.2, openT);
    const crestRot = lerp(0, Math.PI / 4, easeInOutCubic(openT));
    const crestZoom = crestScale * lerp(1, 1.24, openT);

    ctx.save();
    ctx.translate(24, crestY);
    ctx.rotate(crestRot);
    ctx.scale(crestZoom, crestZoom);

    // Subtle radiant halo ring behind the elevated star when open
    if (openT > 0.1) {
      ctx.beginPath();
      ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(brightColor, 0.35 * openT);
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(1, -1);
    ctx.lineTo(3.5, 0);
    ctx.lineTo(1, 1);
    ctx.lineTo(0, 3.5);
    ctx.lineTo(-1, 1);
    ctx.lineTo(-3.5, 0);
    ctx.lineTo(-1, -1);
    ctx.closePath();
    ctx.fillStyle = brightColor;
    ctx.fill();
    ctx.restore();
  }

  // Envelope front body
  drawRoundedRectPath(ctx, 10.5, 19, 27, 18.5, 2.6);
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.65;
  ctx.stroke();

  // Lower diagonal folds
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.globalAlpha *= 0.55;
  ctx.lineWidth = 1.15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(11.6, 36.6);
  ctx.lineTo(20.2, 28.4);
  ctx.moveTo(36.4, 36.6);
  ctx.lineTo(27.8, 28.4);
  ctx.stroke();
  ctx.restore();

  // Closed V-flap line fades down nicely into the open crease as flap lifts
  const frontVAlpha = 1 - openT;
  if (frontVAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha *= frontVAlpha;
    ctx.beginPath();
    ctx.moveTo(11.2, 20.1);
    ctx.lineTo(24, 29.4);
    ctx.lineTo(36.8, 20.1);
    ctx.strokeStyle = brightColor;
    ctx.lineWidth = 1.65;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // Diamond wax seal stays centered on pocket & fades smoothly as letter opens
  const sealOpacity = clamp01(1 - openT * 1.15);
  if (sealOpacity > 0.02) {
    const sealScale = lerp(1, 0.72, openT);
    ctx.save();
    ctx.globalAlpha *= sealOpacity;
    ctx.translate(24, 29.2);
    ctx.scale(sealScale, sealScale);
    ctx.beginPath();
    ctx.moveTo(0, -4.1);
    ctx.lineTo(4.1, 0);
    ctx.lineTo(0, 4.1);
    ctx.lineTo(-4.1, 0);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = brightColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 1.45, 0, Math.PI * 2);
    ctx.fillStyle = brightColor;
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

export function drawThemedBackground(ctx, w, h, theme, accentX = 0.5, accentY = 0.28) {
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, theme.bgTop);
  base.addColorStop(0.55, theme.bgMid);
  base.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(
    w * accentX,
    h * accentY,
    0,
    w * accentX,
    h * accentY,
    Math.max(w, h) * 0.62
  );
  glow.addColorStop(0, theme.glow);
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
}

export function drawThemedBorder(ctx, w, h, theme, inset = 40) {
  ctx.save();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  drawRoundedRectPath(ctx, inset, inset, w - inset * 2, h - inset * 2, 22);
  ctx.stroke();

  if (!theme.isDark) {
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    drawRoundedRectPath(ctx, inset + 10, inset + 10, w - (inset + 10) * 2, h - (inset + 10) * 2, 16);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.85;
  ctx.fillStyle = theme.accent;
  const corners = [
    [inset, inset + 36],
    [w - inset, inset + 36],
    [inset, h - inset - 36],
    [w - inset, h - inset - 36],
  ];
  corners.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x, y - 5);
    ctx.lineTo(x + 5, y);
    ctx.lineTo(x, y + 5);
    ctx.lineTo(x - 5, y);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

export function drawHairlineDivider(ctx, cx, y, halfWidth, color = '#D4AF37', alpha = 0.55) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const grad = ctx.createLinearGradient(cx - halfWidth, y, cx + halfWidth, y);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(0.5, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - halfWidth, y);
  ctx.lineTo(cx + halfWidth, y);
  ctx.stroke();
  ctx.restore();
}

// Bespoke architectural miniature wedding card representing each real theme
export function drawThemeMiniature(ctx, x, y, w, h, themeId, pal) {
  ctx.save();
  drawRoundedRectPath(ctx, x, y, w, h, 18);
  ctx.clip();

  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, pal.bg);
  grad.addColorStop(1, pal.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  const cx = x + w / 2;

  if (themeId === 'luxury') {
    const glow = ctx.createRadialGradient(cx, y + h * 0.35, 0, cx, y + h * 0.35, w * 0.72);
    glow.addColorStop(0, rgba(pal.hex, 0.32));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = rgba(pal.hex, 0.72);
    ctx.lineWidth = 1.8;
    drawRoundedRectPath(ctx, x + 12, y + 12, w - 24, h - 24, w * 0.42);
    ctx.stroke();
  } else if (themeId === 'classic') {
    ctx.strokeStyle = rgba(pal.hex, 0.65);
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);
    ctx.strokeStyle = rgba(pal.hex, 0.35);
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 16, y + 16, w - 32, h - 32);
    ctx.fillStyle = pal.hex;
    ctx.fillRect(x + 16, y + 16, w - 32, 12);
  } else if (themeId === 'paper') {
    ctx.fillStyle = pal.hex;
    ctx.fillRect(x, y, w, 28);
    ctx.strokeStyle = rgba(pal.hex, 0.38);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 42);
    ctx.lineTo(x + w - 12, y + 42);
    ctx.moveTo(x + 12, y + h - 40);
    ctx.lineTo(x + w - 12, y + h - 40);
    ctx.moveTo(x + w * 0.68, y + h - 40);
    ctx.lineTo(x + w * 0.68, y + h - 10);
    ctx.stroke();
    ctx.fillStyle = rgba(pal.hex, 0.16);
    ctx.fillRect(x + w * 0.68 + 1, y + h - 39, w * 0.32 - 10, 29);
  } else if (themeId === 'botanical') {
    const wash = ctx.createRadialGradient(x + w * 0.15, y + h * 0.12, 0, x + w * 0.15, y + h * 0.12, w * 0.68);
    wash.addColorStop(0, rgba(pal.hex, 0.32));
    wash.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = wash;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = rgba(pal.hex, 0.45);
    ctx.beginPath();
    ctx.ellipse(x + 22, y + 26, 24, 9.5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + w - 22, y + h - 24, 24, 9.5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rgba(pal.hex, 0.48);
    ctx.lineWidth = 1.4;
    drawRoundedRectPath(ctx, x + 16, y + 16, w - 32, h - 32, 42);
    ctx.stroke();
  } else if (themeId === 'modern') {
    ctx.fillStyle = pal.hex;
    ctx.fillRect(x, y, 10, h);
    ctx.strokeStyle = rgba(pal.hex, 0.45);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 28);
    ctx.lineTo(x + w - 16, y + 28);
    ctx.moveTo(x + 24, y + h - 28);
    ctx.lineTo(x + w - 16, y + h - 28);
    ctx.stroke();
  } else if (themeId === 'celestial') {
    const halo = ctx.createRadialGradient(cx, y + h * 0.28, 0, cx, y + h * 0.28, w * 0.68);
    halo.addColorStop(0, rgba(pal.hex, 0.38));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = rgba(pal.hex, 0.65);
    ctx.lineWidth = 1.6;
    drawRoundedRectPath(ctx, x + 18, y + 18, w - 36, h - 36, w * 0.4);
    ctx.stroke();
  } else if (themeId === 'coastal') {
    ctx.fillStyle = pal.hex;
    ctx.beginPath();
    ctx.moveTo(x, y + h - 56);
    ctx.bezierCurveTo(x + w * 0.32, y + h - 78, x + w * 0.68, y + h - 34, x + w, y + h - 58);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = rgba(pal.hex, 0.5);
    ctx.lineWidth = 1.5;
    drawRoundedRectPath(ctx, x + 18, y + 14, w - 36, h - 76, 50);
    ctx.stroke();
  } else if (themeId === 'heritage') {
    ctx.strokeStyle = rgba(pal.hex, 0.72);
    ctx.lineWidth = 1.7;
    ctx.strokeRect(x + 12, y + 12, w - 24, h - 24);
    ctx.fillStyle = rgba(pal.hex, 0.42);
    for (let gx = 0; gx < 3; gx++) {
      for (let gy = 0; gy < 2; gy++) {
        const px = x + 28 + gx * ((w - 56) / 2);
        const py = gy === 0 ? y + 26 : y + h - 26;
        ctx.beginPath();
        ctx.moveTo(px, py - 6.5);
        ctx.lineTo(px + 6.5, py);
        ctx.lineTo(px, py + 6.5);
        ctx.lineTo(px - 6.5, py);
        ctx.closePath();
        ctx.fill();
      }
    }
  } else if (themeId === 'velvet') {
    const vig = ctx.createRadialGradient(cx, y + h * 0.45, 0, cx, y + h * 0.45, w * 0.75);
    vig.addColorStop(0, rgba(pal.hex, 0.34));
    vig.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = vig;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = pal.hex;
    ctx.lineWidth = 1.9;
    drawRoundedRectPath(ctx, x + 16, y + 16, w - 32, h - 32, w * 0.45);
    ctx.stroke();
    ctx.fillStyle = pal.hex;
    ctx.beginPath();
    ctx.arc(cx, y + 24, 3.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = pal.hex;
    ctx.lineWidth = 3;
    const cut = 22;
    ctx.beginPath();
    ctx.moveTo(x + 12 + cut, y + 12);
    ctx.lineTo(x + w - 12 - cut, y + 12);
    ctx.lineTo(x + w - 12, y + 12 + cut);
    ctx.lineTo(x + w - 12, y + h - 12 - cut);
    ctx.lineTo(x + w - 12 - cut, y + h - 12);
    ctx.lineTo(x + 12 + cut, y + h - 12);
    ctx.lineTo(x + 12, y + h - 12 - cut);
    ctx.lineTo(x + 12, y + 12 + cut);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = pal.hex;
    ctx.fillRect(x + 30, y + 22, w - 60, 8.5);
    ctx.fillRect(x + 30, y + h - 30.5, w - 60, 8.5);
  }

  // Scaled crisp typography matching miniature size
  const scaleF = Math.max(0.85, Math.min(1.45, w / 166));
  const kickerY = themeId === 'paper' ? y + 58 : y + h * 0.30;
  ctx.textAlign = 'center';
  ctx.fillStyle = themeId === 'paper' ? pal.hex : rgba(pal.ink, 0.75);
  ctx.font = `600 ${Math.round(9.5 * scaleF)}px ${FONT_SANS}`;
  ctx.fillText('UNDANGAN', cx, kickerY);

  ctx.fillStyle = pal.ink;
  ctx.font = `italic 600 ${Math.round(27 * scaleF)}px ${FONT_SERIF}`;
  ctx.fillText('Nadia', cx, y + h * 0.46);

  ctx.fillStyle = pal.hex;
  ctx.font = `500 ${Math.round(14.5 * scaleF)}px ${FONT_SERIF}`;
  ctx.fillText('&', cx, y + h * 0.56);

  ctx.fillStyle = pal.ink;
  ctx.font = `italic 600 ${Math.round(27 * scaleF)}px ${FONT_SERIF}`;
  ctx.fillText('Arif', cx, y + h * 0.68);

  const dateY = themeId === 'coastal' ? y + h - 22 : y + h * 0.82;
  ctx.fillStyle = themeId === 'coastal' ? '#FFFFFF' : rgba(pal.ink, 0.72);
  ctx.font = `600 ${Math.round(9 * scaleF)}px ${FONT_SANS}`;
  ctx.fillText('18 · 07 · 2027', cx, dateY);

  ctx.restore();

  ctx.save();
  drawRoundedRectPath(ctx, x, y, w, h, 18);
  ctx.strokeStyle = rgba(pal.hex, 0.48);
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();
}

export function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function ensureBrandFonts() {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.allSettled([
      document.fonts.load('600 64px "Playfair Display"'),
      document.fonts.load('italic 600 64px "Playfair Display"'),
      document.fonts.load('500 32px "Montserrat"'),
      document.fonts.load('700 32px "Montserrat"'),
    ]);
    await document.fonts.ready;
  } catch {
    // Fallback fonts still render cleanly
  }
}

export function triggerDownloadUrl(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
