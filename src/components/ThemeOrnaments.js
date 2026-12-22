'use client';

/**
 * Shared ornamental components & layout math helpers
 * Optimized for mobile-first (~390px) rendering with GPU-only transforms.
 */

const BOTANICAL_IMG_TINT = {
  sage: 'opacity-90 saturate-[0.95]',
  terracotta: 'opacity-90 sepia-[0.22] hue-rotate-[-18deg] saturate-[1.15]',
  blush: 'opacity-90 sepia-[0.15] hue-rotate-[-38deg] saturate-[1.1]',
  olive: 'opacity-90 sepia-[0.18] hue-rotate-[12deg] saturate-[1.05]',
  eucalyptus: 'opacity-90 hue-rotate-[28deg] saturate-[0.8]',
  cinnamon: 'opacity-90 sepia-[0.3] hue-rotate-[-12deg] saturate-[1.1]',
};

const BOTANICAL_STROKE = {
  sage: '#567559',
  terracotta: '#A85639',
  blush: '#A5546E',
  olive: '#616E32',
  eucalyptus: '#4E6D6E',
  cinnamon: '#7A4B33',
};

/**
 * Watercolor floral header garland — melts seamlessly into light parchment cards via mix-blend-multiply.
 */
export function BotanicalWatercolorHeader({ colorVariant = 'sage', className = '' }) {
  const tint = BOTANICAL_IMG_TINT[colorVariant] || BOTANICAL_IMG_TINT.sage;
  return (
    <div className={`w-full pointer-events-none select-none overflow-hidden flex justify-center ${className}`} aria-hidden="true">
      <img
        src="/assets/images/botanical/header-floral.jpg"
        alt=""
        className={`w-[118%] max-w-2xl h-auto object-contain mix-blend-multiply ${tint}`}
        draggable="false"
      />
    </div>
  );
}

/**
 * Asymmetric watercolor eucalyptus bottom corner sprays — unique from header garland.
 */
export function BotanicalWatercolorCorners({ colorVariant = 'sage', className = '' }) {
  const tint = BOTANICAL_IMG_TINT[colorVariant] || BOTANICAL_IMG_TINT.sage;
  return (
    <div className={`w-full pointer-events-none select-none overflow-hidden flex justify-center ${className}`} aria-hidden="true">
      <img
        src="/assets/images/botanical/corner-eucalyptus.jpg"
        alt=""
        className={`w-full max-w-2xl h-auto object-contain mix-blend-multiply ${tint}`}
        draggable="false"
      />
    </div>
  );
}

/**
 * Delicate oval ranunculus & olive twig crest divider.
 */
export function BotanicalWatercolorCrest({ colorVariant = 'sage', className = '' }) {
  const tint = BOTANICAL_IMG_TINT[colorVariant] || BOTANICAL_IMG_TINT.sage;
  return (
    <div className={`w-full pointer-events-none select-none flex justify-center ${className}`} aria-hidden="true">
      <img
        src="/assets/images/botanical/crest-divider.jpg"
        alt=""
        className={`w-48 sm:w-56 h-auto object-contain mix-blend-multiply ${tint}`}
        draggable="false"
      />
    </div>
  );
}

/**
 * Symmetrical watercolor bottom swag wreath for Closing/Gift card.
 */
export function BotanicalWatercolorFooterSwag({ colorVariant = 'sage', className = '' }) {
  const tint = BOTANICAL_IMG_TINT[colorVariant] || BOTANICAL_IMG_TINT.sage;
  return (
    <div className={`w-full pointer-events-none select-none overflow-hidden flex justify-center ${className}`} aria-hidden="true">
      <img
        src="/assets/images/botanical/footer-wreath.jpg"
        alt=""
        className={`w-[95%] max-w-lg h-auto object-contain mix-blend-multiply ${tint}`}
        draggable="false"
      />
    </div>
  );
}

export function BotanicalDivider({ colorVariant = 'sage' }) {
  const stroke = BOTANICAL_STROKE[colorVariant] || BOTANICAL_STROKE.sage;
  return (
    <div className="flex items-center justify-center gap-3 my-4 opacity-70" aria-hidden="true">
      <div className="w-10 sm:w-14 h-px" style={{ backgroundColor: stroke, opacity: 0.45 }} />
      <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1.5L9.8 6.2L14.5 8L9.8 9.8L8 14.5L6.2 9.8L1.5 8L6.2 6.2L8 1.5Z"
          fill={stroke}
          fillOpacity="0.65"
        />
      </svg>
      <div className="w-10 sm:w-14 h-px" style={{ backgroundColor: stroke, opacity: 0.45 }} />
    </div>
  );
}

