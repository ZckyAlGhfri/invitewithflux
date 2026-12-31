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
      { label: '4 Tema (Luxury, Classic, Paper & Serambi Courtyard)', included: true },
      { label: 'Support Mode Tanpa Foto (Siluet Islami/Nusantara)', included: true },
      { label: '2 Foto Galeri & 1 Rekening Kado Digital', included: true },
      { label: 'Musik, Countdown & Google Maps', included: true },
      { label: 'Sapa Nama Tamu Dasar (WA Helper)', included: true },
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
      { label: '10 Tema (+Botanical, Modern, Celestial, Coastal, Nabawi & Pavilion)', included: true },
      { label: 'Pembuka Gerbang 3-Layer Parallax (Nabawi & Pavilion)', included: true },
      { label: '6 Foto Galeri & Multi-Rekening + QRIS', included: true },
      { label: 'Love Story (maks 3) & Tata Tertib (maks 4)', included: true },
      { label: 'Save to Calendar, RSVP CSV & Magic Edit 24/7', included: true },
      { label: 'Video, Tema Diorama 4-Layer & Ekspor PDF', included: false },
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
      { label: 'Semua 16 Tema (+Mahligai Nusantara, Dewata & Chateau)', included: true },
      { label: 'Diorama Scenic 4-Layer Sinematik + Parallax Hero', included: true },
      { label: '12 Foto Galeri & Video (YouTube, TikTok, Reels)', included: true },
      { label: 'Love Story & Tata Tertib Tanpa Batas', included: true },
      { label: 'Multi-Rekening, QRIS & Alamat Kado Fisik', included: true },
      { label: 'Ekspor PDF Resmi, Slug Kustom & Bantuan Admin', included: true },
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

export const QUOTE_PRESETS = [
  {
    id: 'qs-arrum',
    group: 'Berdasarkan Agama',
    label: 'Islami: QS. Ar-Rum: 21',
    heading: "Ayat Suci Al-Qur'an",
    text: `وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ\n\nDi antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir. (QS. Ar-Rum: 21)`,
  },
  {
    id: 'doa-nabi',
    group: 'Berdasarkan Agama',
    label: 'Islami: Doa Nabi Muhammad SAW',
    heading: 'Doa & Hadits',
    text: `بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ\n\nSemoga Allah memberkahimu di waktu bahagia dan memberkahimu di waktu susah, serta semoga Allah menghimpun kalian berdua dalam kebaikan. (HR. Abu Dawud, Tirmidzi, dan Ahmad).`,
  },
  {
    id: 'matius-19-6',
    group: 'Berdasarkan Agama',
    label: 'Kristiani: Matius 19:6',
    heading: 'Ayat Alkitab',
    text: 'Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia. (Matius 19:6)',
  },
  {
    id: 'kolose-3-14',
    group: 'Berdasarkan Agama',
    label: 'Kristiani: Kolose 3:14',
    heading: 'Ayat Alkitab',
    text: 'Dan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan. (Kolose 3:14)',
  },
  {
    id: 'memandang-bersama',
    group: 'Universal & Puitis',
    label: 'Puitis: Memandang Bersama',
    heading: 'Kutipan Umum',
    text: 'Cinta tidak berupa tatapan satu sama lain, tetapi memandang ke luar bersama ke arah yang sama. (Antoine de Saint-Exupéry)',
  },
  {
    id: 'dua-jiwa',
    group: 'Universal & Puitis',
    label: 'Puitis: Dua Jiwa Satu Detak',
    heading: 'Kutipan Umum',
    text: 'Dua jiwa namun satu pikiran, dua hati namun satu detak. (John Keats)',
  },
  {
    id: 'aku-memilihmu',
    group: 'Universal & Puitis',
    label: 'Puitis: Aku Memilihmu',
    heading: 'Kutipan Umum',
    text: 'Aku memilihmu. Dan aku akan memilihmu terus menerus, tanpa henti, tanpa ragu, dalam setiap detak jantungku.',
  },
];

