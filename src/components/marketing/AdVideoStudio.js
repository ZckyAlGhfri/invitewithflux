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
  blendPalette,
  blendAssetThemes,
  drawRoundedRectPath,
  drawFluxEmblem,
  drawWaxSealLetterReveal,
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
const TOTAL_DURATION = 36; // 36s crisp pacing across 3 tier acts

const SCENES = [
  { id: 'hook', label: 'Pembuka', start: 0, end: 3.5 },
  { id: 'brand', label: 'Brand', start: 3.5, end: 7.2 },
  { id: 'basic', label: 'Basic (4)', start: 7.2, end: 12.2 },
  { id: 'premium', label: 'Premium (6)', start: 12.2, end: 18.3 },
  { id: 'exclusive', label: 'Exclusive (6)', start: 18.3, end: 24.4 },
  { id: 'features', label: 'Fitur', start: 24.4, end: 28.6 },
  { id: 'pricing', label: 'Harga', start: 28.6, end: 32.6 },
  { id: 'cta', label: 'Ajakan', start: 32.6, end: 36.0 },
];

const DEFAULT_VIDEO_CONFIG = {
  handle: '@invitewithflux',
  hookKicker: 'UNDANGAN PERNIKAHAN DIGITAL',
  hookTitle: 'Masih pakai undangan yang kaku & biasa?',
  hookSub: 'Saatnya tampil lebih berkelas.',
  tagline: 'Koleksi undangan digital modern dengan pembuka diorama & mode tanpa foto',
  basicSub: 'Mulai Rp 49.000 · Pembuka 2-Layer & Support Mode Tanpa Foto',
  premiumSub: 'Mulai Rp 84.000 · Gerbang 3-Layer, QRIS & Magic Edit 24 Jam',
  exclusiveSub: 'Mulai Rp 139.000 · Diorama Scenic 4-Layer, Video & Ekspor PDF',
  featureTitle: 'Semua yang Kamu Butuh',
  ctaHeadline: 'Cek link di bio atau DM kami untuk melihat semua demonya',
  ctaButton: 'Lihat 16 Demo Tema',
};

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

const PARTICLES = Array.from({ length: 28 }, (_, i) => {
  const s1 = ((i * 9301 + 49297) % 233280) / 233280;
  const s2 = (((i + 17) * 9301 + 49297) % 233280) / 233280;
  const s3 = (((i + 43) * 9301 + 49297) % 233280) / 233280;
  return {
    x: s1 * WIDTH,
    y: s2 * HEIGHT,
    radius: 2 + s3 * 4,
    speed: 18 + s2 * 32,
    drift: 16 + s1 * 24,
    phase: s3 * Math.PI * 2,
    alpha: 0.14 + s3 * 0.26,
  };
});

