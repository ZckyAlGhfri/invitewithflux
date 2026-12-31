'use client';

import {
  ScenicPerfProvider,
  ScenicStageReveal,
  ScenicTextReveal,
  useDocumentVisible,
  useScenicPerf,
} from '../scenic/ScenicPrimitives';

export {
  ScenicPerfProvider,
  ScenicStageReveal,
  ScenicTextReveal,
  useDocumentVisible,
  useScenicPerf,
};

export const MAHLIGAI_ASSETS = {
  doorClosed: '/assets/images/themes/mahligai/door-closed.webp',
  curtainSongket: '/assets/images/themes/mahligai/curtain-songket.webp',
  goldFrame: '/assets/images/themes/mahligai/gold-frame.webp',
  songketDivider: '/assets/images/themes/mahligai/songket-divider.webp',
  cornerOrnament: '/assets/images/themes/mahligai/corner-ornament.webp',
  pelaminan: '/assets/images/themes/mahligai/pelaminan.webp',
};

// Pixel-measured exact hollow rectangular inner opening inside 620x885 gold-frame.webp
// Tucked 2px behind the inner gold molding bevel so photos/avatars never leave hairline gaps or peek outside.
export const MAHLIGAI_FRAME_HOLE = {
  left: '18.71%',
  right: '18.87%',
  top: '21.36%',
  bottom: '13.11%',
};

export function resolveMahligaiPelaminan(palette) {
  const variant = palette?.scenicAssetVariant;
  if (variant) {
    return `/assets/images/themes/mahligai/variants/${variant}/pelaminan.webp`;
  }
  return '/assets/images/themes/mahligai/variants/gading-pelaminan/pelaminan.webp';
}

export function resolveMahligaiCurtain(palette) {
  if (palette?.scenicAssetVariant === 'zamrud-minang') {
    return '/assets/images/themes/mahligai/variants/zamrud-minang/curtain-songket.webp';
  }
  return MAHLIGAI_ASSETS.curtainSongket;
}

export function getMahligaiSurface(palette, tone = 'light') {
  if (palette?.surfaces && palette.surfaces[tone]) {
    return palette.surfaces[tone];
  }
  const isDeep = tone === 'deep' ? true : tone === 'light' || tone === 'soft' ? false : Boolean(palette?.isDark);
  return {
    isDark: isDeep,
    canvas: tone === 'band' ? palette?.band : palette?.canvas,
    canvasHex: palette?.canvasHex,
    card: tone === 'band' ? palette?.bandCard : palette?.card,
    innerCard: isDeep ? 'bg-black/25' : 'bg-white',
    ink: tone === 'band' ? palette?.bandInk : palette?.ink,
    muted: tone === 'band' ? palette?.bandMuted : palette?.muted,
    accent: tone === 'band' ? palette?.bandAccent : palette?.accent,
    border: palette?.border,
    borderStrong: palette?.borderStrong,
    stroke: palette?.stroke,
    strokeLight: palette?.strokeLight,
    btn: palette?.btn,
    btnOutline: palette?.btnOutline,
    dotActive: palette?.dotActive,
    focus: palette?.focus,
    input: isDeep
      ? 'bg-black/25 text-white placeholder:text-white/35'
      : 'bg-white text-slate-900 placeholder:text-slate-400',
  };
}

/**
 * Calm warm ambient stage glow (zero floating petals/particles).
 */
export function MahligaiWarmGlow({ palette, tone, className = '' }) {
  const isDark = tone ? getMahligaiSurface(palette, tone).isDark : Boolean(palette?.isDark);
  const glowColor = isDark
    ? 'rgba(231, 191, 113, 0.14)'
    : 'rgba(218, 178, 102, 0.18)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 w-[560px] max-w-[115vw] h-[400px] rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 72%)`,
        }}
      />
    </div>
  );
}

/**
 * Horizontal woven gold songket divider (`songket-divider.webp`) flanked by hairline gold rules.
 */
