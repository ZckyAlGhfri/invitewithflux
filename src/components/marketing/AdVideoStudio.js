'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { TIER_CONFIG, formatRupiah } from '@/lib/tierConfig';
import {
  BRAND_COLORS,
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
  drawRoundedRectPath,
  drawFluxEmblem,
  drawObsidianBackground,
  drawEditorialBorder,
  drawHairlineDivider,
  wrapCanvasText,
  drawCoverImage,
  loadSameOriginImage,
  ensureBrandFonts,
  triggerDownloadUrl,
} from './canvasBrand';

const WIDTH = 1080;
const HEIGHT = 1920;
const TOTAL_DURATION = 38; // seconds

const SCENES = [
  { id: 'hook', label: 'Pembuka', start: 0, end: 5 },
  { id: 'brand', label: 'Brand', start: 5, end: 10 },
  { id: 'themes', label: 'Tema', start: 10, end: 18 },
  { id: 'features', label: 'Fitur', start: 18, end: 25 },
  { id: 'pricing', label: 'Harga', start: 25, end: 31 },
  { id: 'value', label: 'Keunggulan', start: 31, end: 34.5 },
  { id: 'cta', label: 'Ajakan', start: 34.5, end: 38 },
];

// Deterministic dust particles for crisp reproducible motion
const PARTICLES = Array.from({ length: 34 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r1 = seed / 233280;
  const seed2 = ((i + 17) * 9301 + 49297) % 233280;
  const r2 = seed2 / 233280;
  const seed3 = ((i + 43) * 9301 + 49297) % 233280;
  const r3 = seed3 / 233280;
  return {
    x: r1 * WIDTH,
    y: r2 * HEIGHT,
    radius: 2 + r3 * 4.5,
    speed: 18 + r2 * 36,
    drift: 16 + r1 * 28,
    phase: r3 * Math.PI * 2,
    alpha: 0.14 + r3 * 0.34,
  };
});