function drawParticles(ctx, time, colorHex, opacity = 1) {
  ctx.save();
  for (const p of PARTICLES) {
    const y = (p.y - time * p.speed + HEIGHT * 4) % HEIGHT;
    const x = p.x + Math.sin(time * 0.75 + p.phase) * p.drift;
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

function drawReactiveThemeCard(ctx, time, theme, idx, cardX, y, cardW, cardH, offsetX, alpha, sweepStart, sweepEnd) {
  if (alpha <= 0.01) return;

  const isCompact = cardH < 245;
  const paletteCount = theme.palettes.length;
  const maxIndex = Math.max(0, paletteCount - 1);
  // Smooth staggered sweep visiting ALL 0 -> N-1 colors cleanly
  const norm = segmentProgress(time, sweepStart + idx * 0.05, sweepEnd - 0.25);
  const rawStep = norm * maxIndex;
  const fromIdx = Math.min(maxIndex, Math.floor(rawStep));
  const toIdx = Math.min(maxIndex, fromIdx + 1);
  const frac = rawStep - fromIdx;
  const blendT = fromIdx === toIdx ? 0 : easeInOutCubic(clamp01((frac - 0.25) / 0.75));

  const palA = theme.palettes[fromIdx];
  const palB = theme.palettes[toIdx];
  const displayPal = blendPalette(palA, palB, blendT);
  const ringPos = lerp(fromIdx, toIdx, blendT);
  const nearestIdx = Math.round(ringPos);
  const isDarkCard = theme.mode === 'dark';

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(offsetX, 0);

  // Entire card container shifts color smoothly
  ctx.save();
  ctx.shadowColor = isDarkCard ? 'rgba(0, 0, 0, 0.26)' : 'rgba(20, 18, 15, 0.10)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  drawRoundedRectPath(ctx, cardX, y, cardW, cardH, isCompact ? 24 : 28);
  const cardGrad = ctx.createLinearGradient(cardX, y, cardX + cardW, y + cardH);
  cardGrad.addColorStop(0, displayPal.bg);
  cardGrad.addColorStop(1, displayPal.bg2);
  ctx.fillStyle = cardGrad;
  ctx.fill();
  ctx.restore();

  const miniW = isCompact ? 148 : 196;
  const miniH = cardH - (isCompact ? 30 : 42);
  const miniPad = isCompact ? 16 : 22;
  const tx = cardX + miniPad + miniW + (isCompact ? 26 : 34);

  const swatchR = isCompact ? 15 : 19;
  const swatchStep = isCompact ? 46 : 56;
  const swatchY = isCompact ? y + cardH - 42 : y + cardH - 58;
  const swatchStartX = tx + swatchR;
  const ringX = swatchStartX + ringPos * swatchStep;

  ctx.save();
  drawRoundedRectPath(ctx, cardX, y, cardW, cardH, isCompact ? 24 : 28);
  ctx.clip();

  const cornerGlow = ctx.createRadialGradient(
    cardX + miniW * 0.8,
    y + cardH / 2,
    10,
    cardX + miniW * 0.8,
    y + cardH / 2,
    cardW * 0.72
  );
  cornerGlow.addColorStop(0, rgba(displayPal.hex, isDarkCard ? 0.26 : 0.18));
  cornerGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = cornerGlow;
  ctx.fillRect(cardX, y, cardW, cardH);

  if (blendT > 0.02 && blendT < 0.98) {
    const waveR = lerp(22, cardW * 0.85, easeOutCubic(blendT));
    const waveAlpha = Math.sin(blendT * Math.PI) * (isDarkCard ? 0.34 : 0.24);
    ctx.beginPath();
    ctx.arc(ringX, swatchY, waveR, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palB.hex, waveAlpha);
    ctx.fill();
  }
  ctx.restore();

  drawRoundedRectPath(ctx, cardX, y, cardW, cardH, isCompact ? 24 : 28);
  ctx.strokeStyle = rgba(displayPal.hex, isDarkCard ? 0.62 : 0.45);
  ctx.lineWidth = isCompact ? 2.2 : 2.6;
  ctx.stroke();

  drawThemeMiniature(ctx, cardX + miniPad, y + (cardH - miniH) / 2, miniW, miniH, theme.id, displayPal);

  // Typography synced to card height
  ctx.textAlign = 'left';
  ctx.fillStyle = rgba(displayPal.ink, 0.68);
  ctx.font = `600 ${isCompact ? 17 : 20}px ${FONT_SANS}`;
  ctx.fillText(
    `${theme.tier.toUpperCase()}   ·   ${nearestIdx + 1}/${paletteCount} WARNA`,
    tx,
    y + (isCompact ? 42 : 62)
  );

  ctx.fillStyle = displayPal.ink;
  ctx.font = `600 ${isCompact ? 34 : 44}px ${FONT_SERIF}`;
  ctx.fillText(theme.name, tx, y + (isCompact ? 86 : 116));

  const labelColorA =
    palA.hex === '#FFFFFF' || palA.hex === '#EFE8DB'
      ? isDarkCard
        ? '#F0D484'
        : '#141414'
      : palA.hex;
  const labelColorB =
    palB.hex === '#FFFFFF' || palB.hex === '#EFE8DB'
      ? isDarkCard
        ? '#F0D484'
        : '#141414'
      : palB.hex;

  const labelY = isCompact ? y + 122 : y + 162;
  ctx.font = `600 ${isCompact ? 21 : 25}px ${FONT_SANS}`;
  if (fromIdx === toIdx || blendT <= 0.01) {
    ctx.fillStyle = labelColorA;
    ctx.fillText(`Warna: ${palA.name}`, tx, labelY);
  } else if (blendT >= 0.99) {
    ctx.fillStyle = labelColorB;
    ctx.fillText(`Warna: ${palB.name}`, tx, labelY);
  } else {
    ctx.save();
    ctx.globalAlpha = alpha * (1 - blendT);
    ctx.fillStyle = labelColorA;
    ctx.fillText(`Warna: ${palA.name}`, tx, labelY - blendT * 5);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = alpha * blendT;
    ctx.fillStyle = labelColorB;
    ctx.fillText(`Warna: ${palB.name}`, tx, labelY + (1 - blendT) * 5);
    ctx.restore();
  }

  // Swatch track + gliding selection ring
  const lastSwatchX = swatchStartX + maxIndex * swatchStep;
  if (maxIndex > 0) {
    ctx.strokeStyle = isDarkCard ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.09)';
    ctx.lineWidth = isCompact ? 3 : 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(swatchStartX, swatchY);
    ctx.lineTo(lastSwatchX, swatchY);
    ctx.stroke();

    ctx.strokeStyle = rgba(displayPal.hex, 0.52);
    ctx.beginPath();
    ctx.moveTo(swatchStartX, swatchY);
    ctx.lineTo(ringX, swatchY);
    ctx.stroke();
  }

  theme.palettes.forEach((pal, pIdx) => {
    const sx = swatchStartX + pIdx * swatchStep;
    const dist = Math.abs(ringPos - pIdx);
    const proximity = clamp01(1 - dist);
    const dotR = lerp(swatchR - 2, swatchR + 2, proximity);

    ctx.beginPath();
    ctx.arc(sx, swatchY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = pal.hex;
    ctx.fill();
    ctx.strokeStyle = isDarkCard ? 'rgba(255,255,255,0.32)' : 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (proximity > 0.25) {
      ctx.beginPath();
      ctx.arc(sx, swatchY, (isCompact ? 4.2 : 5.2) * proximity, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.88 * proximity})`;
      ctx.fill();
    }
  });

  const isLightSwatch =
    displayPal.hex === '#E5CFA8' ||
    displayPal.hex === '#EFE8DB' ||
    displayPal.hex === '#FFFFFF' ||
    displayPal.hex === '#C9AE7C';
  ctx.save();
  ctx.beginPath();
  ctx.arc(ringX, swatchY, swatchR + (isCompact ? 6.5 : 8.5), 0, Math.PI * 2);
  ctx.strokeStyle = isLightSwatch ? (isDarkCard ? '#F0D484' : '#8C6A2E') : displayPal.hex;
  ctx.lineWidth = isCompact ? 2.6 : 3.2;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// Unified 3-Tier Acts Layer (7.2s–24.4s): Basic (4) -> Premium (6) -> Exclusive (6)
function drawTierActsShowcase(ctx, time, config) {
  const layerIn = segmentProgress(time, 7.0, 7.45);
  const layerOut = easeInOutCubic(segmentProgress(time, 23.95, 24.55));
  const masterAlpha = Math.min(layerIn, 1 - layerOut);
  if (masterAlpha <= 0.01) return;

  // Smooth 3-stage background morph: Paper -> Coastal -> Mahligai/Obsidian Dark
  const morphToPremium = easeInOutCubic(segmentProgress(time, 11.7, 12.6));
  const morphToExclusive = easeInOutCubic(segmentProgress(time, 17.8, 18.7));

  let bgTheme = blendAssetThemes(ASSET_THEMES.paper, ASSET_THEMES.coastal, morphToPremium);
  if (morphToExclusive > 0.001) {
    bgTheme = blendAssetThemes(bgTheme, ASSET_THEMES.mahligai, morphToExclusive);
  }

  ctx.save();
  ctx.globalAlpha = masterAlpha;
  drawThemedBackground(
    ctx,
    WIDTH,
    HEIGHT,
    bgTheme,
    lerp(0.25, 0.72, morphToPremium) * (1 - morphToExclusive * 0.35),
    0.24
  );
  drawParticles(ctx, time, bgTheme.accent, 0.48);
  drawThemedBorder(ctx, WIDTH, HEIGHT, bgTheme, 40);

  // Act header crossfading seamlessly without abrupt cuts
  ctx.textAlign = 'center';
  ctx.fillStyle = bgTheme.accent;
  ctx.font = `600 22px ${FONT_SANS}`;
  ctx.fillText('KOLEKSI 16 TEMA BERDASARKAN PAKET', WIDTH / 2, 108);

  const actsMeta = [
    {
      alpha: 1 - morphToPremium,
      title: '4 Tema Paket Basic',
      sub: config.basicSub,
    },
    {
      alpha: morphToPremium * (1 - morphToExclusive),
      title: '+6 Tema Paket Premium',
      sub: config.premiumSub,
    },
    {
      alpha: morphToExclusive,
      title: '+6 Tema Paket Exclusive',
      sub: config.exclusiveSub,
    },
  ];

  actsMeta.forEach((act) => {
    if (act.alpha <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = masterAlpha * act.alpha;
    ctx.fillStyle = bgTheme.ink;
    ctx.font = `600 60px ${FONT_SERIF}`;
    ctx.fillText(act.title, WIDTH / 2, 186);
    ctx.fillStyle = bgTheme.inkMuted;
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.fillText(act.sub, WIDTH / 2, 236);
    ctx.restore();
  });

  drawHairlineDivider(ctx, WIDTH / 2, 272, 220, bgTheme.accent, 0.52);

  const cardW = 948;
  const cardX = (WIDTH - cardW) / 2;

  // ACT 1: 4 Basic Themes (7.2s - 12.2s)
  if (time < 12.6) {
    const basicThemes = THEME_SHOWCASE_DATA.filter((t) => t.tier === 'Basic');
    const cardH = 316;
    const gap = 30;
    const startY = 330;

    basicThemes.forEach((theme, idx) => {
      const enterP = easeOutExpo(segmentProgress(time, 7.2 + idx * 0.08, 7.8 + idx * 0.08));
      const exitP = easeInOutCubic(segmentProgress(time, 11.7 + idx * 0.07, 12.45 + idx * 0.07));
      const offsetX = (1 - enterP) * 980 - exitP * 1120;
      const cardAlpha = masterAlpha * clamp01(enterP) * clamp01(1 - exitP * 0.94);
      const y = startY + idx * (cardH + gap);

      drawReactiveThemeCard(
        ctx,
        time,
        theme,
        idx,
        cardX,
        y,
        cardW,
        cardH,
        offsetX,
        cardAlpha,
        7.75,
        11.65
      );
    });
  }

  // ACT 2: 6 Premium Themes (12.2s - 18.3s)
  if (time >= 11.8 && time < 18.7) {
    const premiumThemes = THEME_SHOWCASE_DATA.filter((t) => t.tier === 'Premium');
    const cardH = 216;
    const gap = 18;
    const startY = 314;

    premiumThemes.forEach((theme, idx) => {
      const enterP = easeOutExpo(segmentProgress(time, 11.9 + idx * 0.07, 12.55 + idx * 0.07));
      const exitP = easeInOutCubic(segmentProgress(time, 17.75 + idx * 0.07, 18.55 + idx * 0.07));
      const offsetX = (1 - enterP) * 1080 - exitP * 1120;
      const cardAlpha = masterAlpha * clamp01(enterP) * clamp01(1 - exitP * 0.94);
      const y = startY + idx * (cardH + gap);

      drawReactiveThemeCard(
        ctx,
        time,
        theme,
        idx,
        cardX,
        y,
        cardW,
        cardH,
        offsetX,
        cardAlpha,
        12.5,
        17.7
      );
    });
  }

  // ACT 3: 6 Exclusive Themes (18.3s - 24.4s)
  if (time >= 17.9) {
    const exclusiveThemes = THEME_SHOWCASE_DATA.filter((t) => t.tier === 'Exclusive');
    const cardH = 216;
    const gap = 18;
    const startY = 314;

    exclusiveThemes.forEach((theme, idx) => {
      const enterP = easeOutExpo(segmentProgress(time, 18.0 + idx * 0.07, 18.65 + idx * 0.07));
      const exitP = easeInOutCubic(segmentProgress(time, 23.8 + idx * 0.06, 24.5 + idx * 0.06));
      const offsetX = (1 - enterP) * 1080 - exitP * 320;
      const cardAlpha = masterAlpha * clamp01(enterP) * clamp01(1 - exitP);
      const y = startY + idx * (cardH + gap);

      drawReactiveThemeCard(
        ctx,
        time,
        theme,
        idx,
        cardX,
        y,
        cardW,
        cardH,
        offsetX,
        cardAlpha,
        18.6,
        23.75
      );
    });
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = bgTheme.inkMuted;
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillText('Semua tema mendukung Mode Foto maupun Mode Tanpa Foto (Syar’i / Adat)', WIDTH / 2, 1806);

  ctx.restore();
}

function renderAdFrame(ctx, time, config) {
  const { handle, tagline, hookKicker, hookTitle, hookSub, featureTitle, ctaHeadline, ctaButton } = config;

  // ─────────────────────────────────────────────
  // SCENE 1 (0–3.5s): Hook + Vertical Envelope Flap Opening
  // ─────────────────────────────────────────────
  if (time < 3.75) {
    const tTheme = ASSET_THEMES.ivory;
    const enter = easeOutExpo(segmentProgress(time, 0, 0.8));
    const exit = easeInOutCubic(segmentProgress(time, 3.0, 3.7));
    const alpha = 1 - exit;

    ctx.save();
    drawThemedBackground(ctx, WIDTH, HEIGHT, tTheme, 0.5, 0.34);
    drawParticles(ctx, time, tTheme.accentAlt, 0.55 * alpha);
    drawThemedBorder(ctx, WIDTH, HEIGHT, tTheme, 46);

    ctx.globalAlpha = alpha;
    drawSunburst(ctx, WIDTH / 2, 740, 420, 24, time * 0.2, tTheme.accentAlt, 0.16 * enter);

    const ringScale = lerp(0.45, 1.0, enter) * (1 + exit * 0.4);
    ctx.save();
    ctx.translate(WIDTH / 2, 740);
    ctx.scale(ringScale, ringScale);
    ctx.rotate(lerp(0, Math.PI / 4, easeInOutQuart(segmentProgress(time, 0.85, 2.1))));
    ctx.strokeStyle = rgba(tTheme.accent, 0.32);
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, -180, -180, 360, 360, lerp(180, 30, segmentProgress(time, 0.85, 2.1)));
    ctx.stroke();
    ctx.restore();

    const flapOpen = easeInOutCubic(segmentProgress(time, 0.9, 2.05));
    drawFluxEmblem(ctx, WIDTH / 2, 740 - exit * 70, lerp(210, 285, enter), {
      dark: false,
      drawFrame: false,
      strokeColor: tTheme.accent,
      brightColor: tTheme.accentAlt,
      fillColor: tTheme.bgMid,
      flapOpen,
      crestScale: easeOutBack(segmentProgress(time, 0.2, 0.8)),
      alpha,
    });

    const line1 = easeOutCubic(segmentProgress(time, 0.25, 0.85));
    const line2 = easeOutCubic(segmentProgress(time, 0.6, 1.3));
    const sub = easeOutCubic(segmentProgress(time, 1.35, 2.05));

    ctx.textAlign = 'center';
    ctx.fillStyle = tTheme.accentAlt;
    ctx.font = `600 26px ${FONT_SANS}`;
    ctx.globalAlpha = alpha * line1;
    ctx.fillText(String(hookKicker || '').toUpperCase(), WIDTH / 2, 1070 + (1 - line1) * 32);

    ctx.fillStyle = tTheme.ink;
    ctx.font = `600 76px ${FONT_SERIF}`;
    ctx.globalAlpha = alpha * line2;
    const hookLines = wrapCanvasText(ctx, hookTitle, 880);
    hookLines.slice(0, 3).forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1180 + idx * 94 + (1 - line2) * 40);
    });

    drawHairlineDivider(ctx, WIDTH / 2, 1405, 180 * sub, tTheme.accentAlt, 0.65 * alpha);

    ctx.fillStyle = tTheme.inkMuted;
    ctx.font = `500 32px ${FONT_SANS}`;
    ctx.globalAlpha = alpha * sub;
    ctx.fillText(hookSub, WIDTH / 2, 1485 + (1 - sub) * 24);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 2 (3.5–7.2s): Brand Reveal — Wax Seal Stamp + Origami Folio Unfold
  // ─────────────────────────────────────────────
  if (time >= 3.35 && time < 7.45) {
    const tTheme = ASSET_THEMES.obsidian;
    const enter = easeOutExpo(segmentProgress(time, 3.5, 4.35));
    const fadeIn = segmentProgress(time, 3.35, 3.8);
    const exit = easeInOutCubic(segmentProgress(time, 6.75, 7.4));
    const alpha = Math.min(fadeIn, 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawThemedBackground(ctx, WIDTH, HEIGHT, tTheme, 0.5, 0.38);
    drawParticles(ctx, time, tTheme.accent, 0.72);
    drawThemedBorder(ctx, WIDTH, HEIGHT, tTheme, 46);

    // Distinct Wax Seal + Origami Gatefold Folio reveal (3.5s -> 6.2s)
    const sealRevealProgress = segmentProgress(time, 3.55, 6.1);
    drawWaxSealLetterReveal(
      ctx,
      WIDTH / 2,
      790 - exit * 56,
      lerp(220, 320, enter),
      sealRevealProgress,
      {
        strokeColor: tTheme.accentAlt,
        brightColor: tTheme.accent,
        fillColor: '#1E1A14',
        cardFill: '#12100C',
        alpha,
      }
    );

    ctx.textAlign = 'center';
    const wordIn = easeOutCubic(segmentProgress(time, 4.35, 5.1));
    ctx.globalAlpha = alpha * wordIn;
    ctx.fillStyle = tTheme.ink;
    ctx.font = `600 92px ${FONT_SERIF}`;
    ctx.fillText('InviteWith', WIDTH / 2 - 108, 1080 + (1 - wordIn) * 32);
    ctx.fillStyle = tTheme.accent;
    ctx.font = `italic 600 92px ${FONT_SERIF}`;
    ctx.fillText('Flux', WIDTH / 2 + 214, 1080 + (1 - wordIn) * 32);

    const tagIn = easeOutCubic(segmentProgress(time, 4.85, 5.6));
    ctx.globalAlpha = alpha * tagIn;
    drawHairlineDivider(ctx, WIDTH / 2, 1142, 220 * tagIn, tTheme.accent, 0.7);
    ctx.fillStyle = tTheme.inkMuted;
    ctx.font = `500 30px ${FONT_SANS}`;
    const subLines = wrapCanvasText(ctx, tagline, 820);
    subLines.slice(0, 2).forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1218 + idx * 46);
    });

    const metIn = easeOutCubic(segmentProgress(time, 5.45, 6.15));
    ctx.globalAlpha = alpha * metIn;
    ctx.fillStyle = tTheme.accent;
    ctx.font = `600 25px ${FONT_SANS}`;
    ctx.fillText('16 PILIHAN TEMA   ·   75+ PALET WARNA   ·   TANPA FOTO', WIDTH / 2, 1410);

    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENES 3–5 (7.2–24.4s): Unified 3-Tier Acts (Basic 4 -> Premium 6 -> Exclusive 6)
  // ─────────────────────────────────────────────
  if (time >= 7.0 && time < 24.6) {
    drawTierActsShowcase(ctx, time, config);
  }

  // ─────────────────────────────────────────────
  // SCENE 6 (24.4–28.6s): Core Features — Warm Gold Canvas
  // ─────────────────────────────────────────────
  if (time >= 24.2 && time < 28.9) {
    const fadeIn = segmentProgress(time, 24.2, 24.7);
    const exit = easeInOutCubic(segmentProgress(time, 28.2, 28.9));
    const alpha = Math.min(fadeIn, 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawThemedBackground(ctx, WIDTH, HEIGHT, GOLD_CANVAS_THEME, 0.5, 0.25);
    drawParticles(ctx, time, '#FFFFFF', 0.45);
    drawThemedBorder(ctx, WIDTH, HEIGHT, GOLD_CANVAS_THEME, 44);

    ctx.textAlign = 'center';
    ctx.fillStyle = GOLD_CANVAS_THEME.accent;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('FITUR LENGKAP & FLEKSIBEL', WIDTH / 2, 265);

    ctx.fillStyle = GOLD_CANVAS_THEME.ink;
    ctx.font = `600 66px ${FONT_SERIF}`;
    ctx.fillText(featureTitle, WIDTH / 2, 348);
    drawHairlineDivider(ctx, WIDTH / 2, 396, 180, GOLD_CANVAS_THEME.accent, 0.5);

    const features = [
      { num: '01', title: 'Mode Foto & Tanpa Foto', desc: 'Tersedia siluet Islami, Nusantara & formal — tetap elegan tanpa foto wajah.' },
      { num: '02', title: 'Sapa Nama Tamu Personal', desc: 'Setiap link otomatis menyapa nama tamu di pembuka undangan & pesan WA.' },
      { num: '03', title: 'RSVP, QRIS & Ekspor PDF', desc: 'Pantau konfirmasi hadir real-time, amplop digital, hingga laporan resmi.' },
      { num: '04', title: 'Magic Edit 24 Jam', desc: 'Ubah jadwal, foto, warna tema, atau teks sendiri kapan saja tanpa antre.' },
    ];

    features.forEach((feat, i) => {
      const p = easeOutExpo(segmentProgress(time, 24.55 + i * 0.36, 25.2 + i * 0.36));
      const y = 480 + i * 278 + (1 - p) * 48;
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
      ctx.font = `500 25px ${FONT_SANS}`;
      const descLines = wrapCanvasText(ctx, feat.desc, cardW - 192);
      descLines.forEach((ln, idx) => {
        ctx.fillText(ln, cardX + 144, y + 138 + idx * 36);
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
  // SCENE 7 (28.6–32.6s): Pricing & Tier Benefits — Teal Jewel
  // ─────────────────────────────────────────────
  if (time >= 28.4 && time < 32.85) {
    const fadeIn = segmentProgress(time, 28.4, 28.9);
    const exit = easeInOutCubic(segmentProgress(time, 32.2, 32.85));
    const alpha = Math.min(fadeIn, 1 - exit);

    ctx.save();
    ctx.globalAlpha = alpha;
    drawThemedBackground(ctx, WIDTH, HEIGHT, TEAL_CANVAS_THEME, 0.5, 0.28);
    drawParticles(ctx, time, '#F0D484', 0.45);
    drawThemedBorder(ctx, WIDTH, HEIGHT, TEAL_CANVAS_THEME, 44);

    ctx.textAlign = 'center';
    ctx.fillStyle = TEAL_CANVAS_THEME.accent;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('PILIHAN PAKET · SEKALI BAYAR', WIDTH / 2, 240);

    ctx.fillStyle = TEAL_CANVAS_THEME.ink;
    ctx.font = `600 66px ${FONT_SERIF}`;
    ctx.fillText('Mulai dari Rp 49.000', WIDTH / 2, 326);
    drawHairlineDivider(ctx, WIDTH / 2, 374, 190, TEAL_CANVAS_THEME.accent, 0.55);

    const tiers = [
      {
        name: TIER_CONFIG.basic.name,
        price: formatRupiah(TIER_CONFIG.basic.price),
        orig: formatRupiah(TIER_CONFIG.basic.originalPrice),
        line1: '4 Tema (termasuk Serambi Courtyard 2-Layer) · Mode Tanpa Foto',
        line2: '2 Foto Galeri · 1 Rekening · Countdown & Maps · Aktif 3 Bulan',
        highlight: false,
      },
      {
        name: TIER_CONFIG.premium.name,
        price: formatRupiah(TIER_CONFIG.premium.price),
        orig: formatRupiah(TIER_CONFIG.premium.originalPrice),
        line1: '10 Tema (termasuk Gerbang 3-Layer Nabawi & Botanica Pavilion)',
        line2: '6 Foto · Multi-Rekening & QRIS · RSVP CSV · Magic Edit 24 Jam · 6 Bln',
        highlight: true,
      },
      {
        name: TIER_CONFIG.exclusive.name,
        price: formatRupiah(TIER_CONFIG.exclusive.price),
        orig: formatRupiah(TIER_CONFIG.exclusive.originalPrice),
        line1: 'Semua 16 Tema (+Diorama 4-Layer Mahligai, Dewata & Chateau)',
        line2: '12 Foto · Video · Kado Fisik · Ekspor PDF Resmi · Terima Beres · 1 Thn',
        highlight: false,
      },
    ];

    tiers.forEach((tier, i) => {
      const p = easeOutBack(segmentProgress(time, 28.75 + i * 0.36, 29.4 + i * 0.36));
      const x = 86;
      const w = WIDTH - 172;
      const h = tier.highlight ? 344 : 316;
      const y = 442 + (i === 0 ? 0 : i === 1 ? 342 : 714) + (1 - p) * 52;

      ctx.save();
      ctx.globalAlpha = alpha * clamp01(p);
      drawRoundedRectPath(ctx, x, y, w, h, 28);
      ctx.fillStyle = tier.highlight ? 'rgba(240, 212, 132, 0.14)' : TEAL_CANVAS_THEME.surface;
      ctx.fill();
      ctx.strokeStyle = tier.highlight ? '#F0D484' : TEAL_CANVAS_THEME.border;
      ctx.lineWidth = tier.highlight ? 3.5 : 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = tier.highlight ? '#F0D484' : TEAL_CANVAS_THEME.inkMuted;
      ctx.font = `600 22px ${FONT_SANS}`;
      ctx.fillText(
        tier.highlight ? `${tier.name.toUpperCase()}  ·  PALING DIMINATI` : tier.name.toUpperCase(),
        x + 48,
        y + 58
      );

      ctx.fillStyle = TEAL_CANVAS_THEME.ink;
      ctx.font = `600 62px ${FONT_SERIF}`;
      ctx.fillText(tier.price, x + 48, y + 136);

      const origX = x + 462;
      ctx.fillStyle = 'rgba(198, 217, 218, 0.7)';
      ctx.font = `500 28px ${FONT_SANS}`;
      ctx.fillText(tier.orig, origX, y + 128);
      const origW = ctx.measureText(tier.orig).width;
      ctx.strokeStyle = 'rgba(198, 217, 218, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(origX - 4, y + 118);
      ctx.lineTo(origX + origW + 4, y + 118);
      ctx.stroke();

      ctx.fillStyle = TEAL_CANVAS_THEME.ink;
      ctx.font = `600 23px ${FONT_SANS}`;
      ctx.fillText(tier.line1, x + 48, y + 206);

      ctx.fillStyle = TEAL_CANVAS_THEME.inkMuted;
      ctx.font = `500 22px ${FONT_SANS}`;
      const subLines = wrapCanvasText(ctx, tier.line2, w - 96);
      subLines.forEach((ln, li) => ctx.fillText(ln, x + 48, y + 248 + li * 34));

      ctx.restore();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = TEAL_CANVAS_THEME.inkMuted;
    ctx.font = `500 25px ${FONT_SANS}`;
    ctx.fillText('Tanpa biaya tersembunyi · Bebas pilih Mode Foto atau Tanpa Foto', WIDTH / 2, 1650);
    ctx.restore();
  }

  // ─────────────────────────────────────────────
  // SCENE 8 (32.6–36.0s): Natural Editorial Closing + Demo CTA Button — Obsidian Gold
  // ─────────────────────────────────────────────
  if (time >= 32.4) {
    const tTheme = ASSET_THEMES.obsidian;
    const fadeIn = segmentProgress(time, 32.4, 32.95);
    const enter = easeOutExpo(segmentProgress(time, 32.6, 33.5));
    const msgIn = easeOutCubic(segmentProgress(time, 33.2, 34.0));
    const btnIn = easeOutBack(segmentProgress(time, 33.6, 34.35));

    ctx.save();
    ctx.globalAlpha = fadeIn;
    drawThemedBackground(ctx, WIDTH, HEIGHT, tTheme, 0.5, 0.40);
    drawParticles(ctx, time, tTheme.accent, 0.65);
    drawThemedBorder(ctx, WIDTH, HEIGHT, tTheme, 46);

    drawSunburst(ctx, WIDTH / 2, 690, 460, 24, time * 0.16, tTheme.accent, 0.16 * enter);
    drawFluxEmblem(ctx, WIDTH / 2, 690, lerp(180, 244, enter), {
      dark: true,
      drawFrame: true,
      alpha: fadeIn,
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = tTheme.ink;
    ctx.font = `600 84px ${FONT_SERIF}`;
    ctx.fillText('InviteWith', WIDTH / 2 - 98, 965 + (1 - enter) * 30);
    ctx.fillStyle = tTheme.accent;
    ctx.font = `italic 600 84px ${FONT_SERIF}`;
    ctx.fillText('Flux', WIDTH / 2 + 196, 965 + (1 - enter) * 30);

    ctx.fillStyle = tTheme.inkMuted;
    ctx.font = `500 27px ${FONT_SANS}`;
    ctx.fillText('Undangan Pernikahan Digital · 16 Tema · Tanpa Foto Ready', WIDTH / 2, 1028);

    drawHairlineDivider(ctx, WIDTH / 2, 1106, 200 * msgIn, tTheme.accent, 0.6);

    ctx.globalAlpha = fadeIn * msgIn;
    ctx.fillStyle = tTheme.ink;
    ctx.font = `500 42px ${FONT_SERIF}`;
    const ctaLines = wrapCanvasText(ctx, ctaHeadline, 790);
    ctaLines.forEach((ln, idx) => {
      ctx.fillText(ln, WIDTH / 2, 1196 + idx * 58);
    });

    // Visual Demo CTA Pill Button
    if (ctaButton && ctaButton.trim()) {
      ctx.save();
      ctx.globalAlpha = fadeIn * clamp01(btnIn);
      const btnW = 470;
      const btnH = 88;
      const btnY = 1368 + (1 - clamp01(btnIn)) * 22;
      drawRoundedRectPath(ctx, WIDTH / 2 - btnW / 2, btnY, btnW, btnH, 44);
      ctx.fillStyle = tTheme.accent;
      ctx.fill();
      ctx.fillStyle = '#0E0D0B';
      ctx.font = `700 26px ${FONT_SANS}`;
      ctx.fillText(String(ctaButton).toUpperCase(), WIDTH / 2, btnY + 54);
      ctx.restore();
    }

    ctx.fillStyle = tTheme.accent;
    ctx.font = `600 36px ${FONT_SANS}`;
    ctx.fillText(handle || '@invitewithflux', WIDTH / 2, 1552);

    ctx.fillStyle = 'rgba(207, 198, 180, 0.72)';
    ctx.font = `500 23px ${FONT_SANS}`;
    ctx.fillText('FLUX COLLECTIVE', WIDTH / 2, 1608);

    ctx.restore();
  }
}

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
  const timeRef = useRef(4.8);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(4.8);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState('');
  const [ready, setReady] = useState(false);
  const [editorTab, setEditorTab] = useState('intro');

  const [config, setConfig] = useState(DEFAULT_VIDEO_CONFIG);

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
      triggerDownloadUrl(url, 'invitewithflux-iklan-reels-36s.mp4');
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      setExportProgress(100);
      setExportStatus('Video MP4 (36 detik, 16 tema) selesai diunduh! Siap langsung diunggah ke Reels, TikTok, atau WA Status.');
    } catch (err) {
      setExportStatus(err?.message || 'Gagal mengekspor video MP4. Coba ulangi di Chrome terbaru.');
    } finally {
      setIsExporting(false);
    }
  };

  const activeScene = SCENES.find((s) => currentTime >= s.start && currentTime < s.end) || SCENES[SCENES.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT: 9:16 Live Preview */}
      <div className="lg:col-span-5 flex flex-col items-center lg:sticky lg:top-6">
        <div className="w-full max-w-[340px] rounded-2xl overflow-hidden bg-[#0E0D0B] border border-slate-200 shadow-lg">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="w-full h-auto block aspect-[9/16]"
          />
        </div>
        <p className="text-xs text-slate-500 mt-2.5 tabular-nums text-center">
          1080 × 1920 px · {TOTAL_DURATION} detik · 30 fps · MP4 (H.264, tanpa suara)
        </p>
      </div>

      {/* RIGHT: Compact Transport + Tabbed Text Editor */}
      <div className="lg:col-span-7 space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-serif font-semibold text-[#0E0D0B]">
                Video Iklan Vertikal (16 Tema · 3 Tier)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Scene 1 amplop klasik & Scene 2 segel lilin origami unik, diikuti showcase per tier (Basic 4 · Premium 6 · Exclusive 6) dengan siklus warna penuh.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
              {currentTime.toFixed(1)}s / {TOTAL_DURATION}s
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={isExporting || !ready}
              className="px-4 py-2.5 rounded-xl bg-[#0E0D0B] text-[#F0D484] hover:bg-[#1E1A15] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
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
              {isExporting ? `Merender ${exportProgress}%` : `Unduh MP4 (${TOTAL_DURATION}s)`}
            </button>
          </div>

          <div className="space-y-2.5">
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
                    onClick={() => handleSeek(scene.start + 1.1)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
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
            <div className="mt-4 rounded-xl bg-[#FAF7F1] border border-[#D4AF37]/40 px-4 py-3 text-xs text-[#4C3B14]">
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

        {/* Compact Tabbed Text Customizer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-serif font-semibold text-[#0E0D0B]">
              Edit Teks Video Fleksibel
            </h3>
            <button
              type="button"
              onClick={() => setConfig(DEFAULT_VIDEO_CONFIG)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Reset Default
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl">
            {[
              { id: 'intro', label: 'Pembuka & Brand' },
              { id: 'tiers', label: 'Subjudul Tier' },
              { id: 'cta', label: 'Fitur & Ajakan' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setEditorTab(t.id)}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap text-center ${
                  editorTab === t.id
                    ? 'bg-white text-[#0E0D0B] shadow-xs'
                    : 'text-slate-600 hover:text-[#0E0D0B]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {editorTab === 'intro' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Label Atas Pembuka
                </label>
                <input
                  type="text"
                  value={config.hookKicker}
                  onChange={(e) => setConfig((p) => ({ ...p, hookKicker: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Sub-kalimat Pembuka
                </label>
                <input
                  type="text"
                  value={config.hookSub}
                  onChange={(e) => setConfig((p) => ({ ...p, hookSub: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Headline Hook Utama (Adegan 1)
                </label>
                <input
                  type="text"
                  value={config.hookTitle}
                  onChange={(e) => setConfig((p) => ({ ...p, hookTitle: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Tagline Adegan Brand (Adegan 2 · Segel Lilin)
                </label>
                <input
                  type="text"
                  value={config.tagline}
                  onChange={(e) => setConfig((p) => ({ ...p, tagline: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
            </div>
          )}

          {editorTab === 'tiers' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Keterangan Batch 1 — Basic (4 Tema)
                </label>
                <input
                  type="text"
                  value={config.basicSub}
                  onChange={(e) => setConfig((p) => ({ ...p, basicSub: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Keterangan Batch 2 — Premium (6 Tema)
                </label>
                <input
                  type="text"
                  value={config.premiumSub}
                  onChange={(e) => setConfig((p) => ({ ...p, premiumSub: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Keterangan Batch 3 — Exclusive (6 Tema)
                </label>
                <input
                  type="text"
                  value={config.exclusiveSub}
                  onChange={(e) => setConfig((p) => ({ ...p, exclusiveSub: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
            </div>
          )}

          {editorTab === 'cta' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Judul Bagian Fitur
                </label>
                <input
                  type="text"
                  value={config.featureTitle}
                  onChange={(e) => setConfig((p) => ({ ...p, featureTitle: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Akun Instagram / TikTok
                </label>
                <input
                  type="text"
                  value={config.handle}
                  onChange={(e) => setConfig((p) => ({ ...p, handle: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Teks Tombol Demo Penutup
                </label>
                <input
                  type="text"
                  value={config.ctaButton}
                  onChange={(e) => setConfig((p) => ({ ...p, ctaButton: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Teks Ajakan Penutup
                </label>
                <input
                  type="text"
                  value={config.ctaHeadline}
                  onChange={(e) => setConfig((p) => ({ ...p, ctaHeadline: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#1D3B2E]"
                />
              </div>
            </div>
          )}

          <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
            Video diekspor tanpa suara agar Anda bebas menambahkan audio tren langsung di Reels/TikTok atau CapCut.
          </p>
        </div>
      </div>
    </div>
  );
}