export function MahligaiSongketDivider({ palette, tone = 'light', compact = false }) {
  const s = getMahligaiSurface(palette, tone);

  return (
    <div
      className={`relative w-full ${compact ? 'py-3 sm:py-4' : 'py-5 sm:py-7'} overflow-hidden select-none pointer-events-none z-[3] ${s.canvas}`}
      aria-hidden="true"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-10 flex items-center justify-center gap-3 sm:gap-5">
        <span className="flex-1 h-px opacity-45" style={{ backgroundColor: s.stroke }} />
        <img
          src={MAHLIGAI_ASSETS.songketDivider}
          alt=""
          loading="lazy"
          decoding="async"
          className={`${compact ? 'w-[50vw] max-w-[190px] sm:max-w-[260px]' : 'w-[62vw] max-w-[240px] sm:max-w-[340px]'} h-auto object-contain opacity-95 shrink-0`}
          draggable="false"
        />
        <span className="flex-1 h-px opacity-45" style={{ backgroundColor: s.stroke }} />
      </div>
    </div>
  );
}

/**
 * Neutral Nusantara Carved Gold Frame (`gold-frame.webp`, 620x885).
 * Positions the inner photo/avatar strictly inside the pixel-measured hollow rectangle.
 */
export function MahligaiGoldFrame({
  src,
  alt = '',
  avatarFallback = null,
  sizeClass = 'w-[220px] sm:w-[264px]',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.2,
  className = '',
  lazy = true,
  animate = true,
}) {
  const content = (
    <div
      className="relative w-full drop-shadow-[0_14px_30px_rgba(12,8,6,0.28)]"
      style={{ aspectRatio: '620 / 885' }}
    >
      {/* Photo/avatar tucked tightly inside pixel-measured molding cavity */}
      <div
        className="absolute z-0 overflow-hidden bg-black/15"
        style={{
          left: MAHLIGAI_FRAME_HOLE.left,
          right: MAHLIGAI_FRAME_HOLE.right,
          top: MAHLIGAI_FRAME_HOLE.top,
          bottom: MAHLIGAI_FRAME_HOLE.bottom,
        }}
      >
        {avatarFallback ? (
          avatarFallback
        ) : src ? (
          <img
            src={src}
            alt={alt}
            loading={lazy ? 'lazy' : undefined}
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
            draggable="false"
          />
        ) : null}
      </div>

      {/* Carved gold picture frame overlay */}
      <img
        src={MAHLIGAI_ASSETS.goldFrame}
        alt=""
        loading={lazy ? 'lazy' : undefined}
        decoding="async"
        className="pointer-events-none relative z-10 w-full h-full object-fill select-none"
        draggable="false"
      />
    </div>
  );

  if (!animate) {
    return <div className={`relative mx-auto select-none ${sizeClass} ${className}`}>{content}</div>;
  }

  return (
    <ScenicStageReveal
      variant={frameVariant}
      delay={frameDelay}
      duration={frameDuration}
      className={`relative mx-auto select-none ${sizeClass} ${className}`}
    >
      {content}
    </ScenicStageReveal>
  );
}

/**
 * Clean royal monogram badge for No-Photo Mode / empty cover inside MahligaiGoldFrame.
 */
export function MahligaiMonogramBadge({ initials, palette, tone = 'hero' }) {
  const isDarkHero = tone === 'hero' ? Boolean(palette?.isDark) : getMahligaiSurface(palette, tone).isDark;
  const accentColor = isDarkHero ? '#E7BF71' : '#96681E';
  const bg = isDarkHero
    ? 'radial-gradient(circle at 50% 45%, #3A2218 0%, #1B0F0B 100%)'
    : 'radial-gradient(circle at 50% 45%, #FFFDF8 0%, #EFE4CE 100%)';

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-2 text-center" style={{ background: bg }}>
      <span
        className="w-8 h-8 rotate-45 border mb-3 flex items-center justify-center opacity-80"
        style={{ borderColor: accentColor }}
        aria-hidden="true"
      >
        <span className="w-2.5 h-2.5" style={{ backgroundColor: accentColor }} />
      </span>
      <span className="font-serif italic text-xl sm:text-2xl tracking-[0.06em]" style={{ color: accentColor }}>
        {initials}
      </span>
    </div>
  );
}

