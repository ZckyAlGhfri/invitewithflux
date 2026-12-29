'use client';

import { useReducedMotion } from 'framer-motion';

/**
 * Minangkabau Gonjong & Songket diamond filigree crest
 */
export function MahligaiGonjongCrest({ stroke = '#E7BF71', strokeSoft = '#F4DCA3', className = 'w-44 mx-auto' }) {
  return (
    <svg viewBox="0 0 360 72" fill="none" className={className} aria-hidden="true">
      <path d="M16 56 Q96 60 180 14 Q264 60 344 56" stroke={stroke} strokeWidth="1.5" />
      <path d="M44 65 Q114 66 180 28 Q246 66 316 65" stroke={strokeSoft} strokeWidth="0.9" strokeOpacity="0.8" />
      <path d="M160 39 L180 18 L200 39 L180 54 Z" stroke={stroke} strokeWidth="1.15" fill={strokeSoft} fillOpacity="0.16" />
      <circle cx="180" cy="13" r="3.5" fill={stroke} />
      <circle cx="16" cy="56" r="2.2" fill={stroke} />
      <circle cx="344" cy="56" r="2.2" fill={stroke} />
    </svg>
  );
}

/**
 * Woven Minangkabau Songket gold-lattice trim ribbon separating every Mahligai band cleanly.
 * Works regardless of which optional tier/photo sections precede or follow it.
 */
export function MahligaiSongketDivider({ palette }) {
  const p = palette;
  const strokeColor = p.stroke || '#C59A45';
  const fillBg = p.songketBg || p.bandHex || '#6D1228';

  return (
    <div
      className="relative w-full h-5 sm:h-6 overflow-hidden select-none pointer-events-none z-[3]"
      style={{
        backgroundColor: fillBg,
        backgroundImage: `repeating-linear-gradient(45deg, transparent 0 11px, ${strokeColor}4D 11px 12.5px), repeating-linear-gradient(-45deg, transparent 0 11px, ${strokeColor}4D 11px 12.5px)`,
        borderTop: `1.5px solid ${strokeColor}`,
        borderBottom: `1.5px solid ${strokeColor}`,
      }}
      aria-hidden="true"
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(90deg, ${fillBg} 0%, transparent 18%, transparent 82%, ${fillBg} 100%)`,
        }}
      >
        <span
          className="w-2.5 h-2.5 rotate-45 border"
          style={{ backgroundColor: strokeColor, borderColor: fillBg }}
        />
      </div>
    </div>
  );
}

/**
 * Swaying top-left & top-right watercolor floral corner bouquets using trimmed floral-corner.webp.
 * Right side sits inside a static horizontal mirror wrapper (`-scale-x-100`) so transform-origin stays exact.
 */
export function MahligaiCornerFlorals({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden z-[2] ${className}`} aria-hidden="true">
      <div className="absolute -top-2 -left-3">
        <img
          src="/assets/images/themes/mahligai/floral-corner.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="animate-mahligai-sway-left w-20 sm:w-28 md:w-32 h-auto opacity-85 select-none"
          draggable="false"
        />
      </div>
      <div className="absolute -top-2 -right-3 -scale-x-100">
        <img
          src="/assets/images/themes/mahligai/floral-corner.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="animate-mahligai-sway-left w-20 sm:w-28 md:w-32 h-auto opacity-85 select-none"
          draggable="false"
        />
      </div>
    </div>
  );
}

/**
 * Double-ruled gold Arch Frame wrapping cards seamlessly across Quote, Event, Gift, and RSVP
 */
export function MahligaiArchCard({ palette, children, className = '', innerClassName = '' }) {
  const p = palette;
  return (
    <div
      className={`rounded-t-[108px] sm:rounded-t-[148px] rounded-b-2xl p-1.5 border ${p.borderStrong} ${p.card} shadow-xl ${className}`}
    >
      <div
        className={`rounded-t-[100px] sm:rounded-t-[140px] rounded-b-xl border ${p.border} px-6 sm:px-10 pt-12 sm:pt-14 pb-8 sm:pb-10 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Lightweight GPU-only drifting watercolor petals active after intro settles
 */
export function MahligaiPetals({ active, colorHex = '#B5485A' }) {
  const prefersReducedMotion = useReducedMotion();
  if (!active || prefersReducedMotion) return null;

  const petals = [
    { left: '8%', dur: '11s', delay: '-2s', w: '9px', h: '13px' },
    { left: '19%', dur: '14s', delay: '-7s', w: '8px', h: '11px' },
    { left: '34%', dur: '10.5s', delay: '-4s', w: '10px', h: '14px' },
    { left: '52%', dur: '13s', delay: '-9s', w: '8px', h: '12px' },
    { left: '68%', dur: '11.5s', delay: '-1s', w: '9px', h: '13px' },
    { left: '82%', dur: '15s', delay: '-6s', w: '10px', h: '13px' },
    { left: '93%', dur: '12s', delay: '-5s', w: '8px', h: '11px' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[15] overflow-hidden" aria-hidden="true">
      {petals.map((pt, idx) => (
        <span
          key={idx}
          className="animate-mahligai-petal absolute -top-8 block opacity-55"
          style={{
            left: pt.left,
            width: pt.w,
            height: pt.h,
            borderRadius: '80% 0 80% 0',
            backgroundColor: colorHex,
            animationDuration: pt.dur,
            animationDelay: pt.delay,
          }}
        />
      ))}
    </div>
  );
}
