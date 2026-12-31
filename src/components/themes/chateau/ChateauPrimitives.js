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
};

export function resolveChateauOrnaments(palette) {
  const isDark = Boolean(palette?.isDark);
  return {
    crest: isDark ? CHATEAU_ASSETS.crestDark : CHATEAU_ASSETS.crestLight,
    divider: isDark ? CHATEAU_ASSETS.dividerDark : CHATEAU_ASSETS.dividerLight,
  };
}

export function resolveChateauBandOrnaments(palette) {
  const isDark = Boolean(palette?.isBandDark ?? palette?.isDark);
  return {
    crest: isDark ? CHATEAU_ASSETS.crestDark : CHATEAU_ASSETS.crestLight,
    divider: isDark ? CHATEAU_ASSETS.dividerDark : CHATEAU_ASSETS.dividerLight,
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
export function ChateauCandlelightGlow({ palette, className = '' }) {
  const isDark = Boolean(palette?.isDark);
  const glowColor = isDark
    ? 'rgba(227, 193, 121, 0.14)'
    : 'rgba(182, 146, 74, 0.14)';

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
 * Classical letterpress horizontal divider using trimmed `divider.webp` + hairline gold rules.
 */
export function ChateauDivider({ palette, tone = 'canvas' }) {
  const p = palette;
  const ornaments =
    tone === 'band' ? resolveChateauBandOrnaments(p) : resolveChateauOrnaments(p);
  const bgClass = tone === 'band' ? p.band : p.canvas;

  return (
    <div
      className={`relative w-full py-5 sm:py-7 overflow-hidden select-none pointer-events-none z-[3] ${bgClass}`}
      aria-hidden="true"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-10 flex items-center justify-center gap-3 sm:gap-5">
        <span className="flex-1 h-px opacity-55" style={{ backgroundColor: p.stroke }} />
        <img
          src={ornaments.divider}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-[64vw] max-w-[260px] sm:max-w-[360px] h-auto object-contain opacity-95 shrink-0"
          draggable="false"
        />
        <span className="flex-1 h-px opacity-55" style={{ backgroundColor: p.stroke }} />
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
  tone = 'canvas',
  sizeClass = 'w-24 sm:w-28',
  className = '',
  lazy = true,
}) {
  const p = palette;
  const ornaments =
    tone === 'band' ? resolveChateauBandOrnaments(p) : resolveChateauOrnaments(p);
  const textColor = tone === 'band' ? p.bandInk : p.ink;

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
 * Symmetrical formal letterpress paper card with thin double gold hairline rules
 * and architectural corner ticks.
 */
export function ChateauLetterpressCard({
  palette,
  children,
  className = '',
  innerClassName = '',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.25,
  tone = 'card',
}) {
  const p = palette;
  const surface = tone === 'band' ? p.bandCard : p.card;

  return (
    <div className={`relative rounded-sm ${className}`}>
      <ScenicStageReveal
        variant={frameVariant}
        delay={frameDelay}
        duration={frameDuration}
        className={`pointer-events-none absolute inset-0 rounded-sm p-1.5 sm:p-2 border ${p.borderStrong} ${surface} shadow-[0_14px_38px_rgba(16,12,8,0.12)]`}
      >
        <div className="relative w-full h-full border" style={{ borderColor: p.strokeLight }}>
          {/* Classical hairline corner ticks */}
          <span
            className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2"
            style={{ borderColor: p.stroke }}
          />
          <span
            className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2"
            style={{ borderColor: p.stroke }}
          />
          <span
            className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2"
            style={{ borderColor: p.stroke }}
          />
          <span
            className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2"
            style={{ borderColor: p.stroke }}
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
 * Centered Roman-numeral editorial header for Imperial Chateau sections.
 */
export function ChateauSectionHeader({
  roman,
  kicker,
  title,
  subtitle,
  palette,
  tone = 'canvas',
  className = 'mb-10 sm:mb-12 text-center',
}) {
  const p = palette;
  const inkCls = tone === 'band' ? p.bandInk : p.ink;
  const accentCls = tone === 'band' ? p.bandAccent : p.accent;
  const mutedCls = tone === 'band' ? p.bandMuted : p.muted;

  return (
    <ScenicTextReveal duration={0.68} className={className}>
      <div className="flex items-center justify-center gap-3 mb-2.5">
        <span className="w-8 sm:w-12 h-px opacity-75" style={{ backgroundColor: p.stroke }} />
        <p className={`text-[10px] font-bold uppercase tracking-[0.34em] ${accentCls}`}>
          {roman ? `${roman} · ${kicker}` : kicker}
        </p>
        <span className="w-8 sm:w-12 h-px opacity-75" style={{ backgroundColor: p.stroke }} />
      </div>
      {title && <h2 className={`text-3xl sm:text-5xl font-serif ${inkCls}`}>{title}</h2>}
      {subtitle && (
        <p className={`text-xs sm:text-sm leading-relaxed max-w-lg mx-auto mt-3 ${mutedCls}`}>
          {subtitle}
        </p>
      )}
    </ScenicTextReveal>
  );
}
