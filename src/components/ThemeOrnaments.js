'use client';

/**
 * Shared lightweight inline SVG ornaments & layout math helpers
 * Optimized for mobile-first (~390px) rendering with GPU-only transforms.
 */

const BOTANICAL_ORNAMENT_COLORS = {
  sage: {
    stroke: '#567559',
    fill: '#9FB998',
    blob: 'bg-[#BFD2B8]/50',
    ring: 'border-[#89A584]/35',
  },
  terracotta: {
    stroke: '#A85639',
    fill: '#E0AC95',
    blob: 'bg-[#E5B8A3]/55',
    ring: 'border-[#C88469]/35',
  },
  blush: {
    stroke: '#A5546E',
    fill: '#E3B3C2',
    blob: 'bg-[#E7BDC9]/55',
    ring: 'border-[#C8849A]/35',
  },
  olive: {
    stroke: '#616E32',
    fill: '#BDC49B',
    blob: 'bg-[#C8CFAA]/55',
    ring: 'border-[#969E67]/35',
  },
};

function BotanicalSprig({ stroke, fill, className = '' }) {
  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main curved botanical stem */}
      <path
        d="M20 250 C28 188 54 128 96 72 C116 46 138 26 162 14"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      {/* Left leaf cluster */}
      <path
        d="M38 198 C8 184 2 154 16 140 C36 146 46 172 38 198 Z"
        fill={fill}
        fillOpacity="0.7"
        stroke={stroke}
        strokeWidth="1.1"
        strokeOpacity="0.62"
      />
      <path
        d="M62 148 C30 136 22 108 36 94 C56 100 66 126 62 148 Z"
        fill={fill}
        fillOpacity="0.62"
        stroke={stroke}
        strokeWidth="1.1"
        strokeOpacity="0.58"
      />
      <path
        d="M92 94 C64 82 58 58 70 46 C88 52 96 76 92 94 Z"
        fill={fill}
        fillOpacity="0.58"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.52"
      />
      {/* Right leaf cluster */}
      <path
        d="M46 180 C76 172 106 186 108 206 C88 214 60 202 46 180 Z"
        fill={fill}
        fillOpacity="0.66"
        stroke={stroke}
        strokeWidth="1.1"
        strokeOpacity="0.58"
      />
      <path
        d="M76 126 C108 116 138 128 142 148 C120 156 90 148 76 126 Z"
        fill={fill}
        fillOpacity="0.6"
        stroke={stroke}
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      <path
        d="M110 72 C136 64 160 70 166 88 C146 96 122 90 110 72 Z"
        fill={fill}
        fillOpacity="0.55"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      {/* Tip bud */}
      <path
        d="M148 24 C158 10 172 6 178 12 C174 26 160 32 148 24 Z"
        fill={fill}
        fillOpacity="0.72"
        stroke={stroke}
        strokeWidth="1.1"
        strokeOpacity="0.6"
      />
      {/* Botanical vein accents & blossoms */}
      <circle cx="94" cy="170" r="3" fill={stroke} fillOpacity="0.45" />
      <circle cx="122" cy="108" r="2.5" fill={stroke} fillOpacity="0.42" />
      <circle cx="50" cy="78" r="2.5" fill={stroke} fillOpacity="0.4" />
    </svg>
  );
}

/**
 * Corner botanical SVG frame with gentle swaying motion.
 * Leaves cascade cleanly inside both mobile (~390px) and desktop viewports.
 */
