// Shared Canvas 2D drawing utilities for InviteWithFlux marketing assets.
// Only same-origin images should ever be loaded here to avoid CORS canvas taint.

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
    strokeColor = dark ? BRAND_COLORS.gold : '#B5892E',
    brightColor = dark ? BRAND_COLORS.goldBright : '#C99B3B',
    fillColor = dark ? BRAND_COLORS.obsidian : '#14120E',
    drawFrame = true,
    flapOpen = 0, // 0 closed, 1 lifted slightly
    crestScale = 1,
    alpha = 1,
  } = options;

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
    ctx.globalAlpha *= 0.78;
    ctx.lineWidth = 1.35;
    ctx.stroke();
    ctx.globalAlpha = options.alpha ?? 1;
  }

  // 4-point celestial crest
  if (crestScale > 0.02) {
    ctx.save();
    ctx.translate(24, 13);
    ctx.scale(crestScale, crestScale);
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

  // Envelope body
  drawRoundedRectPath(ctx, 10.5, 19, 27, 18.5, 2.6);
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

  // Envelope V-flap (can animate open upward)
  const apexY = lerp(29.4, 10.5, clamp01(flapOpen));
  ctx.beginPath();
  ctx.moveTo(11.2, 20.1);
  ctx.lineTo(24, apexY);
  ctx.lineTo(36.8, 20.1);
  ctx.strokeStyle = brightColor;
  ctx.lineWidth = 1.65;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Diamond wax seal at center
  const sealScale = Math.max(0.01, 1 - clamp01(flapOpen) * 0.65);
  ctx.save();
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

  ctx.restore();
}

export function drawObsidianBackground(ctx, w, h, accentX = 0.5, accentY = 0.3, glowAlpha = 0.22) {
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, '#14110D');
  base.addColorStop(0.5, BRAND_COLORS.obsidian);
  base.addColorStop(1, BRAND_COLORS.obsidianDeep);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(
    w * accentX,
    h * accentY,
    0,
    w * accentX,
    h * accentY,
    Math.max(w, h) * 0.65
  );
  glow.addColorStop(0, `rgba(212, 175, 55, ${glowAlpha})`);
  glow.addColorStop(0.45, `rgba(181, 137, 46, ${glowAlpha * 0.32})`);
  glow.addColorStop(1, 'rgba(14, 13, 11, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
}

export function drawEditorialBorder(ctx, w, h, inset = 44, alpha = 0.32) {
  ctx.save();
  ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
  ctx.lineWidth = 2;
  drawRoundedRectPath(ctx, inset, inset, w - inset * 2, h - inset * 2, 24);
  ctx.stroke();

  // Subtle corner diamond ticks
  const corners = [
    [inset, inset + 42],
    [w - inset, inset + 42],
    [inset, h - inset - 42],
    [w - inset, h - inset - 42],
  ];
  ctx.fillStyle = `rgba(240, 212, 132, ${Math.min(1, alpha * 1.4)})`;
  corners.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 6, y);
    ctx.lineTo(x, y + 6);
    ctx.lineTo(x - 6, y);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

export function drawHairlineDivider(ctx, cx, y, halfWidth, alpha = 0.55) {
  const grad = ctx.createLinearGradient(cx - halfWidth, y, cx + halfWidth, y);
  grad.addColorStop(0, 'rgba(212,175,55,0)');
  grad.addColorStop(0.5, `rgba(240,212,132,${alpha})`);
  grad.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.save();
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - halfWidth, y);
  ctx.lineTo(cx + halfWidth, y);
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

export function drawCoverImage(ctx, img, x, y, w, h, radius = 0) {
  if (!img || !img.width || !img.height) return;
  ctx.save();
  if (radius > 0) {
    drawRoundedRectPath(ctx, x, y, w, h, radius);
    ctx.clip();
  }
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let drawX = x;
  let drawY = y;
  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
    drawX = x - (drawW - w) / 2;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    drawY = y - (drawH - h) / 2;
  }
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();
}

export function loadSameOriginImage(src) {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !src || !src.startsWith('/')) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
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
