'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { TIER_CONFIG, formatRupiah } from '@/lib/tierConfig';
import {
  ASSET_THEMES,
  ASSET_THEME_LIST,
  THEME_SHOWCASE_DATA,
  FONT_SERIF,
  FONT_SANS,
  rgba,
  drawRoundedRectPath,
  drawFluxEmblem,
  drawThemedBackground,
  drawThemedBorder,
  drawHairlineDivider,
  drawThemeMiniature,
  wrapCanvasText,
  ensureBrandFonts,
  triggerDownloadUrl,
} from './canvasBrand';

const RATIOS = [
  { id: 'story', label: 'Story 9:16', w: 1080, h: 1920, aspectClass: 'aspect-[9/16]' },
  { id: 'threeFour', label: 'Feed 3:4', w: 1080, h: 1440, aspectClass: 'aspect-[3/4]' },
  { id: 'portrait', label: 'Feed 4:5', w: 1080, h: 1350, aspectClass: 'aspect-[4/5]' },
  { id: 'square', label: 'Square 1:1', w: 1080, h: 1080, aspectClass: 'aspect-square' },
  { id: 'landscape', label: 'Banner 16:9', w: 1920, h: 1080, aspectClass: 'aspect-video' },
];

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
    ctx.beginPath();
    ctx.arc(-32, 0, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, 0, 56, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawFooter(ctx, w, h, theme, cfg, padBottom) {
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.ink;
  ctx.font = `600 28px ${FONT_SERIF}`;
  ctx.fillText('InviteWithFlux', w / 2, h - padBottom - 36);

  ctx.fillStyle = theme.inkMuted;
  ctx.font = `500 21px ${FONT_SANS}`;
  const line = cfg.whatsapp
    ? `DM ${cfg.handle}  ·  WA ${cfg.whatsapp}`
    : `Cek link di bio  ·  DM ${cfg.handle}`;
  ctx.fillText(line, w / 2, h - padBottom);
}

// 1. Katalog & Pricelist
function renderPricelistCard(ratio, theme, cfg) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const isTallFeed = ratio.id === 'threeFour';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.2);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const tiers = [
    {
      data: TIER_CONFIG.basic,
      tag: 'SIMPLE & ELEGAN',
      bullets: ['3 Tema (Luxury, Classic & Paper)', '2 Foto Galeri & 1 Rekening', 'Musik, Countdown & Maps', 'Aktif 3 Bulan'],
      summary: '3 Tema · 2 Foto · 1 Rekening Digital · Aktif 3 Bulan',
      highlight: false,
    },
    {
      data: TIER_CONFIG.premium,
      tag: 'PALING DIMINATI',
      bullets: ['7 Tema (+Botanical, Modern, Coastal)', '6 Foto, Multi-Rekening & QRIS', 'RSVP, CSV & Magic Edit 24/7', 'Aktif 6 Bulan'],
      summary: '7 Tema · 6 Foto · QRIS · RSVP & Magic Edit · 6 Bulan',
      highlight: true,
    },
    {
      data: TIER_CONFIG.exclusive,
      tag: 'TERIMA BERES',
      bullets: ['Semua 10 Tema (+Heritage, Velvet, Deco)', '12 Foto, Video & Kado Fisik', 'Ekspor PDF Resmi & Input Admin', 'Aktif 1 Tahun'],
      summary: 'Semua 10 Tema · 12 Foto · Video · PDF Resmi · 1 Tahun',
      highlight: false,
    },
  ];

  if (isLand) {
    drawFluxEmblem(ctx, w / 2, 106, 68, {
      dark: theme.isDark,
      drawFrame: true,
      strokeColor: theme.accent,
      brightColor: theme.accentAlt || theme.accent,
      fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText('KATALOG & DAFTAR HARGA', w / 2, 178);
    ctx.fillStyle = theme.ink;
    ctx.font = `600 62px ${FONT_SERIF}`;
    ctx.fillText('Paket InviteWithFlux', w / 2, 246);

    const padX = 96;
    const gap = 34;
    const colW = (w - padX * 2 - gap * 2) / 3;
    const cardY = 304;
    const cardH = 580;

    tiers.forEach((t, i) => {
      const cx = padX + i * (colW + gap);
      drawRoundedRectPath(ctx, cx, cardY, colW, cardH, 28);
      ctx.fillStyle = t.highlight ? theme.surfaceHighlight : theme.surface;
      ctx.fill();
      ctx.strokeStyle = t.highlight ? theme.borderStrong : theme.border;
      ctx.lineWidth = t.highlight ? 3.5 : 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = t.highlight ? theme.accent : theme.inkMuted;
      ctx.font = `600 18px ${FONT_SANS}`;
      ctx.fillText(t.tag, cx + 40, cardY + 58);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 46px ${FONT_SERIF}`;
      ctx.fillText(t.data.name, cx + 40, cardY + 120);

      ctx.fillStyle = theme.accent;
      ctx.font = `600 54px ${FONT_SERIF}`;
      ctx.fillText(formatRupiah(t.data.price), cx + 40, cardY + 198);

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 21px ${FONT_SANS}`;
      ctx.fillText(`${t.data.durationLabel} · Sekali bayar`, cx + 40, cardY + 236);

      drawHairlineDivider(ctx, cx + colW / 2, cardY + 276, colW / 2 - 40, theme.accent, 0.28);

      t.bullets.forEach((line, idx) => {
        ctx.fillStyle = theme.accent;
        ctx.font = `600 22px ${FONT_SANS}`;
        ctx.fillText('•', cx + 40, cardY + 336 + idx * 54);
        ctx.fillStyle = theme.inkMuted;
        ctx.font = `500 22px ${FONT_SANS}`;
        ctx.fillText(line, cx + 66, cardY + 336 + idx * 54);
      });
    });

    drawFooter(ctx, w, h, theme, cfg, 68);
    return canvas.toDataURL('image/png');
  }

  const topY = isStory ? 140 : isTallFeed ? 116 : isCompact ? 88 : 104;
  drawFluxEmblem(ctx, w / 2, topY, isStory ? 84 : 66, {
    dark: theme.isDark,
    drawFrame: true,
    strokeColor: theme.accent,
    brightColor: theme.accentAlt || theme.accent,
    fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('KATALOG & DAFTAR HARGA', w / 2, topY + (isStory ? 96 : 72));

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 50 : 62}px ${FONT_SERIF}`;
  ctx.fillText('Paket InviteWithFlux', w / 2, topY + (isStory ? 168 : 132));
  drawHairlineDivider(ctx, w / 2, topY + (isStory ? 204 : 162), 180, theme.accent, 0.5);

  const cardX = isCompact ? 76 : 86;
  const cardW = w - cardX * 2;
  let y = topY + (isStory ? 260 : isTallFeed ? 226 : isCompact ? 202 : 214);
  const gap = isStory ? 34 : isCompact ? 20 : 28;
  const baseH = isStory ? 350 : isTallFeed ? 268 : isCompact ? 170 : 244;

  tiers.forEach((t) => {
    const ch = t.highlight ? baseH + (isStory ? 30 : 14) : baseH;
    drawRoundedRectPath(ctx, cardX, y, cardW, ch, 24);
    ctx.fillStyle = t.highlight ? theme.surfaceHighlight : theme.surface;
    ctx.fill();
    ctx.strokeStyle = t.highlight ? theme.borderStrong : theme.border;
    ctx.lineWidth = t.highlight ? 3 : 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = t.highlight ? theme.accent : theme.inkMuted;
    ctx.font = `600 ${isCompact ? 16 : 20}px ${FONT_SANS}`;
    ctx.fillText(t.tag, cardX + 40, y + (isCompact ? 42 : 52));

    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 38 : 48}px ${FONT_SERIF}`;
    ctx.fillText(t.data.name, cardX + 40, y + (isCompact ? 92 : 108));

    ctx.textAlign = 'right';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 ${isCompact ? 40 : 48}px ${FONT_SERIF}`;
    ctx.fillText(formatRupiah(t.data.price), cardX + cardW - 40, y + (isCompact ? 86 : 102));

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 17 : 20}px ${FONT_SANS}`;
    ctx.fillText(t.data.durationLabel, cardX + cardW - 40, y + (isCompact ? 114 : 134));

    ctx.textAlign = 'left';
    if (isStory) {
      drawHairlineDivider(ctx, w / 2, y + 162, cardW / 2 - 40, theme.accent, 0.25);
      t.bullets.slice(0, 3).forEach((line, idx) => {
        ctx.fillStyle = theme.accent;
        ctx.font = `600 24px ${FONT_SANS}`;
        ctx.fillText('•', cardX + 40, y + 214 + idx * 44);
        ctx.fillStyle = theme.inkMuted;
        ctx.font = `500 24px ${FONT_SANS}`;
        ctx.fillText(line, cardX + 68, y + 214 + idx * 44);
      });
    } else {
      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 ${isCompact ? 19 : 22}px ${FONT_SANS}`;
      const lines = wrapCanvasText(ctx, t.summary, cardW - 80);
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, cardX + 40, y + (isCompact ? 142 : 190) + idx * 30);
      });
    }

    y += ch + gap;
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : 72);
  return canvas.toDataURL('image/png');
}

// 2. Flyer Kemitraan Vendor WO/MUA
function renderMitraCard(ratio, theme, cfg) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const isTallFeed = ratio.id === 'threeFour';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.26);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const items = [
    { n: '01', t: 'Kode Referral Khusus', d: 'Klien cukup menyebutkan kode Anda saat memesan.' },
    { n: '02', t: '10 Tema Siap Jual', d: 'Lengkap dengan RSVP real-time, QRIS & Magic Edit 24 jam.' },
    { n: '03', t: 'Rekap Komisi Rapi', d: 'Semua urusan teknis kami tangani, komisi cair rutin.' },
  ];

  if (isLand) {
    const leftX = 110;
    const leftW = 790;
    drawFluxEmblem(ctx, leftX + 42, 160, 76, {
      dark: theme.isDark,
      drawFrame: true,
      strokeColor: theme.accent,
      brightColor: theme.accentAlt || theme.accent,
      fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText('PROGRAM KEMITRAAN VENDOR', leftX, 252);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 62px ${FONT_SERIF}`;
    const head = wrapCanvasText(ctx, 'Ajak Klien, Terima Komisi Tanpa Ribet', leftW);
    head.forEach((ln, i) => ctx.fillText(ln, leftX, 330 + i * 74));

    const boxY = 530;
    drawRoundedRectPath(ctx, leftX, boxY, leftW, 250, 28);
    ctx.fillStyle = theme.surfaceHighlight;
    ctx.fill();
    ctx.strokeStyle = theme.borderStrong;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = theme.accent;
    ctx.font = `600 19px ${FONT_SANS}`;
    ctx.fillText('KOMISI FLAT PER UNDANGAN LUNAS', leftX + 44, boxY + 64);
    ctx.fillStyle = theme.ink;
    ctx.font = `600 64px ${FONT_SERIF}`;
    ctx.fillText(cfg.commissionText, leftX + 44, boxY + 148);
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillText('Cocok untuk WO, MUA, Fotografer & Dekorator', leftX + 44, boxY + 204);

    const rx = 966;
    const rw = w - rx - 110;
    items.forEach((it, i) => {
      const iy = 190 + i * 206;
      drawRoundedRectPath(ctx, rx, iy, rw, 174, 24);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = theme.accent;
      ctx.font = `600 44px ${FONT_SERIF}`;
      ctx.fillText(it.n, rx + 36, iy + 96);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 34px ${FONT_SERIF}`;
      ctx.fillText(it.t, rx + 112, iy + 70);

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 23px ${FONT_SANS}`;
      const lines = wrapCanvasText(ctx, it.d, rw - 146);
      lines.forEach((ln, li) => ctx.fillText(ln, rx + 112, iy + 112 + li * 32));
    });

    drawFooter(ctx, w, h, theme, cfg, 68);
    return canvas.toDataURL('image/png');
  }

  const topY = isStory ? 150 : isTallFeed ? 124 : isCompact ? 92 : 112;
  drawFluxEmblem(ctx, w / 2, topY, isStory ? 92 : 68, {
    dark: theme.isDark,
    drawFrame: true,
    strokeColor: theme.accent,
    brightColor: theme.accentAlt || theme.accent,
    fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('PROGRAM KEMITRAAN VENDOR', w / 2, topY + (isStory ? 102 : 76));

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 46 : 60}px ${FONT_SERIF}`;
  const head = wrapCanvasText(ctx, 'Ajak Klien, Terima Komisi Tanpa Ribet', w - 200);
  head.forEach((ln, i) => ctx.fillText(ln, w / 2, topY + (isStory ? 184 : 138) + i * (isCompact ? 56 : 70)));

  const boxX = isCompact ? 80 : 94;
  const boxW = w - boxX * 2;
  const boxY = isStory ? 545 : isTallFeed ? 468 : isCompact ? 375 : 428;
  const boxH = isStory ? 260 : isCompact ? 196 : 230;
  drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 26);
  ctx.fillStyle = theme.surfaceHighlight;
  ctx.fill();
  ctx.strokeStyle = theme.borderStrong;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('KOMISI FLAT PER UNDANGAN LUNAS', w / 2, boxY + (isCompact ? 58 : 74));

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 54 : 68}px ${FONT_SERIF}`;
  ctx.fillText(cfg.commissionText, w / 2, boxY + (isCompact ? 126 : 160));

  ctx.fillStyle = theme.inkMuted;
  ctx.font = `500 ${isCompact ? 19 : 23}px ${FONT_SANS}`;
  ctx.fillText('Cocok untuk WO, MUA, Fotografer & Dekorator', w / 2, boxY + boxH - (isCompact ? 32 : 44));

  let iy = boxY + boxH + (isStory ? 64 : isTallFeed ? 56 : isCompact ? 34 : 52);
  const ih = isStory ? 174 : isTallFeed ? 150 : isCompact ? 104 : 138;
  const igap = isStory ? 28 : isCompact ? 16 : 22;

  items.forEach((it) => {
    drawRoundedRectPath(ctx, boxX, iy, boxW, ih, 22);
    ctx.fillStyle = theme.surface;
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 ${isCompact ? 34 : 42}px ${FONT_SERIF}`;
    ctx.fillText(it.n, boxX + 36, iy + ih / 2 + 12);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 26 : 32}px ${FONT_SERIF}`;
    ctx.fillText(it.t, boxX + 106, iy + (isCompact ? 42 : isStory ? 68 : 56));

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, it.d, boxW - 140);
    lines.forEach((ln, li) => ctx.fillText(ln, boxX + 106, iy + (isCompact ? 72 : isStory ? 108 : 92) + li * 28));

    iy += ih + igap;
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : 72);
  return canvas.toDataURL('image/png');
}

// 3. Panduan Cara Pesan 3 Langkah
function renderOrderStepsCard(ratio, theme, cfg) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const isTallFeed = ratio.id === 'threeFour';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.25);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const steps = [
    {
      num: '01',
      title: 'Pilih Tema & Warna',
      desc: 'Lihat 10 pilihan tema dengan 4–7 warna tiap tema. Pilih paket mulai Rp 49.000.',
    },
    {
      num: '02',
      title: 'Kirim Data Mempelai',
      desc: 'Isi formulir singkat: nama, jadwal, lokasi peta, foto galeri, serta rekening/QRIS.',
    },
    {
      num: '03',
      title: 'Terima Link & Sebar',
      desc: 'Dapatkan link undangan + Magic Edit 24/7. Sebar ke WhatsApp dengan nama tamu personal.',
    },
  ];

  if (isLand) {
    drawFluxEmblem(ctx, w / 2, 114, 72, {
      dark: theme.isDark,
      drawFrame: true,
      strokeColor: theme.accent,
      brightColor: theme.accentAlt || theme.accent,
      fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText('PANDUAN PEMESANAN', w / 2, 192);
    ctx.fillStyle = theme.ink;
    ctx.font = `600 64px ${FONT_SERIF}`;
    ctx.fillText('3 Langkah Mudah', w / 2, 260);
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.fillText('Siap disebar ke tamu dalam hitungan jam', w / 2, 308);

    const padX = 100;
    const gap = 36;
    const colW = (w - padX * 2 - gap * 2) / 3;
    const sy = 382;
    const sh = 468;

    steps.forEach((s, i) => {
      const cx = padX + i * (colW + gap);
      drawRoundedRectPath(ctx, cx, sy, colW, sh, 28);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = theme.accent;
      ctx.font = `600 72px ${FONT_SERIF}`;
      ctx.fillText(s.num, cx + 46, sy + 114);

      drawHairlineDivider(ctx, cx + colW / 2, sy + 158, colW / 2 - 46, theme.accent, 0.3);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 38px ${FONT_SERIF}`;
      ctx.fillText(s.title, cx + 46, sy + 224);

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 24px ${FONT_SANS}`;
      const lines = wrapCanvasText(ctx, s.desc, colW - 92);
      lines.forEach((ln, li) => ctx.fillText(ln, cx + 46, sy + 278 + li * 36));
    });

    drawFooter(ctx, w, h, theme, cfg, 68);
    return canvas.toDataURL('image/png');
  }

  const topY = isStory ? 160 : isTallFeed ? 128 : isCompact ? 96 : 118;
  drawFluxEmblem(ctx, w / 2, topY, isStory ? 92 : 68, {
    dark: theme.isDark,
    drawFrame: true,
    strokeColor: theme.accent,
    brightColor: theme.accentAlt || theme.accent,
    fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('PANDUAN PEMESANAN', w / 2, topY + (isStory ? 108 : 80));

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 50 : 66}px ${FONT_SERIF}`;
  ctx.fillText('3 Langkah Mudah', w / 2, topY + (isStory ? 184 : 144));

  ctx.fillStyle = theme.inkMuted;
  ctx.font = `500 ${isCompact ? 20 : 25}px ${FONT_SANS}`;
  ctx.fillText('Siap disebar ke tamu dalam hitungan jam', w / 2, topY + (isStory ? 236 : 188));

  const boxX = isCompact ? 80 : 96;
  const boxW = w - boxX * 2;
  let sy = topY + (isStory ? 330 : isTallFeed ? 286 : isCompact ? 250 : 265);
  const sh = isStory ? 266 : isTallFeed ? 228 : isCompact ? 170 : 210;
  const sgap = isStory ? 36 : isCompact ? 22 : 28;

  steps.forEach((s) => {
    drawRoundedRectPath(ctx, boxX, sy, boxW, sh, 26);
    ctx.fillStyle = theme.surface;
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 ${isCompact ? 54 : 72}px ${FONT_SERIF}`;
    ctx.fillText(s.num, boxX + 42, sy + (isCompact ? 98 : isStory ? 128 : 112));

    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 30 : 38}px ${FONT_SERIF}`;
    ctx.fillText(s.title, boxX + (isCompact ? 148 : 182), sy + (isCompact ? 62 : isStory ? 96 : 80));

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 19 : 24}px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, s.desc, boxW - (isCompact ? 182 : 226));
    lines.forEach((ln, li) => {
      ctx.fillText(ln, boxX + (isCompact ? 148 : 182), sy + (isCompact ? 100 : isStory ? 144 : 122) + li * 32);
    });

    sy += sh + sgap;
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : 72);
  return canvas.toDataURL('image/png');
}

// 4. Koleksi 10 Tema
function renderThemeCollectionCard(ratio, theme, cfg) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.28);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const topY = isStory ? 140 : isLand ? 96 : isCompact ? 88 : 108;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('INVITEWITHFLUX', w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 50 : 62}px ${FONT_SERIF}`;
  ctx.fillText('Koleksi 10 Tema', w / 2, topY + (isStory ? 78 : 64));

  ctx.fillStyle = theme.inkMuted;
  ctx.font = `500 ${isCompact ? 20 : 24}px ${FONT_SANS}`;
  ctx.fillText('4–7 pilihan warna pada setiap tema', w / 2, topY + (isStory ? 128 : 104));

  const cols = isStory ? 2 : 5;
  const rows = isStory ? 5 : 2;
  const padX = isLand ? 116 : isCompact ? 62 : 76;
  const gapX = isLand ? 38 : isStory ? 28 : 18;
  const gapY = isLand ? 34 : isStory ? 26 : 24;
  const gridTop = topY + (isStory ? 176 : isLand ? 142 : isCompact ? 150 : 168);
  const availH = h - gridTop - (isStory ? 220 : isLand ? 148 : 165);
  const miniW = (w - padX * 2 - gapX * (cols - 1)) / cols;
  const miniH = Math.min(isStory ? 248 : isLand ? 330 : 370, (availH - gapY * (rows - 1)) / rows);

  THEME_SHOWCASE_DATA.forEach((th, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padX + col * (miniW + gapX);
    const y = gridTop + row * (miniH + gapY);

    if (isStory) {
      drawRoundedRectPath(ctx, x, y, miniW, miniH, 20);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      drawThemeMiniature(ctx, x + 16, y + 18, 130, miniH - 36, th.id, th.palettes[0]);

      const tx = x + 162;
      ctx.textAlign = 'left';
      ctx.fillStyle = theme.accent;
      ctx.font = `600 15px ${FONT_SANS}`;
      ctx.fillText(th.tier.toUpperCase(), tx, y + 62);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 24px ${FONT_SERIF}`;
      const nm = wrapCanvasText(ctx, th.name, miniW - 178);
      nm.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, tx, y + 98 + li * 28));

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 16px ${FONT_SANS}`;
      ctx.fillText(`${th.palettes.length} warna`, tx, y + miniH - 72);

      th.palettes.slice(0, 5).forEach((pal, pIdx) => {
        ctx.beginPath();
        ctx.arc(tx + 10 + pIdx * 28, y + miniH - 38, 9.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.16)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    } else {
      const labelSpace = 58;
      const cardMiniH = Math.max(120, miniH - labelSpace);
      drawThemeMiniature(ctx, x, y, miniW, cardMiniH, th.id, th.palettes[0]);

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.ink;
      ctx.font = `600 ${isCompact ? 16 : isLand ? 20 : 18}px ${FONT_SERIF}`;
      const shortName = th.name.replace(' Minimalist', '').replace(' Editorial', '');
      ctx.fillText(shortName, x + miniW / 2, y + cardMiniH + 26);

      const dotSpacing = isLand ? 22 : 18;
      const dots = th.palettes.slice(0, 6);
      const startDotX = x + miniW / 2 - ((dots.length - 1) * dotSpacing) / 2;
      dots.forEach((pal, pIdx) => {
        ctx.beginPath();
        ctx.arc(startDotX + pIdx * dotSpacing, y + cardMiniH + 46, isLand ? 7 : 6, 0, Math.PI * 2);
        ctx.fillStyle = pal.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : isLand ? 58 : 72);
  return canvas.toDataURL('image/png');
}

// 5. NEW: Spotlight 1 Tema (dedicated single-theme showcase with all palettes)
function renderSpotlightCard(ratio, theme, cfg, spotlightTheme) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.34);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const palMain = spotlightTheme.palettes[0];

  if (isLand) {
    // Left oversized miniature card, right details + all swatches
    drawThemeMiniature(ctx, 130, 148, 490, 740, spotlightTheme.id, palMain);

    const rx = 700;
    const rw = w - rx - 120;
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.fillText(`SPOTLIGHT TEMA · PAKET ${spotlightTheme.tier.toUpperCase()}`, rx, 224);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 74px ${FONT_SERIF}`;
    const nm = wrapCanvasText(ctx, spotlightTheme.name, rw);
    nm.forEach((ln, i) => ctx.fillText(ln, rx, 314 + i * 84));

    const listStart = 314 + nm.length * 84 + 28;
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 26px ${FONT_SANS}`;
    ctx.fillText(`Tersedia ${spotlightTheme.palettes.length} pilihan warna:`, rx, listStart);

    spotlightTheme.palettes.forEach((pal, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const sx = rx + col * 460;
      const sy = listStart + 64 + row * 72;

      ctx.beginPath();
      ctx.arc(sx + 20, sy, 20, 0, Math.PI * 2);
      ctx.fillStyle = pal.hex;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = theme.ink;
      ctx.font = `500 25px ${FONT_SANS}`;
      ctx.fillText(pal.name, sx + 56, sy + 9);
    });

    drawFooter(ctx, w, h, theme, cfg, 68);
    return canvas.toDataURL('image/png');
  }

  const topY = isStory ? 142 : isCompact ? 82 : 108;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText(`SPOTLIGHT TEMA · ${spotlightTheme.tier.toUpperCase()}`, w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 48 : 64}px ${FONT_SERIF}`;
  ctx.fillText(spotlightTheme.name, w / 2, topY + (isCompact ? 56 : 74));

  // Centered large theme miniature
  const miniW = isStory ? 560 : isCompact ? 340 : 440;
  const miniH = isStory ? 760 : isCompact ? 440 : 590;
  const miniX = (w - miniW) / 2;
  const miniY = topY + (isStory ? 132 : isCompact ? 88 : 114);
  drawThemeMiniature(ctx, miniX, miniY, miniW, miniH, spotlightTheme.id, palMain);

  // Palette showcase row below miniature
  const palTop = miniY + miniH + (isStory ? 78 : isCompact ? 44 : 56);
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText(`${spotlightTheme.palettes.length} PILIHAN WARNA TERSEDIA`, w / 2, palTop);

  const count = spotlightTheme.palettes.length;
  const step = Math.min(130, (w - 160) / count);
  const startX = w / 2 - ((count - 1) * step) / 2;
  const dotY = palTop + (isStory ? 74 : isCompact ? 52 : 62);

  spotlightTheme.palettes.forEach((pal, idx) => {
    const px = startX + idx * step;
    ctx.beginPath();
    ctx.arc(px, dotY, isCompact ? 24 : 30, 0, Math.PI * 2);
    ctx.fillStyle = pal.hex;
    ctx.fill();
    ctx.strokeStyle = theme.borderStrong;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = theme.ink;
    ctx.font = `500 ${isCompact ? 14 : 17}px ${FONT_SANS}`;
    const shortPal = pal.name.split(' ')[0];
    ctx.fillText(shortPal, px, dotY + (isCompact ? 46 : 58));
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : 68);
  return canvas.toDataURL('image/png');
}

// 6. NEW: Kartu Testimoni Klien (auto-populated from published portfolio reviews)
function renderTestimonialCard(ratio, theme, cfg, quoteData) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.35);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const centerY = h * 0.48;
  const topY = isStory ? 185 : isLand ? 128 : isCompact ? 105 : 138;

  drawFluxEmblem(ctx, w / 2, topY, isCompact ? 68 : 80, {
    dark: theme.isDark,
    drawFrame: true,
    strokeColor: theme.accent,
    brightColor: theme.accentAlt || theme.accent,
    fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('KATA PENGANTIN INVITEWITHFLUX', w / 2, topY + (isCompact ? 76 : 94));

  // 5 Crisp Stars
  const stars = Math.max(1, Math.min(5, Number(quoteData.rating) || 5));
  const starY = topY + (isCompact ? 122 : 148);
  ctx.fillStyle = theme.accentAlt || theme.accent;
  ctx.font = `600 ${isCompact ? 28 : 34}px ${FONT_SERIF}`;
  ctx.fillText('★ '.repeat(stars).trim(), w / 2, starY);

  // Decorative open quote mark
  ctx.fillStyle = rgba(theme.accent, 0.25);
  ctx.font = `600 ${isCompact ? 96 : 124}px ${FONT_SERIF}`;
  ctx.fillText('“', w / 2, centerY - (isStory ? 190 : isLand ? 100 : 125));

  // Main quote text
  const maxTextW = isLand ? w - 420 : w - 210;
  ctx.fillStyle = theme.ink;
  ctx.font = `italic 500 ${isStory ? 48 : isLand ? 44 : isCompact ? 34 : 40}px ${FONT_SERIF}`;
  const quoteLines = wrapCanvasText(ctx, `“${quoteData.quote}”`, maxTextW);
  const lineH = isStory ? 66 : isLand ? 60 : isCompact ? 48 : 56;
  const blockStart = centerY - ((quoteLines.length - 1) * lineH) / 2 - 20;
  quoteLines.slice(0, 6).forEach((ln, idx) => {
    ctx.fillText(ln, w / 2, blockStart + idx * lineH);
  });

  const afterQuoteY = blockStart + Math.min(6, quoteLines.length) * lineH + (isCompact ? 34 : 48);
  drawHairlineDivider(ctx, w / 2, afterQuoteY, 160, theme.accent, 0.55);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 28 : 34}px ${FONT_SERIF}`;
  ctx.fillText(quoteData.couple || 'Pengantin InviteWithFlux', w / 2, afterQuoteY + (isCompact ? 50 : 62));

  if (quoteData.themeLabel) {
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
    ctx.fillText(`Menggunakan tema ${quoteData.themeLabel}`, w / 2, afterQuoteY + (isCompact ? 84 : 102));
  }

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : isLand ? 66 : 72);
  return canvas.toDataURL('image/png');
}

// 7. NEW: Poster Info Promo / Penawaran Spesial
function renderPromoCard(ratio, theme, cfg, promoData) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.32);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const topY = isStory ? 220 : isLand ? 132 : isCompact ? 110 : 148;
  drawFluxEmblem(ctx, w / 2, topY, isCompact ? 72 : 86, {
    dark: theme.isDark,
    drawFrame: true,
    strokeColor: theme.accent,
    brightColor: theme.accentAlt || theme.accent,
    fillColor: theme.isDark ? theme.bgMid : '#FFFFFF',
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 18 : 24}px ${FONT_SANS}`;
  ctx.fillText(String(promoData.kicker || 'PENAWARAN SPESIAL').toUpperCase(), w / 2, topY + (isCompact ? 84 : 104));

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isStory ? 74 : isLand ? 68 : isCompact ? 50 : 62}px ${FONT_SERIF}`;
  const headLines = wrapCanvasText(ctx, promoData.headline, isLand ? w - 360 : w - 200);
  const headGap = isStory ? 88 : isCompact ? 62 : 76;
  const headStart = topY + (isCompact ? 148 : 182);
  headLines.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, w / 2, headStart + i * headGap));

  // Highlight Price Callout Box
  const boxW = isLand ? 1120 : w - 180;
  const boxX = (w - boxW) / 2;
  const boxY = headStart + Math.min(3, headLines.length) * headGap + (isStory ? 56 : isCompact ? 26 : 40);
  const boxH = isStory ? 340 : isLand ? 250 : isCompact ? 230 : 280;

  drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 30);
  ctx.fillStyle = theme.surfaceHighlight;
  ctx.fill();
  ctx.strokeStyle = theme.borderStrong;
  ctx.lineWidth = 3;
  ctx.stroke();

  if (promoData.oldPrice) {
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 24 : 30}px ${FONT_SANS}`;
    ctx.fillText(promoData.oldPrice, w / 2, boxY + (isCompact ? 64 : 84));
    const ow = ctx.measureText(promoData.oldPrice).width;
    ctx.strokeStyle = theme.inkMuted;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w / 2 - ow / 2 - 6, boxY + (isCompact ? 54 : 74));
    ctx.lineTo(w / 2 + ow / 2 + 6, boxY + (isCompact ? 54 : 74));
    ctx.stroke();
  }

  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isStory ? 92 : isLand ? 84 : isCompact ? 68 : 82}px ${FONT_SERIF}`;
  ctx.fillText(promoData.promoPrice, w / 2, boxY + (isCompact ? 148 : isLand ? 168 : 190));

  ctx.fillStyle = theme.inkMuted;
  ctx.font = `500 ${isCompact ? 20 : 25}px ${FONT_SANS}`;
  ctx.fillText(promoData.subNote, w / 2, boxY + boxH - (isCompact ? 34 : 46));

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : isLand ? 64 : 72);
  return canvas.toDataURL('image/png');
}

function renderHighlightCover(highlight, theme) {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, size, size, theme, 0.5, 0.5);

  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 340, 0, Math.PI * 2);
  ctx.strokeStyle = rgba(theme.accent, 0.6);
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 312, 0, Math.PI * 2);
  ctx.strokeStyle = rgba(theme.accent, 0.24);
  ctx.lineWidth = 2;
  ctx.stroke();

  drawHighlightIcon(ctx, highlight.icon, size / 2, size / 2 - 42, theme.accent);

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.ink;
  ctx.font = `600 54px ${FONT_SERIF}`;
  ctx.fillText(highlight.label, size / 2, size / 2 + 165);

  return canvas.toDataURL('image/png');
}

