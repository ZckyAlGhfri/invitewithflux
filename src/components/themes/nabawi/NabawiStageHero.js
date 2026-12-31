'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { isCoverNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import { getScenicConfig, resolveScenicHeroAssets } from '../scenic/themeRegistry';
import {
  NABAWI_ASSETS,
  NabawiDawnGlow,
  NabawiDistantBirds,
  NabawiGeometricCard,
  NabawiGeometricDivider,
  NabawiMonogramBadge,
  NabawiOctagonFrame,
  ScenicTextReveal,
  getNabawiSurface,
  useDocumentVisible,
  useScenicPerf,
} from './NabawiPrimitives';

const CRITICAL_READY_TIMEOUT_MS = 4000;

/**
 * Sakinah Nabawi Signature Opener:
 * Full opaque backdrop completely hides Hero until "Buka Undangan" is clicked.
 * On click, pre-open copy fades out and the 8-pointed Islamic star mandala
 * expands smoothly outward from center using pure GPU transform + opacity.
 */
function NabawiStarMandalaOverlay({
  data,
  tamu,
  preset,
  formattedDate,
  isSpecificGuest,
  p,
  isOpened,
  introDone,
  assetsReady,
  handleOpen,
  skipMotion,
}) {
  if (introDone) return null;

  const overlayFadeTransition = skipMotion
    ? 'none'
    : 'opacity 660ms ease 1650ms';
  const copyFadeTransition = skipMotion
    ? 'none'
    : 'opacity 400ms ease-out, transform 420ms ease-out';
  const mandalaTransition = skipMotion
    ? 'none'
    : 'transform 1900ms cubic-bezier(0.2, 0.72, 0.2, 1) 120ms, opacity 1250ms ease 720ms';

  const coupleType = getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath');

  return (
    <div
      className={`${isOpened ? 'absolute' : 'fixed'} inset-0 z-[105] flex flex-col items-center justify-center px-5 py-6 overflow-hidden select-none ${
        isOpened ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{
        background: p.openerGradient,
        opacity: isOpened ? 0 : 1,
        transition: overlayFadeTransition,
      }}
    >
      {/* Ambient dawn radial glow behind mandala */}
      <NabawiDawnGlow palette={p} tone="deep" />

      {/* Center 8-Pointed Geometric Star Mandala (<= 1024px WebP) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={NABAWI_ASSETS.starMandala}
          alt=""
          decoding="async"
          fetchPriority="high"
          draggable="false"
          className="w-[340px] max-w-[92vw] sm:w-[480px] aspect-square object-contain"
          style={{
            opacity: isOpened ? 0 : 0.14,
            transform: isOpened
              ? 'scale3d(2.65, 2.65, 1) rotate(24deg)'
              : 'scale3d(1, 1, 1) rotate(0deg)',
            transition: mandalaTransition,
            willChange: 'transform, opacity',
          }}
        />
      </div>

      {/* Protective radial dimming scrim behind pre-open text for crisp readability */}
      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(6, 14, 10, 0.72) 0%, rgba(6, 14, 10, 0.42) 52%, transparent 80%)',
          opacity: isOpened ? 0 : 1,
          transition: copyFadeTransition,
        }}
      />

      {/* Subtle gold inner perimeter rule */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 border opacity-25"
        style={{ borderColor: '#E5C581' }}
        aria-hidden="true"
      />

      {/* Pre-Open Copy & Action */}
      <div
        className="relative z-10 w-full max-w-[340px] sm:max-w-[400px] flex flex-col items-center text-center"
        style={{
          opacity: isOpened ? 0 : 1,
          transform: isOpened ? 'translate3d(0, -10px, 0) scale3d(0.98, 0.98, 1)' : 'translate3d(0, 0, 0) scale3d(1, 1, 1)',
          transition: copyFadeTransition,
        }}
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-7 h-px bg-[#E5C581]/70" />
          <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.34em] text-[#E5C581]">
            {preset.kicker}
          </p>
          <span className="w-7 h-px bg-[#E5C581]/70" />
        </div>

        <h2 className={`font-serif break-words text-[#F9F5EC] mb-2 ${coupleType.nameClass}`}>
          <span className="block">{data.nama_wanita}</span>
          <span className={`block font-serif italic font-light text-[#E5C581] ${coupleType.ampClass}`}>
            &amp;
          </span>
          <span className="block">{data.nama_pria}</span>
        </h2>

        {formattedDate && (
          <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8E2DC]/85 mb-6">
            {formattedDate}
          </p>
        )}

        <img
          src={NABAWI_ASSETS.divider}
          alt=""
          decoding="async"
          className="w-40 sm:w-48 h-auto object-contain mb-6 opacity-90"
          draggable="false"
        />

        <div className="w-full max-w-[300px] sm:max-w-[330px]">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#E5C581]/90 mb-1">
            Kepada Yth.
          </p>
          <p className="text-xl sm:text-2xl font-serif capitalize leading-snug text-[#F9F5EC] mb-1.5">
            {tamu}
          </p>
          <p className="text-[11px] italic leading-snug text-[#D8E2DC]/80 mb-5">
            {isSpecificGuest
              ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
              : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            disabled={!assetsReady}
            aria-busy={!assetsReady}
            className={`w-full min-h-[46px] py-3 px-6 rounded-sm border border-[#E5C581]/80 bg-[#E5C581] hover:bg-[#F2D79A] text-[#0E261C] text-[11px] font-bold uppercase tracking-[0.24em] transition-opacity shadow-xl ${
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

function NabawiHeroSectionMarkup({
  heroRef,
  useMotionParallax = false,
  parallaxActive = false,
  birdsActive = false,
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
  const heroCoupleType = getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'compact-stage');

  const midTransition = skipMotion
    ? 'none'
    : 'transform 2200ms cubic-bezier(0.2, 0.7, 0.2, 1) 1150ms, opacity 1050ms ease 1100ms';
  const domeTransition = skipMotion
    ? 'none'
    : 'transform 2350ms cubic-bezier(0.18, 0.76, 0.2, 1) 1250ms, opacity 1100ms ease 1150ms';
  const heroCopyTransition = skipMotion
    ? 'none'
    : 'opacity 680ms ease-out 1380ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 1380ms';

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden select-none ${p.canvas}`}
    >
      {/* 1. DAWN SKY + SOFT RADIAL GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={assets.sky}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
          draggable="false"
        />
        {p.skyTint && (
          <div className="absolute inset-0" style={{ backgroundColor: p.skyTint }} />
        )}
        <div className="absolute inset-0" style={{ background: p.heroGradient }} />
        <NabawiDawnGlow palette={p} />
      </div>

      {/* Subtle distant birds drifting slowly across upper dawn sky */}
      <NabawiDistantBirds color={p.birdColor} active={birdsActive && introDone} />

      {/* Delicate geometric perimeter rule */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 z-[7]" aria-hidden="true">
        <div className="w-full h-full border opacity-40" style={{ borderColor: p.stroke }} />
      </div>

      {/* 2. TOP/MIDDLE CONTENT SLOT — hugs right above mosque dome with ~55% width photo, safe at 360x740 */}
      <div className="relative z-[8] flex-1 flex flex-col items-center justify-end pt-5 sm:pt-8 pb-1 sm:pb-2 px-4 text-center pointer-events-none">
        <div
          className="w-full max-w-xl mx-auto flex flex-col items-center"
          style={{
            opacity: isOpened ? 1 : 0,
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
            transition: heroCopyTransition,
          }}
        >
          <div className="flex items-center justify-center gap-2.5 mb-1.5 sm:mb-2">
            <span className="w-6 sm:w-10 h-px opacity-75" style={{ backgroundColor: p.stroke }} />
            <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: p.stroke }} aria-hidden="true" />
            <p
              className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.32em] ${p.heroTitleAccent}`}
              style={{ textShadow: p.heroTitleShadow }}
            >
              {preset.kicker}
            </p>
            <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: p.stroke }} aria-hidden="true" />
            <span className="w-6 sm:w-10 h-px opacity-75" style={{ backgroundColor: p.stroke }} />
          </div>

          <h1
            className={`w-full font-serif tracking-wide break-words mb-2 sm:mb-3 ${heroCoupleType.nameClass} ${p.heroTitleInk}`}
            style={{ textShadow: p.heroTitleShadow }}
          >
            <span className="block">{data.nama_wanita}</span>
            <span className={`block font-serif italic font-light ${heroCoupleType.ampClass} ${p.heroTitleAccent}`}>
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h1>

          {/* Client cover photo or geometric monogram badge (~55% phone width, clipped inside octagon-frame.webp) */}
          <NabawiOctagonFrame
            src={!noPhoto ? imgSampul : ''}
            alt={`${data.nama_wanita} & ${data.nama_pria}`}
            sizeClass="w-[min(55vw,210px,26dvh)] sm:w-[min(220px,29dvh)]"
            className="mb-1.5 sm:mb-2.5"
            lazy={false}
            animate={false}
            avatarFallback={
              noPhoto ? (
                <NabawiMonogramBadge
                  initials={initials}
                  palette={p}
                  tone="hero"
                  sizeClass=""
                />
              ) : null
            }
          />

          {formattedDate && (
            <div
              className="inline-flex items-center gap-2.5 border-y px-4 py-1"
              style={{ borderColor: p.strokeLight }}
            >
              <p
                className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] ${p.heroTitleInk}`}
                style={{ textShadow: p.heroTitleShadow }}
              >
                {formattedDate}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3. LOWER SCENIC STAGE SLOT: close beneath cover photo & date without overlapping at 360x740 */}
      <div className="relative w-full h-[22dvh] min-h-[145px] max-h-[240px] sm:h-[29dvh] sm:max-h-[330px] shrink-0 overflow-hidden pointer-events-none">
        {assets.mid && (
          <MidWrapper
            style={useMotionParallax && parallaxActive ? { y: midScrollY } : undefined}
            className="absolute inset-x-0 bottom-0 z-[2] flex justify-center"
          >
            <div
              className="w-full max-w-[1920px]"
              style={{
                opacity: isOpened ? 0.9 : 0,
                transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14%, 0)',
                transition: midTransition,
                willChange: introDone ? 'auto' : 'transform, opacity',
              }}
            >
              <img
                src={assets.mid}
                alt=""
                decoding="async"
                className="w-full h-[20dvh] min-h-[125px] sm:h-[26dvh] object-cover object-bottom opacity-90"
                draggable="false"
              />
            </div>
          </MidWrapper>
        )}

        <FocalWrapper
          style={useMotionParallax && parallaxActive ? { y: focalScrollY } : undefined}
          className="absolute inset-x-0 bottom-0 z-[4] flex justify-center px-2 sm:px-6"
        >
          <div
            className="w-full flex justify-center"
            style={{
              opacity: isOpened ? 1 : 0.15,
              transform: isOpened ? 'scale3d(1, 1, 1)' : 'scale3d(1.05, 1.05, 1)',
              transition: domeTransition,
              willChange: introDone ? 'auto' : 'transform, opacity',
            }}
          >
            <img
              src={assets.focal}
              alt={cfg.focalAlt}
              decoding="async"
              fetchPriority="high"
              className="w-[96%] max-w-[460px] sm:max-w-[620px] lg:max-w-[740px] h-auto max-h-[23dvh] min-h-[135px] sm:max-h-[29dvh] object-contain object-bottom drop-shadow-[0_12px_22px_rgba(12,24,18,0.26)]"
              draggable="false"
            />
          </div>
        </FocalWrapper>

        {/* Bottom blend into Quote section */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 z-[5]"
          style={{
            background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 74%, ${p.canvasHex})`,
          }}
        />
      </div>

      {/* Scroll indicator tucked cleanly at bottom edge after intro */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-2.5 z-[9] flex justify-center transition-opacity duration-500 ${
          introDone ? 'opacity-85' : 'opacity-0'
        }`}
      >
        <span
          className={`px-3 py-0.5 text-[9px] font-bold uppercase tracking-[0.26em] ${p.heroTitleInk}`}
          style={{ textShadow: p.heroTitleShadow }}
        >
          Gulir Kebawah ↓
        </span>
      </div>

      {/* 4. FULL-BACKDROP STAR MANDALA OPENER */}
      <NabawiStarMandalaOverlay
        data={data}
        tamu={tamu}
        preset={preset}
        formattedDate={formattedDate}
        isSpecificGuest={isSpecificGuest}
        p={p}
        isOpened={isOpened}
        introDone={introDone}
        assetsReady={assetsReady}
        handleOpen={handleOpen}
        skipMotion={skipMotion}
      />

      {/* 5. SKIP INTRO BUTTON */}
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

function NabawiHeroParallaxWrapper({ introDone, prefersReducedMotion, isDocVisible, ...props }) {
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
  const birdsActive = heroInView && isDocVisible && !prefersReducedMotion;
  const midScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const focalScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '2.5%']);

  return (
    <NabawiHeroSectionMarkup
      {...props}
      introDone={introDone}
      heroRef={heroRef}
      useMotionParallax
      parallaxActive={parallaxActive}
      birdsActive={birdsActive}
      midScrollY={midScrollY}
      focalScrollY={focalScrollY}
    />
  );
}