/**
 * Regal editorial section header with gold hairline rules and diamond ticks.
 */
export function MahligaiSectionHeader({
  kicker,
  title,
  subtitle,
  palette,
  tone = 'light',
  className = 'mb-10 sm:mb-12 text-center',
}) {
  const s = getMahligaiSurface(palette, tone);

  return (
    <ScenicTextReveal duration={0.68} className={className}>
      <div className="flex items-center justify-center gap-3 mb-2.5">
        <span className="w-7 sm:w-10 h-px opacity-65" style={{ backgroundColor: s.stroke }} />
        <span className="w-1.5 h-1.5 rotate-45 opacity-85" style={{ backgroundColor: s.stroke }} aria-hidden="true" />
        <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${s.accent}`}>
          {kicker}
        </p>
        <span className="w-1.5 h-1.5 rotate-45 opacity-85" style={{ backgroundColor: s.stroke }} aria-hidden="true" />
        <span className="w-7 sm:w-10 h-px opacity-65" style={{ backgroundColor: s.stroke }} />
      </div>
      {title && <h2 className={`text-3xl sm:text-5xl font-serif ${s.ink}`}>{title}</h2>}
      {subtitle && (
        <p className={`text-xs sm:text-sm leading-relaxed max-w-lg mx-auto mt-3 ${s.muted}`}>
          {subtitle}
        </p>
      )}
    </ScenicTextReveal>
  );
}

/**
 * Ornate Royal Card with 4 rotated carved gold corner ornaments (`corner-ornament.webp`).
 * Strictly reserved for Kutipan, Acara, and Kado with generous safe inset padding.
 */
export function MahligaiCornerCard({
  palette,
  tone = 'light',
  children,
  className = '',
  innerClassName = 'px-10 py-12 sm:px-14 sm:py-16',
  cornerSizeClass = 'w-11 h-11 sm:w-14 sm:h-14',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.2,
}) {
  const s = getMahligaiSurface(palette, tone);

  return (
    <div className={`relative ${className}`}>
      <ScenicStageReveal
        variant={frameVariant}
        delay={frameDelay}
        duration={frameDuration}
        className={`pointer-events-none absolute inset-0 rounded-sm border ${s.borderStrong} ${s.card} shadow-[0_16px_40px_rgba(8,5,3,0.16)]`}
      >
        <div
          className="relative m-1.5 h-[calc(100%-12px)] border"
          style={{ borderColor: s.strokeLight }}
        >
          {/* 4 corner filigree ornaments rotated cleanly from the top-left L asset */}
          <img
            src={MAHLIGAI_ASSETS.cornerOrnament}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute top-0 left-0 object-contain opacity-95 ${cornerSizeClass}`}
            draggable="false"
          />
          <img
            src={MAHLIGAI_ASSETS.cornerOrnament}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute top-0 right-0 object-contain opacity-95 -scale-x-100 ${cornerSizeClass}`}
            draggable="false"
          />
          <img
            src={MAHLIGAI_ASSETS.cornerOrnament}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute bottom-0 left-0 object-contain opacity-95 -scale-y-100 ${cornerSizeClass}`}
            draggable="false"
          />
          <img
            src={MAHLIGAI_ASSETS.cornerOrnament}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute bottom-0 right-0 object-contain opacity-95 -scale-x-100 -scale-y-100 ${cornerSizeClass}`}
            draggable="false"
          />
        </div>
      </ScenicStageReveal>

      <div className={`relative z-10 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * Neutral Nusantara Carved Canopy Panel for Mempelai (universally regal — NOT Minang gonjong).
 * Features a layered horizontal stepped canopy crown, gold inner arch border, and vertical side trims.
 */
