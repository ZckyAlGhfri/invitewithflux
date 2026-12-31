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

export const CHATEAU_ASSETS = {
  waxSeal: '/assets/images/themes/chateau/wax-seal.webp',
  crestLight: '/assets/images/themes/chateau/crest-engraved.webp',
  crestDark: '/assets/images/themes/chateau/crest.webp',
  dividerLight: '/assets/images/themes/chateau/divider-engraved.webp',
  dividerDark: '/assets/images/themes/chateau/divider.webp',
  goldFrame: '/assets/images/themes/chateau/gold-frame.webp',
  balustrade: '/assets/images/themes/chateau/balustrade.webp',
  cornerScroll: '/assets/images/themes/chateau/corner-scroll.webp',
  closingPalace: '/assets/images/themes/chateau/chateau-palace-closing.webp',
};

export function resolveChateauClosingPalace(palette) {
  const variant = palette?.scenicAssetVariant;
  if (variant) {
    return `/assets/images/themes/chateau/variants/${variant}/chateau-palace-closing.webp`;
  }
  return CHATEAU_ASSETS.closingPalace;
}

// Pixel-measured transparent opening inside trimmed 640x890 gold-frame.webp
// Top ribbon bow crest shifts the inner opening downward cleanly.
const GOLD_FRAME_HOLE = {
  left: '13.28%',
  top: '18.99%',
  width: '73.44%',
  height: '71.24%',
};

export function getChateauSurface(palette, tone = 'light') {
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

export function resolveChateauOrnaments(palette) {
  const isDark = Boolean(palette?.isDark);
  return {
    crest: isDark ? CHATEAU_ASSETS.crestDark : CHATEAU_ASSETS.crestLight,
    divider: isDark ? CHATEAU_ASSETS.dividerDark : CHATEAU_ASSETS.dividerLight,
  };
}

export function resolveChateauSurfaceOrnaments(palette, tone = 'light') {
  const surface = getChateauSurface(palette, tone);
  return {
    crest: surface.isDark ? CHATEAU_ASSETS.crestDark : CHATEAU_ASSETS.crestLight,
    divider: surface.isDark ? CHATEAU_ASSETS.dividerDark : CHATEAU_ASSETS.dividerLight,
  };
}

const ROMAN_NUMERALS = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
];

export function toRomanNumeral(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n < 1) return 'I';
  return ROMAN_NUMERALS[n - 1] || String(n);
}

/**
 * Subtle warm static candlelight radial glow (zero floating petals/particles).
 */
export function ChateauCandlelightGlow({ palette, tone, className = '' }) {
  const isDark = tone ? getChateauSurface(palette, tone).isDark : Boolean(palette?.isDark);
  const glowColor = isDark
    ? 'rgba(227, 193, 121, 0.14)'
    : 'rgba(182, 146, 74, 0.12)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[560px] max-w-[115vw] h-[420px] rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 68%)`,
        }}
      />
    </div>
  );
}

/**
 * Classical letterpress horizontal divider sitting directly on the destination section surface.
 */
export function ChateauDivider({ palette, tone = 'light' }) {
  const surface = getChateauSurface(palette, tone);
  const ornaments = resolveChateauSurfaceOrnaments(palette, tone);

  return (
    <div
      className={`relative w-full py-5 sm:py-7 overflow-hidden select-none pointer-events-none z-[3] ${surface.canvas}`}
      aria-hidden="true"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-10 flex items-center justify-center gap-3 sm:gap-5">
        <span className="flex-1 h-px opacity-50" style={{ backgroundColor: surface.stroke }} />
        <img
          src={ornaments.divider}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-[62vw] max-w-[250px] sm:max-w-[350px] h-auto object-contain opacity-95 shrink-0"
          draggable="false"
        />
        <span className="flex-1 h-px opacity-50" style={{ backgroundColor: surface.stroke }} />
      </div>
    </div>
  );
}

/**
 * Classical crest medallion framing couple monogram initials (`crest.webp`).
 */
