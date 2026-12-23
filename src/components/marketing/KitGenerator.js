'use client';

import { useEffect, useState, useCallback } from 'react';
import { TIER_CONFIG, formatRupiah } from '@/lib/tierConfig';
import {
  BRAND_COLORS,
  FONT_SERIF,
  FONT_SANS,
  drawRoundedRectPath,
  drawFluxEmblem,
  drawObsidianBackground,
  drawEditorialBorder,
  drawHairlineDivider,
  wrapCanvasText,
  ensureBrandFonts,
  triggerDownloadUrl,
} from './canvasBrand';

const HIGHLIGHTS = [
  { id: 'tema', label: 'Tema', icon: 'grid' },
  { id: 'harga', label: 'Harga', icon: 'tag' },
  { id: 'testimoni', label: 'Testimoni', icon: 'star' },
  { id: 'pesan', label: 'Cara Pesan', icon: 'chat' },
  { id: 'mitra', label: 'Mitra', icon: 'handshake' },
];

function drawHighlightIcon(ctx, type, cx, cy, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (type === 'grid') {
    const s = 68;
    const g = 24;
    drawRoundedRectPath(ctx, -s - g / 2, -s - g / 2, s, s, 14);
    ctx.stroke();
    drawRoundedRectPath(ctx, g / 2, -s - g / 2, s, s, 14);
    ctx.stroke();
    drawRoundedRectPath(ctx, -s - g / 2, g / 2, s, s, 14);
    ctx.stroke();
    drawRoundedRectPath(ctx, g / 2, g / 2, s, s, 14);
    ctx.stroke();
  } else if (type === 'tag') {
    ctx.beginPath();
    ctx.moveTo(-78, -14);
    ctx.lineTo(-14, -78);
    ctx.lineTo(74, -78);
    ctx.lineTo(74, 10);
    ctx.lineTo(10, 74);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(36, -40, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 86 : 38;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (type === 'chat') {
    drawRoundedRectPath(ctx, -84, -68, 168, 118, 28);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-36, 50);
    ctx.lineTo(-64, 86);
    ctx.lineTo(12, 50);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-42, -20);
    ctx.lineTo(42, -20);
    ctx.moveTo(-42, 12);
    ctx.lineTo(18, 12);
    ctx.stroke();
  } else {
    // Two overlapping rings representing partnership
    ctx.beginPath();
    ctx.arc(-32, 0, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, 0, 56, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function renderPricelistStory(cfg) {
  const w = 1080;
  const h = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawObsidianBackground(ctx, w, h, 0.5, 0.18, 0.25);
  drawEditorialBorder(ctx, w, h, 46, 0.34);

  drawFluxEmblem(ctx, w / 2, 152, 92, { drawFrame: true });
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillText('KATALOG & DAFTAR HARGA', w / 2, 260);

  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 72px ${FONT_SERIF}`;
  ctx.fillText('Paket InviteWithFlux', w / 2, 344);
  drawHairlineDivider(ctx, w / 2, 388, 220, 0.55);

  const cards = [
    {
      data: TIER_CONFIG.basic,
      badge: 'SIMPLE & ELEGAN',
      bullets: [
        '3 Tema (Luxury, Classic & Paper Minimal)',
        '2 Foto Galeri & 1 Rekening Kado Digital',
        'Musik, Countdown & Google Maps',
        'Sapa Nama Tamu & Ucapan Penutup',
      ],
      highlight: false,
    },
    {
      data: TIER_CONFIG.premium,
      badge: 'PALING DIMINATI',
      bullets: [
        '7 Tema (+Botanical, Modern, Celestial & Coastal)',
        '6 Foto Galeri, Multi-Rekening & QRIS',
        'Love Story, Tata Tertib & Save to Calendar',
        'Dashboard RSVP, Ekspor CSV & Magic Edit 24/7',
      ],
      highlight: true,
    },
    {
      data: TIER_CONFIG.exclusive,
      badge: 'TERIMA BERES',
      bullets: [
        'Semua 10 Tema (+Heritage, Velvet & Deco Atelier)',
        '12 Foto Galeri & Video Prewedding',
        'Kado Fisik, Love Story Tanpa Batas & Slug Kustom',
        'Ekspor PDF Resmi & Bantuan Input Admin',
      ],
      highlight: false,
    },
  ];

  let y = 445;
  cards.forEach((c) => {
    const ch = c.highlight ? 405 : 370;
    const x = 90;
    const cw = w - 180;

    drawRoundedRectPath(ctx, x, y, cw, ch, 28);
    ctx.fillStyle = c.highlight ? 'rgba(212, 175, 55, 0.13)' : 'rgba(255, 255, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = c.highlight ? BRAND_COLORS.goldBright : 'rgba(212, 175, 55, 0.3)';
    ctx.lineWidth = c.highlight ? 3.5 : 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = c.highlight ? BRAND_COLORS.goldBright : BRAND_COLORS.stone;
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.fillText(c.badge, x + 48, y + 60);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 50px ${FONT_SERIF}`;
    ctx.fillText(c.data.name, x + 48, y + 120);

    ctx.textAlign = 'right';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 52px ${FONT_SERIF}`;
    ctx.fillText(formatRupiah(c.data.price), x + cw - 48, y + 114);
    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillText(c.data.durationLabel, x + cw - 48, y + 150);

    drawHairlineDivider(ctx, w / 2, y + 178, cw / 2 - 48, 0.3);

    ctx.textAlign = 'left';
    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `500 25px ${FONT_SANS}`;
    c.bullets.forEach((line, idx) => {
      ctx.fillStyle = BRAND_COLORS.gold;
      ctx.fillText('•', x + 48, y + 224 + idx * 42);
      ctx.fillStyle = BRAND_COLORS.ivoryMuted;
      ctx.fillText(line, x + 76, y + 224 + idx * 42);
    });

    y += ch + 34;
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 32px ${FONT_SANS}`;
  ctx.fillText(cfg.website, w / 2, 1752);
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `500 26px ${FONT_SANS}`;
  ctx.fillText(`WhatsApp: ${cfg.whatsapp}   ·   IG: ${cfg.handle}`, w / 2, 1805);

  return canvas.toDataURL('image/png');
}

function renderMitraStory(cfg) {
  const w = 1080;
  const h = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawObsidianBackground(ctx, w, h, 0.5, 0.25, 0.24);
  drawEditorialBorder(ctx, w, h, 46, 0.36);

  drawFluxEmblem(ctx, w / 2, 165, 102, { drawFrame: true });
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillText('PROGRAM KEMITRAAN VENDOR PERNIKAHAN', w / 2, 286);

  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 66px ${FONT_SERIF}`;
  const head = wrapCanvasText(ctx, 'Ajak Klien, Terima Komisi Tanpa Ribet', 860);
  head.forEach((ln, i) => ctx.fillText(ln, w / 2, 376 + i * 82));

  drawHairlineDivider(ctx, w / 2, 505, 220, 0.6);

  // Commission highlight box
  drawRoundedRectPath(ctx, 100, 560, w - 200, 290, 32);
  ctx.fillStyle = 'rgba(212, 175, 55, 0.14)';
  ctx.fill();
  ctx.strokeStyle = BRAND_COLORS.goldBright;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillText('KOMISI FLAT PER UNDANGAN LUNAS', w / 2, 640);
  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 72px ${FONT_SERIF}`;
  ctx.fillText(cfg.commissionText, w / 2, 742);
  ctx.fillStyle = BRAND_COLORS.ivoryMuted;
  ctx.font = `500 26px ${FONT_SANS}`;
  ctx.fillText('Tanpa batas jumlah klien · Cocok untuk WO, MUA & Fotografer', w / 2, 804);

  // 3 benefits
  const benefits = [
    { num: '01', title: 'Kode Referral Khusus', desc: 'Setiap mitra mendapat kode unik. Klien cukup sebutkan kode saat memesan.' },
    { num: '02', title: 'Produk Siap Jual', desc: '10 tema eksklusif, demo interaktif live, buku tamu RSVP, dan Magic Edit 24 jam.' },
    { num: '03', title: 'Rekap & Cair Rapi', desc: 'Kami tangani produksi teknis & layanan klien. Komisi direkap rutin setiap akhir periode.' },
  ];
  benefits.forEach((b, i) => {
    const by = 920 + i * 195;
    drawRoundedRectPath(ctx, 100, by, w - 200, 160, 24);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 42px ${FONT_SERIF}`;
    ctx.fillText(b.num, 146, by + 78);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 34px ${FONT_SERIF}`;
    ctx.fillText(b.title, 224, by + 68);

    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `400 24px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, b.desc, w - 370);
    lines.forEach((ln, li) => ctx.fillText(ln, 224, by + 108 + li * 32));
  });

  // Mini price anchor
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.ivoryMuted;
  ctx.font = `500 26px ${FONT_SANS}`;
  ctx.fillText(
    `Harga klien: Basic ${formatRupiah(TIER_CONFIG.basic.price)} · Premium ${formatRupiah(TIER_CONFIG.premium.price)} · Exclusive ${formatRupiah(TIER_CONFIG.exclusive.price)}`,
    w / 2,
    1575
  );

  // CTA box
  drawRoundedRectPath(ctx, 180, 1640, w - 360, 104, 52);
  ctx.fillStyle = BRAND_COLORS.gold;
  ctx.fill();
  ctx.fillStyle = BRAND_COLORS.obsidian;
  ctx.font = `700 30px ${FONT_SANS}`;
  ctx.fillText(`HUBUNGI WA: ${cfg.whatsapp}`, w / 2, 1703);

  ctx.fillStyle = BRAND_COLORS.stone;
  ctx.font = `500 26px ${FONT_SANS}`;
  ctx.fillText(`${cfg.website}   ·   ${cfg.handle}`, w / 2, 1810);

  return canvas.toDataURL('image/png');
}

function renderOrderStepsStory(cfg) {
  const w = 1080;
  const h = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawObsidianBackground(ctx, w, h, 0.5, 0.3, 0.22);
  drawEditorialBorder(ctx, w, h, 46, 0.32);

  drawFluxEmblem(ctx, w / 2, 180, 104, { drawFrame: true });
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillText('PANDUAN PEMESANAN', w / 2, 310);

  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 72px ${FONT_SERIF}`;
  ctx.fillText('3 Langkah Mudah', w / 2, 396);
  ctx.fillStyle = BRAND_COLORS.ivoryMuted;
  ctx.font = `500 28px ${FONT_SANS}`;
  ctx.fillText('Undangan digital siap disebar dalam hitungan jam', w / 2, 456);

  const steps = [
    {
      num: '01',
      title: 'Pilih Tema & Paket',
      desc: 'Coba langsung 10 demo interaktif di website kami. Pilih warna, musik, dan paket sesuai kebutuhan (mulai Rp 49.000).',
    },
    {
      num: '02',
      title: 'Kirim Data Mempelai',
      desc: 'Isi formulir onboarding praktis untuk nama, tanggal, lokasi Google Maps, foto galeri, hingga nomor rekening atau QRIS.',
    },
    {
      num: '03',
      title: 'Terima Link & Sebar',
      desc: 'Dapatkan link undangan + link Magic Edit 24/7. Langsung sebar ke tamu dengan sapaan nama personal lewat WhatsApp.',
    },
  ];

  steps.forEach((s, i) => {
    const sy = 560 + i * 330;
    drawRoundedRectPath(ctx, 110, sy, w - 220, 270, 30);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 78px ${FONT_SERIF}`;
    ctx.fillText(s.num, 162, sy + 128);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 40px ${FONT_SERIF}`;
    ctx.fillText(s.title, 304, sy + 96);

    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `400 26px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, s.desc, w - 460);
    lines.forEach((ln, li) => ctx.fillText(ln, 304, sy + 146 + li * 38));
  });

  drawHairlineDivider(ctx, w / 2, 1590, 220, 0.55);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 34px ${FONT_SANS}`;
  ctx.fillText(cfg.website, w / 2, 1665);
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `500 28px ${FONT_SANS}`;
  ctx.fillText(`WA: ${cfg.whatsapp}   ·   IG: ${cfg.handle}`, w / 2, 1722);

  return canvas.toDataURL('image/png');
}

function renderFeedPromo(cfg) {
  const w = 1080;
  const h = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawObsidianBackground(ctx, w, h, 0.5, 0.34, 0.25);
  drawEditorialBorder(ctx, w, h, 44, 0.36);

  drawFluxEmblem(ctx, w / 2, 240, 148, { drawFrame: true });
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillText('UNDANGAN PERNIKAHAN DIGITAL', w / 2, 405);

  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 84px ${FONT_SERIF}`;
  const headline = wrapCanvasText(ctx, 'Elegan dari Sentuhan Pertama', 820);
  headline.forEach((ln, i) => ctx.fillText(ln, w / 2, 515 + i * 98));

  drawHairlineDivider(ctx, w / 2, 742, 200, 0.65);

  ctx.fillStyle = BRAND_COLORS.ivoryMuted;
  ctx.font = `500 30px ${FONT_SANS}`;
  const sub = wrapCanvasText(
    ctx,
    '10 tema kurasi · 40+ palet warna · RSVP real-time · Kado digital & QRIS · Magic Edit 24 jam',
    760
  );
  sub.forEach((ln, i) => ctx.fillText(ln, w / 2, 818 + i * 46));

  drawRoundedRectPath(ctx, 210, 965, w - 420, 108, 54);
  ctx.fillStyle = BRAND_COLORS.gold;
  ctx.fill();
  ctx.fillStyle = BRAND_COLORS.obsidian;
  ctx.font = `700 30px ${FONT_SANS}`;
  ctx.fillText(`MULAI ${formatRupiah(TIER_CONFIG.basic.price).toUpperCase()}`, w / 2, 1030);

  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 30px ${FONT_SANS}`;
  ctx.fillText(cfg.website, w / 2, 1175);
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `500 26px ${FONT_SANS}`;
  ctx.fillText(cfg.handle, w / 2, 1222);

  return canvas.toDataURL('image/png');
}

function renderHighlightCover(highlight) {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  drawObsidianBackground(ctx, size, size, 0.5, 0.5, 0.22);

  // Outer gold ring (fits IG circle crop nicely)
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 340, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 312, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240, 212, 132, 0.2)';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawHighlightIcon(ctx, highlight.icon, size / 2, size / 2 - 42, BRAND_COLORS.goldBright);

  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.ivory;
  ctx.font = `600 54px ${FONT_SERIF}`;
  ctx.fillText(highlight.label, size / 2, size / 2 + 165);

  return canvas.toDataURL('image/png');
}

export default function KitGenerator() {
  const [cfg, setCfg] = useState({
    handle: '@invitewithflux',
    website: 'invitewithflux.vercel.app',
    whatsapp: '08xx-xxxx-xxxx',
    commissionText: 'Rp 25.000 – 35.000',
  });
  const [assets, setAssets] = useState({
    pricelist: '',
    mitra: '',
    steps: '',
    feed: '',
    highlights: [],
  });

  const generateAll = useCallback(async () => {
    await ensureBrandFonts();
    setAssets({
      pricelist: renderPricelistStory(cfg),
      mitra: renderMitraStory(cfg),
      steps: renderOrderStepsStory(cfg),
      feed: renderFeedPromo(cfg),
      highlights: HIGHLIGHTS.map((h) => ({
        ...h,
        url: renderHighlightCover(h),
      })),
    });
  }, [cfg]);

  useEffect(() => {
    const timer = setTimeout(() => {
      generateAll();
    }, 180);
    return () => clearTimeout(timer);
  }, [generateAll]);

  const downloadAllHighlights = () => {
    assets.highlights.forEach((h, idx) => {
      setTimeout(() => {
        triggerDownloadUrl(h.url, `highlight-invitewithflux-${h.id}.png`);
      }, idx * 240);
    });
  };

  const posterCards = [
    {
      id: 'pricelist',
      title: 'Katalog & Pricelist Paket',
      meta: '1080 × 1920 px · Story / WA',
      desc: 'Tersinkron otomatis dengan harga & durasi paket resmi saat ini.',
      url: assets.pricelist,
      filename: 'invitewithflux-pricelist-story.png',
      aspect: 'aspect-[9/16]',
    },
    {
      id: 'mitra',
      title: 'Flyer Penawaran Mitra (WO/MUA)',
      meta: '1080 × 1920 px · Story / PDF WA',
      desc: 'Siap diteruskan ke vendor pernikahan untuk menawarkan kerja sama.',
      url: assets.mitra,
      filename: 'invitewithflux-katalog-mitra.png',
      aspect: 'aspect-[9/16]',
    },
    {
      id: 'steps',
      title: 'Panduan Cara Pesan 3 Langkah',
      meta: '1080 × 1920 px · Story / Highlight',
      desc: 'Menjelaskan alur mudah pesan hingga sebar link personal.',
      url: assets.steps,
      filename: 'invitewithflux-cara-pesan.png',
      aspect: 'aspect-[9/16]',
    },
    {
      id: 'feed',
      title: 'Cover Feed Instagram (4:5)',
      meta: '1080 × 1350 px · Feed Promo',
      desc: 'Gambar pembuka feed atau sampul carousel promosi.',
      url: assets.feed,
      filename: 'invitewithflux-feed-promo.png',
      aspect: 'aspect-[4/5]',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Configuration Strip */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-base font-serif font-semibold text-[#0E0D0B] mb-1">
          Info Kontak pada Gambar
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Semua poster di bawah otomatis berubah mengikuti data ini sebelum Anda mengunduh.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Nomor WhatsApp Bisnis
            </label>
            <input
              type="text"
              value={cfg.whatsapp}
              onChange={(e) => setCfg((p) => ({ ...p, whatsapp: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Akun Instagram
            </label>
            <input
              type="text"
              value={cfg.handle}
              onChange={(e) => setCfg((p) => ({ ...p, handle: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Alamat Website
            </label>
            <input
              type="text"
              value={cfg.website}
              onChange={(e) => setCfg((p) => ({ ...p, website: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Teks Komisi Mitra
            </label>
            <input
              type="text"
              value={cfg.commissionText}
              onChange={(e) => setCfg((p) => ({ ...p, commissionText: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
            />
          </div>
        </div>
      </div>

      {/* Poster & Story Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {posterCards.map((card) => (
          <div key={card.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className={`bg-[#0E0D0B] ${card.aspect} w-full overflow-hidden`}>
              {card.url ? (
                <img
                  src={card.url}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#A9A194]">
                  Membuat pratinjau…
                </div>
              )}
            </div>
            <div className="p-4 flex flex-col flex-1 gap-3">
              <div>
                <h3 className="text-sm font-serif font-semibold text-[#0E0D0B]">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">{card.meta}</p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
              </div>
              <button
                type="button"
                disabled={!card.url}
                onClick={() => triggerDownloadUrl(card.url, card.filename)}
                className="mt-auto w-full px-4 py-2.5 rounded-xl bg-[#0E0D0B] text-[#F0D484] hover:bg-[#1E1A15] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50"
              >
                Unduh PNG
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 5 Instagram Highlight Covers */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg font-serif font-semibold text-[#0E0D0B]">
              5 Cover Highlight Instagram (1080 × 1080 px)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Seragam dengan foto profil resmi @invitewithflux. Siap dipakai di sorotan profil.
            </p>
          </div>
          <button
            type="button"
            disabled={assets.highlights.length === 0}
            onClick={downloadAllHighlights}
            className="px-5 py-2.5 rounded-xl bg-[#B5892E] text-white hover:bg-[#9C7422] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            Unduh Semua (5 PNG)
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {assets.highlights.map((h) => (
            <div key={h.id} className="flex flex-col items-center gap-2.5">
              <div className="w-full aspect-square rounded-full overflow-hidden border border-slate-200 bg-[#0E0D0B]">
                {h.url && (
                  <img src={h.url} alt={`Cover Highlight ${h.label}`} className="w-full h-full object-cover" />
                )}
              </div>
              <button
                type="button"
                onClick={() => triggerDownloadUrl(h.url, `highlight-invitewithflux-${h.id}.png`)}
                className="text-xs font-semibold text-slate-700 hover:text-[#B5892E] transition-colors cursor-pointer whitespace-nowrap"
              >
                Unduh · {h.label}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
