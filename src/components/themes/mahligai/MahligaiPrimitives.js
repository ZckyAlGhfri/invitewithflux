'use client';

import { motion, useReducedMotion } from 'framer-motion';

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
 * Royal Minang Sunburst & Celestial Arch Mandala (for No-Photo hero sky balance)
 */
export function MahligaiSkyMandala({ stroke = '#E7BF71', strokeSoft = '#F4DCA3', initials = '', className = '' }) {
  return (
    <div className={`relative flex flex-col items-center justify-center pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 130" fill="none" className="w-60 sm:w-72 md:w-80 h-auto opacity-80">
        {/* Celestial Minang double arch halo */}
        <path d="M34 114 C34 48 92 14 160 14 C228 14 286 48 286 114" stroke={stroke} strokeWidth="1.15" strokeOpacity="0.6" />
        <path d="M52 114 C52 58 100 26 160 26 C220 26 268 58 268 114" stroke={strokeSoft} strokeWidth="0.85" strokeDasharray="3 5" strokeOpacity="0.65" />
        {/* Delicate sunburst rays */}
        {[-48, -24, 0, 24, 48].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1="160"
              y1="108"
              x2={160 + Math.sin(rad) * 86}
              y2={108 - Math.cos(rad) * 82}
              stroke={strokeSoft}
              strokeWidth="0.7"
              strokeOpacity="0.32"
            />
          );
        })}
        {/* Inner songket diamond medallion */}
        <circle cx="160" cy="70" r="28" fill={stroke} fillOpacity="0.1" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.75" />
        <polygon points="160,38 192,70 160,102 128,70" stroke={strokeSoft} strokeWidth="0.9" strokeOpacity="0.6" />
        {initials ? (
          <text
            x="160"
            y="76"
            textAnchor="middle"
            fill={stroke}
            fontSize="16"
            fontStyle="italic"
            fontFamily="Georgia, serif"
            letterSpacing="3"
          >
            {initials}
          </text>
        ) : null}
      </svg>
    </div>
  );
}

/**
 * Woven Minangkabau Songket gold-lattice trim ribbon separating every Mahligai band cleanly.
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
 * Lightweight atmospheric background for sections below hero:
 * - Woven Songket subtle diamond damask texture + warm radial halo glow (pure CSS — 0 extra GPU image layers)
 * - Optional Sumatran mountain horizon silhouette only on landmark bands
 * - Outer vertical gold framing rules on wider screens
 */
export function MahligaiSectionAtmosphere({ palette, variant = 'canvas', withMountain = false }) {
  const p = palette;
  const strokeColor = p.stroke || '#C59A45';
  const isLightCream = !p.isDark && variant === 'canvas';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* 1. Woven Songket Lattice Damask Pattern + Radial Warmth (Pure CSS) */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isLightCream ? 0.08 : 0.065,
          backgroundImage: `repeating-linear-gradient(45deg, transparent 0 28px, ${strokeColor} 28px 29px), repeating-linear-gradient(-45deg, transparent 0 28px, ${strokeColor} 28px 29px)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 18%, ${strokeColor}22 0%, transparent 62%)`,
        }}
      />

      {/* 2. Subtle Mountain Horizon Silhouette peeking gently behind landmark bands */}
      {withMountain && (
        <div
          className="absolute inset-x-0 bottom-0 h-44 sm:h-60"
          style={{
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
          }}
        >
          <img
            src="/assets/images/themes/mahligai/mountain-horizon.webp"
            alt=""
            decoding="async"
            className="w-full h-full object-cover object-bottom opacity-[0.14]"
            draggable="false"
          />
        </div>
      )}

      {/* 3. Gold Hairline Vertical Borders on Tablet/Desktop */}
      <div
        className="hidden sm:block absolute inset-y-4 left-4 md:left-7 w-px opacity-25"
        style={{ backgroundColor: strokeColor }}
      />
      <div
        className="hidden sm:block absolute inset-y-4 right-4 md:right-7 w-px opacity-25"
        style={{ backgroundColor: strokeColor }}
      />
    </div>
  );
}

/**
 * Diorama-Style Corner & Side Florals that glide inward luxuriously over ~2.1s when entering viewport.
 * Soft initial opacity avoids any blank waiting state on low-spec phones.
 */
export function MahligaiCornerFlorals({ showBottom = false, sway = false, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const swayClass = sway && !prefersReducedMotion ? 'animate-mahligai-sway-left' : '';

  const innerLeft = (
    <div className="absolute -top-2 -left-3">
      <img
        src="/assets/images/themes/mahligai/floral-corner.webp"
        alt=""
        decoding="async"
        className={`${swayClass} w-24 sm:w-32 md:w-36 h-auto opacity-85 select-none`}
        draggable="false"
      />
    </div>
  );

  const innerRight = (
    <div className="absolute -top-2 -right-3 -scale-x-100">
      <img
        src="/assets/images/themes/mahligai/floral-corner.webp"
        alt=""
        decoding="async"
        className={`${swayClass} w-24 sm:w-32 md:w-36 h-auto opacity-85 select-none`}
        draggable="false"
      />
    </div>
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden z-[2] ${className}`} aria-hidden="true">
      {prefersReducedMotion ? (
        <>
          {innerLeft}
          {innerRight}
        </>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0.35, x: -46, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-0 h-52"
          >
            {innerLeft}
          </motion.div>
          <motion.div
            initial={{ opacity: 0.35, x: 46, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-0 h-52"
          >
            {innerRight}
          </motion.div>
        </>
      )}

      {showBottom && (
        <>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.3, x: -38, scale: 0.92 }}
            whileInView={{ opacity: 0.78, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.25, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden sm:block absolute -bottom-3 -left-4"
          >
            <img
              src="/assets/images/themes/mahligai/floral-corner.webp"
              alt=""
              decoding="async"
              className="w-24 md:w-32 h-auto select-none"
              draggable="false"
            />
          </motion.div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.3, x: 38, scale: 0.92 }}
            whileInView={{ opacity: 0.78, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.25, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden sm:block absolute -bottom-3 -right-4 -scale-x-100"
          >
            <img
              src="/assets/images/themes/mahligai/floral-corner.webp"
              alt=""
              decoding="async"
              className="w-24 md:w-32 h-auto select-none"
              draggable="false"
            />
          </motion.div>
        </>
      )}
    </div>
  );
}

/**
 * Diorama Layered Reveal — dramatic 2.0s–2.3s exponential-out glide & depth bloom
 * Starts softly visible (opacity: 0.22) so the viewport is NEVER empty/blank while scrolling.
 */
export function MahligaiStageReveal({ children, delay = 0, duration = 2.05, y = 40, scale = 0.94, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0.22, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -15px 0px' }}
      transition={{ duration, delay: Math.min(delay, 0.35), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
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
 * Lightweight GPU-only drifting petals active after intro settles (automatically paused on low-spec mobile GPUs)
 */
export function MahligaiPetals({ active, colorHex = '#B5485A' }) {
  const prefersReducedMotion = useReducedMotion();
  const isLowSpec =
    typeof navigator !== 'undefined' &&
    ((typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
      (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 3));

  if (!active || prefersReducedMotion || isLowSpec) return null;

  const petals = [
    { left: '12%', dur: '12s', delay: '-2s', w: '9px', h: '13px' },
    { left: '36%', dur: '11s', delay: '-5s', w: '9px', h: '13px' },
    { left: '66%', dur: '13.5s', delay: '-8s', w: '8px', h: '12px' },
    { left: '88%', dur: '14.5s', delay: '-4s', w: '9px', h: '12px' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[15] overflow-hidden" style={{ contain: 'strict' }} aria-hidden="true">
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
