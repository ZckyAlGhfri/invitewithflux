'use client';

import {
  ScenicPerfProvider,
  ScenicPetals,
  ScenicStageReveal,
  ScenicTextReveal,
  useDocumentVisible,
  useScenicPerf,
} from '../scenic/ScenicPrimitives';

export {
  ScenicPerfProvider,
  ScenicPetals,
  ScenicStageReveal,
  ScenicTextReveal,
  useDocumentVisible,
  useScenicPerf,
};

export const PAVILION_ASSETS = {
  curtainLeft: '/assets/images/themes/pavilion/curtain-left.webp',
  curtainRight: '/assets/images/themes/pavilion/curtain-right.webp',
  wreath: '/assets/images/themes/pavilion/wreath.webp',
  cardCorner: '/assets/images/themes/pavilion/card-corner.webp',
  garlandDivider: '/assets/images/themes/pavilion/garland-divider.webp',
};

/**
 * Corner watercolor botanical spray derived from `card-corner.webp`.
 * Supports tl / tr / bl / br placement via mirror flips without duplicating assets.
 */
export function PavilionBotanicalCorner({
  position = 'tl',
  sizeClass = 'w-28 sm:w-36',
  className = '',
  lazy = true,
}) {
  const posClasses = {
    tl: '-top-5 -left-5 sm:-top-6 sm:-left-6',
    tr: '-top-5 -right-5 sm:-top-6 sm:-right-6 -scale-x-100',
    bl: '-bottom-5 -left-5 sm:-bottom-6 sm:-left-6 -scale-y-100',
    br: '-bottom-5 -right-5 sm:-bottom-6 sm:-right-6 -scale-x-100 -scale-y-100',
  };

  return (
    <div
      className={`pointer-events-none absolute z-[3] select-none ${posClasses[position] || posClasses.tl} ${className}`}
      aria-hidden="true"
    >
      <img
        src={PAVILION_ASSETS.cardCorner}
        alt=""
        loading={lazy ? 'lazy' : undefined}
        decoding="async"
        className={`${sizeClass} h-auto opacity-95`}
        draggable="false"
      />
    </div>
  );
}

/**
 * Signature Botanica Pavilion horizontal garland divider (`garland-divider.webp`).
 * Enlarged and anchored with crisp botanical framing rules across all screen widths.
 */
export function PavilionGarlandDivider({ palette }) {
  const p = palette;
  return (
    <div
      className={`relative w-full py-5 sm:py-8 overflow-hidden select-none pointer-events-none z-[3] ${p.canvas}`}
      aria-hidden="true"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-8 flex items-center justify-center gap-3 sm:gap-5">
        <span className="flex-1 h-[1.5px] opacity-70" style={{ backgroundColor: p.stroke }} />
        <img
          src={PAVILION_ASSETS.garlandDivider}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-[78vw] max-w-[360px] sm:max-w-[560px] md:max-w-[680px] h-auto object-contain opacity-100 shrink-0"
          draggable="false"
        />
        <span className="flex-1 h-[1.5px] opacity-70" style={{ backgroundColor: p.stroke }} />
      </div>
    </div>
  );
}

/**
 * Asymmetric rectangular botanical specimen card (NO arch shape).
 * Uses ONE shared ScenicStageReveal for the outer double-frame + corner sprays (2.0–2.45s),
 * leaving inner text & buttons free to finish cleanly in <= 0.8s via ScenicTextReveal.
 */
export function PavilionBotanicalCard({
  palette,
  children,
  className = '',
  innerClassName = '',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.25,
  corners = 'tl-br',
  cornerSizeClass = 'w-28 sm:w-36',
  tone = 'card',
}) {
  const p = palette;
  const cardSurface = tone === 'band' ? p.bandCard : p.card;
  const showTlBr = corners === 'tl-br';
  const showTrBl = corners === 'tr-bl';
  const showAll = corners === 'all';

  return (
    <div className={`relative rounded-2xl ${className}`}>
      <ScenicStageReveal
        variant={frameVariant}
        delay={frameDelay}
        duration={frameDuration}
        className={`pointer-events-none absolute inset-0 rounded-2xl p-1.5 border ${p.borderStrong} ${cardSurface} shadow-lg`}
      >
        <div className={`w-full h-full rounded-xl border ${p.border}`} />
        {(showTlBr || showAll) && (
          <>
            <PavilionBotanicalCorner position="tl" sizeClass={cornerSizeClass} />
            <PavilionBotanicalCorner position="br" sizeClass={cornerSizeClass} />
          </>
        )}
        {(showTrBl || showAll) && (
          <>
            <PavilionBotanicalCorner position="tr" sizeClass={cornerSizeClass} />
            <PavilionBotanicalCorner position="bl" sizeClass={cornerSizeClass} />
          </>
        )}
      </ScenicStageReveal>

      <div className={`relative z-10 rounded-xl px-7 sm:px-11 py-10 sm:py-12 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
