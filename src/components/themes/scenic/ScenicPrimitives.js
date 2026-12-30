'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getScenicConfig, resolveScenicHeroAssets } from './themeRegistry';

const DIORAMA_EASE = [0.12, 1, 0.22, 1];
const TEXT_EASE = [0.22, 1, 0.36, 1];
const CSS_DIORAMA_EASE = 'cubic-bezier(0.12, 1, 0.22, 1)';
const CSS_TEXT_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const ScenicPerfContext = createContext({
  isMahligai: false,
  isPhone: false,
  observeReveal: null,
  observeLoopVisibility: null,
});

export function useScenicPerf() {
  return useContext(ScenicPerfContext);
}

/**
 * Tracks browser tab/page visibility so decorative animations pause cleanly when hidden.
 */
export function useDocumentVisible() {
  const [visible, setVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const sync = () => setVisible(!document.hidden);
    const hide = () => setVisible(false);

    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pagehide', hide);
      window.removeEventListener('pageshow', sync);
    };
  }, []);

  return visible;
}

/**
 * Mahligai-only performance coordinator:
 * - Single shared IntersectionObserver for all CSS section reveals & offscreen loop pausing.
 * - Zero-rerender DOM flag `[data-scenic-scrolling="1"]` pausing infinite CSS animations during scroll.
 * - Mobile phone viewport detection (`max-width: 767px` or coarse pointer) to disable Hero scroll parallax.
 * For all other 5 themes (`themeId !== 'mahligai'`), acts as a transparent pass-through.
 */
export function ScenicPerfProvider({ themeId, children, className = '' }) {
  const isMahligai = themeId === 'mahligai';
  const rootRef = useRef(null);
  const observerRef = useRef(null);
  const revealCallbacksRef = useRef(new Map());
  const loopElementsRef = useRef(new Set());
  const isDocVisible = useDocumentVisible();
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    if (!isMahligai || typeof window === 'undefined') return undefined;
    const checkPhone = () => {
      const narrow = window.matchMedia('(max-width: 767px)').matches;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setIsPhone(narrow || coarse);
    };
    checkPhone();
    window.addEventListener('resize', checkPhone, { passive: true });
    return () => window.removeEventListener('resize', checkPhone);
  }, [isMahligai]);

  useEffect(() => {
    if (!isMahligai || !rootRef.current) return;
    rootRef.current.setAttribute('data-scenic-hidden', isDocVisible ? '0' : '1');
  }, [isMahligai, isDocVisible]);

  useEffect(() => {
    if (!isMahligai || typeof window === 'undefined') return undefined;

    const rootEl = rootRef.current;
    const revealMap = revealCallbacksRef.current;
    const loopSet = loopElementsRef.current;
    let observer = null;

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            const el = entry.target;

            if (entry.isIntersecting && revealMap.has(el)) {
              const cb = revealMap.get(el);
              revealMap.delete(el);
              if (!loopSet.has(el)) {
                observer.unobserve(el);
              }
              cb();
            }

            if (loopSet.has(el)) {
              el.setAttribute('data-offscreen', entry.isIntersecting ? '0' : '1');
            }
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -12px 0px' }
      );
      observerRef.current = observer;

      revealMap.forEach((_, el) => observer.observe(el));
      loopSet.forEach((el) => observer.observe(el));
    } else {
      revealMap.forEach((cb) => cb());
      revealMap.clear();
    }

    let scrollTimer = null;
    let scrollingFlag = false;
    const onScroll = () => {
      if (rootEl && !scrollingFlag) {
        scrollingFlag = true;
        rootEl.setAttribute('data-scenic-scrolling', '1');
      }
      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrollingFlag = false;
        if (rootEl) rootEl.setAttribute('data-scenic-scrolling', '0');
      }, 160);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimer) window.clearTimeout(scrollTimer);
      if (observer) observer.disconnect();
      observerRef.current = null;
    };
  }, [isMahligai]);

  const observeReveal = useCallback((el, onEnter) => {
    if (!el) return () => {};
    const observer = observerRef.current;
    revealCallbacksRef.current.set(el, onEnter);
    if (observer) {
      observer.observe(el);
    } else if (typeof IntersectionObserver === 'undefined') {
      revealCallbacksRef.current.delete(el);
      onEnter();
    }
    return () => {
      revealCallbacksRef.current.delete(el);
      if (observerRef.current && !loopElementsRef.current.has(el)) {
        observerRef.current.unobserve(el);
      }
    };
  }, []);

  const observeLoopVisibility = useCallback((el) => {
    if (!el) return () => {};
    loopElementsRef.current.add(el);
    if (observerRef.current) {
      observerRef.current.observe(el);
    }
    return () => {
      loopElementsRef.current.delete(el);
      if (observerRef.current && !revealCallbacksRef.current.has(el)) {
        observerRef.current.unobserve(el);
      }
    };
  }, []);

  const ctxValue = useMemo(
    () =>
      isMahligai
        ? { isMahligai: true, isPhone, observeReveal, observeLoopVisibility }
        : { isMahligai: false, isPhone: false, observeReveal: null, observeLoopVisibility: null },
    [isMahligai, isPhone, observeReveal, observeLoopVisibility]
  );

  if (!isMahligai) {
    return (
      <ScenicPerfContext.Provider value={ctxValue}>
        <div className={className}>{children}</div>
      </ScenicPerfContext.Provider>
    );
  }

  return (
    <ScenicPerfContext.Provider value={ctxValue}>
      <div
        ref={rootRef}
        data-scenic-scrolling="0"
        data-scenic-hidden={isDocVisible ? '0' : '1'}
        className={className}
      >
        {children}
      </div>
    </ScenicPerfContext.Provider>
  );
}

