'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { isCoverNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import { getScenicConfig, resolveScenicHeroAssets } from '../scenic/themeRegistry';
import {
  CHATEAU_ASSETS,
  ChateauCandlelightGlow,
  ChateauDivider,
  ChateauLetterpressCard,
  ChateauMonogramCrest,
  ScenicTextReveal,
  resolveChateauOrnaments,
  useDocumentVisible,
  useScenicPerf,
} from './ChateauPrimitives';

const CRITICAL_READY_TIMEOUT_MS = 4000;

/**
 * Precision CSS/SVG Wax-Sealed Envelope Opener.
 * Always sits on warm ivory cotton stationery so the burgundy wax seal stays crisp
 * across every color variant (including dark Bordeaux Grand and Soir Paris).
 */
function ChateauEnvelopeOverlay({
  data,
  tamu,
  preset,
  formattedDate,
  initials,
  isSpecificGuest,
  p,
  isOpened,
  introDone,
  assetsReady,
  handleOpen,
  skipMotion,
}) {
  if (introDone) return null;

  // CSS transform + opacity only timings
  const overlayFadeTransition = skipMotion
    ? 'none'
    : 'opacity 620ms ease 1880ms';
  const sealLeftTransition = skipMotion
    ? 'none'
    : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease 240ms';
  const sealRightTransition = skipMotion
    ? 'none'
    : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease 240ms';
  const flapTransition = skipMotion
    ? 'none'
    : 'transform 760ms cubic-bezier(0.25, 0.85, 0.35, 1) 420ms, opacity 260ms ease 980ms';
  const risingCardTransition = skipMotion
    ? 'none'
    : 'transform 1050ms cubic-bezier(0.18, 0.85, 0.28, 1) 960ms, opacity 420ms ease 940ms';
  const headerFadeTransition = skipMotion
    ? 'none'
    : 'opacity 420ms ease-out, transform 420ms ease-out';

  const outerBackdrop = p.isDark
    ? `radial-gradient(circle at 50% 44%, rgba(227,193,121,0.16) 0%, ${p.canvasHex} 62%)`
    : `radial-gradient(circle at 50% 44%, rgba(255,252,244,0.92) 0%, ${p.bandHex} 68%, ${p.canvasHex} 100%)`;

  return (
    <div
      className={`${isOpened ? 'absolute' : 'fixed'} inset-0 z-[105] flex flex-col items-center justify-center px-5 py-6 overflow-hidden select-none ${
        isOpened ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{
        background: outerBackdrop,
        opacity: isOpened ? 0 : 1,
        transition: overlayFadeTransition,
      }}
    >
      <ChateauCandlelightGlow palette={p} />

      <div className="relative z-10 w-full max-w-[360px] sm:max-w-[420px] flex flex-col items-center text-center">
        {/* 1. PRE-OPEN HEADER: KICKER + COUPLE NAMES */}
        <div
          className="mb-4 sm:mb-5 w-full"
          style={{
            opacity: isOpened ? 0 : 1,
            transform: isOpened ? 'translate3d(0, -10px, 0)' : 'translate3d(0, 0, 0)',
            transition: headerFadeTransition,
          }}
        >
          <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.34em] mb-2 ${p.accent}`}>
            {preset.kicker}
          </p>
          <h2
            className={`font-serif break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').nameClass} ${p.ink}`}
          >
            <span className="block">{data.nama_wanita}</span>
            <span
              className={`block font-serif italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').ampClass} ${p.accent}`}
            >
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h2>
          {formattedDate && (
            <p className={`mt-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] opacity-80 ${p.muted}`}>
              {formattedDate}
            </p>
          )}
        </div>

        {/* 2. CSS / SVG TEXTURED IVORY ENVELOPE + RISING CARD + SPLIT WAX SEAL */}
        <div className="relative w-full max-w-[304px] sm:max-w-[376px] aspect-[10/6.8] mx-auto">
          {/* Soft elevation shadow beneath the ivory envelope */}
          <div
            className="pointer-events-none absolute -inset-x-2 -bottom-2 top-3 rounded-sm opacity-45"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(12,8,6,0.48) 0%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {/* Envelope base parchment back + inner gold-lined pocket */}
          <div
            className="relative w-full h-full rounded-[4px] border border-[#B89858]/70 shadow-2xl overflow-visible"
            style={{
              backgroundColor: '#F3EBDC',
              backgroundImage:
                'radial-gradient(rgba(130,104,64,0.06) 1px, transparent 0), radial-gradient(rgba(255,255,255,0.4) 1px, transparent 0)',
              backgroundSize: '8px 8px, 6px 6px',
              backgroundPosition: '0 0, 3px 3px',
            }}
          >
            {/* Dark interior liner revealed as flap lifts open */}
            <div
              className="absolute inset-0 rounded-[4px] pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, #E2D5BE 0%, #EFE5D3 42%, #F6EFE2 100%)',
              }}
              aria-hidden="true"
            />

            {/* RISING LETTERPRESS CARD INSIDE ENVELOPE */}
            <div
              className="absolute inset-x-3 sm:inset-x-4 top-2 bottom-2 z-[2] rounded-[3px] border border-[#A68649] bg-[#FFFDF8] shadow-md flex flex-col items-center justify-center p-3 sm:p-4 text-center"
              style={{
                transform: isOpened
                  ? 'translate3d(0, -118%, 0)'
                  : 'translate3d(0, 6%, 0)',
                opacity: isOpened ? 1 : 0.92,
                transition: risingCardTransition,
                willChange: 'transform, opacity',
              }}
            >
              <div className="w-full h-full border border-[#D8C294] flex flex-col items-center justify-center px-3 py-2">
                <img
                  src={CHATEAU_ASSETS.crestLight}
                  alt=""
                  decoding="async"
                  className="w-14 sm:w-16 h-auto object-contain mb-1.5"
                  draggable="false"
                />
                <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.26em] text-[#8E6F36] mb-1">
                  Undangan Resmi
                </p>
                <p className="text-base sm:text-lg font-serif italic text-[#282420]">
                  {initials}
                </p>
              </div>
            </div>

            {/* FRONT POCKET TRIANGULAR FOLDS (Precision SVG Paper Geometry) */}
            <svg
              viewBox="0 0 400 272"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-[3]"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="chateau-linen-weave"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 3H6M3 0V6"
                    stroke="#8E7242"
                    strokeOpacity="0.06"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              {/* Left side fold */}
              <polygon points="0,0 206,144 0,272" fill="#F6EFE2" />
              <polygon points="0,0 206,144 0,272" fill="url(#chateau-linen-weave)" />
              {/* Right side fold */}
              <polygon points="400,0 194,144 400,272" fill="#F3EBDC" />
              <polygon points="400,0 194,144 400,272" fill="url(#chateau-linen-weave)" />
              {/* Bottom fold */}
              <polygon points="0,272 200,126 400,272" fill="#FAF5EA" />
              <polygon points="0,272 200,126 400,272" fill="url(#chateau-linen-weave)" />
              {/* Hairline gold fold borders */}
              <polyline
                points="0,0 200,136 400,0"
                fill="none"
                stroke="#B8944C"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <polyline
                points="0,272 200,126 400,272"
                fill="none"
                stroke="#A68649"
                strokeOpacity="0.72"
                strokeWidth="1.2"
              />
              <rect
                x="5"
                y="5"
                width="390"
                height="262"
                fill="none"
                stroke="#B8944C"
                strokeOpacity="0.4"
                strokeWidth="0.9"
              />
            </svg>

            {/* TOP TRIANGULAR HINGED FLAP */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%] z-[4]"
              style={{
                transformOrigin: '50% 0%',
                transform: isOpened
                  ? 'perspective(920px) rotateX(176deg)'
                  : 'perspective(920px) rotateX(0deg)',
                opacity: isOpened ? 0 : 1,
                transition: flapTransition,
                willChange: 'transform, opacity',
              }}
            >
              <svg
                viewBox="0 0 400 168"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_4px_8px_rgba(40,28,16,0.16)]"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="chateau-linen-weave-flap"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M0 3H6M3 0V6"
                      stroke="#8E7242"
                      strokeOpacity="0.06"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <polygon points="0,0 400,0 200,164" fill="#FDF9F0" />
                <polygon points="0,0 400,0 200,164" fill="url(#chateau-linen-weave-flap)" />
                <polyline
                  points="1,1 200,163 399,1"
                  fill="none"
                  stroke="#A68649"
                  strokeWidth="1.4"
                />
                <polyline
                  points="12,5 200,154 388,5"
                  fill="none"
                  stroke="#C9AB6D"
                  strokeOpacity="0.65"
                  strokeWidth="0.8"
                />
              </svg>
            </div>

            {/* SINGLE WAX SEAL IMAGE SPLIT BY CODE ON CLICK */}
            <div
              className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-[6] w-[82px] h-[84px] sm:w-[96px] sm:h-[98px]"
              aria-hidden="true"
            >
              {/* Soft ivory-gold cushion highlight so burgundy seal always pops crisply */}
              <div
                className="absolute inset-1 rounded-full transition-opacity duration-300"
                style={{
                  opacity: isOpened ? 0 : 0.72,
                  background:
                    'radial-gradient(circle, rgba(255,250,240,0.95) 45%, rgba(216,184,120,0.45) 75%, transparent 100%)',
                }}
              />

              {/* Left split half of single wax-seal.webp */}
              <img
                src={CHATEAU_ASSETS.waxSeal}
                alt=""
                decoding="async"
                fetchPriority="high"
                draggable="false"
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  clipPath:
                    'polygon(0% 0%, 52% 0%, 47% 28%, 54% 52%, 46% 78%, 51% 100%, 0% 100%)',
                  transform: isOpened
                    ? 'translate3d(-24px, -6px, 0) rotate(-14deg)'
                    : 'translate3d(0, 0, 0) rotate(0deg)',
                  opacity: isOpened ? 0 : 1,
                  transition: sealLeftTransition,
                  willChange: 'transform, opacity',
                }}
              />

              {/* Right split half of single wax-seal.webp */}
              <img
                src={CHATEAU_ASSETS.waxSeal}
                alt=""
                decoding="async"
                fetchPriority="high"
                draggable="false"
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  clipPath:
                    'polygon(52% 0%, 100% 0%, 100% 100%, 51% 100%, 46% 78%, 54% 52%, 47% 28%)',
                  transform: isOpened
                    ? 'translate3d(24px, 6px, 0) rotate(14deg)'
                    : 'translate3d(0, 0, 0) rotate(0deg)',
                  opacity: isOpened ? 0 : 1,
                  transition: sealRightTransition,
                  willChange: 'transform, opacity',
                }}
              />
            </div>
          </div>
        </div>

        {/* 3. GUEST GREETING & OPEN CTA BELOW ENVELOPE */}
        <div
          className="mt-5 sm:mt-6 w-full max-w-[320px] sm:max-w-[360px]"
          style={{
            opacity: isOpened ? 0 : 1,
            transform: isOpened ? 'translate3d(0, 10px, 0)' : 'translate3d(0, 0, 0)',
            transition: headerFadeTransition,
          }}
        >
          <p className={`text-[10px] uppercase tracking-[0.26em] mb-1 ${p.muted}`}>
            Kepada Yth.
          </p>
          <p className={`text-xl sm:text-2xl font-serif capitalize leading-snug mb-1.5 ${p.ink}`}>
            {tamu}
          </p>
          <p className={`text-[11px] italic leading-snug mb-4 ${p.muted}`}>
            {isSpecificGuest
              ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
              : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            disabled={!assetsReady}
            aria-busy={!assetsReady}
            className={`w-full min-h-[46px] py-3 px-6 rounded-sm text-[11px] font-bold uppercase tracking-[0.24em] transition-opacity shadow-lg border ${p.btn} ${p.borderStrong} ${
              assetsReady ? 'cursor-pointer opacity-100' : 'cursor-wait opacity-75'
            }`}
          >
            {assetsReady ? 'Buka Undangan' : 'Menyiapkan Undangan...'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ChateauHeroSectionMarkup({
  heroRef,
  useMotionParallax = false,
  parallaxActive = false,
  midScrollY,
  focalScrollY,
  data,
  isOpened,
  introDone,
  handleOpen,
  onSkipIntro,
  tamu,
  imgSampul,
  p,
  cfg,
  assets,
  assetsReady,
  preset,
  isSpecificGuest,
  noPhoto,
  initials,
  formattedDate,
  skipMotion,
}) {
  const MidWrapper = useMotionParallax ? motion.div : 'div';
  const FocalWrapper = useMotionParallax ? motion.div : 'div';
  const ornaments = resolveChateauOrnaments(p);
  const heroCoupleType = getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'compact-stage');

  const midTransition = skipMotion
    ? 'none'
    : 'transform 2200ms cubic-bezier(0.2, 0.7, 0.2, 1) 1100ms, opacity 1050ms ease 1080ms';
  // One-time slow gentle camera zoom-in on palace after envelope opens
  const palaceZoomTransition = skipMotion
    ? 'none'
    : 'transform 2450ms cubic-bezier(0.16, 1, 0.3, 1) 1220ms, opacity 1150ms ease 1100ms';
  const heroCopyTransition = skipMotion
    ? 'none'
    : 'opacity 680ms ease-out 1350ms, transform 720ms cubic-bezier(0.22, 1, 0.36, 1) 1350ms';

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden select-none ${p.canvas}`}
    >
      {/* 1. SKY BACKDROP + CANDLELIGHT GLOW */}
      <div className="absolute inset-0">
        <img
          src={assets.sky}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
          draggable="false"
        />

        {p.skyTint && (
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: p.skyTint }} />
        )}
        <div className="absolute inset-0 pointer-events-none" style={{ background: p.heroGradient }} />
        <ChateauCandlelightGlow palette={p} />
      </div>

      {/* Double letterpress perimeter frame inside hero stage */}
      <div className="pointer-events-none absolute inset-3 sm:inset-6 z-[7]" aria-hidden="true">
        <div
          className="w-full h-full border opacity-45"
          style={{ borderColor: p.stroke }}
        />
      </div>

      {/* 2. ESTATE HORIZON SILHOUETTE (LOWER STAGE) */}
      {assets.mid && (
        <MidWrapper
          style={useMotionParallax && parallaxActive ? { y: midScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[26px] sm:bottom-[34px] z-[2] flex justify-center"
        >
          <div
            className="w-full max-w-[1920px]"
            style={{
              opacity: isOpened ? 0.92 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14%, 0)',
              transition: midTransition,
              willChange: introDone ? 'auto' : 'transform, opacity',
            }}
          >
            <img
              src={assets.mid}
              alt=""
              decoding="async"
              className={cfg.midClass}
              draggable="false"
            />
          </div>
        </MidWrapper>
      )}

      {/* 3. CHATEAU PALACE AT BOTTOM — SINGLE SLOW CAMERA ZOOM-IN ONCE */}
      <FocalWrapper
        style={useMotionParallax && parallaxActive ? { y: focalScrollY } : undefined}
        className="pointer-events-none absolute inset-x-0 bottom-[24px] sm:bottom-[32px] z-[4] flex justify-center px-3 sm:px-6"
      >
        <div
          className="w-full flex justify-center"
          style={{
            opacity: isOpened ? 1 : 0.15,
            transform: isOpened ? 'scale3d(1, 1, 1)' : 'scale3d(1.06, 1.06, 1)',
            transition: palaceZoomTransition,
            willChange: introDone ? 'auto' : 'transform, opacity',
          }}
        >
          <img
            src={assets.focal}
            alt={cfg.focalAlt}
            decoding="async"
            fetchPriority="high"
            className="w-[94%] max-w-[500px] sm:max-w-[650px] lg:max-w-[780px] h-auto max-h-[34dvh] sm:max-h-[38dvh] lg:max-h-[42dvh] object-contain object-bottom drop-shadow-[0_14px_26px_rgba(20,16,12,0.28)]"
            draggable="false"
          />
        </div>
      </FocalWrapper>

      {/* Bottom fade into canvas paper */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 z-[5]"
        style={{
          background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 74%, ${p.canvasHex})`,
        }}
      />

      {/* 4. SYMMETRICAL CLASSIC PRINTED CARD HEADER, VERTICAL NAMES & FRAMED COVER PHOTO */}
      <div className="relative z-[8] flex-1 flex flex-col items-center justify-center pt-10 pb-36 sm:pt-14 sm:pb-52 px-6 text-center pointer-events-none">
        <div
          className="w-full max-w-2xl mx-auto flex flex-col items-center"
          style={{
            opacity: isOpened ? 1 : 0,
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
            transition: heroCopyTransition,
          }}
        >
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="w-7 sm:w-12 h-px" style={{ backgroundColor: p.stroke }} />
            <p
              className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.34em] ${p.heroTitleAccent}`}
              style={{ textShadow: p.heroTitleShadow }}
            >
              I · {preset.kicker}
            </p>
            <span className="w-7 sm:w-12 h-px" style={{ backgroundColor: p.stroke }} />
          </div>

          <h1
            className={`w-full font-serif tracking-wide break-words mb-4 sm:mb-5 ${heroCoupleType.nameClass} ${p.heroTitleInk}`}
            style={{ textShadow: p.heroTitleShadow }}
          >
            <span className="block">{data.nama_wanita}</span>
            <span className={`block font-serif italic font-light ${heroCoupleType.ampClass} ${p.heroTitleAccent}`}>
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h1>

          {/* CENTER HERO PIECE: Client cover photo in classic double-ruled gold frame, or monogram crest */}
          {noPhoto ? (
            <ChateauMonogramCrest
              initials={initials}
              palette={p}
              sizeClass="w-24 sm:w-32 mb-4"
              lazy={false}
            />
          ) : (
            <div className={`relative w-28 h-36 sm:w-36 sm:h-48 mb-4 p-1.5 border ${p.borderStrong} ${p.card} shadow-[0_14px_34px_rgba(16,12,8,0.28)]`}>
              <div className="relative w-full h-full border p-0.5" style={{ borderColor: p.strokeLight }}>
                <span className="absolute -top-px -left-px w-2.5 h-2.5 border-t-2 border-l-2" style={{ borderColor: p.stroke }} />
                <span className="absolute -top-px -right-px w-2.5 h-2.5 border-t-2 border-r-2" style={{ borderColor: p.stroke }} />
                <span className="absolute -bottom-px -left-px w-2.5 h-2.5 border-b-2 border-l-2" style={{ borderColor: p.stroke }} />
                <span className="absolute -bottom-px -right-px w-2.5 h-2.5 border-b-2 border-r-2" style={{ borderColor: p.stroke }} />
                <div className="w-full h-full overflow-hidden">
                  <img
                    src={imgSampul}
                    alt={`${data.nama_wanita} & ${data.nama_pria}`}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                    draggable="false"
                  />
                </div>
              </div>
            </div>
          )}

          {formattedDate && (
            <div className="inline-flex items-center gap-3 border-y px-5 py-1.5" style={{ borderColor: p.strokeLight }}>
              <p
                className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] ${p.heroTitleInk}`}
                style={{ textShadow: p.heroTitleShadow }}
              >
                {formattedDate}
              </p>
            </div>
          )}

          <img
            src={ornaments.divider}
            alt=""
            decoding="async"
            className="w-36 sm:w-48 h-auto object-contain mt-3 opacity-90"
            draggable="false"
          />
        </div>
      </div>

      {/* Scroll indicator after intro finishes */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-3 z-[9] flex justify-center transition-opacity duration-500 ${
          introDone ? 'opacity-85' : 'opacity-0'
        }`}
      >
        <span
          className={`px-3.5 py-1 text-[9px] font-bold uppercase tracking-[0.28em] ${p.heroTitleInk}`}
          style={{ textShadow: p.heroTitleShadow }}
        >
          Gulir Kebawah ↓
        </span>
      </div>

      {/* 5. WAX-SEALED ENVELOPE OPENER */}
      <ChateauEnvelopeOverlay
        data={data}
        tamu={tamu}
        preset={preset}
        formattedDate={formattedDate}
        initials={initials}
        isSpecificGuest={isSpecificGuest}
        p={p}
        isOpened={isOpened}
        introDone={introDone}
        assetsReady={assetsReady}
        handleOpen={handleOpen}
        skipMotion={skipMotion}
      />

      {/* 6. LEWATI INTRO BUTTON */}
      {isOpened && !introDone && (
        <button
          type="button"
          onClick={onSkipIntro}
          className={`fixed top-4 right-4 z-[115] min-h-[44px] px-4 py-2 rounded-sm border text-[10px] font-bold uppercase tracking-[0.22em] shadow-lg transition-colors cursor-pointer whitespace-nowrap ${p.skipBtn}`}
        >
          Lewati Intro →
        </button>
      )}
    </section>
  );
}

function ChateauHeroParallaxWrapper({ introDone, prefersReducedMotion, isDocVisible, ...props }) {
  const heroRef = useRef(null);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const isLowSpec =
    typeof navigator !== 'undefined' &&
    ((typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
      (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 3));

  const parallaxActive = introDone && heroInView && isDocVisible && !prefersReducedMotion && !isLowSpec;
  const midScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '7%']);
  const focalScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);

  return (
    <ChateauHeroSectionMarkup
      {...props}
      introDone={introDone}
      heroRef={heroRef}
      useMotionParallax
      parallaxActive={parallaxActive}
      midScrollY={midScrollY}
      focalScrollY={focalScrollY}
    />
  );
}

export function ChateauStageHero({
  data,
  isOpened,
  introDone,
  introInstant,
  handleOpen,
  onSkipIntro,
  tamu,
  imgSampul,
  colorVariant,
}) {
  const predecodedRef = useRef('');
  const prefersReducedMotion = useReducedMotion();
  const isDocVisible = useDocumentVisible();
  const { isScenic, isPhone } = useScenicPerf();
  const [readyKey, setReadyKey] = useState('');

  const cfg = getScenicConfig('chateau');
  const p = cfg.getPalette(colorVariant);
  const assets = useMemo(() => resolveScenicHeroAssets('chateau', p), [p]);
  const ornaments = useMemo(() => resolveChateauOrnaments(p), [p]);

  const criticalAssetKey = `${CHATEAU_ASSETS.waxSeal}|${ornaments.crest}|${ornaments.divider}|${assets.focal}|${assets.sky}`;
  const assetsReady = readyKey === criticalAssetKey;

  // Gate "Buka Undangan" on wax seal, crest, divider, palace, and sky (4s max timeout)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setReadyKey(criticalAssetKey);
    };

    const timeoutId = window.setTimeout(markReady, CRITICAL_READY_TIMEOUT_MS);
    const criticalUrls = [
      CHATEAU_ASSETS.waxSeal,
      CHATEAU_ASSETS.crestLight,
      ornaments.crest,
      ornaments.divider,
      assets.focal,
      assets.sky,
    ].filter(Boolean);

    const loadAndDecode = (url) =>
      new Promise((resolve) => {
        const img = new window.Image();
        img.decoding = 'async';
        const done = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };
        img.onload = done;
        img.onerror = resolve;
        img.src = url;
        if (img.complete) done();
      });

    Promise.all(criticalUrls.map(loadAndDecode)).then(markReady);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [criticalAssetKey, ornaments.crest, ornaments.divider, assets.focal, assets.sky]);

  // Warm-up secondary assets & couple avatars only (never gallery photos)
  useEffect(() => {
    if (typeof window === 'undefined' || !data) return undefined;
    const key = `chateau:${colorVariant}:${data.id || 'demo'}:${data.photo_mode || ''}:${data.avatar_style || ''}`;
    if (predecodedRef.current === key) return undefined;

    const warmUp = () => {
      predecodedRef.current = key;
      const policy = resolvePhotoPolicy(data);
      const avatarStyle =
        policy.avatarStyle === 'adat' || policy.avatarStyle === 'universal'
          ? policy.avatarStyle
          : 'islamic';

      const urls = [
        assets.mid,
        assets.horizon,
        CHATEAU_ASSETS.crestLight,
        CHATEAU_ASSETS.crestDark,
        CHATEAU_ASSETS.dividerLight,
        CHATEAU_ASSETS.dividerDark,
        `/assets/avatars/${avatarStyle}-bride.webp`,
        `/assets/avatars/${avatarStyle}-groom.webp`,
      ];

      if (policy.couple === 'photo') {
        if (data.foto_wanita) urls.push(data.foto_wanita);
        if (data.foto_pria) urls.push(data.foto_pria);
      }

      urls.forEach((url) => {
        if (!url) return;
        const img = new window.Image();
        img.decoding = 'async';
        img.src = url;
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    };

    if (isOpened) {
      warmUp();
      return undefined;
    }

    const timer = window.setTimeout(warmUp, 450);
    return () => window.clearTimeout(timer);
  }, [colorVariant, assets, data, isOpened]);

  if (!data) return null;
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu && tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const formattedDate = data.tanggal_akad
    ? new Date(data.tanggal_akad).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  const skipMotion = introInstant || prefersReducedMotion;

  const sharedHeroProps = {
    data,
    isOpened,
    introDone,
    handleOpen,
    onSkipIntro,
    tamu,
    imgSampul,
    p,
    cfg,
    assets,
    assetsReady,
    preset,
    isSpecificGuest,
    noPhoto,
    initials,
    formattedDate,
    skipMotion,
  };

  return (
    <>
      {isScenic && isPhone ? (
        <ChateauHeroSectionMarkup {...sharedHeroProps} useMotionParallax={false} />
      ) : (
        <ChateauHeroParallaxWrapper
          {...sharedHeroProps}
          prefersReducedMotion={prefersReducedMotion}
          isDocVisible={isDocVisible}
        />
      )}

      {/* STANDALONE CENTERED LETTERPRESS QUOTE CARD */}
      {data.quotes && (
        <>
          <ChateauDivider palette={p} />
          <section className={`relative w-full py-14 sm:py-20 overflow-hidden ${p.canvas}`}>
            <ChateauCandlelightGlow palette={p} />
            <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8 text-center">
              <ChateauLetterpressCard
                palette={p}
                frameVariant="rise"
                frameDuration={2.25}
                innerClassName="px-7 py-10 sm:px-14 sm:py-14 text-center"
              >
                <ScenicTextReveal duration={0.68}>
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                    <p className={`text-[10px] font-bold uppercase tracking-[0.34em] ${p.accent}`}>
                      I · {resolveQuoteHeading(data)}
                    </p>
                    <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                  </div>
                  <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                    &ldquo;{data.quotes}&rdquo;
                  </p>
                </ScenicTextReveal>
              </ChateauLetterpressCard>
            </div>
          </section>
        </>
      )}
    </>
  );
}