const HERITAGE_ORNAMENT_COLORS = {
  teak: '#D6A65A',
  'ivory-gold': '#A97E2E',
  'indigo-batik': '#E1B66B',
  maroon: '#E3B56C',
  'emerald-keraton': '#D8B268',
};

function HeritageCorner({ stroke, className = '' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M4 76V12C4 7.58 7.58 4 12 4H76" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.55" />
      <path d="M12 76V18C12 14.69 14.69 12 18 12H76" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.35" />
      <path d="M22 22L30 14L38 22L30 30L22 22Z" stroke={stroke} strokeWidth="1" strokeOpacity="0.55" />
      <circle cx="30" cy="22" r="2.2" fill={stroke} fillOpacity="0.6" />
    </svg>
  );
}

export function HeritageFrameCorners({ colorVariant = 'teak' }) {
  const stroke = HERITAGE_ORNAMENT_COLORS[colorVariant] || HERITAGE_ORNAMENT_COLORS.teak;
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <HeritageCorner stroke={stroke} className="absolute top-2.5 left-2.5 w-10 h-10 sm:w-14 sm:h-14" />
      <HeritageCorner stroke={stroke} className="absolute top-2.5 right-2.5 w-10 h-10 sm:w-14 sm:h-14 rotate-90" />
      <HeritageCorner stroke={stroke} className="absolute bottom-2.5 left-2.5 w-10 h-10 sm:w-14 sm:h-14 -rotate-90" />
      <HeritageCorner stroke={stroke} className="absolute bottom-2.5 right-2.5 w-10 h-10 sm:w-14 sm:h-14 rotate-180" />
    </div>
  );
}