export function NabawiStageHero({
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

  const cfg = getScenicConfig('nabawi');
  const p = cfg.getPalette(colorVariant);
  const assets = useMemo(() => resolveScenicHeroAssets('nabawi', p), [p]);

  const criticalAssetKey = `${NABAWI_ASSETS.starMandala}|${NABAWI_ASSETS.octagonFrame}|${NABAWI_ASSETS.divider}|${assets.focal}|${assets.sky}`;
  const assetsReady = readyKey === criticalAssetKey;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setReadyKey(criticalAssetKey);
    };

    const timeoutId = window.setTimeout(markReady, CRITICAL_READY_TIMEOUT_MS);
    const criticalUrls = [
      NABAWI_ASSETS.starMandala,
      NABAWI_ASSETS.octagonFrame,
      NABAWI_ASSETS.divider,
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
  }, [criticalAssetKey, assets.focal, assets.sky]);

  // Quietly warm secondary assets & avatars (never gallery photos)
  useEffect(() => {
    if (typeof window === 'undefined' || !data) return undefined;
    const key = `nabawi:${colorVariant}:${data.id || 'demo'}:${data.photo_mode || ''}:${data.avatar_style || ''}`;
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
  const quoteSurface = getNabawiSurface(p, 'light');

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
        <NabawiHeroSectionMarkup
          {...sharedHeroProps}
          useMotionParallax={false}
          birdsActive={!skipMotion && isDocVisible}
        />
      ) : (
        <NabawiHeroParallaxWrapper
          {...sharedHeroProps}
          prefersReducedMotion={prefersReducedMotion}
          isDocVisible={isDocVisible}
        />
      )}

      {/* KUTIPAN — Starts with HTML Arabic Basmalah + dynamic quote heading, calm single centered card */}
      {data.quotes && (
        <>
          <NabawiGeometricDivider palette={p} tone="light" compact />
          <section className={`relative w-full py-14 sm:py-20 overflow-hidden ${quoteSurface.canvas}`}>
            <NabawiDawnGlow palette={p} tone="light" />
            <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8 text-center">
              <NabawiGeometricCard
                palette={p}
                tone="light"
                ornate={false}
                frameVariant="rise"
                frameDuration={2.2}
                innerClassName="px-7 py-10 sm:px-14 sm:py-14 text-center"
              >
                <ScenicTextReveal duration={0.68}>
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`font-arabic text-2xl sm:text-4xl leading-relaxed mb-5 ${quoteSurface.ink}`}
                  >
                    بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
                  </p>

                  <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="w-7 sm:w-10 h-px opacity-60" style={{ backgroundColor: quoteSurface.stroke }} />
                    <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${quoteSurface.accent}`}>
                      {resolveQuoteHeading(data)}
                    </p>
                    <span className="w-7 sm:w-10 h-px opacity-60" style={{ backgroundColor: quoteSurface.stroke }} />
                  </div>

                  <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${quoteSurface.muted}`}>
                    &ldquo;{data.quotes}&rdquo;
                  </p>
                </ScenicTextReveal>
              </NabawiGeometricCard>
            </div>
          </section>
        </>
      )}
    </>
  );
}
