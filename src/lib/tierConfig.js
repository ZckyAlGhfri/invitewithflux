// Central Single Source of Truth for Tiers, Themes, Colors, and Music

export const TIER_ORDER = ['basic', 'premium', 'exclusive'];

export const TIER_CONFIG = {
  basic: {
    id: 'basic',
    name: 'Basic',
    tagline: 'Simple & Elegan',
    price: 69000,
    originalPrice: 99000,
    durationDays: 90,
    durationLabel: 'Aktif 3 bulan',
    maxGallery: 0,
    maxLoveStory: 0,
    maxHouseRules: 0,
    allowDigitalGift: false,
    allowPhysicalGift: false,
    allowVideoPrewedding: false,
    allowGuestbookDashboard: false,
    allowGuestPersonalization: false,
    allowCsvExport: false,
    allowPdfExport: false,
    allowLoveStory: false,
    allowHouseRules: false,
    allowSaveCalendar: false,
    features: [
      { label: 'Aktif 3 bulan', included: true },
      { label: '1 Tema (Luxury Dark)', included: true },
      { label: 'Musik background & Countdown', included: true },
      { label: 'Google Maps navigasi', included: true },
      { label: 'Galeri foto & Kado digital', included: false },
      { label: 'Dashboard RSVP & Sapa tamu', included: false },
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    tagline: 'Lengkap & Interaktif',
    price: 129000,
    originalPrice: 199000,
    durationDays: 180,
    durationLabel: 'Aktif 6 bulan',
    recommended: true,
    maxGallery: 5,
    maxLoveStory: 3,
    maxHouseRules: 4,
    allowDigitalGift: true,
    allowPhysicalGift: false,
    allowVideoPrewedding: false,
    allowGuestbookDashboard: true,
    allowGuestPersonalization: true,
    allowCsvExport: true,
    allowPdfExport: false,
    allowLoveStory: true,
    allowHouseRules: true,
    allowSaveCalendar: true,
    features: [
      { label: 'Aktif 6 bulan', included: true },
      { label: '3 Tema (Luxury, Classic, Botanical)', included: true },
      { label: 'Galeri Foto (maks 5)', included: true },
      { label: 'Love Story (maks 3) & Tata Tertib (4)', included: true },
      { label: 'Dashboard RSVP, CSV & Sapa Tamu', included: true },
      { label: 'Kado Digital & Edit Mandiri 24/7', included: true },
      { label: 'Video Pre-Wedding & Ekspor PDF', included: false },
    ],
  },
  exclusive: {
    id: 'exclusive',
    name: 'Exclusive',
    tagline: 'Fasilitas Lengkap',
    price: 199000,
    originalPrice: 349000,
    durationDays: 365,
    durationLabel: 'Aktif 1 tahun',
    maxGallery: 10,
    maxLoveStory: 99,
    maxHouseRules: 99,
    allowDigitalGift: true,
    allowPhysicalGift: true,
    allowVideoPrewedding: true,
    allowGuestbookDashboard: true,
    allowGuestPersonalization: true,
    allowCsvExport: true,
    allowPdfExport: true,
    allowLoveStory: true,
    allowHouseRules: true,
    allowSaveCalendar: true,
    features: [
      { label: 'Aktif 1 tahun', included: true },
      { label: 'Semua 5 Tema (+Modern & Heritage)', included: true },
      { label: 'Galeri Foto (maks 10) & Video YouTube', included: true },
      { label: 'Love Story & Tata Tertib Tanpa Batas', included: true },
      { label: 'Alamat Kado Fisik & Kado Digital', included: true },
      { label: 'Export Data Tamu PDF Resmi', included: true },
    ],
  },
};

export const THEME_CATALOG = [
  {
    id: 'luxury',
    name: 'Luxury Dark',
    minTier: 'basic',
    demoSlug: '/demo-luxury',
    preview: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800',
    desc: 'Nuansa gelap elegan dengan aksen logam mulia untuk resepsi malam yang mewah.',
    features: ['Dark Mode', 'Gold / Silver / Rose Gold', 'Smooth Fade'],
    colors: [
      { id: 'gold', name: 'Gold', swatch: 'bg-amber-400' },
      { id: 'silver', name: 'Silver', swatch: 'bg-slate-300' },
      { id: 'rose-gold', name: 'Rose Gold', swatch: 'bg-rose-400' },
    ],
  },
  {
    id: 'classic',
    name: 'Royal Classic',
    minTier: 'premium',
    demoSlug: '/demo-classic',
    preview: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800',
    desc: 'Terang, formal, dan berwibawa dengan tekstur kertas halus dan bingkai klasik.',
    features: ['Ivory Paper', 'Classic Arch', 'Serif Typography'],
    colors: [
      { id: 'emerald', name: 'Emerald', swatch: 'bg-emerald-600' },
      { id: 'sapphire', name: 'Sapphire', swatch: 'bg-blue-800' },
      { id: 'ruby', name: 'Ruby', swatch: 'bg-rose-800' },
      { id: 'gold', name: 'Gold', swatch: 'bg-amber-500' },
      { id: 'monochrome', name: 'Monochrome', swatch: 'bg-stone-500' },
    ],
  },
  {
    id: 'botanical',
    name: 'Botanical Editorial',
    minTier: 'premium',
    demoSlug: '/demo-botanical',
    preview: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800',
    desc: 'Estetika taman organik yang bersih, hangat, dengan ilustrasi dedaunan dan tata letak editorial.',
    features: ['Garden Organic', 'Editorial Layout', 'Soft Earth Tones'],
    colors: [
      { id: 'sage', name: 'Sage Leaf', swatch: 'bg-emerald-700' },
      { id: 'terracotta', name: 'Terracotta', swatch: 'bg-orange-700' },
      { id: 'blush', name: 'Dusty Blush', swatch: 'bg-rose-500' },
      { id: 'olive', name: 'Deep Olive', swatch: 'bg-lime-800' },
    ],
  },
  {
    id: 'modern',
    name: 'Urban Modern',
    minTier: 'exclusive',
    demoSlug: '/demo-modern',
    preview: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800',
    desc: 'Bold, minimalis, dan kontras tinggi dengan tipografi besar bergaya majalah modern.',
    features: ['High Contrast', 'Giant Typography', 'Asymmetric Grid'],
    colors: [
      { id: 'slate', name: 'Slate', swatch: 'bg-slate-800' },
      { id: 'indigo', name: 'Indigo', swatch: 'bg-indigo-500' },
      { id: 'rose', name: 'Neon Rose', swatch: 'bg-rose-500' },
      { id: 'teal', name: 'Teal', swatch: 'bg-teal-400' },
      { id: 'amber', name: 'Amber', swatch: 'bg-amber-500' },
    ],
  },
  {
    id: 'heritage',
    name: 'Heritage Minimalist',
    minTier: 'exclusive',
    demoSlug: '/demo-heritage',
    preview: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800',
    desc: 'Perpaduan warisan nusantara dan minimalisme arsitektural dengan bingkai simetris yang sakral.',
    features: ['Sacred Symmetry', 'Architectural Frame', 'Warm Heritage'],
    colors: [
      { id: 'teak', name: 'Jati & Emas', swatch: 'bg-amber-800' },
      { id: 'ivory-gold', name: 'Gading Keraton', swatch: 'bg-amber-500' },
      { id: 'indigo-batik', name: 'Indigo Batik', swatch: 'bg-indigo-900' },
      { id: 'maroon', name: 'Soga Maroon', swatch: 'bg-red-900' },
    ],
  },
];

export const MUSIC_CATALOG = [
  { url: '/music/DieWithASmile.mp3', label: 'Die With A Smile - Lady Gaga & Bruno Mars' },
  { url: '/music/AThousandYears.mp3', label: 'A Thousand Years - Christina Perri' },
  { url: '/music/LaguPernikahanKita.mp3', label: 'Lagu Pernikahan Kita - Tiara Andini' },
  { url: '/music/TeruntukMia.mp3', label: 'Teruntuk Mia - Nuh' },
  { url: '/music/UntilIFoundYou.mp3', label: 'Until I Found You - Stephen Sanchez' },
  { url: '/music/chrisye-untukmu.mp3', label: 'Untukmu - Chrisye' },
  { url: '/music/RiskItAll.mp3', label: 'Risk It All - Bruno Mars' },
];

export function getTierConfig(tier) {
  return TIER_CONFIG[tier] || TIER_CONFIG.basic;
}

export function getTierRank(tier) {
  const idx = TIER_ORDER.indexOf(tier);
  return idx === -1 ? 0 : idx;
}

export function canUseTheme(tier, themeId) {
  const theme = THEME_CATALOG.find((t) => t.id === themeId);
  if (!theme) return false;
  return getTierRank(tier) >= getTierRank(theme.minTier);
}

export function getAllowedThemesForTier(tier) {
  return THEME_CATALOG.filter((t) => canUseTheme(tier, t.id));
}

export function getThemeById(themeId) {
  return THEME_CATALOG.find((t) => t.id === themeId) || THEME_CATALOG[0];
}

export function getDefaultColorForTheme(themeId) {
  const theme = getThemeById(themeId);
  return theme.colors[0]?.id || 'gold';
}

export function computeExpiryDate(tier, fromDate = new Date()) {
  const cfg = getTierConfig(tier);
  const dt = new Date(fromDate.getTime() + cfg.durationDays * 24 * 60 * 60 * 1000);
  return dt.toISOString();
}

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function isDateExpired(expiresAt) {
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() <= Date.now();
}