export function ClassicOrnamentDivider({ colorClass = 'text-stone-400' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${colorClass}`} aria-hidden="true">
      <div className="w-10 sm:w-16 h-px bg-current opacity-40" />
      <svg className="w-3.5 h-3.5 opacity-75" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
      <div className="w-10 sm:w-16 h-px bg-current opacity-40" />
    </div>
  );
}

export function ClassicCornerTicks({ borderClass = 'border-stone-300' }) {
  return (
    <div className="pointer-events-none" aria-hidden="true">
      <div className={`absolute top-2.5 left-2.5 w-5 h-5 border-t border-l ${borderClass}`} />
      <div className={`absolute top-2.5 right-2.5 w-5 h-5 border-t border-r ${borderClass}`} />
      <div className={`absolute bottom-2.5 left-2.5 w-5 h-5 border-b border-l ${borderClass}`} />
      <div className={`absolute bottom-2.5 right-2.5 w-5 h-5 border-b border-r ${borderClass}`} />
    </div>
  );
}

export function LuxuryGoldHairline({ colorClass = 'via-amber-300/60' }) {
  return (
    <div className="flex items-center justify-center gap-3 my-5" aria-hidden="true">
      <div className={`w-14 sm:w-24 h-px bg-gradient-to-r from-transparent ${colorClass} to-transparent`} />
      <div className={`w-1.5 h-1.5 rotate-45 border border-current opacity-60`} />
      <div className={`w-14 sm:w-24 h-px bg-gradient-to-r from-transparent ${colorClass} to-transparent`} />
    </div>
  );
}

const CELESTIAL_WASH_TINT = {
  pearl: 'opacity-90 saturate-[0.95]',
  moonlight: 'opacity-90 hue-rotate-[175deg] saturate-[0.65] brightness-[1.03]',
  blossom: 'opacity-90 hue-rotate-[-30deg] saturate-[0.85] brightness-[1.02]',
  lavender: 'opacity-90 hue-rotate-[215deg] saturate-[0.65] brightness-[1.02]',
};

const CELESTIAL_STROKE = {
  pearl: '#B59863',
  moonlight: '#6F869D',
  blossom: '#BA8490',
  lavender: '#867BA2',
};

export function CelestialWatercolorHeader({ colorVariant = 'pearl', className = '' }) {
  const tint = CELESTIAL_WASH_TINT[colorVariant] || CELESTIAL_WASH_TINT.pearl;
  return (
    <div className={`w-full pointer-events-none select-none overflow-hidden flex justify-center ${className}`} aria-hidden="true">
      <img
        src="/assets/images/celestial/header-wash.jpg"
        alt=""
        className={`w-[116%] max-w-2xl h-auto object-contain mix-blend-multiply ${tint}`}
        draggable="false"
      />
    </div>
  );
}

export function CelestialWatercolorFooter({ colorVariant = 'pearl', className = '' }) {
  const tint = CELESTIAL_WASH_TINT[colorVariant] || CELESTIAL_WASH_TINT.pearl;
  return (
    <div className={`w-full pointer-events-none select-none overflow-hidden flex justify-center ${className}`} aria-hidden="true">
      <img
        src="/assets/images/celestial/footer-wash.jpg"
        alt=""
        className={`w-[108%] max-w-2xl h-auto object-contain mix-blend-multiply ${tint}`}
        draggable="false"
      />
    </div>
  );
}

export function CelestialPearlDivider({ colorVariant = 'pearl', className = 'my-4' }) {
  const stroke = CELESTIAL_STROKE[colorVariant] || CELESTIAL_STROKE.pearl;
  return (
    <div className={`flex items-center justify-center gap-3 opacity-80 ${className}`} aria-hidden="true">
      <div className="w-10 sm:w-14 h-px" style={{ backgroundColor: stroke, opacity: 0.45 }} />
      <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
        <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" stroke={stroke} strokeWidth="0.9" fill={stroke} fillOpacity="0.25" />
      </svg>
      <div className="w-10 sm:w-14 h-px" style={{ backgroundColor: stroke, opacity: 0.45 }} />
    </div>
  );
}

const VELVET_BRASS_STROKE = {
  obsidian: '#DFBD78',
  emerald: '#E1C17E',
  burgundy: '#E5BE8B',
  plum: '#E3C693',
};

export function VelvetArchCrest({ colorVariant = 'obsidian', className = 'my-4' }) {
  const stroke = VELVET_BRASS_STROKE[colorVariant] || VELVET_BRASS_STROKE.obsidian;
  return (
    <div className={`flex items-center justify-center gap-3 opacity-85 ${className}`} aria-hidden="true">
      <div className="w-10 sm:w-16 h-px" style={{ backgroundColor: stroke, opacity: 0.4 }} />
      <svg className="w-6 h-3.5" viewBox="0 0 28 16" fill="none">
        <path d="M2 8C7 8 10 2 14 2C18 2 21 8 26 8C21 8 18 14 14 14C10 14 7 8 2 8Z" stroke={stroke} strokeWidth="0.9" />
        <circle cx="14" cy="8" r="1.8" fill={stroke} />
      </svg>
      <div className="w-10 sm:w-16 h-px" style={{ backgroundColor: stroke, opacity: 0.4 }} />
    </div>
  );
}

/**
 * Smart mobile-first editorial gallery grid class.
 * Eliminates awkward orphan slots for 1, 2, 3, 4, 5, and 6+ photos.
 */
export function getGalleryItemLayout(idx, total) {
  if (total === 1) {
    return 'col-span-2 aspect-[4/5] sm:aspect-[16/10] sm:max-w-xl sm:mx-auto w-full';
  }
  if (total === 2) {
    return 'col-span-1 aspect-[3/4]';
  }
  if (total === 3) {
    if (idx === 0) return 'col-span-2 aspect-[16/10] md:aspect-[4/3]';
    return 'col-span-1 aspect-[3/4]';
  }
  if (total === 4) {
    return 'col-span-1 aspect-[3/4]';
  }
  if (total === 5) {
    if (idx === 0) return 'col-span-2 md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full';
    return 'col-span-1 aspect-[3/4]';
  }
  return 'col-span-1 aspect-[3/4]';
}

export function getGalleryContainerClass(total) {
  if (total === 5) {
    return 'grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5';
  }
  if (total === 4 || total === 2) {
    return 'grid grid-cols-2 gap-3 sm:gap-5 max-w-3xl mx-auto';
  }
  if (total === 1) {
    return 'grid grid-cols-2 gap-3 sm:gap-5 max-w-2xl mx-auto';
  }
  return 'grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5';
}

/**
 * Balanced House Rules grid class (4 rules => crisp 2x2 on mobile & desktop).
 */
export function getRulesGridClass(count) {
  if (count === 1) return 'grid grid-cols-1 max-w-sm mx-auto gap-4';
  if (count === 2 || count === 4) return 'grid grid-cols-2 gap-3 sm:gap-5 max-w-3xl mx-auto';
  return 'grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 max-w-4xl mx-auto';
}
