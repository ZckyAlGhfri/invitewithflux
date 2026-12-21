// Central Single Source of Truth for Tiers, Themes, Colors, and Music

export const TIER_ORDER = ['basic', 'premium', 'exclusive'];

export const TIER_CONFIG = {
  basic: {
    id: 'basic',
    name: 'Basic',
    tagline: 'Simple & Elegan',
    price: 49000,
    originalPrice: 79000,
    durationDays: 90,
    durationLabel: 'Aktif 3 bulan',
    maxGallery: 2,
    maxBankAccounts: 1,
    maxLoveStory: 0,
    maxHouseRules: 0,
    allowDigitalGift: true,
    allowQris: false,
    allowPhysicalGift: false,
    allowVideoPrewedding: false,
    allowGuestbookDashboard: false,
    allowGuestPersonalization: true,
    allowOgGuestName: false,
    allowMagicEdit: false,
    allowCsvExport: false,
    allowPdfExport: false,
    allowLoveStory: false,
    allowHouseRules: false,
    allowSaveCalendar: false,
    allowCustomSlug: false,
    allowAdminSetup: false,
    features: [
      { label: 'Aktif 3 bulan', included: true },
      { label: '2 Tema (Luxury Dark & Royal Classic)', included: true },
      { label: '2 Foto Galeri & 1 Rekening Kado Digital', included: true },
      { label: 'Musik, Countdown & Google Maps', included: true },
      { label: 'Sapa Nama Tamu Dasar (WA Helper)', included: true },
      { label: 'Ucapan Penutup (Terima Kasih)', included: true },
      { label: 'Magic Edit, Dashboard RSVP & QRIS', included: false },
      { label: 'Love Story, Tata Tertib & Video', included: false },
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    tagline: 'Lengkap & Interaktif',
    price: 84000,
    originalPrice: 149000,
    durationDays: 180,
    durationLabel: 'Aktif 6 bulan',
    recommended: true,
    maxGallery: 6,
    maxBankAccounts: 5,
    maxLoveStory: 3,
    maxHouseRules: 4,
    allowDigitalGift: true,
    allowQris: true,
    allowPhysicalGift: false,
    allowVideoPrewedding: false,
    allowGuestbookDashboard: true,
    allowGuestPersonalization: true,
    allowOgGuestName: true,
    allowMagicEdit: true,
    allowCsvExport: true,
    allowPdfExport: false,
    allowLoveStory: true,
    allowHouseRules: true,
    allowSaveCalendar: true,
    allowCustomSlug: false,
    allowAdminSetup: false,
    features: [
      { label: 'Aktif 6 bulan', included: true },
      { label: '4 Tema (Luxury, Classic, Botanical, Modern)', included: true },
      { label: '6 Foto Galeri & Multi-Rekening + QRIS', included: true },
      { label: 'Love Story (maks 3) & Tata Tertib (maks 4)', included: true },
      { label: 'Save to Calendar & Preview WA Personal', included: true },
      { label: 'Dashboard RSVP, CSV & Magic Edit 24/7', included: true },
      { label: 'Video YouTube, Ekspor PDF & Custom Slug', included: false },
    ],
  },
  exclusive: {
    id: 'exclusive',
    name: 'Exclusive',
    tagline: 'Terima Beres',
    price: 139000,
    originalPrice: 249000,
    durationDays: 365,
    durationLabel: 'Aktif 1 tahun',
    maxGallery: 12,
    maxBankAccounts: 10,
    maxLoveStory: 99,
    maxHouseRules: 99,
    allowDigitalGift: true,
    allowQris: true,
    allowPhysicalGift: true,
    allowVideoPrewedding: true,
    allowGuestbookDashboard: true,
    allowGuestPersonalization: true,
    allowOgGuestName: true,
    allowMagicEdit: true,
    allowCsvExport: true,
    allowPdfExport: true,
    allowLoveStory: true,
    allowHouseRules: true,
    allowSaveCalendar: true,
    allowCustomSlug: true,
    allowAdminSetup: true,
    features: [
      { label: 'Aktif 1 tahun', included: true },
      { label: 'Semua 5 Tema (+Heritage Signature)', included: true },
      { label: '12 Foto Galeri & Video Pre-Wedding YouTube', included: true },
      { label: 'Love Story & Tata Tertib Tanpa Batas', included: true },
      { label: 'Multi-Rekening, QRIS & Alamat Kado Fisik', included: true },
      { label: 'Ekspor PDF Resmi & Preview WA Personal', included: true },
      { label: 'Slug Kustom & Bantuan Input Admin', included: true },
    ],
  },
};

export const GREETING_PRESETS = [
  {
    id: 'universal',
    label: 'Universal (Netral)',
    kicker: 'Undangan Pernikahan',
    greeting: 'Dengan Penuh Kebahagiaan',
    closingDefault:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk perjalanan baru kami.',
  },
  {
    id: 'islami',
    label: 'Islami',
    kicker: 'Walimatul Ursy · Undangan Pernikahan',
    greeting: "Assalamu'alaikum Wr. Wb.",
    closingDefault:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Wassalamu’alaikum Warahmatullahi Wabarakatuh.',
  },
  {
    id: 'kristiani',
    label: 'Kristiani',
    kicker: 'Pemberkatan & Resepsi Pernikahan',
    greeting: 'Salam Sejahtera dalam Kasih',
    closingDefault:
      'Merupakan suatu sukacita dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Tuhan memberkati.',
  },
  {
    id: 'hindu',
    label: 'Hindu',
    kicker: 'Pawiwahan · Undangan Pernikahan',
    greeting: 'Om Swastyastu',
    closingDefault:
      'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih. Om Shanti, Shanti, Shanti Om.',
  },
  {
    id: 'buddha',
    label: 'Buddha',
    kicker: 'Undangan Pernikahan',
    greeting: 'Namo Buddhaya',
    closingDefault:
      'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih. Semoga semua makhluk berbahagia.',
  },
  {
    id: 'adat',
    label: 'Adat / Tradisional',
    kicker: 'Pawiwahan & Resepsi Pernikahan',
    greeting: 'Salam Hangat & Hormat Kami',
    closingDefault:
      'Atas kehadiran dan doa restu dari seluruh keluarga serta kerabat, kami haturkan terima kasih yang sebesar-besarnya.',
  },
];

export function getGreetingPreset(id) {
  return GREETING_PRESETS.find((p) => p.id === id) || GREETING_PRESETS[0];
}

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
    minTier: 'basic',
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
    minTier: 'premium',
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

export function mergeThemeSettings(dbSettings = []) {
  const map = new Map();
  if (Array.isArray(dbSettings)) {
    dbSettings.forEach((row) => {
      if (row && row.theme_id) {
        map.set(row.theme_id, row);
      }
    });
  }

  return THEME_CATALOG.map((theme) => {
    const override = map.get(theme.id);
    const validMinTier =
      override?.min_tier && TIER_ORDER.includes(override.min_tier)
        ? override.min_tier
        : theme.minTier;
    const isActive = override ? override.is_active !== false : true;
    const desc =
      override?.custom_description && String(override.custom_description).trim()
        ? override.custom_description
        : theme.desc;

    return {
      ...theme,
      minTier: validMinTier,
      isActive,
      desc,
    };
  });
}

export function getEffectiveMinTier(themeId, dbSettings = []) {
  const merged = mergeThemeSettings(dbSettings);
  const found = merged.find((t) => t.id === themeId);
  return found ? found.minTier : 'basic';
}

export function canUseTheme(tier, themeId, dbSettings = null) {
  if (dbSettings && Array.isArray(dbSettings) && dbSettings.length > 0) {
    const merged = mergeThemeSettings(dbSettings);
    const theme = merged.find((t) => t.id === themeId);
    if (!theme || !theme.isActive) return false;
    return getTierRank(tier) >= getTierRank(theme.minTier);
  }
  const theme = THEME_CATALOG.find((t) => t.id === themeId);
  if (!theme) return false;
  return getTierRank(tier) >= getTierRank(theme.minTier);
}

export function getAllowedThemesForTier(tier, dbSettings = null) {
  const list = dbSettings ? mergeThemeSettings(dbSettings) : THEME_CATALOG;
  return list.filter((t) => (t.isActive ?? true) && getTierRank(tier) >= getTierRank(t.minTier));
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