export function inferQuotePresetHeading(quoteText) {
  if (!quoteText || typeof quoteText !== 'string') return 'Untaian Kata';
  const normalized = quoteText.trim();
  if (!normalized) return 'Untaian Kata';

  const exactPreset = QUOTE_PRESETS.find((p) => p.text.trim() === normalized);
  if (exactPreset) return exactPreset.heading;

  if (
    /وَمِنْ اٰيٰتِهٖٓ/.test(normalized) ||
    /\b(?:qs\.?|q\.s\.|surah|surat|al-qur['’]?an|ar-rum|an-nisa|az-zariyat|al-baqarah|al-furqan|an-nur)\b/i.test(normalized) ||
    /tanda-tanda\s+(?:kekuasaan|kebesaran)-nya\s+ialah\s+dia\s+menciptakan\s+pasangan/i.test(normalized)
  ) {
    return "Ayat Suci Al-Qur'an";
  }

  if (
    /بَارَكَ اللهُ لَكَ/.test(normalized) ||
    /\b(?:hr\.?|hadits|riwayat\s+(?:abu dawud|tirmidzi|ahmad|bukhari|muslim))\b/i.test(normalized)
  ) {
    return 'Doa & Hadits';
  }

  if (
    /\b(?:matius|kolose|korintus|kejadian|pengkhotbah|efesus|yohanes|mazmur|kidung\s+agung|amsal|roma|galatia|filipi|rut)\s+\d+:\d+/i.test(normalized)
  ) {
    return 'Ayat Alkitab';
  }

  if (
    /antoine de saint-exup[ée]ry|john keats|cinta tidak berupa tatapan satu sama lain|dua jiwa namun satu pikiran|aku memilihmu\. dan aku akan memilihmu/i.test(normalized)
  ) {
    return 'Kutipan Umum';
  }

  return 'Untaian Kata';
}

export function resolveQuoteHeading(data) {
  const customTitle =
    data && typeof data.quote_title === 'string' ? data.quote_title.trim() : '';
  if (customTitle) return customTitle;
  return inferQuotePresetHeading(data?.quotes);
}

export function getHeroCoupleTypography(namaWanita, namaPria, variant = 'standard') {
  const w = typeof namaWanita === 'string' ? namaWanita.trim() : '';
  const p = typeof namaPria === 'string' ? namaPria.trim() : '';
  const maxLen = Math.max(w.length, p.length);

  if (variant === 'wreath') {
    if (maxLen <= 10) {
      return {
        nameClass: 'text-3xl sm:text-[2.65rem] leading-[1.06]',
        ampClass: 'text-xl sm:text-2xl my-0.5',
      };
    }
    if (maxLen <= 16) {
      return {
        nameClass: 'text-2xl sm:text-4xl leading-[1.08]',
        ampClass: 'text-lg sm:text-2xl my-0.5',
      };
    }
    if (maxLen <= 23) {
      return {
        nameClass: 'text-xl sm:text-3xl leading-[1.1]',
        ampClass: 'text-base sm:text-xl my-0.5',
      };
    }
    return {
      nameClass: 'text-lg sm:text-2xl leading-[1.14]',
      ampClass: 'text-sm sm:text-lg my-0.5',
    };
  }

  if (variant === 'compact-stage') {
    if (maxLen <= 10) {
      return {
        nameClass: 'text-4xl sm:text-6xl leading-[1.05]',
        ampClass: 'text-2xl sm:text-4xl my-0.5',
      };
    }
    if (maxLen <= 16) {
      return {
        nameClass: 'text-3xl sm:text-5xl leading-[1.08]',
        ampClass: 'text-xl sm:text-3xl my-0.5',
      };
    }
    if (maxLen <= 23) {
      return {
        nameClass: 'text-2xl sm:text-4xl leading-[1.1]',
        ampClass: 'text-lg sm:text-2xl my-0.5',
      };
    }
    return {
      nameClass: 'text-xl sm:text-3xl leading-[1.14]',
      ampClass: 'text-base sm:text-xl my-0.5',
    };
  }

  if (maxLen <= 10) {
    return {
      nameClass: 'text-4xl sm:text-6xl md:text-7xl leading-[1.05]',
      ampClass: 'text-2xl sm:text-4xl md:text-5xl my-1',
    };
  }
  if (maxLen <= 16) {
    return {
      nameClass: 'text-3xl sm:text-5xl md:text-6xl leading-[1.08]',
      ampClass: 'text-xl sm:text-3xl md:text-4xl my-1',
    };
  }
  if (maxLen <= 23) {
    return {
      nameClass: 'text-2xl sm:text-4xl md:text-5xl leading-[1.1]',
      ampClass: 'text-lg sm:text-2xl md:text-3xl my-0.5',
    };
  }
  return {
    nameClass: 'text-xl sm:text-3xl md:text-4xl leading-[1.14]',
    ampClass: 'text-base sm:text-xl md:text-2xl my-0.5',
  };
}

export const THEME_CATALOG = [
  {
    id: 'luxury',
    name: 'Luxury Dark',
    minTier: 'basic',
    demoSlug: '/demo-luxury',
    preview: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800',
    desc: 'Nuansa obsidian gelap mewah yang menyatu dari awal hingga penutup dengan aksen logam mulia.',
    features: ['Full Dark Obsidian', 'Metallic Accents', 'Ambient Glow'],
    colors: [
      { id: 'gold', name: 'Gold', swatch: 'bg-amber-400' },
      { id: 'silver', name: 'Silver', swatch: 'bg-slate-300' },
      { id: 'champagne', name: 'Champagne', swatch: 'bg-[#E5CFA8]' },
      { id: 'rose-gold', name: 'Rose Gold', swatch: 'bg-rose-400', minTier: 'premium' },
      { id: 'emerald-noir', name: 'Emerald Noir', swatch: 'bg-emerald-500', minTier: 'exclusive' },
    ],
  },
  {
    id: 'classic',
    name: 'Royal Classic',
    minTier: 'basic',
    demoSlug: '/demo-classic',
    preview: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800',
    desc: 'Terang, teduh, dan berwibawa dengan tekstur kertas linen dan bingkai letterpress ganda.',
    features: ['Warm Ivory Linen', 'Double-Ruled Card', 'Calm Tones'],
    colors: [
      { id: 'emerald', name: 'Deep Forest', swatch: 'bg-[#1D3B2E]' },
      { id: 'sapphire', name: 'Royal Navy', swatch: 'bg-[#1D3252]' },
      { id: 'gold', name: 'Warm Gold', swatch: 'bg-[#8C6A2E]' },
      { id: 'monochrome', name: 'Charcoal', swatch: 'bg-[#262421]' },
      { id: 'sage', name: 'Antique Sage', swatch: 'bg-[#536655]', minTier: 'premium' },
      { id: 'mocha', name: 'Warm Mocha', swatch: 'bg-[#5C4332]', minTier: 'premium' },
      { id: 'ruby', name: 'Burgundy', swatch: 'bg-[#562430]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'paper',
    name: 'Paper Minimal',
    minTier: 'basic',
    demoSlug: '/demo-paper',
    preview: '/assets/images/themes/paper-minimal.jpg',
    desc: 'Broadsheet editorial ala majalah Kinfolk dengan tipografi asimetris, garis kisi tegas, dan pita kontras tinta.',
    features: ['Kinfolk Broadsheet', 'Asymmetric Grid', 'Ink Contrast'],
    colors: [
      { id: 'alabaster', name: 'Alabaster Mono', swatch: 'bg-[#141414]' },
      { id: 'inkblue', name: 'Cobalt Print', swatch: 'bg-[#1E4B85]' },
      { id: 'graphite', name: 'Warm Graphite', swatch: 'bg-[#3A3E44]' },
      { id: 'vermilion', name: 'Kyoto Seal', swatch: 'bg-[#A63A2E]', minTier: 'premium' },
      { id: 'pine', name: 'Pine Litho', swatch: 'bg-[#214C3D]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'botanical',
    name: 'Botanical Editorial',
    minTier: 'premium',
    demoSlug: '/demo-botanical',
    preview: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800',
    desc: 'Kartu mengambang bergaya stationery mewah dengan 4 ilustrasi cat air botani berbeda.',
    features: ['Watercolor Art', 'Floating Cards', 'Earth Tones'],
    colors: [
      { id: 'sage', name: 'Sage Leaf', swatch: 'bg-[#4F6E52]' },
      { id: 'terracotta', name: 'Terracotta', swatch: 'bg-[#A85032]' },
      { id: 'blush', name: 'Dusty Blush', swatch: 'bg-[#A05069]' },
      { id: 'olive', name: 'Deep Olive', swatch: 'bg-[#5E6831]' },
      { id: 'eucalyptus', name: 'Eucalyptus', swatch: 'bg-[#4E6D6E]', minTier: 'exclusive' },
      { id: 'cinnamon', name: 'Cinnamon', swatch: 'bg-[#7A4B33]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'modern',
    name: 'Urban Modern',
    minTier: 'premium',
    demoSlug: '/demo-modern',
    preview: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800',
    desc: 'Gaya majalah pernikahan Editorial Vogue dengan kontras tajam dan tipografi serif elegan.',
    features: ['Editorial Vogue', 'Full-Bleed Hero', 'Hairline Rules'],
    colors: [
      { id: 'amber', name: 'Champagne', swatch: 'bg-[#E2C289]' },
      { id: 'slate', name: 'Mist Slate', swatch: 'bg-[#C8D1DC]' },
      { id: 'indigo', name: 'Soft Indigo', swatch: 'bg-[#B5C0F0]' },
      { id: 'rose', name: 'Dusty Rose', swatch: 'bg-[#E5B5C0]' },
      { id: 'ivory', name: 'Warm Ivory', swatch: 'bg-[#EFE8DB]' },
      { id: 'teal', name: 'Sea Glass', swatch: 'bg-[#A6D3CB]', minTier: 'exclusive' },
      { id: 'burgundy', name: 'Velvet Wine', swatch: 'bg-[#D28A96]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'celestial',
    name: 'Celestial Pearl',
    minTier: 'premium',
    demoSlug: '/demo-celestial',
    preview: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800',
    desc: 'Nuansa mutiara bercahaya yang romantis, ringan, dan anggun dengan sapuan kabut cat air.',
    features: ['Pearlescent Wash', 'Arch Frames', 'Ethereal Light'],
    colors: [
      { id: 'pearl', name: 'Pearl Gold', swatch: 'bg-[#C9AE7C]' },
      { id: 'moonlight', name: 'Moonlight Blue', swatch: 'bg-[#6F869D]' },
      { id: 'blossom', name: 'Silk Blush', swatch: 'bg-[#BA8490]', minTier: 'exclusive' },
      { id: 'lavender', name: 'Misty Lavender', swatch: 'bg-[#867BA2]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'coastal',
    name: 'Coastal Linen',
    minTier: 'premium',
    demoSlug: '/demo-coastal',
    preview: '/assets/images/themes/coastal-linen.jpg',
    desc: 'Kanvas penuh pesisir Mediterania yang mengalir mulus lewat lapisan ombak, pasir hangat, dan malam laut tenang.',
    features: ['Full-Bleed Waves', 'Twilight Ocean Band', 'Open Arch'],
    colors: [
      { id: 'aegean', name: 'Aegean Blue', swatch: 'bg-[#245675]' },
      { id: 'seaglass', name: 'Sea Glass', swatch: 'bg-[#29635C]' },
      { id: 'sandstone', name: 'Sandstone', swatch: 'bg-[#735837]' },
      { id: 'driftwood', name: 'Driftwood Slate', swatch: 'bg-[#3C4E5D]', minTier: 'exclusive' },
      { id: 'coral', name: 'Muted Coral', swatch: 'bg-[#8D463E]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'heritage',
    name: 'Heritage Minimalist',
    minTier: 'exclusive',
    demoSlug: '/demo-heritage',
    preview: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800',
    desc: 'Perpaduan motif Kawung utuh nan sakral dengan minimalisme arsitektural berbingkai emas.',
    features: ['Seamless Kawung', 'Sacred Symmetry', 'Royal Gold'],
    colors: [
      { id: 'teak', name: 'Jati & Emas', swatch: 'bg-amber-800' },
      { id: 'ivory-gold', name: 'Gading Keraton', swatch: 'bg-amber-500' },
      { id: 'indigo-batik', name: 'Indigo Batik', swatch: 'bg-indigo-900' },
      { id: 'maroon', name: 'Soga Maroon', swatch: 'bg-red-900' },
      { id: 'emerald-keraton', name: 'Hijau Keraton', swatch: 'bg-[#1F3A30]' },
    ],
  },
  {
    id: 'velvet',
    name: 'Velvet Noir',
    minTier: 'exclusive',
    demoSlug: '/demo-velvet',
    preview: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800',
    desc: 'Kemewahan ballroom malam haute-couture dengan tekstur satin gelap dan bingkai lengkung kuningan.',
    features: ['Haute Couture', 'Brass Arch Crest', 'Velvet Depth'],
    colors: [
      { id: 'obsidian', name: 'Obsidian Gold', swatch: 'bg-[#C9A45C]' },
      { id: 'emerald', name: 'Velvet Emerald', swatch: 'bg-[#1B4A3A]' },
      { id: 'burgundy', name: 'Bordeaux Wine', swatch: 'bg-[#5A1E2B]' },
      { id: 'plum', name: 'Midnight Plum', swatch: 'bg-[#3C2247]' },
    ],
  },
  {
    id: 'deco',
    name: 'Deco Atelier',
    minTier: 'exclusive',
    demoSlug: '/demo-deco',
    preview: '/assets/images/themes/deco-atelier.jpg',
    desc: 'Arsitektur marmer putih terang 1920-an berpadu panel lakuer permata, bingkai oktagonal, dan sinar sunburst.',
    features: ['Bright Marble Deco', 'Octagon Frames', 'Sunburst Rays'],
    colors: [
      { id: 'alabaster', name: 'Marble & Teal', swatch: 'bg-[#0D3B40]' },
      { id: 'claret', name: 'Cartier Claret', swatch: 'bg-[#5E1E2C]' },
      { id: 'bronze', name: 'Bronze Marquetry', swatch: 'bg-[#522F1C]' },
      { id: 'tuxedo', name: 'Tuxedo Ivory', swatch: 'bg-[#131315]' },
    ],
  },
  {
    id: 'serambi',
    name: 'Serambi Courtyard',
    minTier: 'basic',
    demoSlug: '/demo-serambi',
    preview: '/assets/images/themes/serambi-courtyard.jpg',
    desc: 'Pembuka pemandangan halaman lengkung terakota hangat 2-lapisan dengan panorama taman zaitun dan senja keemasan.',
    features: ['2-Layer Scenic', 'Courtyard Arch', 'No-Photo Ready'],
    colors: [
      { id: 'terracotta', name: 'Terracotta Senja', swatch: 'bg-[#9E492D]' },
      { id: 'sandstone', name: 'Warm Sandstone', swatch: 'bg-[#7F5B28]' },
      { id: 'sage-plaza', name: 'Olive Courtyard', swatch: 'bg-[#3C5941]' },
      { id: 'indigo-dusk', name: 'Twilight Veranda', swatch: 'bg-[#1E2840]', minTier: 'premium' },
      { id: 'emerald-courtyard', name: 'Emerald Atrium', swatch: 'bg-[#18332A]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'nabawi',
    name: 'Sakinah Nabawi',
    category: 'Islami',
    minTier: 'premium',
    demoSlug: '/demo-nabawi',
    preview: '/assets/images/themes/sakinah-nabawi.jpg',
    desc: 'Pembuka bintang geometris Islami yang melebar ke langit fajar kubah Nabawi, bingkai foto oktagonal emas, dan ideal untuk Mode Tanpa Foto.',
    features: ['Islami', 'Geometric Star Reveal', 'Syar’i / No-Photo'],
    colors: [
      { id: 'madinah', name: 'Madinah Marble', swatch: 'bg-[#1D5B40]' },
      { id: 'emerald-marble', name: 'Emerald Night', swatch: 'bg-[#112B20]' },
      { id: 'desert-ivory', name: 'Desert Ivory', swatch: 'bg-[#7F5922]' },
      { id: 'qibla-teal', name: 'Qibla Turquoise', swatch: 'bg-[#125C61]', minTier: 'exclusive' },
      { id: 'layl-indigo', name: 'Midnight Indigo', swatch: 'bg-[#1C2742]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'pavilion',
    name: 'Botanica Pavilion',
    minTier: 'premium',
    demoSlug: '/demo-pavilion',
    preview: '/assets/images/themes/botanica-pavilion.jpg',
    desc: 'Rumah kaca botani 3-lapisan berbingkai lengkung besi tempa, jembatan batu taman sakura, dan efek parallax lembut.',
    features: ['3-Layer Conservatory', 'Cherry Blossom', 'Scroll Parallax'],
    colors: [
      { id: 'glasshouse', name: 'Sage Glasshouse', swatch: 'bg-[#355A3D]' },
      { id: 'sakura-mist', name: 'Sakura Mist', swatch: 'bg-[#8F4259]' },
      { id: 'twilight-garden', name: 'Wisteria Slate', swatch: 'bg-[#54477C]' },
      { id: 'amber-autumn', name: 'Autumn Amber', swatch: 'bg-[#944D23]', minTier: 'exclusive' },
      { id: 'ivory-orchid', name: 'Orchid Night', swatch: 'bg-[#1F3127]', minTier: 'exclusive' },
    ],
  },
  {
    id: 'mahligai',
    name: 'Mahligai Nusantara',
    minTier: 'exclusive',
    demoSlug: '/demo-mahligai',
    preview: '/assets/images/themes/mahligai-nusantara.jpg',
    desc: 'Diorama 4-lapisan mahligai adat Aceh-Minang berpuncak songket emas, pegunungan berkabut, dan gerbang ukir yang membelah megah.',
    features: ['4-Layer Diorama', 'Adat Aceh-Minang', 'Songket Accents'],
    colors: [
      { id: 'songket-emas', name: 'Songket Emas', swatch: 'bg-[#2B2015]' },
      { id: 'merah-delima', name: 'Merah Delima Aceh', swatch: 'bg-[#5E1E2C]' },
      { id: 'zamrud-minang', name: 'Zamrud Minang', swatch: 'bg-[#183529]' },
      { id: 'gading-pelaminan', name: 'Gading Pelaminan', swatch: 'bg-[#82581E]' },
    ],
  },
  {
    id: 'dewata',
    name: 'Tirta Dewata',
    minTier: 'exclusive',
    demoSlug: '/demo-dewata',
    preview: '/assets/images/themes/tirta-dewata.jpg',
    desc: 'Diorama 4-lapisan pura Candi Bentar dan kolam teratai senja Bali dengan obor hangat, bunga kamboja, dan kedalaman paralaks penuh.',
    features: ['4-Layer Water Palace', 'Candi Bentar Arch', 'Twilight Lotus'],
    colors: [
      { id: 'pura-senja', name: 'Pura Senja', swatch: 'bg-[#21293B]' },
      { id: 'teratai-puri', name: 'Teratai Puri', swatch: 'bg-[#943E3B]' },
      { id: 'tirta-laut', name: 'Tirta Biru Agung', swatch: 'bg-[#195A6B]' },
      { id: 'cemara-bali', name: 'Cemara Tropis', swatch: 'bg-[#1F3428]' },
    ],
  },
  {
    id: 'chateau',
    name: 'Imperial Chateau',
    minTier: 'exclusive',
    demoSlug: '/demo-chateau',
    preview: '/assets/images/themes/imperial-chateau.jpg',
    desc: 'Diorama 4-lapisan istana batu kapur Prancis & orangerie berkilau lampu gantung, lengkap dengan siluet taman cemara dan paralaks.',
    features: ['4-Layer Chateau', 'French Orangery', 'Chandelier Glow'],
    colors: [
      { id: 'limestone-gold', name: 'Limestone & Gold', swatch: 'bg-[#7A5E2B]' },
      { id: 'soir-paris', name: 'Soir de Paris', swatch: 'bg-[#20273B]' },
      { id: 'versailles-sage', name: 'Versailles Sage', swatch: 'bg-[#3A563E]' },
      { id: 'bordeaux-grand', name: 'Grand Bordeaux', swatch: 'bg-[#3B1923]' },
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

export function getColorMeta(themeId, colorId) {
  const theme = getThemeById(themeId);
  return theme.colors.find((c) => c.id === colorId) || theme.colors[0] || null;
}

export function getColorMinTier(themeId, colorId, dbSettings = null) {
  const theme = dbSettings
    ? mergeThemeSettings(dbSettings).find((t) => t.id === themeId) || getThemeById(themeId)
    : getThemeById(themeId);
  const color = theme.colors.find((c) => c.id === colorId);
  if (!color || !color.minTier) return theme.minTier;
  return getTierRank(color.minTier) >= getTierRank(theme.minTier) ? color.minTier : theme.minTier;
}

export function canUseColor(tier, themeId, colorId, dbSettings = null) {
  const reqTier = getColorMinTier(themeId, colorId, dbSettings);
  return getTierRank(tier) >= getTierRank(reqTier);
}

export function getAllowedColorsForTier(tier, themeId, dbSettings = null) {
  const theme = getThemeById(themeId);
  return theme.colors.filter((c) => canUseColor(tier, themeId, c.id, dbSettings));
}

export function getDefaultColorForTier(tier, themeId, dbSettings = null) {
  const allowed = getAllowedColorsForTier(tier, themeId, dbSettings);
  return allowed[0]?.id || getDefaultColorForTheme(themeId);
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