function useMahligaiReveal(enabled, prefersReducedMotion) {
  const { observeReveal } = useScenicPerf();
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);

  const effectiveRevealed = revealed || Boolean(prefersReducedMotion);
  const effectiveSettled = settled || Boolean(prefersReducedMotion);

  useEffect(() => {
    if (!enabled || effectiveRevealed || !ref.current || !observeReveal) return undefined;
    return observeReveal(ref.current, () => setRevealed(true));
  }, [enabled, effectiveRevealed, observeReveal]);

  return {
    ref,
    revealed: effectiveRevealed,
    settled: effectiveSettled,
    markSettled: () => setSettled(true),
  };
}

/**
 * Fast, legible reveal strictly for text & buttons (always finishes within <= 0.8s).
 * Mahligai uses single-observer pure CSS transition; other 5 themes retain Framer Motion.
 */
export function ScenicTextReveal({
  children,
  delay = 0,
  duration = 0.66,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const { isMahligai } = useScenicPerf();
  const mahligaiState = useMahligaiReveal(isMahligai, prefersReducedMotion);

  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  const safeDelay = Math.min(Math.max(delay, 0), 0.1);
  const safeDuration = Math.min(Math.max(duration, 0.35), 0.8 - safeDelay);

  if (isMahligai) {
    const { ref, revealed, settled, markSettled } = mahligaiState;
    return (
      <div
        ref={ref}
        onTransitionEnd={revealed && !settled ? markSettled : undefined}
        className={className}
        style={{
          opacity: revealed ? 1 : 0.22,
          transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
          transitionProperty: 'transform, opacity',
          transitionDuration: `${safeDuration}s`,
          transitionTimingFunction: CSS_TEXT_EASE,
          transitionDelay: `${safeDelay}s`,
          willChange: settled ? 'auto' : 'transform, opacity',
        }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0.22, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
      transition={{ duration: safeDuration, delay: safeDelay, ease: TEXT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural crest SVG tailored cleanly to each of the 6 scenic themes.
 */
export function ScenicCrest({
  themeId = 'mahligai',
  stroke = '#C59A45',
  strokeSoft = '#E7D19A',
  className = 'w-36 mx-auto',
}) {
  if (themeId === 'nabawi') {
    return (
      <svg viewBox="0 0 360 76" fill="none" className={className} aria-hidden="true">
        <path d="M18 66 C18 42, 92 32, 180 12 C268 32, 342 42, 342 66" stroke={stroke} strokeWidth="1.4" />
        <path d="M44 68 C44 48, 108 38, 180 22 C252 38, 316 48, 316 68" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="3 4" />
        <path d="M177 8 A5.5 5.5 0 1 0 185 13 A4.5 4.5 0 1 1 177 8 Z" fill={stroke} />
        <circle cx="88" cy="48" r="2.2" fill={stroke} />
        <circle cx="272" cy="48" r="2.2" fill={stroke} />
      </svg>
    );
  }

  if (themeId === 'pavilion') {
    return (
      <svg viewBox="0 0 360 76" fill="none" className={className} aria-hidden="true">
        <path d="M24 68 C24 30, 96 14, 180 14 C264 14, 336 30, 336 68" stroke={stroke} strokeWidth="1.3" />
        <path d="M48 68 C48 38, 110 24, 180 24 C250 24, 312 38, 312 68" stroke={strokeSoft} strokeWidth="0.9" />
        {[-44, -22, 0, 22, 44].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1="180"
              y1="66"
              x2={180 + Math.sin(rad) * 100}
              y2={66 - Math.cos(rad) * 52}
              stroke={strokeSoft}
              strokeWidth="0.7"
              strokeOpacity="0.65"
            />
          );
        })}
        <circle cx="180" cy="14" r="3.2" fill={stroke} />
      </svg>
    );
  }

  if (themeId === 'dewata') {
    return (
      <svg viewBox="0 0 360 76" fill="none" className={className} aria-hidden="true">
        <path d="M42 68 L56 38 L72 38 L80 18 L112 46 L122 68" stroke={stroke} strokeWidth="1.3" />
        <path d="M318 68 L304 38 L288 38 L280 18 L248 46 L238 68" stroke={stroke} strokeWidth="1.3" />
        <path d="M180 16 C188 28, 192 38, 180 46 C168 38, 172 28, 180 16 Z" stroke={stroke} strokeWidth="1.2" fill={strokeSoft} fillOpacity="0.22" />
        <path d="M163 26 C174 29, 178 37, 174 45 C165 42, 160 35, 163 26 Z" stroke={strokeSoft} strokeWidth="0.95" />
        <path d="M197 26 C186 29, 182 37, 186 45 C195 42, 200 35, 197 26 Z" stroke={strokeSoft} strokeWidth="0.95" />
        <line x1="126" y1="62" x2="234" y2="62" stroke={strokeSoft} strokeWidth="0.85" strokeDasharray="3 4" />
      </svg>
    );
  }

  if (themeId === 'chateau') {
    return (
      <svg viewBox="0 0 360 74" fill="none" className={className} aria-hidden="true">
        <path d="M24 64 L180 16 L336 64" stroke={stroke} strokeWidth="1.4" />
        <path d="M54 66 L180 28 L306 66" stroke={strokeSoft} strokeWidth="0.9" />
        <circle cx="180" cy="48" r="13" stroke={stroke} strokeWidth="1.15" />
        <circle cx="180" cy="48" r="9" stroke={strokeSoft} strokeWidth="0.75" strokeDasharray="2 3" />
        <circle cx="180" cy="14" r="3.2" fill={stroke} />
      </svg>
    );
  }

  if (themeId === 'serambi') {
    return (
      <svg viewBox="0 0 360 72" fill="none" className={className} aria-hidden="true">
        <path d="M24 62 C24 28, 96 14, 180 14 C264 14, 336 28, 336 62" stroke={stroke} strokeWidth="1.4" />
        <path d="M50 64 C50 36, 110 24, 180 24 C250 24, 310 36, 310 64" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="4 4" />
        <circle cx="180" cy="14" r="3.2" fill={stroke} />
      </svg>
    );
  }

  // mahligai default (Minang Gonjong)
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
 * Celestial Sky Medallion for No-Photo hero mode — tailored ring & arch halo above the monument.
 */
export function ScenicSkyMandala({
  themeId = 'mahligai',
  stroke = '#C59A45',
  strokeSoft = '#E7D19A',
  initials = '',
  className = '',
}) {
  const isPediment = themeId === 'chateau' || themeId === 'dewata';
  return (
    <div className={`relative flex flex-col items-center justify-center pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 130" fill="none" className="w-60 sm:w-72 md:w-80 h-auto opacity-82">
        {isPediment ? (
          <>
            <path d="M34 114 L160 18 L286 114" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.58" />
            <path d="M56 114 L160 32 L264 114" stroke={strokeSoft} strokeWidth="0.8" strokeDasharray="3 5" strokeOpacity="0.62" />
          </>
        ) : (
          <>
            <path d="M34 114 C34 48 92 14 160 14 C228 14 286 48 286 114" stroke={stroke} strokeWidth="1.15" strokeOpacity="0.6" />
            <path d="M52 114 C52 58 100 26 160 26 C220 26 268 58 268 114" stroke={strokeSoft} strokeWidth="0.85" strokeDasharray="3 5" strokeOpacity="0.65" />
          </>
        )}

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
 * Architectural trim ribbon separating bands cleanly per scenic theme.
 */
export function ScenicDivider({ themeId = 'mahligai', palette }) {
  const p = palette;
  const cfg = getScenicConfig(themeId);
  const strokeColor = p.stroke || '#C59A45';
  const fillBg = p.dividerBg || p.songketBg || p.bandHex || '#6D1228';

  const patternMap = {
    songket: `repeating-linear-gradient(45deg, transparent 0 11px, ${strokeColor}4D 11px 12.5px), repeating-linear-gradient(-45deg, transparent 0 11px, ${strokeColor}4D 11px 12.5px)`,
    arabesque: `repeating-linear-gradient(60deg, transparent 0 10px, ${strokeColor}42 10px 11.5px), repeating-linear-gradient(-60deg, transparent 0 10px, ${strokeColor}42 10px 11.5px)`,
    trellis: `repeating-linear-gradient(45deg, transparent 0 13px, ${strokeColor}38 13px 14px), repeating-linear-gradient(-45deg, transparent 0 13px, ${strokeColor}38 13px 14px)`,
    lattice: `repeating-linear-gradient(90deg, transparent 0 18px, ${strokeColor}38 18px 19px), repeating-linear-gradient(45deg, transparent 0 14px, ${strokeColor}2A 14px 15px)`,
    temple: `repeating-linear-gradient(45deg, transparent 0 9px, ${strokeColor}4D 9px 10.5px), repeating-linear-gradient(-45deg, transparent 0 9px, ${strokeColor}4D 9px 10.5px)`,
    laurel: `repeating-linear-gradient(90deg, transparent 0 22px, ${strokeColor}3E 22px 23px)`,
  };

  return (
    <div
      className="relative w-full h-5 sm:h-6 overflow-hidden select-none pointer-events-none z-[3]"
      style={{
        backgroundColor: fillBg,
        backgroundImage: patternMap[cfg.dividerStyle] || patternMap.songket,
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
 * Pure-CSS woven section atmosphere + distant horizon silhouette.
 * In Mahligai, renders horizon statically (no scale / no large backdrop scroll movement) to eliminate Mali GPU raster lag.
 */
export function ScenicSectionAtmosphere({
  themeId = 'mahligai',
  palette,
  variant = 'canvas',
  withHorizon = false,
}) {
  const p = palette;
  const resolvedAssets = resolveScenicHeroAssets(themeId, p);
  const strokeColor = p.stroke || '#C59A45';
  const surfaceHex = variant === 'band' ? p.bandHex : p.canvasHex;
  const isLightSurface = !p.isDark && variant === 'canvas';
  const prefersReducedMotion = useReducedMotion();
  const { isMahligai } = useScenicPerf();

  const horizonUrl = resolvedAssets.horizon;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          opacity: isLightSurface ? 0.08 : 0.065,
          backgroundImage: `repeating-linear-gradient(45deg, transparent 0 28px, ${strokeColor} 28px 29px), repeating-linear-gradient(-45deg, transparent 0 28px, ${strokeColor} 28px 29px)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 18%, ${strokeColor}22 0%, transparent 62%)`,
        }}
      />

      {withHorizon && horizonUrl && (
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-60 overflow-hidden">
          {isMahligai ? (
            <div className="w-full h-full" style={{ opacity: 0.14 }}>
              <img
                src={horizonUrl}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-bottom"
                draggable="false"
              />
            </div>
          ) : (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0.14 } : { opacity: 0.03, y: 34, scale: 1.04 }}
              whileInView={{ opacity: themeId === 'serambi' ? 0.10 : 0.15, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
              transition={{ duration: 2.45, ease: DIORAMA_EASE }}
              className="w-full h-full"
            >
              <img
                src={horizonUrl}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-bottom"
                draggable="false"
              />
            </motion.div>
          )}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to bottom, ${surfaceHex} 0%, ${surfaceHex}c8 34%, transparent 100%)`,
            }}
          />
        </div>
      )}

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
 * Corner floral sprays sliding inward over 2.15s–2.4s.
 * Mahligai uses 1 single-observer CSS opacity + horizontal translate (zero scale, static bottom florals)
 * to keep concurrent moving elements low while maintaining 2.15s entrance feel.
 */
export function ScenicCornerFlorals({
  themeId = 'mahligai',
  showBottom = false,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const { isMahligai } = useScenicPerf();
  const mahligaiState = useMahligaiReveal(isMahligai, prefersReducedMotion);
  const cfg = getScenicConfig(themeId);
  const floralSrc = cfg.heroAssets.floral;
  const needsFlipYAtTop = cfg.floralOrientation === 'bottom-left';
  const needsFlipYAtBottom = cfg.floralOrientation === 'top-left';

  const topLeftImg = (
    <div className={`absolute -top-2 -left-3 ${needsFlipYAtTop ? '-scale-y-100' : ''}`}>
      <img
        src={floralSrc}
        alt=""
        decoding="async"
        className="w-24 sm:w-32 md:w-36 h-auto opacity-88 select-none"
        draggable="false"
      />
    </div>
  );

  const topRightImg = (
    <div className={`absolute -top-2 -right-3 -scale-x-100 ${needsFlipYAtTop ? '-scale-y-100' : ''}`}>
      <img
        src={floralSrc}
        alt=""
        decoding="async"
        className="w-24 sm:w-32 md:w-36 h-auto opacity-88 select-none"
        draggable="false"
      />
    </div>
  );

  if (isMahligai) {
    const { ref, revealed, settled, markSettled } = mahligaiState;
    return (
      <div
        ref={ref}
        className={`pointer-events-none absolute inset-0 overflow-hidden z-[2] ${className}`}
        aria-hidden="true"
      >
        <div
          onTransitionEnd={revealed && !settled ? markSettled : undefined}
          className="absolute inset-x-0 top-0 h-52"
          style={{
            opacity: prefersReducedMotion || revealed ? 1 : 0.34,
            transform: prefersReducedMotion || revealed ? 'translate3d(0, 0, 0)' : 'translate3d(-32px, 0, 0)',
            transitionProperty: prefersReducedMotion ? 'none' : 'transform, opacity',
            transitionDuration: '2.15s',
            transitionTimingFunction: CSS_DIORAMA_EASE,
            willChange: settled || prefersReducedMotion ? 'auto' : 'transform, opacity',
          }}
        >
          {topLeftImg}
        </div>
        <div
          className="absolute inset-x-0 top-0 h-52"
          style={{
            opacity: prefersReducedMotion || revealed ? 1 : 0.34,
            transform: prefersReducedMotion || revealed ? 'translate3d(0, 0, 0)' : 'translate3d(32px, 0, 0)',
            transitionProperty: prefersReducedMotion ? 'none' : 'transform, opacity',
            transitionDuration: '2.25s',
            transitionTimingFunction: CSS_DIORAMA_EASE,
            transitionDelay: '0.06s',
            willChange: settled || prefersReducedMotion ? 'auto' : 'transform, opacity',
          }}
        >
          {topRightImg}
        </div>

        {showBottom && (
          <>
            <div className="hidden sm:block absolute -bottom-3 -left-4 opacity-80">
              <div className={needsFlipYAtBottom ? '-scale-y-100' : ''}>
                <img
                  src={floralSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-24 md:w-32 h-auto select-none"
                  draggable="false"
                />
              </div>
            </div>
            <div className="hidden sm:block absolute -bottom-3 -right-4 opacity-80">
              <div className={`-scale-x-100 ${needsFlipYAtBottom ? '-scale-y-100' : ''}`}>
                <img
                  src={floralSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-24 md:w-32 h-auto select-none"
                  draggable="false"
                />
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden z-[2] ${className}`} aria-hidden="true">
      {prefersReducedMotion ? (
        <>
          {topLeftImg}
          {topRightImg}
        </>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0.32, x: -56, y: -12, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.15, ease: DIORAMA_EASE }}
            className="absolute inset-x-0 top-0 h-52"
          >
            {topLeftImg}
          </motion.div>
          <motion.div
            initial={{ opacity: 0.32, x: 56, y: -12, scale: 0.88 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.3, delay: 0.08, ease: DIORAMA_EASE }}
            className="absolute inset-x-0 top-0 h-52"
          >
            {topRightImg}
          </motion.div>
        </>
      )}

      {showBottom && (
        <>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.28, x: -48, y: 12, scale: 0.9 }}
            whileInView={{ opacity: 0.8, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.25, delay: 0.1, ease: DIORAMA_EASE }}
            className="hidden sm:block absolute -bottom-3 -left-4"
          >
            <div className={needsFlipYAtBottom ? '-scale-y-100' : ''}>
              <img
                src={floralSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-24 md:w-32 h-auto select-none"
                draggable="false"
              />
            </div>
          </motion.div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.28, x: 48, y: 12, scale: 0.9 }}
            whileInView={{ opacity: 0.8, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10px 0px' }}
            transition={{ duration: 2.4, delay: 0.14, ease: DIORAMA_EASE }}
            className="hidden sm:block absolute -bottom-3 -right-4"
          >
            <div className={`-scale-x-100 ${needsFlipYAtBottom ? '-scale-y-100' : ''}`}>
              <img
                src={floralSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-24 md:w-32 h-auto select-none"
                draggable="false"
              />
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

const STAGE_VARIANTS = {
  rise: {
    initial: { opacity: 0.24, x: 0, y: 48, scale: 0.93 },
    target: { opacity: 1, x: 0, y: 0, scale: 1 },
    cssTransformInitial: 'translate3d(0, 30px, 0)',
    cssOpacityInitial: 0.24,
    defaultDuration: 2.25,
  },
  drop: {
    initial: { opacity: 0.26, x: 0, y: -34, scale: 0.96 },
    target: { opacity: 1, x: 0, y: 0, scale: 1 },
    cssTransformInitial: 'translate3d(0, -24px, 0)',
    cssOpacityInitial: 0.26,
    defaultDuration: 2.15,
  },
  left: {
    initial: { opacity: 0.24, x: -48, y: 12, scale: 0.94 },
    target: { opacity: 1, x: 0, y: 0, scale: 1 },
    cssTransformInitial: 'translate3d(-34px, 8px, 0)',
    cssOpacityInitial: 0.24,
    defaultDuration: 2.3,
  },
  right: {
    initial: { opacity: 0.24, x: 48, y: 12, scale: 0.94 },
    target: { opacity: 1, x: 0, y: 0, scale: 1 },
    cssTransformInitial: 'translate3d(34px, 8px, 0)',
    cssOpacityInitial: 0.24,
    defaultDuration: 2.3,
  },
  bloom: {
    initial: { opacity: 0.24, x: 0, y: 12, scale: 0.88 },
    target: { opacity: 1, x: 0, y: 0, scale: 1 },
    cssTransformInitial: 'translate3d(0, 22px, 0)',
    cssOpacityInitial: 0.24,
    defaultDuration: 2.35,
  },
  horizon: {
    initial: { opacity: 0.04, x: 0, y: 36, scale: 1.04 },
    target: { opacity: 1, x: 0, y: 0, scale: 1 },
    cssTransformInitial: 'translate3d(0, 26px, 0)',
    cssOpacityInitial: 0.08,
    defaultDuration: 2.45,
  },
};

/**
 * Multi-Axis Stage Diorama Reveal for ornaments, frames, and illustrations (2.0s–2.5s velvet ease).
 * Mahligai renders pure CSS transform+opacity (zero scale) via the single shared IntersectionObserver.
 */
export function ScenicStageReveal({
  children,
  variant = 'rise',
  delay = 0,
  duration,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const { isMahligai } = useScenicPerf();
  const mahligaiState = useMahligaiReveal(isMahligai, prefersReducedMotion);

  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  const preset = STAGE_VARIANTS[variant] || STAGE_VARIANTS.rise;
  const safeDuration = Math.min(Math.max(duration ?? preset.defaultDuration, 2.0), 2.5);
  const safeDelay = Math.min(Math.max(delay, 0), 0.2);

  if (isMahligai) {
    const { ref, revealed, settled, markSettled } = mahligaiState;
    return (
      <div
        ref={ref}
        onTransitionEnd={revealed && !settled ? markSettled : undefined}
        className={className}
        style={{
          opacity: revealed ? 1 : preset.cssOpacityInitial,
          transform: revealed ? 'translate3d(0, 0, 0)' : preset.cssTransformInitial,
          transitionProperty: 'transform, opacity',
          transitionDuration: `${safeDuration}s`,
          transitionTimingFunction: CSS_DIORAMA_EASE,
          transitionDelay: `${safeDelay}s`,
          willChange: settled ? 'auto' : 'transform, opacity',
        }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={preset.initial}
      whileInView={preset.target}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -15px 0px' }}
      transition={{
        duration: safeDuration,
        delay: Math.min(delay, 0.24),
        ease: DIORAMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural Framed Card:
 * Splits slow architectural frame/border entrance (2.0-2.5s) from inner children so text & buttons inside
 * animate crisply in <= 0.8s via ScenicTextReveal without inheriting frame opacity fade.
 */
export function ScenicArchCard({
  themeId = 'mahligai',
  palette,
  children,
  className = '',
  innerClassName = '',
  frameVariant = 'rise',
  frameDelay = 0,
  frameDuration = 2.3,
}) {
  const p = palette;
  const cfg = getScenicConfig(themeId);
  const prefersReducedMotion = useReducedMotion();
  const { isMahligai } = useScenicPerf();
  const mahligaiState = useMahligaiReveal(isMahligai, prefersReducedMotion);

  const isArchitectural = cfg.cardShape === 'pediment';
  const outerShape = isArchitectural
    ? 'rounded-t-[76px] sm:rounded-t-[108px] rounded-b-2xl'
    : 'rounded-t-[108px] sm:rounded-t-[148px] rounded-b-2xl';
  const innerShape = isArchitectural
    ? 'rounded-t-[68px] sm:rounded-t-[100px] rounded-b-xl'
    : 'rounded-t-[100px] sm:rounded-t-[140px] rounded-b-xl';

  const preset = STAGE_VARIANTS[frameVariant] || STAGE_VARIANTS.rise;
  const safeDuration = Math.min(Math.max(frameDuration, 2.0), 2.5);
  const safeDelay = Math.min(Math.max(frameDelay, 0), 0.2);

  if (isMahligai) {
    const { ref, revealed, settled, markSettled } = mahligaiState;
    return (
      <div ref={ref} className={`relative ${outerShape} p-1.5 ${className}`}>
        <div
          onTransitionEnd={revealed && !settled ? markSettled : undefined}
          className={`pointer-events-none absolute inset-0 ${outerShape} p-1.5 border ${p.borderStrong} ${p.card} shadow-xl`}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: revealed ? 1 : preset.cssOpacityInitial,
                  transform: revealed ? 'translate3d(0, 0, 0)' : preset.cssTransformInitial,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: `${safeDuration}s`,
                  transitionTimingFunction: CSS_DIORAMA_EASE,
                  transitionDelay: `${safeDelay}s`,
                  willChange: settled ? 'auto' : 'transform, opacity',
                }
          }
          aria-hidden="true"
        >
          <div className={`w-full h-full ${innerShape} border ${p.border}`} />
        </div>
        <div className={`relative z-10 ${innerShape} px-6 sm:px-10 pt-11 sm:pt-14 pb-8 sm:pb-10 ${innerClassName}`}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${outerShape} p-1.5 ${className}`}>
      {prefersReducedMotion ? (
        <div
          className={`pointer-events-none absolute inset-0 ${outerShape} p-1.5 border ${p.borderStrong} ${p.card} shadow-xl`}
          aria-hidden="true"
        >
          <div className={`w-full h-full ${innerShape} border ${p.border}`} />
        </div>
      ) : (
        <motion.div
          initial={preset.initial}
          whileInView={preset.target}
          viewport={{ once: true, amount: 'some', margin: '0px 0px -15px 0px' }}
          transition={{
            duration: safeDuration,
            delay: Math.min(frameDelay, 0.24),
            ease: DIORAMA_EASE,
          }}
          className={`pointer-events-none absolute inset-0 ${outerShape} p-1.5 border ${p.borderStrong} ${p.card} shadow-xl`}
          aria-hidden="true"
        >
          <div className={`w-full h-full ${innerShape} border ${p.border}`} />
        </motion.div>
      )}
      <div className={`relative z-10 ${innerShape} px-6 sm:px-10 pt-11 sm:pt-14 pb-8 sm:pb-10 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * GPU-lightweight floating petals after intro settles.
 * Paused when tab is hidden and (for Mahligai) auto-paused during active touch/wheel scrolling via `.mahligai-loop-anim`.
 */
export function ScenicPetals({ active, colorHex = '#B5485A' }) {
  const prefersReducedMotion = useReducedMotion();
  const isDocVisible = useDocumentVisible();
  const { isMahligai } = useScenicPerf();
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
          className={`animate-mahligai-petal ${isMahligai ? 'mahligai-loop-anim' : ''} absolute -top-8 block opacity-55`}
          style={{
            left: pt.left,
            width: pt.w,
            height: pt.h,
            borderRadius: '80% 0 80% 0',
            backgroundColor: colorHex,
            animationDuration: pt.dur,
            animationDelay: pt.delay,
            animationPlayState: isDocVisible ? 'running' : 'paused',
          }}
        />
      ))}
    </div>
  );
}
