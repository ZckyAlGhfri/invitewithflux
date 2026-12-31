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

export const NABAWI_ASSETS = {
  starMandala: '/assets/images/themes/nabawi/star-mandala.webp',
  octagonFrame: '/assets/images/themes/nabawi/octagon-frame.webp',
  divider: '/assets/images/themes/nabawi/divider.webp',
};

// Pixel-measured inner transparent octagonal opening inside trimmed 600x904 octagon-frame.webp
// Slightly tucked 2px behind the gold bevel so photos/avatars never peek outside or leave hairline gaps.
export const NABAWI_OCTAGON_CLIP =
  'polygon(31.83% 15.15%, 68% 15.15%, 90% 29.76%, 90% 78.87%, 68.17% 93.36%, 31.83% 93.36%, 9.83% 78.87%, 9.83% 29.65%)';

// Subtle chamfer clip for calm geometric gallery tiles & event cards
export const NABAWI_CHAMFER_SM =
  'polygon(14px 0%, calc(100% - 14px) 0%, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0% calc(100% - 14px), 0% 14px)';

export function getNabawiSurface(palette, tone = 'light') {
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
 * Calm dawn radial horizon glow (zero floating particles).
 */
export function NabawiDawnGlow({ palette, tone, className = '' }) {
  const isDark = tone ? getNabawiSurface(palette, tone).isDark : Boolean(palette?.isDark);
  const glowColor = isDark
    ? 'rgba(229, 197, 129, 0.14)'
    : 'rgba(232, 198, 128, 0.22)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2 w-[540px] max-w-[115vw] h-[380px] rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}

/**
 * Distant birds silhouette across dawn sky (minimalist SVG paths only, paused while scrolling/offscreen).
 */
export function NabawiDistantBirds({ color = '#2E5642', active = true }) {
  if (!active) return null;
  const birds = [
    { top: '14%', delay: '0s', scale: 0.9 },
    { top: '19%', delay: '6s', scale: 0.7 },
    { top: '11%', delay: '14s', scale: 0.55 },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[34%] z-[3] overflow-hidden select-none"
      aria-hidden="true"
    >
      {birds.map((b, i) => (
        <div
          key={i}
          className="absolute left-0 animate-nabawi-bird scenic-loop-anim"
          style={{
            top: b.top,
            animationDelay: b.delay,
            opacity: 0.45,
          }}
        >
          <svg
            width={Math.round(34 * b.scale)}
            height={Math.round(14 * b.scale)}
            viewBox="0 0 34 14"
            fill="none"
          >
            <path
              d="M2 10 Q9 2 17 9 Q25 2 32 10"
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/**
 * Horizontal Islamic star lattice divider (`divider.webp`) flanked by hairline gold rules.
 */
export function NabawiGeometricDivider({ palette, tone = 'light', compact = false }) {
  const s = getNabawiSurface(palette, tone);

  return (
    <div
      className={`relative w-full ${compact ? 'py-3 sm:py-4' : 'py-5 sm:py-7'} overflow-hidden select-none pointer-events-none z-[3] ${s.canvas}`}
      aria-hidden="true"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-10 flex items-center justify-center gap-3 sm:gap-5">
        <span className="flex-1 h-px opacity-45" style={{ backgroundColor: s.stroke }} />
        <img
          src={NABAWI_ASSETS.divider}
          alt=""
          loading="lazy"
          decoding="async"
          className={`${compact ? 'w-[48vw] max-w-[180px] sm:max-w-[240px]' : 'w-[60vw] max-w-[230px] sm:max-w-[330px]'} h-auto object-contain opacity-95 shrink-0`}
          draggable="false"
        />
        <span className="flex-1 h-px opacity-45" style={{ backgroundColor: s.stroke }} />
      </div>
    </div>
  );
}

/**
 * Sculpted Gold Octagonal Frame (`octagon-frame.webp`, 600x904).
 * Clips the inner photo or avatar strictly to the pixel-measured 8-vertex octagon polygon
 * so zero corners ever peek outside the frame molding.
 */
export function NabawiOctagonFrame({
  src,
  alt = '',
  avatarFallback = null,
  sizeClass = 'w-[216px] sm:w-[258px]',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.2,
  className = '',
  lazy = true,
  animate = true,
}) {
  const content = (
    <div
      className={`relative w-full drop-shadow-[0_14px_30px_rgba(12,24,18,0.26)]`}
      style={{ aspectRatio: '600 / 904' }}
    >
      {/* Clipped strictly to the inner transparent octagonal cavity */}
      <div
        className="absolute inset-0 z-0 overflow-hidden bg-black/10"
        style={{ clipPath: NABAWI_OCTAGON_CLIP }}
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

      {/* Gold carved octagonal frame overlay */}
      <img
        src={NABAWI_ASSETS.octagonFrame}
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
 * Pure geometric monogram emblem for Cover/Hero No-Photo Mode (uses subtle diamond lattice + initials).
 */
export function NabawiMonogramBadge({ initials, palette, tone = 'hero', sizeClass = 'w-[120px] sm:w-[144px]' }) {
  const s = tone === 'hero' ? palette : getNabawiSurface(palette, tone);
  const strokeColor = tone === 'hero' ? (palette.isDark ? '#E3C179' : '#96702D') : s.stroke;
  const bgColor = tone === 'hero' ? (palette.isDark ? '#112B20' : '#FAF7F0') : s.cardHex || '#FAF7F0';

  return (
    <div
      className={`relative flex items-center justify-center w-full h-full ${sizeClass}`}
      style={{
        background: `radial-gradient(circle at 50% 48%, ${bgColor} 0%, ${tone === 'hero' && palette.isDark ? '#091B13' : '#EFE9DA'} 100%)`,
      }}
    >
      <img
        src={NABAWI_ASSETS.starMandala}
        alt=""
        decoding="async"
        className="absolute inset-0 w-[86%] h-[86%] m-auto object-contain opacity-28 pointer-events-none"
        draggable="false"
      />
      <span
        className="relative z-10 text-lg sm:text-2xl font-serif italic tracking-[0.08em]"
        style={{ color: strokeColor }}
      >
        {initials}
      </span>
    </div>
  );
}

/**
 * Calm geometric diamond-ruled editorial section header.
 */
export function NabawiSectionHeader({
  kicker,
  title,
  subtitle,
  palette,
  tone = 'light',
  className = 'mb-10 sm:mb-12 text-center',
}) {
  const s = getNabawiSurface(palette, tone);

  return (
    <ScenicTextReveal duration={0.68} className={className}>
      <div className="flex items-center justify-center gap-3 mb-2.5">
        <span className="w-7 sm:w-10 h-px opacity-65" style={{ backgroundColor: s.stroke }} />
        <span
          className="w-1.5 h-1.5 rotate-45 opacity-85"
          style={{ backgroundColor: s.stroke }}
          aria-hidden="true"
        />
        <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${s.accent}`}>
          {kicker}
        </p>
        <span
          className="w-1.5 h-1.5 rotate-45 opacity-85"
          style={{ backgroundColor: s.stroke }}
          aria-hidden="true"
        />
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
 * Clean geometric panel with subtle chamfered hairline border ticks.
 * Used quietly on Event, Quote, and Gift so ornaments never overpower content.
 */
export function NabawiGeometricCard({
  palette,
  tone = 'light',
  children,
  className = '',
  innerClassName = '',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.2,
  ornate = false,
}) {
  const s = getNabawiSurface(palette, tone);

  return (
    <div className={`relative ${className}`}>
      <ScenicStageReveal
        variant={frameVariant}
        delay={frameDelay}
        duration={frameDuration}
        className={`pointer-events-none absolute inset-0 rounded-sm border ${s.borderStrong} ${s.card} shadow-[0_14px_38px_rgba(8,18,14,0.12)]`}
      >
        <div
          className="relative m-1.5 h-[calc(100%-12px)] border"
          style={{ borderColor: s.strokeLight }}
        >
          {ornate && (
            <>
              <span
                className="absolute -top-1 -left-1 w-2.5 h-2.5 rotate-45 border"
                style={{ borderColor: s.stroke, backgroundColor: s.isDark ? '#102E22' : '#FFFFFF' }}
              />
              <span
                className="absolute -top-1 -right-1 w-2.5 h-2.5 rotate-45 border"
                style={{ borderColor: s.stroke, backgroundColor: s.isDark ? '#102E22' : '#FFFFFF' }}
              />
              <span
                className="absolute -bottom-1 -left-1 w-2.5 h-2.5 rotate-45 border"
                style={{ borderColor: s.stroke, backgroundColor: s.isDark ? '#102E22' : '#FFFFFF' }}
              />
              <span
                className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rotate-45 border"
                style={{ borderColor: s.stroke, backgroundColor: s.isDark ? '#102E22' : '#FFFFFF' }}
              />
            </>
          )}
        </div>
      </ScenicStageReveal>

      <div className={`relative z-10 px-6 sm:px-10 py-9 sm:py-12 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
