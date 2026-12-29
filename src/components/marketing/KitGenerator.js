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
  drawNoPhotoMonogramVisual,
  drawPhoneMockupFrame,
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

// 1. Katalog & Pricelist (16 Tema + Tanpa Foto + Parallax)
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
      bullets: ['4 Tema (termasuk Serambi 2-Layer)', 'Support Mode Tanpa Foto', '2 Foto Galeri & 1 Rekening', 'Aktif 3 Bulan'],
      summary: '4 Tema · Tanpa Foto Ready · 2 Foto · 1 Rekening · 3 Bulan',
      highlight: false,
    },
    {
      data: TIER_CONFIG.premium,
      tag: 'PALING DIMINATI',
      bullets: ['10 Tema (+Nabawi & Pavilion 3-Layer)', '6 Foto, Multi-Rekening & QRIS', 'RSVP, CSV & Magic Edit 24/7', 'Aktif 6 Bulan'],
      summary: '10 Tema · Gerbang 3-Layer · QRIS · RSVP & Magic Edit · 6 Bulan',
      highlight: true,
    },
    {
      data: TIER_CONFIG.exclusive,
      tag: 'TERIMA BERES',
      bullets: ['Semua 16 Tema (Diorama 4-Layer)', '12 Foto, Video & Kado Fisik', 'Ekspor PDF Resmi & Input Admin', 'Aktif 1 Tahun'],
      summary: 'Semua 16 Tema · Diorama 4-Layer · Video · PDF Resmi · 1 Tahun',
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
        ctx.font = `500 21px ${FONT_SANS}`;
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
        ctx.font = `500 23px ${FONT_SANS}`;
        ctx.fillText(line, cardX + 68, y + 214 + idx * 44);
      });
    } else {
      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 ${isCompact ? 18 : 21}px ${FONT_SANS}`;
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
    { n: '02', t: '16 Tema & Tanpa Foto', d: 'Lengkap dengan pembuka diorama, RSVP, QRIS & Magic Edit 24 jam.' },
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
      ctx.font = `500 22px ${FONT_SANS}`;
      const lines = wrapCanvasText(ctx, it.d, rw - 146);
      lines.forEach((ln, li) => ctx.fillText(ln, rx + 112, iy + 112 + li * 30));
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
    ctx.font = `500 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, it.d, boxW - 140);
    lines.forEach((ln, li) => ctx.fillText(ln, boxX + 106, iy + (isCompact ? 72 : isStory ? 108 : 92) + li * 27));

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
      title: 'Pilih Tema, Warna & Mode',
      desc: 'Tersedia 16 tema berpalet unik. Pilih Mode Foto atau Mode Tanpa Foto mulai Rp 49.000.',
    },
    {
      num: '02',
      title: 'Kirim Data Mempelai',
      desc: 'Isi formulir singkat: nama, jadwal, lokasi peta, foto/ilustrasi, serta rekening/QRIS.',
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
      ctx.font = `600 34px ${FONT_SERIF}`;
      ctx.fillText(s.title, cx + 46, sy + 224);

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 23px ${FONT_SANS}`;
      const lines = wrapCanvasText(ctx, s.desc, colW - 92);
      lines.forEach((ln, li) => ctx.fillText(ln, cx + 46, sy + 278 + li * 34));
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
    ctx.font = `600 ${isCompact ? 28 : 36}px ${FONT_SERIF}`;
    ctx.fillText(s.title, boxX + (isCompact ? 148 : 182), sy + (isCompact ? 62 : isStory ? 96 : 80));

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 18 : 23}px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, s.desc, boxW - (isCompact ? 182 : 226));
    lines.forEach((ln, li) => {
      ctx.fillText(ln, boxX + (isCompact ? 148 : 182), sy + (isCompact ? 100 : isStory ? 144 : 122) + li * 30);
    });

    sy += sh + sgap;
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 110 : 72);
  return canvas.toDataURL('image/png');
}

// 4. Koleksi Lengkap 16 Tema (responsive 4x4, 2x8 story, 8x2 banner)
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

  const topY = isStory ? 130 : isLand ? 88 : isCompact ? 76 : 98;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
  ctx.fillText('INVITEWITHFLUX · BASIC · PREMIUM · EXCLUSIVE', w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 46 : 58}px ${FONT_SERIF}`;
  ctx.fillText('Koleksi 16 Tema', w / 2, topY + (isStory ? 72 : 58));

  ctx.fillStyle = theme.inkMuted;
  ctx.font = `500 ${isCompact ? 18 : 22}px ${FONT_SANS}`;
  ctx.fillText('Termasuk 6 Tema Pembuka Scenic Parallax & Mode Tanpa Foto', w / 2, topY + (isStory ? 116 : 96));

  const cols = isStory ? 2 : isLand ? 8 : 4;
  const rows = isStory ? 8 : isLand ? 2 : 4;
  const padX = isLand ? 86 : isCompact ? 54 : 66;
  const gapX = isLand ? 22 : isStory ? 22 : 18;
  const gapY = isLand ? 28 : isStory ? 14 : 18;
  const gridTop = topY + (isStory ? 154 : isLand ? 132 : isCompact ? 128 : 144);
  const availH = h - gridTop - (isStory ? 190 : isLand ? 132 : 144);
  const cellW = (w - padX * 2 - gapX * (cols - 1)) / cols;
  const cellH = (availH - gapY * (rows - 1)) / rows;

  THEME_SHOWCASE_DATA.forEach((th, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padX + col * (cellW + gapX);
    const y = gridTop + row * (cellH + gapY);

    if (isStory) {
      drawRoundedRectPath(ctx, x, y, cellW, cellH, 16);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      const mW = 88;
      drawThemeMiniature(ctx, x + 12, y + 12, mW, cellH - 24, th.id, th.palettes[0]);

      const tx = x + mW + 24;
      ctx.textAlign = 'left';
      ctx.fillStyle = theme.accent;
      ctx.font = `700 13px ${FONT_SANS}`;
      ctx.fillText(th.tier.toUpperCase(), tx, y + 36);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 20px ${FONT_SERIF}`;
      const nm = wrapCanvasText(ctx, th.name.replace(' Minimalist', '').replace(' Editorial', ''), cellW - mW - 34);
      nm.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, tx, y + 66 + li * 23));

      th.palettes.slice(0, 5).forEach((pal, pIdx) => {
        ctx.beginPath();
        ctx.arc(tx + 8 + pIdx * 23, y + cellH - 24, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    } else {
      const labelSpace = isCompact ? 38 : isLand ? 52 : 48;
      const cardMiniH = Math.max(96, cellH - labelSpace);
      drawThemeMiniature(ctx, x, y, cellW, cardMiniH, th.id, th.palettes[0]);

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.ink;
      ctx.font = `600 ${isCompact ? 14 : isLand ? 16 : 16}px ${FONT_SERIF}`;
      const shortName = th.name.replace(' Minimalist', '').replace(' Editorial', '').replace(' Courtyard', '');
      ctx.fillText(shortName, x + cellW / 2, y + cardMiniH + (isCompact ? 20 : 22));

      const dotSpacing = isLand ? 16 : 15;
      const dots = th.palettes.slice(0, 5);
      const startDotX = x + cellW / 2 - ((dots.length - 1) * dotSpacing) / 2;
      dots.forEach((pal, pIdx) => {
        ctx.beginPath();
        ctx.arc(startDotX + pIdx * dotSpacing, y + cardMiniH + (isCompact ? 33 : 40), isCompact ? 4.5 : 5, 0, Math.PI * 2);
        ctx.fillStyle = pal.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 96 : isLand ? 54 : 64);
  return canvas.toDataURL('image/png');
}

// 5. Spotlight 1 Tema (all 16 themes selectable)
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
  ctx.font = `600 ${isCompact ? 46 : 62}px ${FONT_SERIF}`;
  ctx.fillText(spotlightTheme.name, w / 2, topY + (isCompact ? 56 : 74));

  const miniW = isStory ? 560 : isCompact ? 340 : 440;
  const miniH = isStory ? 760 : isCompact ? 440 : 590;
  const miniX = (w - miniW) / 2;
  const miniY = topY + (isStory ? 132 : isCompact ? 88 : 114);
  drawThemeMiniature(ctx, miniX, miniY, miniW, miniH, spotlightTheme.id, palMain);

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

// 6. Kartu Testimoni Klien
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

  const stars = Math.max(1, Math.min(5, Number(quoteData.rating) || 5));
  const starY = topY + (isCompact ? 122 : 148);
  ctx.fillStyle = theme.accentAlt || theme.accent;
  ctx.font = `600 ${isCompact ? 28 : 34}px ${FONT_SERIF}`;
  ctx.fillText('★ '.repeat(stars).trim(), w / 2, starY);

  ctx.fillStyle = rgba(theme.accent, 0.25);
  ctx.font = `600 ${isCompact ? 96 : 124}px ${FONT_SERIF}`;
  ctx.fillText('“', w / 2, centerY - (isStory ? 190 : isLand ? 100 : 125));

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

// 7. Poster Info Promo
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

// 8. NEW CONCEPT 1: Mode Tanpa Foto / Syar'i Ready
function renderNoPhotoFeatureCard(ratio, theme, cfg, mockupCouple) {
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

  const initials = (mockupCouple || 'Rania & Bagas')
    .split('&')
    .map((s) => s.trim().charAt(0).toUpperCase())
    .filter(Boolean)
    .slice(0, 2)
    .join(' & ') || 'R & B';

  const points = [
    { t: 'Ilustrasi Cat Air & Monogram Murni', d: 'Tersedia set Islami, Adat, Universal, atau Monogram inisial murni.' },
    { t: 'Bebas Atur Per Bagian', d: 'Pisah kontrol foto Sampul, Profil Mempelai, maupun Galeri secara fleksibel.' },
    { t: 'Hadir di Semua 16 Tema', d: 'Tersedia sejak paket Basic hingga Diorama Exclusive.' },
  ];

  if (isLand) {
    drawNoPhotoMonogramVisual(ctx, 380, h / 2 - 20, 420, 560, theme, initials);

    const rx = 680;
    const rw = w - rx - 110;
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText('FITUR PRIVASI & SYAR’I READY', rx, 174);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 60px ${FONT_SERIF}`;
    const hd = wrapCanvasText(ctx, 'Elegan Meski Tanpa Foto Pre-Wedding', rw);
    hd.forEach((ln, i) => ctx.fillText(ln, rx, 248 + i * 70));

    points.forEach((pt, idx) => {
      const py = 432 + idx * 144;
      drawRoundedRectPath(ctx, rx, py, rw, 120, 20);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = theme.accent;
      ctx.font = `600 26px ${FONT_SERIF}`;
      ctx.fillText(`0${idx + 1}`, rx + 32, py + 52);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 28px ${FONT_SERIF}`;
      ctx.fillText(pt.t, rx + 96, py + 48);

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 21px ${FONT_SANS}`;
      ctx.fillText(pt.d, rx + 96, py + 86);
    });

    drawFooter(ctx, w, h, theme, cfg, 62);
    return canvas.toDataURL('image/png');
  }

  const topY = isStory ? 138 : isCompact ? 78 : 102;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
  ctx.fillText('FITUR PRIVASI · SYAR’I & ADAT READY', w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 42 : 56}px ${FONT_SERIF}`;
  const head = wrapCanvasText(ctx, 'Tetap Berkelas Tanpa Foto Wajah', w - 180);
  head.forEach((ln, i) => ctx.fillText(ln, w / 2, topY + (isCompact ? 50 : 68) + i * (isCompact ? 48 : 64)));

  const archW = isStory ? 440 : isCompact ? 270 : 350;
  const archH = isStory ? 560 : isCompact ? 340 : 445;
  const archCy = topY + (isStory ? 485 : isCompact ? 315 : 410);
  drawNoPhotoMonogramVisual(ctx, w / 2, archCy, archW, archH, theme, initials);

  let py = archCy + archH / 2 + (isStory ? 66 : isCompact ? 34 : 46);
  const ph = isStory ? 152 : isCompact ? 96 : 122;
  const pgap = isStory ? 22 : isCompact ? 12 : 16;
  const px = 86;
  const pw = w - px * 2;

  points.forEach((pt, idx) => {
    drawRoundedRectPath(ctx, px, py, pw, ph, 20);
    ctx.fillStyle = theme.surface;
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 ${isCompact ? 26 : 32}px ${FONT_SERIF}`;
    ctx.fillText(`0${idx + 1}`, px + 30, py + (isCompact ? 48 : 62));

    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 22 : 28}px ${FONT_SERIF}`;
    ctx.fillText(pt.t, px + 92, py + (isCompact ? 42 : 52));

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 16 : 20}px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, pt.d, pw - 120);
    lines.forEach((ln, li) => ctx.fillText(ln, px + 92, py + (isCompact ? 70 : 86) + li * 25));

    py += ph + pgap;
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 105 : 64);
  return canvas.toDataURL('image/png');
}

// 9. NEW CONCEPT 2: Matriks Perbandingan Tier (Basic vs Premium vs Exclusive)
function renderTierComparisonCard(ratio, theme, cfg) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.25);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const topY = isStory ? 136 : isLand ? 86 : isCompact ? 74 : 96;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
  ctx.fillText('PERBANDINGAN PAKET LENGKAP', w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 46 : 58}px ${FONT_SERIF}`;
  ctx.fillText('Basic vs Premium vs Exclusive', w / 2, topY + (isCompact ? 50 : 62));

  const rows = [
    { label: 'Harga Sekali Bayar', basic: 'Rp 49rb', premium: 'Rp 84rb', exclusive: 'Rp 139rb' },
    { label: 'Jumlah Pilihan Tema', basic: '4 Tema', premium: '10 Tema', exclusive: '16 Tema' },
    { label: 'Pembuka Scenic Parallax', basic: '2-Layer', premium: 'Gerbang 3-Layer', exclusive: 'Diorama 4-Layer' },
    { label: 'Mode Tanpa Foto / Syar’i', basic: '✓', premium: '✓', exclusive: '✓' },
    { label: 'Foto Galeri & Video', basic: '2 Foto', premium: '6 Foto', exclusive: '12 Foto + Video' },
    { label: 'QRIS & Kado Fisik', basic: '1 Rek', premium: 'Multi + QRIS', exclusive: '+Kado Fisik' },
    { label: 'Magic Edit 24/7 & Ekspor', basic: 'Dasar', premium: 'Edit + CSV', exclusive: 'Edit + PDF Resmi' },
    { label: 'Masa Aktif Undangan', basic: '3 Bulan', premium: '6 Bulan', exclusive: '1 Tahun' },
  ];

  const padX = isLand ? 120 : 68;
  const tableW = w - padX * 2;
  const colLabelW = Math.round(tableW * 0.40);
  const colValW = (tableW - colLabelW) / 3;
  const tableTop = topY + (isStory ? 132 : isLand ? 104 : isCompact ? 86 : 104);
  const availH = h - tableTop - (isStory ? 185 : isLand ? 126 : 140);
  const headerH = isStory ? 96 : isCompact ? 68 : 78;
  const rowH = (availH - headerH) / rows.length;

  // Table outer container
  drawRoundedRectPath(ctx, padX, tableTop, tableW, availH, 24);
  ctx.fillStyle = theme.surface;
  ctx.fill();
  ctx.strokeStyle = theme.borderStrong;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Highlight column background for Premium
  const premX = padX + colLabelW + colValW;
  ctx.fillStyle = theme.surfaceHighlight;
  ctx.fillRect(premX, tableTop + 4, colValW, availH - 8);

  // Header row
  ctx.textAlign = 'left';
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `700 ${isCompact ? 15 : 18}px ${FONT_SANS}`;
  ctx.fillText('FITUR UTAMA', padX + 24, tableTop + headerH / 2 + 6);

  [
    { name: 'Basic', x: padX + colLabelW, hi: false },
    { name: 'Premium', x: premX, hi: true },
    { name: 'Exclusive', x: premX + colValW, hi: false },
  ].forEach((c) => {
    ctx.textAlign = 'center';
    ctx.fillStyle = c.hi ? theme.accent : theme.ink;
    ctx.font = `700 ${isCompact ? 17 : 21}px ${FONT_SERIF}`;
    ctx.fillText(c.name, c.x + colValW / 2, tableTop + headerH / 2 + 7);
  });

  rows.forEach((r, idx) => {
    const ry = tableTop + headerH + idx * rowH;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX + 14, ry);
    ctx.lineTo(padX + tableW - 14, ry);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 16 : isStory ? 21 : 19}px ${FONT_SANS}`;
    ctx.fillText(r.label, padX + 24, ry + rowH / 2 + 6);

    [
      { val: r.basic, x: padX + colLabelW, hi: false },
      { val: r.premium, x: premX, hi: true },
      { val: r.exclusive, x: premX + colValW, hi: false },
    ].forEach((cell) => {
      ctx.textAlign = 'center';
      ctx.fillStyle = cell.hi ? theme.accent : theme.inkMuted;
      ctx.font = `${cell.hi ? '700' : '500'} ${isCompact ? 16 : isStory ? 20 : 18}px ${FONT_SANS}`;
      ctx.fillText(cell.val, cell.x + colValW / 2, ry + rowH / 2 + 6);
    });
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 96 : isLand ? 54 : 64);
  return canvas.toDataURL('image/png');
}

// 10. NEW CONCEPT 3: Edukasi / Checklist Persiapan Pernikahan
function renderWeddingChecklistCard(ratio, theme, cfg, checklistTitle) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.25);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const items = [
    { badge: 'H-30', title: 'Pilih Tema & Kumpulkan Data', desc: 'Tentukan tema, warna, jadwal akad/resepsi, dan mode foto atau tanpa foto.' },
    { badge: 'H-14', title: 'Uji Coba Link & Peta Lokasi', desc: 'Pastikan titik Google Maps akurat, lagu latar sesuai, dan nama mempelai tepat.' },
    { badge: 'H-7', title: 'Sebar Undangan Bertahap via WA', desc: 'Gunakan fitur sapa nama tamu personal agar undangan terasa lebih hormat.' },
    { badge: 'H-3', title: 'Rekap Kehadiran Tamu (RSVP)', desc: 'Ekspor daftar konfirmasi hadir dari dashboard untuk koordinasi katering & meja.' },
    { badge: 'HARI-H', title: 'Aktifkan QRIS & Buku Tamu', desc: 'Biarkan doa restu & tanda kasih tercatat rapi hingga momen bahagia selesai.' },
  ];

  const topY = isStory ? 138 : isLand ? 92 : isCompact ? 76 : 98;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
  ctx.fillText('SIMPAN CHECKLIST INI · PANDUAN PENGANTIN', w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 42 : 56}px ${FONT_SERIF}`;
  ctx.fillText(checklistTitle || '5 Langkah Sebar Undangan', w / 2, topY + (isCompact ? 50 : 62));

  if (isLand) {
    const padX = 86;
    const gap = 22;
    const colW = (w - padX * 2 - gap * 4) / 5;
    const cy = 248;
    const ch = 620;

    items.forEach((it, idx) => {
      const x = padX + idx * (colW + gap);
      drawRoundedRectPath(ctx, x, cy, colW, ch, 24);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      drawRoundedRectPath(ctx, x + 28, cy + 32, colW - 56, 44, 14);
      ctx.fillStyle = theme.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.ctaText;
      ctx.font = `700 18px ${FONT_SANS}`;
      ctx.fillText(it.badge, x + colW / 2, cy + 61);

      ctx.textAlign = 'left';
      ctx.fillStyle = theme.ink;
      ctx.font = `600 28px ${FONT_SERIF}`;
      const tl = wrapCanvasText(ctx, it.title, colW - 52);
      tl.forEach((ln, li) => ctx.fillText(ln, x + 26, cy + 132 + li * 36));

      ctx.fillStyle = theme.inkMuted;
      ctx.font = `500 20px ${FONT_SANS}`;
      const dl = wrapCanvasText(ctx, it.desc, colW - 52);
      dl.forEach((ln, li) => ctx.fillText(ln, x + 26, cy + 258 + li * 30));
    });

    drawFooter(ctx, w, h, theme, cfg, 60);
    return canvas.toDataURL('image/png');
  }

  const boxX = isCompact ? 74 : 84;
  const boxW = w - boxX * 2;
  let y = topY + (isStory ? 132 : isCompact ? 94 : 114);
  const availH = h - y - (isStory ? 185 : 140);
  const gap = isStory ? 24 : isCompact ? 12 : 18;
  const rowH = (availH - gap * (items.length - 1)) / items.length;

  items.forEach((it) => {
    drawRoundedRectPath(ctx, boxX, y, boxW, rowH, 22);
    ctx.fillStyle = theme.surface;
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const badgeW = isCompact ? 104 : 124;
    drawRoundedRectPath(ctx, boxX + 22, y + rowH / 2 - 24, badgeW, 48, 14);
    ctx.fillStyle = theme.accent;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = theme.ctaText;
    ctx.font = `700 ${isCompact ? 16 : 19}px ${FONT_SANS}`;
    ctx.fillText(it.badge, boxX + 22 + badgeW / 2, y + rowH / 2 + 7);

    const tx = boxX + 22 + badgeW + 26;
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 23 : isStory ? 30 : 27}px ${FONT_SERIF}`;
    ctx.fillText(it.title, tx, y + rowH * 0.42);

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 ${isCompact ? 16 : isStory ? 21 : 19}px ${FONT_SANS}`;
    const lines = wrapCanvasText(ctx, it.desc, boxW - badgeW - 76);
    lines.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, tx, y + rowH * 0.68 + li * 25));

    y += rowH + gap;
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 96 : 64);
  return canvas.toDataURL('image/png');
}