export function MahligaiCanopyPanel({
  palette,
  tone = 'soft',
  children,
  frameVariant = 'rise',
  frameDuration = 2.25,
  className = '',
}) {
  const s = getMahligaiSurface(palette, tone);

  return (
    <ScenicStageReveal
      variant={frameVariant}
      duration={frameDuration}
      className={`relative w-full max-w-lg mx-auto ${className}`}
    >
      {/* Stepped royal canopy crown */}
      <div className="flex flex-col items-center pointer-events-none select-none" aria-hidden="true">
        <div
          className="w-3 h-3 rotate-45 border mb-[-6px] z-10"
          style={{ borderColor: s.stroke, backgroundColor: s.isDark ? '#302014' : '#FFFDF8' }}
        />
        <div
          className="w-[46%] h-2.5 border-t-2 border-x rounded-t-[2px]"
          style={{ borderColor: s.stroke, backgroundColor: s.isDark ? 'rgba(231,191,113,0.14)' : 'rgba(197,154,69,0.14)' }}
        />
        <div
          className="w-[82%] h-3 border-t-2 border-x rounded-t-[3px]"
          style={{ borderColor: s.stroke, backgroundColor: s.isDark ? 'rgba(231,191,113,0.10)' : 'rgba(197,154,69,0.10)' }}
        />
      </div>

      {/* Main carved canopy body */}
      <div className={`relative border-y-2 border-x ${s.borderStrong} ${s.card} shadow-[0_14px_34px_rgba(12,8,6,0.12)] px-6 py-9 sm:px-10 sm:py-11`}>
        <div
          className="pointer-events-none absolute inset-2 border-x border-y opacity-60"
          style={{ borderColor: s.strokeLight }}
          aria-hidden="true"
        />
        <div className="relative z-10">{children}</div>
      </div>

      {/* Stepped royal pedestal base */}
      <div
        className="w-[88%] h-2 mx-auto border-b border-x rounded-b-[2px] opacity-80"
        style={{ borderColor: s.stroke }}
        aria-hidden="true"
      />
    </ScenicStageReveal>
  );
}

/**
 * Woven Songket Sheet Banner for Kisah Kami (distinct alternating textile panels — zero timeline spine).
 */
export function MahligaiSongketBannerCard({
  palette,
  tone = 'light',
  index = 0,
  alignRight = false,
  children,
}) {
  const s = getMahligaiSurface(palette, tone);

  return (
    <ScenicStageReveal
      variant={alignRight ? 'right' : 'left'}
      delay={Math.min((index % 3) * 0.06, 0.16)}
      duration={2.1}
      className={`relative w-full md:w-[82%] ${alignRight ? 'md:ml-auto' : 'md:mr-auto'}`}
    >
      {/* Top woven gold band */}
      <div
        className="h-2 w-full rounded-t-[2px]"
        style={{
          background: `repeating-linear-gradient(90deg, ${s.stroke} 0px, ${s.stroke} 8px, transparent 8px, transparent 12px)`,
          opacity: 0.72,
        }}
        aria-hidden="true"
      />
      <div
        className={`relative border-x border-y ${s.borderStrong} ${s.card} px-6 py-6 sm:px-9 sm:py-8 shadow-sm ${
          alignRight ? 'md:text-right' : 'md:text-left'
        } text-center`}
      >
        <div
          className="pointer-events-none absolute inset-1.5 border opacity-40"
          style={{ borderColor: s.strokeLight }}
          aria-hidden="true"
        />
        <div className="relative z-10">{children}</div>
      </div>
      {/* Bottom woven gold band */}
      <div
        className="h-2 w-full rounded-b-[2px]"
        style={{
          background: `repeating-linear-gradient(90deg, ${s.stroke} 0px, ${s.stroke} 8px, transparent 8px, transparent 12px)`,
          opacity: 0.72,
        }}
        aria-hidden="true"
      />
    </ScenicStageReveal>
  );
}