export default function KitGenerator({ portfolioItems = [] }) {
  const realReviews = useMemo(() => {
    return (portfolioItems || [])
      .filter((item) => item.testimonial_text && item.testimonial_text.trim().length > 0)
      .map((item) => ({
        id: item.id,
        couple:
          item.nama_wanita && item.nama_pria
            ? `${item.nama_wanita} & ${item.nama_pria}`
            : 'Klien InviteWithFlux',
        quote: item.testimonial_text.trim(),
        rating: item.testimonial_rating || 5,
        themeLabel:
          THEME_SHOWCASE_DATA.find((t) => t.id === item.theme)?.name || item.theme || '',
      }));
  }, [portfolioItems]);

  const [selectedThemeId, setSelectedThemeId] = useState('ivory');
  const [selectedRatioId, setSelectedRatioId] = useState('portrait');
  const [spotlightThemeId, setSpotlightThemeId] = useState('deco');
  const [selectedReviewId, setSelectedReviewId] = useState(() => realReviews[0]?.id || 'sample');

  const [quoteForm, setQuoteForm] = useState(() =>
    realReviews[0]
      ? {
          quote: realReviews[0].quote,
          couple: realReviews[0].couple,
          rating: realReviews[0].rating,
          themeLabel: realReviews[0].themeLabel,
        }
      : {
          quote:
            'Tamu-tamu kami langsung memuji tampilannya yang elegan, RSVP-nya juga gampang banget dipakai orang tua.',
          couple: 'Sarah & Naufal',
          rating: 5,
          themeLabel: 'Deco Atelier',
        }
  );

  const [promoForm, setPromoForm] = useState({
    kicker: 'PROMO BULAN INI',
    headline: 'Paket Lengkap Undangan Digital',
    oldPrice: formatRupiah(TIER_CONFIG.premium.originalPrice),
    promoPrice: formatRupiah(TIER_CONFIG.premium.price),
    subNote: '7 Tema Pilihan · QRIS · RSVP & Magic Edit 24 Jam',
  });

  const [cfg, setCfg] = useState({
    handle: '@invitewithflux',
    whatsapp: '',
    commissionText: 'Rp 25.000 – 35.000',
  });

  const [assets, setAssets] = useState({
    collection: '',
    pricelist: '',
    spotlight: '',
    testimonial: '',
    promo: '',
    mitra: '',
    steps: '',
    highlights: [],
  });

  const activeTheme = ASSET_THEMES[selectedThemeId] || ASSET_THEMES.ivory;
  const activeRatio = RATIOS.find((r) => r.id === selectedRatioId) || RATIOS[2];
  const spotlightTheme =
    THEME_SHOWCASE_DATA.find((t) => t.id === spotlightThemeId) || THEME_SHOWCASE_DATA[0];

  const handleSelectReview = (id) => {
    setSelectedReviewId(id);
    const found = realReviews.find((r) => String(r.id) === String(id));
    if (found) {
      setQuoteForm({
        quote: found.quote,
        couple: found.couple,
        rating: found.rating,
        themeLabel: found.themeLabel,
      });
    }
  };

  const generateAll = useCallback(async () => {
    await ensureBrandFonts();
    setAssets({
      collection: renderThemeCollectionCard(activeRatio, activeTheme, cfg),
      pricelist: renderPricelistCard(activeRatio, activeTheme, cfg),
      spotlight: renderSpotlightCard(activeRatio, activeTheme, cfg, spotlightTheme),
      testimonial: renderTestimonialCard(activeRatio, activeTheme, cfg, quoteForm),
      promo: renderPromoCard(activeRatio, activeTheme, cfg, promoForm),
      mitra: renderMitraCard(activeRatio, activeTheme, cfg),
      steps: renderOrderStepsCard(activeRatio, activeTheme, cfg),
      highlights: HIGHLIGHTS.map((h) => ({
        ...h,
        url: renderHighlightCover(h, activeTheme),
      })),
    });
  }, [activeRatio, activeTheme, cfg, spotlightTheme, quoteForm, promoForm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      generateAll();
    }, 150);
    return () => clearTimeout(timer);
  }, [generateAll]);

  const downloadAllHighlights = () => {
    assets.highlights.forEach((h, idx) => {
      setTimeout(() => {
        triggerDownloadUrl(h.url, `highlight-invitewithflux-${activeTheme.id}-${h.id}.png`);
      }, idx * 240);
    });
  };

  const posterCards = [
    {
      id: 'collection',
      title: 'Koleksi 10 Tema',
      desc: 'Menampilkan seluruh 10 tema asli lengkap dengan palet warna.',
      url: assets.collection,
      filename: `invitewithflux-10-tema-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'spotlight',
      title: `Spotlight: ${spotlightTheme.name}`,
      desc: 'Poster khusus untuk memamerkan 1 tema pilihan beserta semua warnanya.',
      url: assets.spotlight,
      filename: `invitewithflux-spotlight-${spotlightTheme.id}-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'testimonial',
      title: 'Kartu Testimoni Klien',
      desc: 'Mengambil ulasan asli dari Portofolio Anda (atau ubah teks bebas).',
      url: assets.testimonial,
      filename: `invitewithflux-testimoni-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'promo',
      title: 'Poster Info Promo',
      desc: 'Untuk pengumuman diskon musiman, harga spesial, atau bundling.',
      url: assets.promo,
      filename: `invitewithflux-promo-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'pricelist',
      title: 'Katalog & Pricelist Paket',
      desc: 'Tersinkron otomatis dengan harga dan durasi paket saat ini.',
      url: assets.pricelist,
      filename: `invitewithflux-pricelist-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'mitra',
      title: 'Flyer Penawaran Mitra',
      desc: 'Siap dikirim ke vendor WO, MUA, atau fotografer via WhatsApp/DM.',
      url: assets.mitra,
      filename: `invitewithflux-mitra-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'steps',
      title: 'Cara Pesan 3 Langkah',
      desc: 'Panduan singkat memesan hingga menyebar undangan personal.',
      url: assets.steps,
      filename: `invitewithflux-cara-pesan-${activeTheme.id}-${activeRatio.id}.png`,
    },
  ];

  const isWideGrid = activeRatio.id === 'landscape';

  return (
    <div className="space-y-8">
      {/* Controls: 13 Theme Presets + 5 Aspect Ratios + Customizers */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">
              Tema Warna Aset ({ASSET_THEME_LIST.length} Preset) ·{' '}
              <span className="font-normal text-slate-500">
                {activeTheme.label} ({activeTheme.source})
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {ASSET_THEME_LIST.map((t) => {
                const active = t.id === selectedThemeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedThemeId(t.id)}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0E0D0B] text-[#FAF6EE] border-[#0E0D0B]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: t.swatch }}
                    />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">Rasio Gambar ({RATIOS.length} Ukuran)</p>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit max-w-full">
              {RATIOS.map((r) => {
                const active = r.id === selectedRatioId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRatioId(r.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#0E0D0B] shadow-xs'
                        : 'text-slate-600 hover:text-[#0E0D0B]'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact & Common Info */}
        <div className="border-t border-slate-100 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Akun Instagram
            </label>
            <input
              type="text"
              value={cfg.handle}
              onChange={(e) => setCfg((p) => ({ ...p, handle: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Nomor WhatsApp (opsional)
            </label>
            <input
              type="text"
              placeholder="Kosongkan agar fokus DM / bio"
              value={cfg.whatsapp}
              onChange={(e) => setCfg((p) => ({ ...p, whatsapp: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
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
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
            />
          </div>
        </div>

        {/* Customizer Row for New Posters: Spotlight + Testimoni + Promo */}
        <div className="border-t border-slate-100 pt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Spotlight Theme Selector */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-800">Pengaturan Poster Spotlight</p>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Pilih Tema yang Dipamerkan</label>
              <select
                value={spotlightThemeId}
                onChange={(e) => setSpotlightThemeId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              >
                {THEME_SHOWCASE_DATA.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.tier} · {t.palettes.length} warna)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Testimonial Source + Editor */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-800">Pengaturan Kartu Testimoni</p>
            {realReviews.length > 0 && (
              <select
                value={selectedReviewId}
                onChange={(e) => handleSelectReview(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              >
                {realReviews.map((rev) => (
                  <option key={rev.id} value={rev.id}>
                    Ambil dari Portofolio: {rev.couple}
                  </option>
                ))}
              </select>
            )}
            <input
              type="text"
              placeholder="Nama Pasangan"
              value={quoteForm.couple}
              onChange={(e) => setQuoteForm((p) => ({ ...p, couple: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
            />
            <textarea
              rows={2}
              placeholder="Kutipan testimoni..."
              value={quoteForm.quote}
              onChange={(e) => setQuoteForm((p) => ({ ...p, quote: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
            />
          </div>

          {/* Promo Poster Inputs */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-800">Pengaturan Poster Info Promo</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Label (mis. PROMO)"
                value={promoForm.kicker}
                onChange={(e) => setPromoForm((p) => ({ ...p, kicker: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
              <input
                type="text"
                placeholder="Harga Promo"
                value={promoForm.promoPrice}
                onChange={(e) => setPromoForm((p) => ({ ...p, promoPrice: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <input
              type="text"
              placeholder="Judul Promo"
              value={promoForm.headline}
              onChange={(e) => setPromoForm((p) => ({ ...p, headline: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
            />
            <input
              type="text"
              placeholder="Keterangan singkat"
              value={promoForm.subNote}
              onChange={(e) => setPromoForm((p) => ({ ...p, subNote: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
            />
          </div>
        </div>
      </div>

      {/* 7 Poster Grid */}
      <div className={`grid gap-6 ${isWideGrid ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'}`}>
        {posterCards.map((card) => (
          <div key={card.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className={`bg-slate-100 ${activeRatio.aspectClass} w-full overflow-hidden`}>
              {card.url ? (
                <img
                  src={card.url}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                  Menyiapkan gambar…
                </div>
              )}
            </div>
            <div className="p-4 flex flex-col flex-1 gap-3">
              <div>
                <h3 className="text-sm font-serif font-semibold text-[#0E0D0B]">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {activeRatio.w} × {activeRatio.h} px · {activeTheme.label}
                </p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
              </div>
              <button
                type="button"
                disabled={!card.url}
                onClick={() => triggerDownloadUrl(card.url, card.filename)}
                className="mt-auto w-full px-4 py-2.5 rounded-xl bg-[#0E0D0B] text-[#FAF6EE] hover:bg-[#1E1A15] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50"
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
              Mengikuti tema warna <strong>{activeTheme.label}</strong> yang sedang dipilih.
            </p>
          </div>
          <button
            type="button"
            disabled={assets.highlights.length === 0}
            onClick={downloadAllHighlights}
            className="px-5 py-2.5 rounded-xl bg-[#1D3B2E] text-[#FAF7F1] hover:bg-[#152C22] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            Unduh Semua (5 PNG)
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {assets.highlights.map((h) => (
            <div key={h.id} className="flex flex-col items-center gap-2.5">
              <div className="w-full aspect-square rounded-full overflow-hidden border border-slate-200">
                {h.url && (
                  <img src={h.url} alt={`Cover Highlight ${h.label}`} className="w-full h-full object-cover" />
                )}
              </div>
              <button
                type="button"
                onClick={() => triggerDownloadUrl(h.url, `highlight-invitewithflux-${activeTheme.id}-${h.id}.png`)}
                className="text-xs font-semibold text-slate-700 hover:text-[#1D3B2E] transition-colors cursor-pointer whitespace-nowrap"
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