// 11. NEW CONCEPT 4: Undangan Cetak vs Undangan Digital
function renderPrintVsDigitalCard(ratio, theme, cfg) {
  const { w, h } = ratio;
  const isLand = ratio.id === 'landscape';
  const isCompact = ratio.id === 'square';
  const isStory = ratio.id === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawThemedBackground(ctx, w, h, theme, 0.5, 0.25);
  drawThemedBorder(ctx, w, h, theme, isStory ? 44 : 34);

  const pairs = [
    { topic: 'Biaya Pembuatan', print: 'Rp 1,5 Jt – 4 Jt / ratusan pcs', digital: 'Mulai Rp 49.000 sekali bayar' },
    { topic: 'Jangkauan Sebar', print: 'Harus kirim kurir / antar fisik', digital: 'Sekali ketuk ke WA seluruh dunia' },
    { topic: 'Jika Ada Revisi', print: 'Salah ketik harus cetak ulang', digital: 'Magic Edit 24 jam langsung ganti' },
    { topic: 'Navigasi Lokasi', print: 'Denah statis rawan nyasar', digital: 'Tombol Google Maps langsung arahkan' },
    { topic: 'Konfirmasi & Kado', print: 'Dicatat manual & rawan lupa', digital: 'RSVP real-time, QRIS & ekspor PDF' },
  ];

  const topY = isStory ? 138 : isLand ? 88 : isCompact ? 76 : 98;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
  ctx.fillText('KENAPA PINDAH KE DIGITAL?', w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 42 : 56}px ${FONT_SERIF}`;
  ctx.fillText('Cetak Fisik vs Undangan Digital', w / 2, topY + (isCompact ? 50 : 62));

  const padX = isLand ? 120 : 72;
  const gap = isLand ? 40 : 20;
  const colW = (w - padX * 2 - gap) / 2;
  const startY = topY + (isStory ? 140 : isLand ? 114 : 104);
  const bodyH = h - startY - (isStory ? 190 : isLand ? 132 : 144);
  const headH = isCompact ? 62 : 76;
  const itemH = (bodyH - headH) / pairs.length;

  // Left Col: Cetak Fisik
  drawRoundedRectPath(ctx, padX, startY, colW, bodyH, 24);
  ctx.fillStyle = theme.surface;
  ctx.fill();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `700 ${isCompact ? 19 : 24}px ${FONT_SERIF}`;
  ctx.fillText('Undangan Cetak', padX + colW / 2, startY + headH / 2 + 8);

  // Right Col: InviteWithFlux Digital
  const rx = padX + colW + gap;
  drawRoundedRectPath(ctx, rx, startY, colW, bodyH, 24);
  ctx.fillStyle = theme.surfaceHighlight;
  ctx.fill();
  ctx.strokeStyle = theme.borderStrong;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = `700 ${isCompact ? 19 : 24}px ${FONT_SERIF}`;
  ctx.fillText('InviteWithFlux Digital', rx + colW / 2, startY + headH / 2 + 8);

  pairs.forEach((p, idx) => {
    const iy = startY + headH + idx * itemH;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX + 18, iy);
    ctx.lineTo(padX + colW - 18, iy);
    ctx.moveTo(rx + 18, iy);
    ctx.lineTo(rx + colW - 18, iy);
    ctx.stroke();

    // Left text
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `700 ${isCompact ? 14 : 16}px ${FONT_SANS}`;
    ctx.fillText(p.topic.toUpperCase(), padX + 24, iy + itemH * 0.34);

    ctx.font = `500 ${isCompact ? 16 : isStory ? 21 : 19}px ${FONT_SANS}`;
    const l1 = wrapCanvasText(ctx, p.print, colW - 48);
    l1.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, padX + 24, iy + itemH * 0.60 + li * 24));

    // Right text
    ctx.fillStyle = theme.accent;
    ctx.font = `700 ${isCompact ? 14 : 16}px ${FONT_SANS}`;
    ctx.fillText(p.topic.toUpperCase(), rx + 24, iy + itemH * 0.34);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isCompact ? 16 : isStory ? 21 : 19}px ${FONT_SANS}`;
    const l2 = wrapCanvasText(ctx, p.digital, colW - 48);
    l2.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, rx + 24, iy + itemH * 0.60 + li * 24));
  });

  drawFooter(ctx, w, h, theme, cfg, isStory ? 96 : isLand ? 54 : 64);
  return canvas.toDataURL('image/png');
}