function drawParticles(ctx, time, opacity = 1) {
  ctx.save();
  for (const p of PARTICLES) {
    const y = (p.y - time * p.speed + HEIGHT * 4) % HEIGHT;
    const x = p.x + Math.sin(time * 0.7 + p.phase) * p.drift;
    ctx.globalAlpha = p.alpha * opacity;
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.beginPath();
    ctx.arc(x, y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawSunburst(ctx, cx, cy, outerRadius, rays, rotation, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
  ctx.lineWidth = 1.6;
  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2;
    const inner = i % 2 === 0 ? 110 : 180;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    ctx.lineTo(Math.cos(angle) * outerRadius, Math.sin(angle) * outerRadius);
    ctx.stroke();
  }
  ctx.restore();
}

function drawThemeCardVisual(ctx, x, y, w, h, themeInfo, img, progress) {
  ctx.save();
  // Soft shadow behind card
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 24;
  drawRoundedRectPath(ctx, x, y, w, h, 36);
  ctx.fillStyle = themeInfo.bg;
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRectPath(ctx, x, y, w, h, 36);
  ctx.clip();

  if (img) {
    // Subtle Ken Burns zoom on real local theme image
    const zoom = 1.0 + progress * 0.08;
    const zw = w * zoom;
    const zh = h * zoom;
    drawCoverImage(ctx, img, x - (zw - w) / 2, y - (zh - h) / 2, zw, zh, 0);
    // Scrim bottom for label readability
    const scrim = ctx.createLinearGradient(0, y + h * 0.52, 0, y + h);
    scrim.addColorStop(0, 'rgba(10, 9, 8, 0)');
    scrim.addColorStop(1, 'rgba(10, 9, 8, 0.88)');
    ctx.fillStyle = scrim;
    ctx.fillRect(x, y, w, h);
  } else {
    // Bespoke procedural wedding invitation card for Luxury Dark / Velvet Noir
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, themeInfo.bg);
    grad.addColorStop(1, themeInfo.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    // Ornate arch inside the card
    ctx.strokeStyle = themeInfo.accent;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, x + 44, y + 48, w - 88, h - 96, 180);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Decorative sunburst/monogram
    drawSunburst(ctx, x + w / 2, y + h * 0.34, 130, 16, progress * 0.4, 0.25);

    ctx.textAlign = 'center';
    ctx.fillStyle = themeInfo.accent;
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillText('THE WEDDING OF', x + w / 2, y + h * 0.32);

    ctx.fillStyle = themeInfo.ink;
    ctx.font = `italic 600 76px ${FONT_SERIF}`;
    ctx.fillText('Rania', x + w / 2, y + h * 0.43);
    ctx.font = `400 36px ${FONT_SERIF}`;
    ctx.fillStyle = themeInfo.accent;
    ctx.fillText('&', x + w / 2, y + h * 0.495);
    ctx.fillStyle = themeInfo.ink;
    ctx.font = `italic 600 76px ${FONT_SERIF}`;
    ctx.fillText('Bagas', x + w / 2, y + h * 0.58);

    drawHairlineDivider(ctx, x + w / 2, y + h * 0.65, 160, 0.65);

    ctx.fillStyle = themeInfo.ink;
    ctx.globalAlpha = 0.78;
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.fillText('SABTU · 18 JULI 2027', x + w / 2, y + h * 0.705);
    ctx.globalAlpha = 1;
  }

  // Bottom theme label bar
  ctx.textAlign = 'left';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = `600 22px ${FONT_SANS}`;
  ctx.fillText(themeInfo.tier.toUpperCase(), x + 46, y + h - 98);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 44px ${FONT_SERIF}`;
  ctx.fillText(themeInfo.name, x + 46, y + h - 46);

  ctx.restore();

  // Crisp outer rim
  ctx.save();
  drawRoundedRectPath(ctx, x, y, w, h, 36);
  ctx.strokeStyle = 'rgba(240, 212, 132, 0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function renderAdFrame(ctx, time, config, images) {
  const { handle, website, tagline } = config;

  // Dynamic background glow shift across time
  const glowX = 0.5 + Math.sin(time * 0.45) * 0.14;
  const glowY = 0.34 + Math.cos(time * 0.32) * 0.1;
  drawObsidianBackground(ctx, WIDTH, HEIGHT, glowX, glowY, 0.24);
  drawParticles(ctx, time, 0.85);
  drawEditorialBorder(ctx, WIDTH, HEIGHT, 46, 0.28);

  // Subtle top brand bar on middle scenes
  if (time >= 5.2 && time < 34.4) {
    const barAlpha = Math.min(segmentProgress(time, 5.2, 6), 1 - segmentProgress(time, 33.8, 34.4));
    ctx.save();
    ctx.globalAlpha = barAlpha;
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(240, 212, 132, 0.8)';
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('INVITEWITHFLUX', WIDTH / 2, 118);
    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 1 (0–5s): Hook + Envelope Morph
  // ─────────────────────────────────────────────
  if (time < 5.3) {
    const enter = easeOutExpo(segmentProgress(time, 0, 1.0));
    const exit = easeInOutCubic(segmentProgress(time, 4.5, 5.3));
    const alpha = (1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;

    // Animated sunburst rotating behind envelope
    drawSunburst(ctx, WIDTH / 2, 760, 420, 24, time * 0.16, 0.12 * enter);

    // Morphing circle -> rounded diamond ring
    const ringScale = lerp(0.4, 1.0, enter) * (1 + exit * 0.8);
    ctx.save();
    ctx.translate(WIDTH / 2, 760);
    ctx.scale(ringScale, ringScale);
    ctx.rotate(lerp(0, Math.PI / 4, easeInOutQuart(segmentProgress(time, 1.4, 3.0))));
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, -180, -180, 360, 360, lerp(180, 32, segmentProgress(time, 1.4, 3.0)));
    ctx.stroke();
    ctx.restore();

    // Central envelope lifts its flap as hook reveals
    const flapOpen = easeInOutCubic(segmentProgress(time, 1.6, 2.9));
    drawFluxEmblem(ctx, WIDTH / 2, 760 - exit * 80, lerp(210, 280, enter), {
      drawFrame: false,
      flapOpen,
      crestScale: easeOutBack(segmentProgress(time, 0.3, 1.1)),
      alpha,
    });

    // Kinetic headline
    const line1 = easeOutCubic(segmentProgress(time, 0.5, 1.3));
    const line2 = easeOutCubic(segmentProgress(time, 1.1, 1.9));
    const sub = easeOutCubic(segmentProgress(time, 2.2, 3.0));

    ctx.textAlign = 'center';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 28px ${FONT_SANS}`;
    ctx.globalAlpha = alpha * line1;
    ctx.fillText('UNDANGAN PERNIKAHAN DIGITAL', WIDTH / 2, 1080 + (1 - line1) * 40);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 78px ${FONT_SERIF}`;
    ctx.globalAlpha = alpha * line2;
    const hookLines = wrapCanvasText(ctx, 'Masih pakai undangan yang kaku & biasa?', 880);
    hookLines.forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1190 + idx * 96 + (1 - line2) * 50);
    });

    drawHairlineDivider(ctx, WIDTH / 2, 1415, 170 * sub, 0.6 * alpha);

    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `500 34px ${FONT_SANS}`;
    ctx.globalAlpha = alpha * sub;
    ctx.fillText('Saatnya tampil lebih berkelas.', WIDTH / 2, 1495 + (1 - sub) * 28);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 2 (5–10s): Brand Reveal
  // ─────────────────────────────────────────────
  if (time >= 4.7 && time < 10.3) {
    const enter = easeOutExpo(segmentProgress(time, 4.9, 6.0));
    const exit = easeInOutCubic(segmentProgress(time, 9.5, 10.3));
    const alpha = Math.min(segmentProgress(time, 4.7, 5.4), 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;

    // Expanding concentric crest rings
    for (let i = 0; i < 3; i++) {
      const rp = segmentProgress(time, 5.0 + i * 0.25, 7.6 + i * 0.25);
      ctx.beginPath();
      ctx.arc(WIDTH / 2, 820, lerp(110, 480 + i * 90, easeOutCubic(rp)), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - rp) * 0.35})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    drawFluxEmblem(ctx, WIDTH / 2, 820 - exit * 70, lerp(160, 260, enter), {
      drawFrame: true,
      alpha,
    });

    ctx.textAlign = 'center';
    const wordIn = easeOutCubic(segmentProgress(time, 5.6, 6.6));
    ctx.globalAlpha = alpha * wordIn;
    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 94px ${FONT_SERIF}`;
    ctx.fillText('InviteWith', WIDTH / 2 - 110, 1110 + (1 - wordIn) * 40);
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `italic 600 94px ${FONT_SERIF}`;
    ctx.fillText('Flux', WIDTH / 2 + 215, 1110 + (1 - wordIn) * 40);

    const tagIn = easeOutCubic(segmentProgress(time, 6.4, 7.4));
    ctx.globalAlpha = alpha * tagIn;
    drawHairlineDivider(ctx, WIDTH / 2, 1170, 220 * tagIn, 0.7);
    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `500 34px ${FONT_SANS}`;
    const subLines = wrapCanvasText(ctx, tagline || 'Koleksi undangan digital modern dari Flux Collective', 820);
    subLines.forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1250 + idx * 52);
    });

    // Metric line (zero-pill editorial style)
    const metIn = easeOutCubic(segmentProgress(time, 7.4, 8.2));
    ctx.globalAlpha = alpha * metIn;
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 28px ${FONT_SANS}`;
    ctx.fillText('10 TEMA EKSKLUSIF   ·   40+ PALET WARNA', WIDTH / 2, 1440);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 3 (10–18s): Morphing Theme Showcase
  // ─────────────────────────────────────────────
  if (time >= 9.8 && time < 18.4) {
    const exit = easeInOutCubic(segmentProgress(time, 17.6, 18.4));
    const headIn = easeOutCubic(segmentProgress(time, 10.0, 10.8));
    const sceneAlpha = Math.min(segmentProgress(time, 9.8, 10.4), 1 - exit);

    ctx.save();
    ctx.globalAlpha = sceneAlpha;

    ctx.textAlign = 'center';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 26px ${FONT_SANS}`;
    ctx.fillText('PILIH GAYA PERNIKAHANMU', WIDTH / 2, 260 + (1 - headIn) * 30);
    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 66px ${FONT_SERIF}`;
    ctx.fillText('10 Tema Kurasi', WIDTH / 2, 340 + (1 - headIn) * 30);

    const showcaseThemes = [
      {
        name: 'Luxury Dark',
        tier: 'Basic',
        bg: '#141210',
        bg2: '#070605',
        accent: '#D4AF37',
        ink: '#FAF6EE',
        img: null,
      },
      {
        name: 'Paper Minimal',
        tier: 'Basic',
        bg: '#F4F1EC',
        bg2: '#E6E0D6',
        accent: '#141414',
        ink: '#141414',
        img: images.paper,
      },
      {
        name: 'Coastal Linen',
        tier: 'Premium',
        bg: '#245675',
        bg2: '#133144',
        accent: '#F5EEDC',
        ink: '#FFFFFF',
        img: images.coastal,
      },
      {
        name: 'Deco Atelier',
        tier: 'Exclusive',
        bg: '#0D3B40',
        bg2: '#071F22',
        accent: '#E5C675',
        ink: '#FAF6EE',
        img: images.deco,
      },
    ];

    const slotDuration = 1.9;
    const localT = clamp01((time - 10.2) / (slotDuration * showcaseThemes.length)) * showcaseThemes.length;

    const cardW = 680;
    const cardH = 980;
    const baseY = 440;

    showcaseThemes.forEach((th, idx) => {
      const dist = localT - idx;
      if (dist < -1.1 || dist > 1.2) return;

      const slideX = WIDTH / 2 - cardW / 2 - dist * 580;
      const scale = 1 - Math.min(0.24, Math.abs(dist) * 0.2);
      const tilt = -dist * 0.055;
      const alpha = clamp01(1 - Math.abs(dist) * 0.9);
      const cardProgress = clamp01((time - (10.2 + idx * slotDuration)) / slotDuration);

      ctx.save();
      ctx.globalAlpha = sceneAlpha * alpha;
      ctx.translate(slideX + cardW / 2, baseY + cardH / 2);
      ctx.rotate(tilt);
      ctx.scale(scale, scale);
      drawThemeCardVisual(ctx, -cardW / 2, -cardH / 2, cardW, cardH, th, th.img, cardProgress);
      ctx.restore();
    });

    // Minimalist slide progress bar
    const barW = 520;
    const barX = (WIDTH - barW) / 2;
    const barY = 1525;
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    drawRoundedRectPath(ctx, barX, barY, barW, 8, 4);
    ctx.fill();
    ctx.fillStyle = BRAND_COLORS.goldBright;
    drawRoundedRectPath(ctx, barX, barY, barW * clamp01((time - 10.2) / 7.6), 8, 4);
    ctx.fill();

    ctx.fillStyle = BRAND_COLORS.ivoryMuted;
    ctx.font = `500 28px ${FONT_SANS}`;
    ctx.fillText('Tersedia juga Heritage, Velvet Noir, Botanical & lainnya', WIDTH / 2, 1605);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 4 (18–25s): Core Interactive Features
  // ─────────────────────────────────────────────
  if (time >= 17.9 && time < 25.4) {
    const exit = easeInOutCubic(segmentProgress(time, 24.6, 25.4));
    const sceneAlpha = Math.min(segmentProgress(time, 17.9, 18.5), 1 - exit);

    ctx.save();
    ctx.globalAlpha = sceneAlpha;

    ctx.textAlign = 'center';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 26px ${FONT_SANS}`;
    ctx.fillText('FITUR LENGKAP & INTERAKTIF', WIDTH / 2, 310);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 64px ${FONT_SERIF}`;
    ctx.fillText('Semua yang Kamu Butuh', WIDTH / 2, 395);

    const features = [
      { num: '01', title: 'Sapa Nama Tamu Personal', desc: 'Setiap link menyapa nama tamu otomatis di undangan & WA.' },
      { num: '02', title: 'RSVP & Buku Tamu Real-time', desc: 'Pantau kehadiran tamu, ucapan doa, dan ekspor CSV/PDF.' },
      { num: '03', title: 'Kado Digital & QRIS', desc: 'Multi-rekening, salin nomor sekali ketuk, hingga kado fisik.' },
      { num: '04', title: 'Magic Edit 24 Jam', desc: 'Revisi jadwal, teks, atau foto sendiri tanpa menunggu admin.' },
    ];

    features.forEach((feat, i) => {
      const p = easeOutExpo(segmentProgress(time, 18.4 + i * 1.1, 19.3 + i * 1.1));
      const y = 550 + i * 245 + (1 - p) * 56;
      const cardX = 110;
      const cardW = WIDTH - 220;

      ctx.save();
      ctx.globalAlpha = sceneAlpha * p;

      drawRoundedRectPath(ctx, cardX, y, cardW, 196, 28);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Index number
      ctx.textAlign = 'left';
      ctx.fillStyle = BRAND_COLORS.goldBright;
      ctx.font = `600 44px ${FONT_SERIF}`;
      ctx.fillText(feat.num, cardX + 46, y + 84);

      ctx.fillStyle = BRAND_COLORS.ivory;
      ctx.font = `600 36px ${FONT_SERIF}`;
      ctx.fillText(feat.title, cardX + 136, y + 82);

      ctx.fillStyle = BRAND_COLORS.ivoryMuted;
      ctx.font = `400 26px ${FONT_SANS}`;
      const descLines = wrapCanvasText(ctx, feat.desc, cardW - 180);
      descLines.forEach((ln, idx) => {
        ctx.fillText(ln, cardX + 136, y + 128 + idx * 36);
      });

      ctx.restore();
    });

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 5 (25–31s): Transparent Pricing Reveal
  // ─────────────────────────────────────────────
  if (time >= 24.9 && time < 31.4) {
    const exit = easeInOutCubic(segmentProgress(time, 30.6, 31.4));
    const sceneAlpha = Math.min(segmentProgress(time, 24.9, 25.5), 1 - exit);

    ctx.save();
    ctx.globalAlpha = sceneAlpha;

    ctx.textAlign = 'center';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `600 26px ${FONT_SANS}`;
    ctx.fillText('HARGA TRANSPARAN', WIDTH / 2, 300);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 66px ${FONT_SERIF}`;
    ctx.fillText('Mulai dari Rp 49.000', WIDTH / 2, 388);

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
      const p = easeOutBack(segmentProgress(time, 25.4 + i * 0.75, 26.2 + i * 0.75));
      const x = 110;
      const w = WIDTH - 220;
      const h = tier.highlight ? 290 : 250;
      const y = 520 + (i === 0 ? 0 : i === 1 ? 290 : 620) + (1 - p) * 60;

      ctx.save();
      ctx.globalAlpha = sceneAlpha * clamp01(p);
      drawRoundedRectPath(ctx, x, y, w, h, 32);
      ctx.fillStyle = tier.highlight ? 'rgba(212, 175, 55, 0.14)' : 'rgba(255, 255, 255, 0.04)';
      ctx.fill();
      ctx.strokeStyle = tier.highlight ? BRAND_COLORS.goldBright : 'rgba(212, 175, 55, 0.28)';
      ctx.lineWidth = tier.highlight ? 3.5 : 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = tier.highlight ? BRAND_COLORS.goldBright : BRAND_COLORS.ivoryMuted;
      ctx.font = `600 24px ${FONT_SANS}`;
      ctx.fillText(
        tier.highlight ? `${tier.name.toUpperCase()}  ·  PALING DIMINATI` : tier.name.toUpperCase(),
        x + 52,
        y + 72
      );

      ctx.fillStyle = BRAND_COLORS.ivory;
      ctx.font = `600 66px ${FONT_SERIF}`;
      ctx.fillText(tier.price, x + 52, y + 158);

      // Strikethrough original price
      const origX = x + 465;
      ctx.fillStyle = BRAND_COLORS.stone;
      ctx.font = `500 30px ${FONT_SANS}`;
      ctx.fillText(tier.orig, origX, y + 148);
      const origW = ctx.measureText(tier.orig).width;
      ctx.strokeStyle = BRAND_COLORS.stone;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(origX - 4, y + 138);
      ctx.lineTo(origX + origW + 4, y + 138);
      ctx.stroke();

      ctx.fillStyle = BRAND_COLORS.ivoryMuted;
      ctx.font = `500 26px ${FONT_SANS}`;
      ctx.fillText(tier.meta, x + 52, y + h - 48);
      ctx.restore();
    });

    ctx.fillStyle = BRAND_COLORS.stone;
    ctx.font = `500 26px ${FONT_SANS}`;
    ctx.fillText('Sekali bayar · Tanpa biaya tersembunyi', WIDTH / 2, 1560);
    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 6 (31–34.5s): Big Kinetic Proof Line
  // ─────────────────────────────────────────────
  if (time >= 30.9 && time < 34.8) {
    const enter = easeOutExpo(segmentProgress(time, 31.1, 31.9));
    const exit = easeInOutCubic(segmentProgress(time, 34.1, 34.8));
    const sceneAlpha = Math.min(segmentProgress(time, 30.9, 31.5), 1 - exit);

    ctx.save();
    ctx.globalAlpha = sceneAlpha;
    drawSunburst(ctx, WIDTH / 2, HEIGHT / 2 - 40, 560, 28, time * 0.22, 0.14);

    ctx.textAlign = 'center';
    const items = [
      { big: '10', label: 'Tema Eksklusif' },
      { big: '40+', label: 'Palet Warna' },
      { big: '24/7', label: 'Edit Mandiri' },
    ];
    items.forEach((it, idx) => {
      const p = easeOutCubic(segmentProgress(time, 31.2 + idx * 0.35, 32.0 + idx * 0.35));
      const y = 630 + idx * 280 + (1 - p) * 40;
      ctx.globalAlpha = sceneAlpha * p;
      ctx.fillStyle = BRAND_COLORS.goldBright;
      ctx.font = `600 120px ${FONT_SERIF}`;
      ctx.fillText(it.big, WIDTH / 2, y);
      ctx.fillStyle = BRAND_COLORS.ivory;
      ctx.font = `500 32px ${FONT_SANS}`;
      ctx.fillText(it.label.toUpperCase(), WIDTH / 2, y + 54);
    });

    drawHairlineDivider(ctx, WIDTH / 2, 1425, 220 * enter, 0.65 * sceneAlpha);
    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 7 (34.5–38s): End Card CTA
  // ─────────────────────────────────────────────
  if (time >= 34.3) {
    const enter = easeOutExpo(segmentProgress(time, 34.5, 35.6));
    const alpha = segmentProgress(time, 34.3, 35.0);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawSunburst(ctx, WIDTH / 2, 740, 480, 24, time * 0.14, 0.18 * enter);

    drawFluxEmblem(ctx, WIDTH / 2, 740, lerp(180, 250, enter), {
      drawFrame: true,
      alpha,
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 84px ${FONT_SERIF}`;
    ctx.fillText('InviteWithFlux', WIDTH / 2, 1020 + (1 - enter) * 35);

    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `500 34px ${FONT_SANS}`;
    ctx.fillText('Buat undangan impianmu sekarang', WIDTH / 2, 1098);

    // High-contrast CTA bar
    const btnW = 680;
    const btnH = 112;
    const btnX = (WIDTH - btnW) / 2;
    const btnY = 1220;
    const pulse = 1 + Math.sin(time * 4.5) * 0.018;
    ctx.save();
    ctx.translate(WIDTH / 2, btnY + btnH / 2);
    ctx.scale(pulse, pulse);
    drawRoundedRectPath(ctx, -btnW / 2, -btnH / 2, btnW, btnH, 56);
    ctx.fillStyle = BRAND_COLORS.gold;
    ctx.fill();
    ctx.fillStyle = BRAND_COLORS.obsidian;
    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.fillText('LIHAT 10 DEMO LIVE', 0, 11);
    ctx.restore();

    drawHairlineDivider(ctx, WIDTH / 2, 1430, 200, 0.5);

    ctx.fillStyle = BRAND_COLORS.ivory;
    ctx.font = `600 34px ${FONT_SANS}`;
    ctx.fillText(website || 'invitewithflux.vercel.app', WIDTH / 2, 1505);

    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = `500 30px ${FONT_SANS}`;
    ctx.fillText(handle || '@invitewithflux', WIDTH / 2, 1565);

    ctx.restore();
  }
}

// Gentle copyright-safe ambient wedding piano/pad synth for WebM export
function startAmbientTrack(audioCtx, destination) {
  const master = audioCtx.createGain();
  master.gain.value = 0.0001;
  master.connect(destination);

  const now = audioCtx.currentTime;
  master.gain.linearRampToValueAtTime(0.16, now + 1.5);
  master.gain.setValueAtTime(0.16, now + TOTAL_DURATION - 2.2);
  master.gain.linearRampToValueAtTime(0.0001, now + TOTAL_DURATION);

  const chords = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // G6
  ];

  const oscillators = [];
  const chordDur = 4.75;
  const totalChords = Math.ceil(TOTAL_DURATION / chordDur);

  for (let c = 0; c < totalChords; c++) {
    const t0 = now + c * chordDur;
    const notes = chords[c % chords.length];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      const noteStart = t0 + idx * 0.14;
      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.14, noteStart + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + chordDur + 0.2);

      osc.connect(gain);
      gain.connect(master);
      osc.start(noteStart);
      osc.stop(t0 + chordDur + 0.25);
      oscillators.push(osc);
    });
  }

  return () => {
    try {
      oscillators.forEach((osc) => osc.stop());
    } catch {
      // Already stopped
    }
    try {
      audioCtx.close();
    } catch {
      // Ignore
    }
  };
}

export default function AdVideoStudio() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const playStartRef = useRef(null);
  const timeRef = useRef(0);
  const imagesRef = useRef({ paper: null, coastal: null, deco: null });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState('');
  const [includeAudio, setIncludeAudio] = useState(true);
  const [ready, setReady] = useState(false);

  const [config, setConfig] = useState({
    handle: '@invitewithflux',
    website: 'invitewithflux.vercel.app',
    tagline: 'Koleksi undangan digital modern dari Flux Collective',
  });

  const drawFrame = useCallback(
    (t) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      renderAdFrame(ctx, t, config, imagesRef.current);
    },
    [config]
  );

  // Load brand fonts and same-origin theme images once
  useEffect(() => {
    let active = true;
    (async () => {
      await ensureBrandFonts();
      const [paper, coastal, deco] = await Promise.all([
        loadSameOriginImage('/assets/images/themes/paper-minimal.jpg'),
        loadSameOriginImage('/assets/images/themes/coastal-linen.jpg'),
        loadSameOriginImage('/assets/images/themes/deco-atelier.jpg'),
      ]);
      if (!active) return;
      imagesRef.current = { paper, coastal, deco };
      setReady(true);
      drawFrame(1.9);
      timeRef.current = 1.9;
      setCurrentTime(1.9);
    })();
    return () => {
      active = false;
    };
  }, [drawFrame]);

  // Redraw when config changes while paused
  useEffect(() => {
    if (!isPlaying && !isExporting && ready) {
      drawFrame(timeRef.current);
    }
  }, [config, isPlaying, isExporting, ready, drawFrame]);

  // Playback loop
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

  const handleExportVideo = async () => {
    if (isExporting || !canvasRef.current) return;
    if (typeof MediaRecorder === 'undefined') {
      setExportStatus('Browser ini belum mendukung perekaman video otomatis. Gunakan Chrome atau Edge terbaru.');
      return;
    }

    setIsPlaying(false);
    setIsExporting(true);
    setExportProgress(0);
    setExportStatus('Menyiapkan perekaman 1080×1920…');

    let stopAudio = null;
    try {
      const canvas = canvasRef.current;
      const stream = canvas.captureStream(30);

      if (includeAudio) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          const audioCtx = new AudioCtx();
          const dest = audioCtx.createMediaStreamDestination();
          stopAudio = startAmbientTrack(audioCtx, dest);
          dest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
        }
      }

      const mimeCandidates = [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
      ];
      const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType, videoBitsPerSecond: 6000000 } : undefined
      );

      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const recordingDone = new Promise((resolve) => {
        recorder.onstop = () => resolve();
      });

      recorder.start(250);
      setExportStatus('Merekam video iklan (38 detik)… jangan tutup tab ini.');

      const startPerf = performance.now();
      await new Promise((resolve) => {
        const step = (now) => {
          const elapsed = (now - startPerf) / 1000;
          const t = Math.min(TOTAL_DURATION, elapsed);
          timeRef.current = t;
          drawFrame(t);
          setCurrentTime(t);
          setExportProgress(Math.round((t / TOTAL_DURATION) * 100));
          if (elapsed < TOTAL_DURATION) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(step);
      });

      recorder.stop();
      await recordingDone;
      if (stopAudio) stopAudio();

      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      const url = URL.createObjectURL(blob);
      triggerDownloadUrl(url, 'invitewithflux-iklan-reels-38s.webm');
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      setExportStatus('Video selesai diunduh! Siap diunggah ke Reels, TikTok, atau diubah ke MP4.');
    } catch (err) {
      if (stopAudio) stopAudio();
      setExportStatus(err?.message || 'Gagal merekam video. Coba muat ulang halaman.');
    } finally {
      setIsExporting(false);
    }
  };

  const activeScene = SCENES.find((s) => currentTime >= s.start && currentTime < s.end) || SCENES[SCENES.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: 9:16 Live Preview Canvas */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[360px] rounded-2xl overflow-hidden bg-[#0E0D0B] border border-slate-200 shadow-xl">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="w-full h-auto block aspect-[9/16]"
          />
        </div>
        <p className="text-xs text-slate-500 mt-3 tabular-nums">
          Resolusi ekspor 1080 × 1920 px · 38 detik · 30 fps · Format WebM
        </p>
      </div>

      {/* RIGHT: Controls & Scene Timeline */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-serif font-semibold text-[#0E0D0B]">
                Video Iklan Vertikal (Reels / TikTok / Story)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Animasi tipografi kinetik &amp; morphing 7 adegan tanpa watermark. Bisa langsung direkam dari browser.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {currentTime.toFixed(1)}s / {TOTAL_DURATION}s
            </span>
          </div>

          {/* Playback controls */}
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
              onClick={handleExportVideo}
              disabled={isExporting || !ready}
              className="px-5 py-2.5 rounded-xl bg-[#B5892E] text-white hover:bg-[#9C7422] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap sm:ml-auto"
            >
              {isExporting ? `Merekam ${exportProgress}%` : 'Unduh Video (.webm)'}
            </button>
          </div>

          {/* Timeline Scrubber */}
          <div className="space-y-2 mb-5">
            <input
              type="range"
              min={0}
              max={TOTAL_DURATION}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              disabled={isExporting}
              aria-label="Timeline video iklan"
              className="w-full accent-[#B5892E] cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {SCENES.map((scene) => {
                const isActive = activeScene.id === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    disabled={isExporting}
                    onClick={() => handleSeek(scene.start + 1.2)}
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
            <div className="rounded-xl bg-[#FAF6EE] border border-[#D4AF37]/40 px-4 py-3 text-xs text-[#5B4516]">
              {exportStatus}
              {isExporting && (
                <div className="w-full h-1.5 bg-[#E7DCC2] rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-[#B5892E] transition-[width] duration-200"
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
            Sesuaikan Teks Akhir Video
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Alamat Website
              </label>
              <input
                type="text"
                value={config.website}
                onChange={(e) => setConfig((prev) => ({ ...prev, website: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Tagline Adegan Brand
            </label>
            <input
              type="text"
              value={config.tagline}
              onChange={(e) => setConfig((prev) => ({ ...prev, tagline: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#B5892E]"
            />
          </div>

          <label className="flex items-start gap-3 pt-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeAudio}
              onChange={(e) => setIncludeAudio(e.target.checked)}
              className="mt-0.5 accent-[#B5892E] w-4 h-4"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900">Sertakan musik instrumental bebas hak cipta</strong> saat ekspor.
              Matikan centang ini jika Anda ingin menambahkan lagu tren langsung di Instagram Reels atau TikTok.
            </span>
          </label>
        </div>

        {/* Helpful posting tip */}
        <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 leading-relaxed">
          Tips unggah: Jika aplikasi editing (seperti CapCut atau Instagram mobile) meminta format <strong className="text-slate-700">MP4</strong>, cukup masukkan file <code className="text-slate-700">.webm</code> hasil unduhan ke konverter online gratis (CloudConvert) atau langsung impor di CapCut Desktop.
        </div>
      </div>
    </div>
  );
}