export function BotanicalCornerFrame({ colorVariant = 'sage', variant = 'hero' }) {
  const palette = BOTANICAL_ORNAMENT_COLORS[colorVariant] || BOTANICAL_ORNAMENT_COLORS.sage;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Soft watercolor ambient wash */}
      <div
        className={`absolute -top-16 -right-16 w-60 h-60 sm:w-96 sm:h-96 rounded-full blur-3xl ${palette.blob}`}
      />
      <div
        className={`absolute -bottom-20 -left-20 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl ${palette.blob}`}
      />

      {variant === 'hero' && (
        <>
          <div
            className={`hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border ${palette.ring}`}
          />
          <div
            className={`hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-dashed ${palette.ring}`}
          />
        </>
      )}

      {/* Top-left cascading sprig (flipped vertically so stem anchors at top edge) */}
      <div className="absolute -top-3 -left-3 w-32 sm:w-44 md:w-56 origin-top-left animate-sway-slow opacity-90">
        <BotanicalSprig
          stroke={palette.stroke}
          fill={palette.fill}
          className="w-full h-auto scale-y-[-1]"
        />
      </div>

      {/* Bottom-right rising sprig (stem anchors at bottom-right corner) */}
      <div className="absolute -bottom-3 -right-3 w-32 sm:w-44 md:w-56 origin-bottom-right animate-sway-reverse opacity-90">
        <BotanicalSprig
          stroke={palette.stroke}
          fill={palette.fill}
          className="w-full h-auto scale-x-[-1]"
        />
      </div>

      {/* Subtle extra bottom-left accent leaf on hero */}
      {variant === 'hero' && (
        <div className="hidden sm:block absolute -bottom-4 -left-4 w-36 md:w-44 origin-bottom-left animate-sway-slow opacity-55">
          <BotanicalSprig stroke={palette.stroke} fill={palette.fill} className="w-full h-auto" />
        </div>
      )}
    </div>
  );
}

export function BotanicalDivider({ colorVariant = 'sage' }) {
  const palette = BOTANICAL_ORNAMENT_COLORS[colorVariant] || BOTANICAL_ORNAMENT_COLORS.sage;
  return (
    <div className="flex items-center justify-center gap-3 my-4 opacity-75" aria-hidden="true">
      <div className="w-10 sm:w-14 h-px" style={{ backgroundColor: palette.stroke, opacity: 0.45 }} />
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3C9 8 9 16 12 21C15 16 15 8 12 3Z"
          fill={palette.fill}
          fillOpacity="0.6"
          stroke={palette.stroke}
          strokeWidth="1"
        />
        <path d="M5 12C8 10 10 11 12 12C14 11 16 10 19 12" stroke={palette.stroke} strokeWidth="0.9" strokeLinecap="round" />
      </svg>
      <div className="w-10 sm:w-14 h-px" style={{ backgroundColor: palette.stroke, opacity: 0.45 }} />
    </div>
  );
}

const HERITAGE_ORNAMENT_COLORS = {
  teak: '#D6A65A',
  'ivory-gold': '#A97E2E',
  'indigo-batik': '#E1B66B',
  maroon: '#E3B56C',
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
      <HeritageCorner stroke={stroke} className="absolute top-3 left-3 w-12 h-12 sm:w-16 sm:h-16" />
      <HeritageCorner stroke={stroke} className="absolute top-3 right-3 w-12 h-12 sm:w-16 sm:h-16 rotate-90" />
      <HeritageCorner stroke={stroke} className="absolute bottom-3 left-3 w-12 h-12 sm:w-16 sm:h-16 -rotate-90" />
      <HeritageCorner stroke={stroke} className="absolute bottom-3 right-3 w-12 h-12 sm:w-16 sm:h-16 rotate-180" />
    </div>
  );
}

export function ClassicOrnamentDivider({ colorClass = 'text-stone-400' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${colorClass}`} aria-hidden="true">
      <div className="w-10 sm:w-16 h-px bg-current opacity-40" />
      <svg className="w-4 h-4 opacity-70" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
      <div className="w-10 sm:w-16 h-px bg-current opacity-40" />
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
    // 5-photo editorial layout: 1 wide hero + 2x2 balanced grid underneath (no orphan!)
    if (idx === 0) return 'col-span-2 md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full';
    return 'col-span-1 aspect-[3/4]';
  }
  // 6+ photos: balanced 2-col on mobile, 3-col on desktop
  return 'col-span-1 aspect-[3/4]';
}

export function getGalleryContainerClass(total) {
  if (total === 5) {
    return 'grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5';
  }
  if (total === 4) {
    return 'grid grid-cols-2 gap-3 sm:gap-5 max-w-3xl mx-auto';
  }
  if (total === 2) {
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