// 12. NEW CONCEPT 5: Mockup HP Sample Undangan
function renderPhoneMockupCard(ratio, theme, cfg, spotlightTheme, mockupData) {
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

  const palMain = spotlightTheme.palettes[0];

  if (isLand) {
    drawPhoneMockupFrame(ctx, 420, 120, 400, 810, spotlightTheme.id, palMain, mockupData.couple, mockupData.date);

    const rx = 740;
    const rw = w - rx - 120;
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.accent;
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.fillText(`TAMPILAN DI HP TAMU · ${spotlightTheme.tier.toUpperCase()}`, rx, 224);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 66px ${FONT_SERIF}`;
    const nm = wrapCanvasText(ctx, spotlightTheme.name, rw);
    nm.forEach((ln, i) => ctx.fillText(ln, rx, 310 + i * 78));

    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 25px ${FONT_SANS}`;
    const desc = wrapCanvasText(
      ctx,
      'Ringan dibuka di semua HP tamu, lengkap dengan pembuka paralaks, hitung mundur, Google Maps, dan RSVP sekali ketuk.',
      rw
    );
    desc.forEach((ln, i) => ctx.fillText(ln, rx, 480 + i * 38));

    const pillY = 660;
    drawRoundedRectPath(ctx, rx, pillY, 440, 74, 37);
    ctx.fillStyle = theme.ctaBg;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.ctaText;
    ctx.font = `700 22px ${FONT_SANS}`;
    ctx.fillText('LIHAT 16 DEMO INTERAKTIF', rx + 220, pillY + 45);

    drawFooter(ctx, w, h, theme, cfg, 62);
    return canvas.toDataURL('image/png');
  }

  const topY = isStory ? 132 : isCompact ? 76 : 102;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${isCompact ? 17 : 21}px ${FONT_SANS}`;
  ctx.fillText(`PRATINJAU DI HP TAMU · ${spotlightTheme.tier.toUpperCase()}`, w / 2, topY);

  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${isCompact ? 42 : 56}px ${FONT_SERIF}`;
  ctx.fillText(spotlightTheme.name, w / 2, topY + (isCompact ? 48 : 64));

  const phoneW = isStory ? 540 : isCompact ? 320 : 410;
  const phoneH = isStory ? 1120 : isCompact ? 660 : 850;
  const phoneY = topY + (isStory ? 124 : isCompact ? 80 : 106);
  drawPhoneMockupFrame(ctx, w / 2, phoneY, phoneW, phoneH, spotlightTheme.id, palMain, mockupData.couple, mockupData.date);

  if (isStory) {
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.fillText('Responsif & cepat · Bisa Mode Foto atau Tanpa Foto', w / 2, phoneY + phoneH + 74);
  }

  drawFooter(ctx, w, h, theme, cfg, isStory ? 105 : 64);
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
  const [spotlightThemeId, setSpotlightThemeId] = useState('mahligai');
  const [selectedReviewId, setSelectedReviewId] = useState(() => realReviews[0]?.id || 'sample');
  const [controlTab, setControlTab] = useState('theme');
  const [categoryFilter, setCategoryFilter] = useState('all');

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
          themeLabel: 'Mahligai Nusantara',
        }
  );

  const [promoForm, setPromoForm] = useState({
    kicker: 'PROMO BULAN INI',
    headline: 'Paket Lengkap Undangan Digital',
    oldPrice: formatRupiah(TIER_CONFIG.premium.originalPrice),
    promoPrice: formatRupiah(TIER_CONFIG.premium.price),
    subNote: '10 Tema Pilihan · Gerbang 3-Layer · QRIS & Magic Edit',
  });

  const [mockupForm, setMockupForm] = useState({
    couple: 'Rania & Bagas',
    date: 'Sabtu · 18 Juli 2027',
    checklistTitle: '5 Langkah Sebar Undangan',
  });

  const [cfg, setCfg] = useState({
    handle: '@invitewithflux',
    whatsapp: '',
    commissionText: 'Rp 25.000 – 35.000',
  });

  const [assets, setAssets] = useState({
    collection: '',
    spotlight: '',
    mockup: '',
    nophoto: '',
    pricelist: '',
    comparison: '',
    printvsdigital: '',
    checklist: '',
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
      spotlight: renderSpotlightCard(activeRatio, activeTheme, cfg, spotlightTheme),
      mockup: renderPhoneMockupCard(activeRatio, activeTheme, cfg, spotlightTheme, mockupForm),
      nophoto: renderNoPhotoFeatureCard(activeRatio, activeTheme, cfg, mockupForm.couple),
      pricelist: renderPricelistCard(activeRatio, activeTheme, cfg),
      comparison: renderTierComparisonCard(activeRatio, activeTheme, cfg),
      printvsdigital: renderPrintVsDigitalCard(activeRatio, activeTheme, cfg),
      checklist: renderWeddingChecklistCard(activeRatio, activeTheme, cfg, mockupForm.checklistTitle),
      testimonial: renderTestimonialCard(activeRatio, activeTheme, cfg, quoteForm),
      promo: renderPromoCard(activeRatio, activeTheme, cfg, promoForm),
      mitra: renderMitraCard(activeRatio, activeTheme, cfg),
      steps: renderOrderStepsCard(activeRatio, activeTheme, cfg),
      highlights: HIGHLIGHTS.map((h) => ({
        ...h,
        url: renderHighlightCover(h, activeTheme),
      })),
    });
  }, [activeRatio, activeTheme, cfg, spotlightTheme, quoteForm, promoForm, mockupForm]);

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
      category: 'product',
      title: 'Koleksi 16 Tema Lengkap',
      desc: 'Menampilkan seluruh 16 tema asli lengkap dengan palet warnanya.',
      url: assets.collection,
      filename: `invitewithflux-16-tema-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'spotlight',
      category: 'product',
      title: `Spotlight: ${spotlightTheme.name}`,
      desc: 'Memamerkan 1 tema pilihan beserta seluruh opsi warnanya.',
      url: assets.spotlight,
      filename: `invitewithflux-spotlight-${spotlightTheme.id}-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'mockup',
      category: 'product',
      title: `Mockup HP: ${spotlightTheme.name}`,
      desc: 'Bingkai smartphone sample undangan siap pasang di Instagram Feed & Story.',
      url: assets.mockup,
      filename: `invitewithflux-mockup-hp-${spotlightTheme.id}-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'nophoto',
      category: 'education',
      title: 'Mode Tanpa Foto (Cat Air / Monogram)',
      desc: 'Edukasi undangan tanpa foto dengan ilustrasi cat air, monogram murni & kontrol per bagian.',
      url: assets.nophoto,
      filename: `invitewithflux-tanpa-foto-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'pricelist',
      category: 'product',
      title: 'Katalog & Pricelist Paket',
      desc: 'Tersinkron otomatis dengan harga & daftar fitur 16 tema saat ini.',
      url: assets.pricelist,
      filename: `invitewithflux-pricelist-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'comparison',
      category: 'education',
      title: 'Perbandingan Tier Paket',
      desc: 'Matriks jelas perbandingan Basic, Premium, dan Exclusive.',
      url: assets.comparison,
      filename: `invitewithflux-perbandingan-tier-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'printvsdigital',
      category: 'education',
      title: 'Undangan Cetak vs Digital',
      desc: 'Konten edukasi manfaat hemat biaya & revisi instan untuk calon pengantin.',
      url: assets.printvsdigital,
      filename: `invitewithflux-cetak-vs-digital-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'checklist',
      category: 'education',
      title: 'Checklist Persiapan Pernikahan',
      desc: 'Infografis save-able H-30 hingga Hari-H sebar undangan.',
      url: assets.checklist,
      filename: `invitewithflux-checklist-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'steps',
      category: 'education',
      title: 'Cara Pesan 3 Langkah',
      desc: 'Panduan singkat memesan hingga menyebar undangan personal.',
      url: assets.steps,
      filename: `invitewithflux-cara-pesan-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'testimonial',
      category: 'social',
      title: 'Kartu Testimoni Klien',
      desc: 'Mengambil ulasan asli dari Portofolio Anda (atau ubah teks bebas).',
      url: assets.testimonial,
      filename: `invitewithflux-testimoni-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'promo',
      category: 'social',
      title: 'Poster Info Promo',
      desc: 'Untuk pengumuman diskon musiman, harga spesial, atau bundling.',
      url: assets.promo,
      filename: `invitewithflux-promo-${activeTheme.id}-${activeRatio.id}.png`,
    },
    {
      id: 'mitra',
      category: 'social',
      title: 'Flyer Penawaran Mitra',
      desc: 'Siap dikirim ke vendor WO, MUA, atau fotografer via WhatsApp/DM.',
      url: assets.mitra,
      filename: `invitewithflux-mitra-${activeTheme.id}-${activeRatio.id}.png`,
    },
  ];

  const filteredPosters =
    categoryFilter === 'all'
      ? posterCards
      : posterCards.filter((c) => c.category === categoryFilter);

  const isWideGrid = activeRatio.id === 'landscape';

  return (
    <div className="space-y-6">
      {/* Compact Tabbed Control Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-serif font-semibold text-[#0E0D0B]">
              Pengaturan Desain & Konten Poster ({posterCards.length} Konsep)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tema aktif: <strong className="text-slate-700">{activeTheme.label}</strong> · Rasio: <strong className="text-slate-700">{activeRatio.label}</strong>
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
            {[
              { id: 'theme', label: 'Warna & Rasio' },
              { id: 'mockup', label: 'Spotlight & HP' },
              { id: 'promo', label: 'Kontak & Promo' },
              { id: 'quote', label: 'Testimoni' },
            ].map((tb) => (
              <button
                key={tb.id}
                type="button"
                onClick={() => setControlTab(tb.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap text-center ${
                  controlTab === tb.id
                    ? 'bg-[#0E0D0B] text-[#FAF6EE]'
                    : 'text-slate-600 hover:text-[#0E0D0B]'
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>
        </div>

        {controlTab === 'theme' && (
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">
                Tema Warna Aset ({ASSET_THEME_LIST.length} Preset) ·{' '}
                <span className="font-normal text-slate-500">
                  {activeTheme.label} ({activeTheme.source})
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {ASSET_THEME_LIST.map((t) => {
                  const active = t.id === selectedThemeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedThemeId(t.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0E0D0B] text-[#FAF6EE] border-[#0E0D0B]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/20 shrink-0"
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
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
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
        )}

        {controlTab === 'mockup' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2 border-t border-slate-100">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Pilih Tema untuk Spotlight & Mockup HP (16 Tema)
              </label>
              <select
                value={spotlightThemeId}
                onChange={(e) => setSpotlightThemeId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              >
                {THEME_SHOWCASE_DATA.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.tier} · {t.palettes.length} warna)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Nama Pasangan Sampel HP
              </label>
              <input
                type="text"
                value={mockupForm.couple}
                onChange={(e) => setMockupForm((p) => ({ ...p, couple: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Judul Poster Checklist
              </label>
              <input
                type="text"
                value={mockupForm.checklistTitle}
                onChange={(e) => setMockupForm((p) => ({ ...p, checklistTitle: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
          </div>
        )}

        {controlTab === 'promo' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Akun Instagram</label>
              <input
                type="text"
                value={cfg.handle}
                onChange={(e) => setCfg((p) => ({ ...p, handle: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Nomor WhatsApp (opsional)</label>
              <input
                type="text"
                placeholder="Kosongkan agar fokus DM / bio"
                value={cfg.whatsapp}
                onChange={(e) => setCfg((p) => ({ ...p, whatsapp: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Teks Komisi Mitra</label>
              <input
                type="text"
                value={cfg.commissionText}
                onChange={(e) => setCfg((p) => ({ ...p, commissionText: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Label Atas Promo</label>
              <input
                type="text"
                value={promoForm.kicker}
                onChange={(e) => setPromoForm((p) => ({ ...p, kicker: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Harga Promo</label>
              <input
                type="text"
                value={promoForm.promoPrice}
                onChange={(e) => setPromoForm((p) => ({ ...p, promoPrice: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Keterangan Promo</label>
              <input
                type="text"
                value={promoForm.subNote}
                onChange={(e) => setPromoForm((p) => ({ ...p, subNote: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
          </div>
        )}

        {controlTab === 'quote' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
            <div className="space-y-2.5">
              {realReviews.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Ambil dari Portofolio</label>
                  <select
                    value={selectedReviewId}
                    onChange={(e) => handleSelectReview(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                  >
                    {realReviews.map((rev) => (
                      <option key={rev.id} value={rev.id}>
                        {rev.couple}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Pasangan</label>
                <input
                  type="text"
                  value={quoteForm.couple}
                  onChange={(e) => setQuoteForm((p) => ({ ...p, couple: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Kutipan Testimoni</label>
              <textarea
                rows={3}
                value={quoteForm.quote}
                onChange={(e) => setQuoteForm((p) => ({ ...p, quote: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `Semua Poster (${posterCards.length})` },
            { id: 'product', label: 'Tema & Produk (4)' },
            { id: 'education', label: 'Edukasi & Perbandingan (5)' },
            { id: 'social', label: 'Mitra & Promo (3)' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                categoryFilter === cat.id
                  ? 'bg-[#0E0D0B] text-[#FAF6EE]'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Poster Grid */}
      <div className={`grid gap-6 ${isWideGrid ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'}`}>
        {filteredPosters.map((card) => (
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