export function ChateauMonogramCrest({
  initials,
  palette,
  tone = 'light',
  sizeClass = 'w-24 sm:w-28',
  className = '',
  lazy = true,
}) {
  const surface = tone === 'hero' ? palette : getChateauSurface(palette, tone);
  const ornaments =
    tone === 'hero'
      ? resolveChateauOrnaments(palette)
      : resolveChateauSurfaceOrnaments(palette, tone);
  const textColor = surface.ink;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      <img
        src={ornaments.crest}
        alt=""
        loading={lazy ? 'lazy' : undefined}
        decoding="async"
        className="w-full h-auto object-contain"
        draggable="false"
      />
      {initials && (
        <span
          className={`absolute inset-0 flex items-center justify-center pt-3 text-base sm:text-xl font-serif italic tracking-[0.08em] ${textColor}`}
        >
          {initials}
        </span>
      )}
    </div>
  );
}

/**
 * Clean double-ruled letterpress plaque WITHOUT baroque corner scroll images.
 * Used for Hero-adjacent framing, Guestbook ledger, Video frame, and Closing statement.
 */
export function ChateauLetterpressCard({
  palette,
  tone = 'light',
  children,
  className = '',
  innerClassName = '',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.25,
  cardClassOverride = '',
}) {
  const s = getChateauSurface(palette, tone);
  const cardSurface = cardClassOverride || s.card;

  return (
    <div className={`relative rounded-sm ${className}`}>
      <ScenicStageReveal
        variant={frameVariant}
        delay={frameDelay}
        duration={frameDuration}
        className={`pointer-events-none absolute inset-0 rounded-sm p-1.5 sm:p-2 border ${s.borderStrong} ${cardSurface} shadow-[0_14px_38px_rgba(12,8,6,0.16)]`}
      >
        <div className="relative w-full h-full border" style={{ borderColor: s.strokeLight }}>
          <span
            className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2"
            style={{ borderColor: s.stroke }}
          />
          <span
            className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2"
            style={{ borderColor: s.stroke }}
          />
          <span
            className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2"
            style={{ borderColor: s.stroke }}
          />
          <span
            className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2"
            style={{ borderColor: s.stroke }}
          />
        </div>
      </ScenicStageReveal>

      <div className={`relative z-10 px-6 sm:px-11 py-9 sm:py-12 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * Carved Antique Gold Baroque Corner Card (`corner-scroll.webp`).
 * Strictly reserved for Quote (I), Event (III), and Wedding Gift (VI).
 * Uses proportional corner sizing and generous safe padding so filigree never overlaps text.
 */
export function ChateauCornerScrollCard({
  palette,
  tone = 'light',
  children,
  className = '',
  innerClassName = '',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.25,
  cornerSizeClass = 'w-14 h-14 sm:w-20 sm:h-20',
  corners = 'all',
}) {
  const s = getChateauSurface(palette, tone);
  const showTL = corners === 'all' || corners === 'tl-br';
  const showTR = corners === 'all' || corners === 'tr-bl';
  const showBL = corners === 'all' || corners === 'tr-bl';
  const showBR = corners === 'all' || corners === 'tl-br';

  return (
    <div className={`relative rounded-sm ${className}`}>
      <ScenicStageReveal
        variant={frameVariant}
        delay={frameDelay}
        duration={frameDuration}
        className={`pointer-events-none absolute inset-0 rounded-sm p-1.5 sm:p-2 border ${s.borderStrong} ${s.card} shadow-[0_18px_46px_rgba(10,6,4,0.22)]`}
      >
        <div className="relative w-full h-full border" style={{ borderColor: s.strokeLight }}>
          {showTL && (
            <img
              src={CHATEAU_ASSETS.cornerScroll}
              alt=""
              loading="lazy"
              decoding="async"
              draggable="false"
              className={`absolute top-1.5 left-1.5 ${cornerSizeClass} object-contain select-none opacity-95`}
            />
          )}
          {showTR && (
            <img
              src={CHATEAU_ASSETS.cornerScroll}
              alt=""
              loading="lazy"
              decoding="async"
              draggable="false"
              className={`absolute top-1.5 right-1.5 ${cornerSizeClass} object-contain select-none opacity-95`}
              style={{ transform: 'scaleX(-1)' }}
            />
          )}
          {showBL && (
            <img
              src={CHATEAU_ASSETS.cornerScroll}
              alt=""
              loading="lazy"
              decoding="async"
              draggable="false"
              className={`absolute bottom-1.5 left-1.5 ${cornerSizeClass} object-contain select-none opacity-95`}
              style={{ transform: 'scaleY(-1)' }}
            />
          )}
          {showBR && (
            <img
              src={CHATEAU_ASSETS.cornerScroll}
              alt=""
              loading="lazy"
              decoding="async"
              draggable="false"
              className={`absolute bottom-1.5 right-1.5 ${cornerSizeClass} object-contain select-none opacity-95`}
              style={{ transform: 'scale(-1, -1)' }}
            />
          )}
        </div>
      </ScenicStageReveal>

      <div className={`relative z-10 px-9 py-12 sm:px-14 sm:py-16 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * Sculpted Antique Gold Frame (`gold-frame.webp`, 640x890).
 * Aligns photo/avatar precisely inside the pixel-measured transparent cutout behind the ribbon crest.
 */
export function ChateauGoldPortraitFrame({
  src,
  alt = '',
  avatarFallback = null,
  sizeClass = 'w-[228px] sm:w-[276px]',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.25,
  className = '',
  lazy = true,
}) {
  return (
    <ScenicStageReveal
      variant={frameVariant}
      delay={frameDelay}
      duration={frameDuration}
      className={`relative mx-auto select-none ${sizeClass} ${className}`}
    >
      <div
        className="relative w-full drop-shadow-[0_18px_36px_rgba(14,10,6,0.28)]"
        style={{ aspectRatio: '640 / 890' }}
      >
        {/* Photo / Avatar seated precisely inside the measured inner transparent cavity */}
        <div
          className="absolute z-0 overflow-hidden bg-black/10"
          style={GOLD_FRAME_HOLE}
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

        {/* Gold carved frame overlay */}
        <img
          src={CHATEAU_ASSETS.goldFrame}
          alt=""
          loading={lazy ? 'lazy' : undefined}
          decoding="async"
          className="pointer-events-none relative z-10 w-full h-full object-fill select-none"
          draggable="false"
        />
      </div>
    </ScenicStageReveal>
  );
}

/**
 * Center-cropped Rose & Marble Palace Balustrade (`balustrade.webp`).
 * Never shrinks horizontally to squeeze into 375px mobile; preserves monumental pillar/rose scale
 * by clipping left & right sides gracefully inside overflow-hidden bounds.
 */
export function ChateauRoseBalustrade({
  heightClass = 'h-[108px] sm:h-[144px] lg:h-[168px]',
  className = '',
}) {
  return (
    <ScenicStageReveal
      variant="rise"
      duration={2.25}
      className={`pointer-events-none relative w-full overflow-hidden select-none ${className}`}
    >
      <div
        className={`relative w-full ${heightClass} overflow-hidden`}
        aria-hidden="true"
      >
        <img
          src={CHATEAU_ASSETS.balustrade}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-none"
          draggable="false"
        />
      </div>
    </ScenicStageReveal>
  );
}

/**
 * Centered Roman-numeral editorial header for Imperial Chateau sections.
 */
export function ChateauSectionHeader({
  roman,
  kicker,
  title,
  subtitle,
  palette,
  tone = 'light',
  className = 'mb-10 sm:mb-12 text-center',
}) {
  const s = getChateauSurface(palette, tone);

  return (
    <ScenicTextReveal duration={0.68} className={className}>
      <div className="flex items-center justify-center gap-3 mb-2.5">
        <span className="w-8 sm:w-12 h-px opacity-75" style={{ backgroundColor: s.stroke }} />
        <p className={`text-[10px] font-bold uppercase tracking-[0.34em] ${s.accent}`}>
          {roman ? `${roman} · ${kicker}` : kicker}
        </p>
        <span className="w-8 sm:w-12 h-px opacity-75" style={{ backgroundColor: s.stroke }} />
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
