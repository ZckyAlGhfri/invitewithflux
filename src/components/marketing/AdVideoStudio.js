'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { TIER_CONFIG, formatRupiah } from '@/lib/tierConfig';
import {
  ASSET_THEMES,
  THEME_SHOWCASE_DATA,
  FONT_SERIF,
  FONT_SANS,
  clamp01,
  lerp,
  segmentProgress,
  easeOutCubic,
  easeInOutCubic,
  easeInOutQuart,
  easeOutExpo,
  easeOutBack,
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

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;
const TOTAL_DURATION = 42; // seconds

const SCENES = [
  { id: 'hook', label: 'Pembuka', start: 0, end: 4.8 },
  { id: 'brand', label: 'Brand', start: 4.8, end: 9.2 },
  { id: 'themes1', label: 'Tema 1–5', start: 9.2, end: 17.6 },
  { id: 'themes2', label: 'Tema 6–10', start: 17.6, end: 26.0 },
  { id: 'features', label: 'Fitur', start: 26.0, end: 31.8 },
  { id: 'pricing', label: 'Harga', start: 31.8, end: 37.2 },
  { id: 'cta', label: 'Ajakan', start: 37.2, end: 42.0 },
];

const GOLD_CANVAS_THEME = {
  isDark: false,
  bgTop: '#FAF0D7',
  bgMid: '#F1DFB5',
  bgBottom: '#E3C88B',
  glow: 'rgba(255, 250, 232, 0.55)',
  surface: 'rgba(255, 252, 244, 0.86)',
  border: 'rgba(72, 52, 16, 0.24)',
  ink: '#201809',
  inkMuted: '#584420',
  accent: '#7A5618',
};

const TEAL_CANVAS_THEME = {
  isDark: true,
  bgTop: '#12494F',
  bgMid: '#0D3B40',
  bgBottom: '#072226',
  glow: 'rgba(212, 175, 55, 0.22)',
  surface: 'rgba(255, 255, 255, 0.065)',
  border: 'rgba(240, 212, 132, 0.30)',
  ink: '#FAF6EE',
  inkMuted: '#C6D9DA',
  accent: '#F0D484',
};

// Deterministic subtle floating dust particles
const PARTICLES = Array.from({ length: 28 }, (_, i) => {
  const s1 = ((i * 9301 + 49297) % 233280) / 233280;
  const s2 = (((i + 17) * 9301 + 49297) % 233280) / 233280;
  const s3 = (((i + 43) * 9301 + 49297) % 233280) / 233280;
  return {
    x: s1 * WIDTH,
    y: s2 * HEIGHT,
    radius: 2 + s3 * 4,
    speed: 14 + s2 * 30,
    drift: 14 + s1 * 24,
    phase: s3 * Math.PI * 2,
    alpha: 0.14 + s3 * 0.26,
  };
});

function drawParticles(ctx, time, colorHex, opacity = 1) {
  ctx.save();
  for (const p of PARTICLES) {
    const y = (p.y - time * p.speed + HEIGHT * 4) % HEIGHT;
    const x = p.x + Math.sin(time * 0.65 + p.phase) * p.drift;
    ctx.globalAlpha = p.alpha * opacity;
    ctx.fillStyle = colorHex;
    ctx.beginPath();
    ctx.arc(x, y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawSunburst(ctx, cx, cy, outerRadius, rays, rotation, colorHex, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.strokeStyle = rgba(colorHex, alpha);
  ctx.lineWidth = 1.6;
  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2;
    const inner = i % 2 === 0 ? 110 : 175;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    ctx.lineTo(Math.cos(angle) * outerRadius, Math.sin(angle) * outerRadius);
    ctx.stroke();
  }
  ctx.restore();
}

// Equal-weight 5-card vertical showcase with animated color pickers sweeping live
function drawThemeBatchScene(ctx, time, start, end, themes, canvasTheme, direction, batchLabel) {
  const enterBg = segmentProgress(time, start, start + 0.45);
  const exit = easeInOutCubic(segmentProgress(time, end - 0.55, end));
  const sceneAlpha = Math.min(enterBg, 1 - exit);

  ctx.save();
  ctx.globalAlpha = sceneAlpha;
  drawThemedBackground(ctx, WIDTH, HEIGHT, canvasTheme, direction > 0 ? 0.25 : 0.75, 0.22);
  drawParticles(ctx, time, canvasTheme.accent, 0.45);
  drawThemedBorder(ctx, WIDTH, HEIGHT, canvasTheme, 40);

  // Subtle top brand line
  ctx.textAlign = 'center';
  ctx.fillStyle = canvasTheme.accent;
  ctx.font = `600 22px ${FONT_SANS}`;
  ctx.fillText('INVITEWITHFLUX', WIDTH / 2, 108);

  // Scene Heading
  const headIn = easeOutCubic(segmentProgress(time, start + 0.1, start + 0.75));
  ctx.fillStyle = canvasTheme.ink;
  ctx.font = `600 62px ${FONT_SERIF}`;
  ctx.fillText('Koleksi 10 Tema', WIDTH / 2, 186 + (1 - headIn) * 26);

  ctx.fillStyle = canvasTheme.inkMuted;
  ctx.font = `500 25px ${FONT_SANS}`;
  ctx.fillText(
    `Setiap tema hadir dengan 4–7 pilihan warna  ·  ${batchLabel}`,
    WIDTH / 2,
    236 + (1 - headIn) * 20
  );

  drawHairlineDivider(ctx, WIDTH / 2, 272, 200 * headIn, canvasTheme.accent, 0.5);

  // 5 EQUAL full-width horizontal cards (zero bias toward any single theme)
  const cardW = 928;
  const cardH = 262;
  const gap = 28;
  const startY = 320;
  const cardX = (WIDTH - cardW) / 2;

  const sweepStart = start + 1.0;
  const sweepEnd = end - 0.8;
  const sweepProgress = segmentProgress(time, sweepStart, sweepEnd);

  themes.forEach((theme, idx) => {
    const enterStart = start + 0.25 + idx * 0.14;
    const enterP = easeOutExpo(segmentProgress(time, enterStart, enterStart + 0.85));
    const offsetX = (1 - enterP) * 280 * direction - exit * 120 * direction;

    const y = startY + idx * (cardH + gap);

    // Each card sweeps smoothly across ALL its real palettes with a subtle stagger
    const paletteCount = theme.palettes.length;
    const waveShift = idx * 0.08;
    const localSweep = (sweepProgress * 1.18 + waveShift) % 1;
    const rawIdx = Math.floor(clamp01(localSweep) * paletteCount);
    const activeIdx = Math.min(paletteCount - 1, rawIdx);
    const activePal = theme.palettes[activeIdx];

    // Sliding selection ring position inside the color picker row
    const exactPos = clamp01(sweepProgress * (paletteCount - 0.001) + idx * 0.45) % paletteCount;
    const ringIndex = Math.min(
      paletteCount - 1,
      Math.max(0, Math.round(exactPos))
    );
    const displayPal = theme.palettes[ringIndex] || activePal;

    ctx.save();
    ctx.globalAlpha = sceneAlpha * clamp01(enterP);
    ctx.translate(offsetX, 0);

    // Soft elevated surface
    ctx.save();
    ctx.shadowColor = 'rgba(20, 18, 15, 0.09)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    drawRoundedRectPath(ctx, cardX, y, cardW, cardH, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    // Subtle colored hairline matching active palette
    drawRoundedRectPath(ctx, cardX, y, cardW, cardH, 26);
    ctx.strokeStyle = rgba(displayPal.hex, 0.42);
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Subtle tinted strip on left edge (soft background band, not thick stripe)
    ctx.save();
    drawRoundedRectPath(ctx, cardX, y, cardW, cardH, 26);
    ctx.clip();
    const tint = ctx.createLinearGradient(cardX, y, cardX + 340, y);
    tint.addColorStop(0, rgba(displayPal.hex, 0.09));
    tint.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = tint;
    ctx.fillRect(cardX, y, 340, cardH);
    ctx.restore();

    // Left: miniature invitation screen matching REAL theme layout & active color
    const miniW = 166;
    const miniH = 218;
    drawThemeMiniature(ctx, cardX + 24, y + 22, miniW, miniH, theme.id, displayPal);

    // Right: clean editorial info + LIVE animated color picker
    const tx = cardX + 228;
    ctx.textAlign = 'left';

    ctx.fillStyle = '#6B6459';
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText(
      `${theme.tier.toUpperCase()}   ·   ${paletteCount} PILIHAN WARNA`,
      tx,
      y + 62
    );

    ctx.fillStyle = '#191714';
    ctx.font = `600 42px ${FONT_SERIF}`;
    ctx.fillText(theme.name, tx, y + 114);

    // Active color label synced to color picker
    ctx.fillStyle = displayPal.hex === '#FFFFFF' ? '#141414' : displayPal.hex;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText(`Warna: ${displayPal.name}`, tx, y + 154);

    // Interactive-looking Color Picker Swatch Row
    const swatchR = 19;
    const swatchStep = 56;
    const swatchY = y + 206;
    const swatchStartX = tx + swatchR;

    theme.palettes.forEach((pal, pIdx) => {
      const sx = swatchStartX + pIdx * swatchStep;
      const isSelected = pIdx === ringIndex;

      if (isSelected) {
        // Animated outer focus ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(sx, swatchY, swatchR + 8, 0, Math.PI * 2);
        ctx.strokeStyle = pal.hex === '#E5CFA8' || pal.hex === '#EFE8DB' ? '#8C6A2E' : pal.hex;
        ctx.lineWidth = 3.2;
        ctx.stroke();
        ctx.restore();
      }

      // Swatch dot
      ctx.beginPath();
      ctx.arc(sx, swatchY, isSelected ? swatchR + 1.5 : swatchR - 1.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.hex;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Tiny inner shine check on active swatch
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(sx, swatchY, 5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.fill();
      }
    });

    ctx.restore();
  });

  // Footer micro progress indicator for the 2-batch showcase
  const footY = 1806;
  ctx.textAlign = 'center';
  ctx.fillStyle = canvasTheme.inkMuted;
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillText('Warna dapat diganti sesuai selera & paket pilihan', WIDTH / 2, footY);

  ctx.restore();
}

function renderAdFrame(ctx, time, config) {
  const { handle, tagline } = config;

  // ─────────────────────────────────────────────
  // SCENE 1 (0–4.8s): Hook — Bright Ivory Linen
  // ─────────────────────────────────────────────
  if (time < 5.0) {
    const tTheme = ASSET_THEMES.ivory;
    const enter = easeOutExpo(segmentProgress(time, 0, 1.0));
    const exit = easeInOutCubic(segmentProgress(time, 4.2, 4.95));
    const alpha = 1 - exit;

    ctx.save();
    drawThemedBackground(ctx, WIDTH, HEIGHT, tTheme, 0.5, 0.34);
    drawParticles(ctx, time, tTheme.accentAlt, 0.55 * alpha);
    drawThemedBorder(ctx, WIDTH, HEIGHT, tTheme, 46);

    ctx.globalAlpha = alpha;
    drawSunburst(ctx, WIDTH / 2, 740, 420, 24, time * 0.16, tTheme.accentAlt, 0.16 * enter);

    const ringScale = lerp(0.45, 1.0, enter) * (1 + exit * 0.4);
    ctx.save();
    ctx.translate(WIDTH / 2, 740);
    ctx.scale(ringScale, ringScale);
    ctx.rotate(lerp(0, Math.PI / 4, easeInOutQuart(segmentProgress(time, 1.3, 2.8))));
    ctx.strokeStyle = rgba(tTheme.accent, 0.32);
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, -180, -180, 360, 360, lerp(180, 30, segmentProgress(time, 1.3, 2.8)));
    ctx.stroke();
    ctx.restore();

    const flapOpen = easeInOutCubic(segmentProgress(time, 1.5, 2.8));
    drawFluxEmblem(ctx, WIDTH / 2, 740 - exit * 70, lerp(210, 280, enter), {
      dark: false,
      drawFrame: false,
      strokeColor: tTheme.accent,
      brightColor: tTheme.accentAlt,
      fillColor: tTheme.bgMid,
      flapOpen,
      crestScale: easeOutBack(segmentProgress(time, 0.25, 1.05)),
      alpha,
    });

    const line1 = easeOutCubic(segmentProgress(time, 0.4, 1.1));
    const line2 = easeOutCubic(segmentProgress(time, 0.9, 1.7));
    const sub = easeOutCubic(segmentProgress(time, 1.9, 2.7));

    ctx.textAlign = 'center';
    ctx.fillStyle = tTheme.accentAlt;
    ctx.font = `600 26px ${FONT_SANS}`;
    ctx.globalAlpha = alpha * line1;
    ctx.fillText('UNDANGAN PERNIKAHAN DIGITAL', WIDTH / 2, 1070 + (1 - line1) * 34);

    ctx.fillStyle = tTheme.ink;
    ctx.font = `600 76px ${FONT_SERIF}`;
    ctx.globalAlpha = alpha * line2;
    const hookLines = wrapCanvasText(ctx, 'Masih pakai undangan yang kaku & biasa?', 880);
    hookLines.forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1180 + idx * 94 + (1 - line2) * 44);
    });

    drawHairlineDivider(ctx, WIDTH / 2, 1405, 180 * sub, tTheme.accentAlt, 0.65 * alpha);

    ctx.fillStyle = tTheme.inkMuted;
    ctx.font = `500 32px ${FONT_SANS}`;
    ctx.globalAlpha = alpha * sub;
    ctx.fillText('Saatnya tampil lebih berkelas.', WIDTH / 2, 1485 + (1 - sub) * 26);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 2 (4.8–9.2s): Brand Reveal — Obsidian Gold
  // ─────────────────────────────────────────────
  if (time >= 4.6 && time < 9.5) {
    const tTheme = ASSET_THEMES.obsidian;
    const enter = easeOutExpo(segmentProgress(time, 4.9, 5.9));
    const fadeIn = segmentProgress(time, 4.6, 5.1);
    const exit = easeInOutCubic(segmentProgress(time, 8.7, 9.5));
    const alpha = Math.min(fadeIn, 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawThemedBackground(ctx, WIDTH, HEIGHT, tTheme, 0.5, 0.40);
    drawParticles(ctx, time, tTheme.accent, 0.72);
    drawThemedBorder(ctx, WIDTH, HEIGHT, tTheme, 46);

    for (let i = 0; i < 3; i++) {
      const rp = segmentProgress(time, 4.9 + i * 0.25, 7.2 + i * 0.25);
      ctx.beginPath();
      ctx.arc(WIDTH / 2, 810, lerp(110, 480 + i * 90, easeOutCubic(rp)), 0, Math.PI * 2);
      ctx.strokeStyle = rgba(tTheme.accent, (1 - rp) * 0.35);
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    drawFluxEmblem(ctx, WIDTH / 2, 810 - exit * 60, lerp(165, 255, enter), {
      dark: true,
      drawFrame: true,
      alpha,
    });

    ctx.textAlign = 'center';
    const wordIn = easeOutCubic(segmentProgress(time, 5.5, 6.4));
    ctx.globalAlpha = alpha * wordIn;
    ctx.fillStyle = tTheme.ink;
    ctx.font = `600 92px ${FONT_SERIF}`;
    ctx.fillText('InviteWith', WIDTH / 2 - 108, 1102 + (1 - wordIn) * 34);
    ctx.fillStyle = tTheme.accent;
    ctx.font = `italic 600 92px ${FONT_SERIF}`;
    ctx.fillText('Flux', WIDTH / 2 + 214, 1102 + (1 - wordIn) * 34);

    const tagIn = easeOutCubic(segmentProgress(time, 6.1, 7.0));
    ctx.globalAlpha = alpha * tagIn;
    drawHairlineDivider(ctx, WIDTH / 2, 1162, 220 * tagIn, tTheme.accent, 0.7);
    ctx.fillStyle = tTheme.inkMuted;
    ctx.font = `500 32px ${FONT_SANS}`;
    const subLines = wrapCanvasText(
      ctx,
      tagline || 'Koleksi undangan digital modern dari Flux Collective',
      820
    );
    subLines.forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1240 + idx * 48);
    });

    const metIn = easeOutCubic(segmentProgress(time, 7.0, 7.8));
    ctx.globalAlpha = alpha * metIn;
    ctx.fillStyle = tTheme.accent;
    ctx.font = `600 26px ${FONT_SANS}`;
    ctx.fillText('10 PILIHAN TEMA   ·   40+ PALET WARNA', WIDTH / 2, 1420);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 3A (9.2–17.6s): Themes 1–5 — Paper Editorial
  // ─────────────────────────────────────────────
  if (time >= 9.0 && time < 17.8) {
    drawThemeBatchScene(
      ctx,
      time,
      9.2,
      17.6,
      THEME_SHOWCASE_DATA.slice(0, 5),
      ASSET_THEMES.paper,
      1, // enter from right->left
      'Bagian 1 dari 2'
    );
  }

  // ─────────────────────────────────────────────
  // SCENE 3B (17.6–26.0s): Themes 6–10 — Coastal Mist
  // ─────────────────────────────────────────────
  if (time >= 17.4 && time < 26.2) {
    drawThemeBatchScene(
      ctx,
      time,
      17.6,
      26.0,
      THEME_SHOWCASE_DATA.slice(5, 10),
      ASSET_THEMES.coastal,
      -1, // enter from opposite direction!
      'Bagian 2 dari 2'
    );
  }

  // ─────────────────────────────────────────────
  // SCENE 4 (26.0–31.8s): Core Features — Warm Gold Canvas
  // ─────────────────────────────────────────────
  if (time >= 25.8 && time < 32.1) {
    const fadeIn = segmentProgress(time, 25.8, 26.35);
    const exit = easeInOutCubic(segmentProgress(time, 31.3, 32.1));
    const alpha = Math.min(fadeIn, 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawThemedBackground(ctx, WIDTH, HEIGHT, GOLD_CANVAS_THEME, 0.5, 0.25);
    drawParticles(ctx, time, '#FFFFFF', 0.45);
    drawThemedBorder(ctx, WIDTH, HEIGHT, GOLD_CANVAS_THEME, 44);

    ctx.textAlign = 'center';
    ctx.fillStyle = GOLD_CANVAS_THEME.accent;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('FITUR LENGKAP & PRAKTIS', WIDTH / 2, 265);

    ctx.fillStyle = GOLD_CANVAS_THEME.ink;
    ctx.font = `600 66px ${FONT_SERIF}`;
    ctx.fillText('Semua yang Kamu Butuh', WIDTH / 2, 348);
    drawHairlineDivider(ctx, WIDTH / 2, 396, 180, GOLD_CANVAS_THEME.accent, 0.5);

    const features = [
      { num: '01', title: 'Sapa Nama Tamu Personal', desc: 'Setiap link otomatis menyapa nama tamu di undangan & pesan WA.' },
      { num: '02', title: 'RSVP & Buku Tamu Real-time', desc: 'Pantau konfirmasi hadir, ucapan doa, dan ekspor ke CSV/PDF.' },
      { num: '03', title: 'Kado Digital & QRIS', desc: 'Multi-rekening, salin nomor sekali ketuk, hingga alamat kado fisik.' },
      { num: '04', title: 'Magic Edit 24 Jam', desc: 'Ubah jadwal, teks, atau foto sendiri tanpa menunggu balasan admin.' },
    ];

    features.forEach((feat, i) => {
      const p = easeOutExpo(segmentProgress(time, 26.3 + i * 0.65, 27.1 + i * 0.65));
      const y = 480 + i * 278 + (1 - p) * 52;
      const cardX = 96;
      const cardW = WIDTH - 192;

      ctx.save();
      ctx.globalAlpha = alpha * p;
      drawRoundedRectPath(ctx, cardX, y, cardW, 224, 28);
      ctx.fillStyle = GOLD_CANVAS_THEME.surface;
      ctx.fill();
      ctx.strokeStyle = GOLD_CANVAS_THEME.border;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = GOLD_CANVAS_THEME.accent;
      ctx.font = `600 48px ${FONT_SERIF}`;
      ctx.fillText(feat.num, cardX + 46, y + 92);

      ctx.fillStyle = GOLD_CANVAS_THEME.ink;
      ctx.font = `600 38px ${FONT_SERIF}`;
      ctx.fillText(feat.title, cardX + 144, y + 90);

      ctx.fillStyle = GOLD_CANVAS_THEME.inkMuted;
      ctx.font = `500 26px ${FONT_SANS}`;
      const descLines = wrapCanvasText(ctx, feat.desc, cardW - 192);
      descLines.forEach((ln, idx) => {
        ctx.fillText(ln, cardX + 144, y + 138 + idx * 38);
      });
      ctx.restore();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = GOLD_CANVAS_THEME.inkMuted;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('Rapi di HP tamu · Siap disebar dalam hitungan jam', WIDTH / 2, 1690);
    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 5 (31.8–37.2s): Pricing — Marble & Teal Jewel
  // ─────────────────────────────────────────────
  if (time >= 31.6 && time < 37.5) {
    const fadeIn = segmentProgress(time, 31.6, 32.15);
    const exit = easeInOutCubic(segmentProgress(time, 36.7, 37.5));
    const alpha = Math.min(fadeIn, 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawThemedBackground(ctx, WIDTH, HEIGHT, TEAL_CANVAS_THEME, 0.5, 0.28);
    drawParticles(ctx, time, '#F0D484', 0.45);
    drawThemedBorder(ctx, WIDTH, HEIGHT, TEAL_CANVAS_THEME, 44);

    ctx.textAlign = 'center';
    ctx.fillStyle = TEAL_CANVAS_THEME.accent;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('HARGA TRANSPARAN · SEKALI BAYAR', WIDTH / 2, 270);

    ctx.fillStyle = TEAL_CANVAS_THEME.ink;
    ctx.font = `600 66px ${FONT_SERIF}`;
    ctx.fillText('Mulai dari Rp 49.000', WIDTH / 2, 358);
    drawHairlineDivider(ctx, WIDTH / 2, 408, 190, TEAL_CANVAS_THEME.accent, 0.55);

    const tiers = [
      {
        name: TIER_CONFIG.basic.name,
        price: formatRupiah(TIER_CONFIG.basic.price),
        orig: formatRupiah(TIER_CONFIG.basic.originalPrice),
        meta: '3 Tema · 2 Foto · Aktif 3 Bulan',
        highlight: false,
      },
      {
        name: TIER_CONFIG.premium.name,
        price: formatRupiah(TIER_CONFIG.premium.price),
        orig: formatRupiah(TIER_CONFIG.premium.originalPrice),
        meta: '7 Tema · QRIS · RSVP & Magic Edit · 6 Bulan',
        highlight: true,
      },
      {
        name: TIER_CONFIG.exclusive.name,
        price: formatRupiah(TIER_CONFIG.exclusive.price),
        orig: formatRupiah(TIER_CONFIG.exclusive.originalPrice),
        meta: 'Semua 10 Tema · Video · Ekspor PDF · 1 Tahun',
        highlight: false,
      },
    ];

    tiers.forEach((tier, i) => {
      const p = easeOutBack(segmentProgress(time, 32.1 + i * 0.65, 32.9 + i * 0.65));
      const x = 96;
      const w = WIDTH - 192;
      const h = tier.highlight ? 296 : 258;
      const y = 490 + (i === 0 ? 0 : i === 1 ? 294 : 626) + (1 - p) * 56;

      ctx.save();
      ctx.globalAlpha = alpha * clamp01(p);
      drawRoundedRectPath(ctx, x, y, w, h, 30);
      ctx.fillStyle = tier.highlight ? 'rgba(240, 212, 132, 0.14)' : TEAL_CANVAS_THEME.surface;
      ctx.fill();
      ctx.strokeStyle = tier.highlight ? '#F0D484' : TEAL_CANVAS_THEME.border;
      ctx.lineWidth = tier.highlight ? 3.5 : 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = tier.highlight ? '#F0D484' : TEAL_CANVAS_THEME.inkMuted;
      ctx.font = `600 23px ${FONT_SANS}`;
      ctx.fillText(
        tier.highlight ? `${tier.name.toUpperCase()}  ·  PALING DIMINATI` : tier.name.toUpperCase(),
        x + 52,
        y + 72
      );

      ctx.fillStyle = TEAL_CANVAS_THEME.ink;
      ctx.font = `600 66px ${FONT_SERIF}`;
      ctx.fillText(tier.price, x + 52, y + 162);

      const origX = x + 478;
      ctx.fillStyle = 'rgba(198, 217, 218, 0.7)';
      ctx.font = `500 30px ${FONT_SANS}`;
      ctx.fillText(tier.orig, origX, y + 152);
      const origW = ctx.measureText(tier.orig).width;
      ctx.strokeStyle = 'rgba(198, 217, 218, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(origX - 4, y + 142);
      ctx.lineTo(origX + origW + 4, y + 142);
      ctx.stroke();

      ctx.fillStyle = TEAL_CANVAS_THEME.inkMuted;
      ctx.font = `500 26px ${FONT_SANS}`;
      ctx.fillText(tier.meta, x + 52, y + h - 46);
      ctx.restore();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = TEAL_CANVAS_THEME.inkMuted;
    ctx.font = `500 26px ${FONT_SANS}`;
    ctx.fillText('Tanpa biaya tersembunyi · Siap pakai langsung', WIDTH / 2, 1610);
    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 6 (37.2–42.0s): Natural Editorial Closing — Obsidian Gold
  // NO fake clickable button, NO .vercel.app URL!
  // ─────────────────────────────────────────────
  if (time >= 37.0) {
    const tTheme = ASSET_THEMES.obsidian;
    const fadeIn = segmentProgress(time, 37.0, 37.65);
    const enter = easeOutExpo(segmentProgress(time, 37.2, 38.3));
    const msgIn = easeOutCubic(segmentProgress(time, 38.1, 39.0));

    ctx.save();
    ctx.globalAlpha = fadeIn;
    drawThemedBackground(ctx, WIDTH, HEIGHT, tTheme, 0.5, 0.42);
    drawParticles(ctx, time, tTheme.accent, 0.65);
    drawThemedBorder(ctx, WIDTH, HEIGHT, tTheme, 46);

    drawSunburst(ctx, WIDTH / 2, 740, 480, 24, time * 0.14, tTheme.accent, 0.16 * enter);
    drawFluxEmblem(ctx, WIDTH / 2, 740, lerp(180, 250, enter), {
      dark: true,
      drawFrame: true,
      alpha: fadeIn,
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = tTheme.ink;
    ctx.font = `600 84px ${FONT_SERIF}`;
    ctx.fillText('InviteWith', WIDTH / 2 - 98, 1020 + (1 - enter) * 32);
    ctx.fillStyle = tTheme.accent;
    ctx.font = `italic 600 84px ${FONT_SERIF}`;
    ctx.fillText('Flux', WIDTH / 2 + 196, 1020 + (1 - enter) * 32);

    ctx.fillStyle = tTheme.inkMuted;
    ctx.font = `500 28px ${FONT_SANS}`;
    ctx.fillText('Undangan Pernikahan Digital', WIDTH / 2, 1086);

    drawHairlineDivider(ctx, WIDTH / 2, 1170, 200 * msgIn, tTheme.accent, 0.6);

    // Natural spoken/editorial invitation — NO button box!
    ctx.globalAlpha = fadeIn * msgIn;
    ctx.fillStyle = tTheme.ink;
    ctx.font = `500 44px ${FONT_SERIF}`;
    const ctaLines = wrapCanvasText(
      ctx,
      'Cek link di bio atau DM kami untuk melihat semua demonya',
      780
    );
    ctaLines.forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1272 + idx * 62);
    });

    ctx.fillStyle = tTheme.accent;
    ctx.font = `600 38px ${FONT_SANS}`;
    ctx.fillText(handle || '@invitewithflux', WIDTH / 2, 1485);

    ctx.fillStyle = 'rgba(207, 198, 180, 0.7)';
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.fillText('FLUX COLLECTIVE', WIDTH / 2, 1546);

    ctx.restore();
  }
}

// Offline frame-by-frame H.264 MP4 export using WebCodecs + mp4-muxer
async function exportCanvasToMp4({ canvas, config, onProgress }) {
  const { Muxer, ArrayBufferTarget } = await import('mp4-muxer');

  const codecsToTry = ['avc1.640028', 'avc1.4d002a', 'avc1.42001f'];
  let chosenCodec = null;
  for (const codec of codecsToTry) {
    try {
      const support = await VideoEncoder.isConfigSupported({
        codec,
        width: WIDTH,
        height: HEIGHT,
        bitrate: 6_500_000,
        framerate: FPS,
      });
      if (support.supported) {
        chosenCodec = codec;
        break;
      }
    } catch {
      // Try next profile
    }
  }
  if (!chosenCodec) {
    throw new Error('Browser ini tidak mendukung encoding MP4 H.264 secara langsung.');
  }

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: {
      codec: 'avc',
      width: WIDTH,
      height: HEIGHT,
    },
    fastStart: 'in-memory',
  });

  let encodeError = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (err) => {
      encodeError = err;
    },
  });

  encoder.configure({
    codec: chosenCodec,
    width: WIDTH,
    height: HEIGHT,
    bitrate: 6_500_000,
    framerate: FPS,
  });

  const ctx = canvas.getContext('2d');
  const totalFrames = Math.round(TOTAL_DURATION * FPS);
  const frameDurationUs = Math.round(1_000_000 / FPS);

  for (let i = 0; i < totalFrames; i++) {
    if (encodeError) throw encodeError;
    const time = i / FPS;
    renderAdFrame(ctx, time, config);

    const frame = new VideoFrame(canvas, {
      timestamp: i * frameDurationUs,
      duration: frameDurationUs,
    });
    encoder.encode(frame, { keyFrame: i % (FPS * 2) === 0 });
    frame.close();

    // Prevent encoder queue overflow on slower devices
    if (encoder.encodeQueueSize > 8) {
      await new Promise((resolve) => {
        const check = () => {
          if (encoder.encodeQueueSize <= 4) resolve();
          else setTimeout(check, 10);
        };
        check();
      });
    }

    if (i % 15 === 0 || i === totalFrames - 1) {
      onProgress(Math.round(((i + 1) / totalFrames) * 100), time);
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  await encoder.flush();
  encoder.close();
  muxer.finalize();

  return new Blob([target.buffer], { type: 'video/mp4' });
}

export default function AdVideoStudio() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const playStartRef = useRef(null);
  const timeRef = useRef(12.2);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(12.2);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState('');
  const [ready, setReady] = useState(false);

  const [config, setConfig] = useState({
    handle: '@invitewithflux',
    tagline: 'Koleksi undangan digital modern dari Flux Collective',
  });

  const drawFrame = useCallback(
    (t) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      renderAdFrame(ctx, t, config);
    },
    [config]
  );

  useEffect(() => {
    let active = true;
    (async () => {
      await ensureBrandFonts();
      if (!active) return;
      setReady(true);
      drawFrame(timeRef.current);
    })();
    return () => {
      active = false;
    };
  }, [drawFrame]);

  useEffect(() => {
    if (!isPlaying && !isExporting && ready) {
      drawFrame(timeRef.current);
    }
  }, [config, isPlaying, isExporting, ready, drawFrame]);

  useEffect(() => {
    if (!isPlaying || isExporting) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    playStartRef.current = performance.now() - timeRef.current * 1000;

    const tick = (now) => {
      const t = (now - playStartRef.current) / 1000;
      if (t >= TOTAL_DURATION) {
        timeRef.current = TOTAL_DURATION;
        setCurrentTime(TOTAL_DURATION);
        drawFrame(TOTAL_DURATION);
        setIsPlaying(false);
        return;
      }
      timeRef.current = t;
      setCurrentTime(t);
      drawFrame(t);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, isExporting, drawFrame]);

  const handleTogglePlay = () => {
    if (isExporting) return;
    if (timeRef.current >= TOTAL_DURATION - 0.1) {
      timeRef.current = 0;
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (sec) => {
    if (isExporting) return;
    const clamped = Math.max(0, Math.min(TOTAL_DURATION, sec));
    timeRef.current = clamped;
    setCurrentTime(clamped);
    drawFrame(clamped);
    if (isPlaying) {
      playStartRef.current = performance.now() - clamped * 1000;
    }
  };

  const handleExportMp4 = async () => {
    if (isExporting || !canvasRef.current) return;
    setIsPlaying(false);
    setIsExporting(true);
    setExportProgress(0);
    setExportStatus('Merender frame-per-frame ke MP4 (1080 × 1920, 30 fps)…');

    try {
      let blob;
      if (typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined') {
        blob = await exportCanvasToMp4({
          canvas: canvasRef.current,
          config,
          onProgress: (pct, t) => {
            setExportProgress(pct);
            setCurrentTime(t);
          },
        });
      } else if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported('video/mp4')) {
        setExportStatus('Merekam ke MP4 via MediaRecorder… jangan tutup tab ini.');
        const stream = canvasRef.current.captureStream(FPS);
        const recorder = new MediaRecorder(stream, {
          mimeType: 'video/mp4',
          videoBitsPerSecond: 6_000_000,
        });
        const chunks = [];
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        const done = new Promise((res) => {
          recorder.onstop = res;
        });
        recorder.start(250);
        const startPerf = performance.now();
        await new Promise((resolve) => {
          const step = (now) => {
            const elapsed = (now - startPerf) / 1000;
            const t = Math.min(TOTAL_DURATION, elapsed);
            drawFrame(t);
            setCurrentTime(t);
            setExportProgress(Math.round((t / TOTAL_DURATION) * 100));
            if (elapsed < TOTAL_DURATION) requestAnimationFrame(step);
            else resolve();
          };
          requestAnimationFrame(step);
        });
        recorder.stop();
        await done;
        blob = new Blob(chunks, { type: 'video/mp4' });
      } else {
        throw new Error(
          'Browser ini belum mendukung ekspor MP4 langsung. Silakan buka halaman ini di Google Chrome atau Edge versi terbaru di laptop/desktop.'
        );
      }

      const url = URL.createObjectURL(blob);
      triggerDownloadUrl(url, 'invitewithflux-iklan-reels-42s.mp4');
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      setExportProgress(100);
      setExportStatus('Video MP4 tajam selesai diunduh! Siap langsung diunggah ke Instagram Reels, TikTok, atau WA Status.');
    } catch (err) {
      setExportStatus(err?.message || 'Gagal mengekspor video MP4. Coba ulangi di Chrome terbaru.');
    } finally {
      setIsExporting(false);
    }
  };

  const activeScene = SCENES.find((s) => currentTime >= s.start && currentTime < s.end) || SCENES[SCENES.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: 9:16 Live Preview */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[360px] rounded-2xl overflow-hidden bg-[#0E0D0B] border border-slate-200 shadow-lg">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="w-full h-auto block aspect-[9/16]"
          />
        </div>
        <p className="text-xs text-slate-500 mt-3 tabular-nums text-center">
          1080 × 1920 px · 42 detik · 30 fps · MP4 (H.264, tanpa suara)
        </p>
      </div>

      {/* RIGHT: Controls */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-serif font-semibold text-[#0E0D0B]">
                Video Iklan Vertikal (Reels / TikTok / Story)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Menampilkan semua 10 tema asli dengan color picker aktif dalam 2 gelombang (5 + 5), tanpa watermark, diekspor frame-per-frame langsung ke MP4.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {currentTime.toFixed(1)}s / {TOTAL_DURATION}s
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={isExporting || !ready}
              className="px-5 py-2.5 rounded-xl bg-[#0E0D0B] text-[#F0D484] hover:bg-[#1E1A15] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              {isPlaying ? 'Jeda Pratinjau' : currentTime >= TOTAL_DURATION - 0.1 ? 'Putar Ulang' : 'Putar Pratinjau'}
            </button>
            <button
              type="button"
              onClick={() => handleSeek(0)}
              disabled={isExporting || !ready}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              Ke Awal
            </button>
            <button
              type="button"
              onClick={handleExportMp4}
              disabled={isExporting || !ready}
              className="px-5 py-2.5 rounded-xl bg-[#1D3B2E] text-[#FAF7F1] hover:bg-[#152C22] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap sm:ml-auto"
            >
              {isExporting ? `Merender ${exportProgress}%` : 'Unduh MP4 (Siap Upload)'}
            </button>
          </div>

          {/* Scrubber & Scene Jump */}
          <div className="space-y-2.5 mb-5">
            <input
              type="range"
              min={0}
              max={TOTAL_DURATION}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              disabled={isExporting}
              aria-label="Timeline video iklan"
              className="w-full accent-[#1D3B2E] cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {SCENES.map((scene) => {
                const isActive = activeScene.id === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    disabled={isExporting}
                    onClick={() => handleSeek(scene.start + 1.5)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0E0D0B] text-[#FAF6EE]'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          </div>

          {exportStatus && (
            <div className="rounded-xl bg-[#FAF7F1] border border-[#D4AF37]/40 px-4 py-3 text-xs text-[#4C3B14]">
              {exportStatus}
              {isExporting && (
                <div className="w-full h-1.5 bg-[#E7DCC2] rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-[#1D3B2E] transition-[width] duration-150"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Customization */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-serif font-semibold text-[#0E0D0B]">
            Sesuaikan Teks Video
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Akun Instagram / TikTok
              </label>
              <input
                type="text"
                value={config.handle}
                onChange={(e) => setConfig((prev) => ({ ...prev, handle: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Tagline Adegan Brand
              </label>
              <input
                type="text"
                value={config.tagline}
                onChange={(e) => setConfig((prev) => ({ ...prev, tagline: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
              />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Video diekspor tanpa suara agar Anda bebas menambahkan audio tren langsung di Instagram Reels/TikTok atau mengedit musik sendiri di CapCut. Tautan <span className="font-medium text-slate-700">.vercel.app</span> juga tidak ditampilkan di dalam video.
          </p>
        </div>
      </div>
    </div>
  );
}
