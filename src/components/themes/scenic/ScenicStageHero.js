'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import { getScenicConfig, resolveScenicHeroAssets } from './themeRegistry';
import {
  ScenicArchCard,
  ScenicCornerFlorals,
  ScenicCrest,
  ScenicDivider,
  ScenicSectionAtmosphere,
  ScenicSkyMandala,
  ScenicStageReveal,
  ScenicTextReveal,
  useDocumentVisible,
  useScenicPerf,
} from './ScenicPrimitives';

const LIGHT_PLAQUE_VARIANT = {
  serambi: 'sandstone',
  nabawi: 'desert-ivory',
  pavilion: 'glasshouse',
  mahligai: 'gading-pelaminan',
  dewata: 'teratai-puri',
  chateau: 'limestone-gold',
};

const CRITICAL_READY_TIMEOUT_MS = 4000;

function HeroStageSection({
  heroRef,
  useMotionParallax = false,
  parallaxActive = false,
  midScrollY,
  focalScrollY,
  headerScrollY,
  themeId,
  data,
  isOpened,
  introDone,
  handleOpen,
  onSkipIntro,
  tamu,
  imgSampul,
  colorVariant,
  p,
  cfg,
  assets,
  assetsReady,
  preset,
  isSpecificGuest,
  noPhoto,
  initials,
  formattedDate,
  doorTransition,
  midTransition,
  focalTransition,
  floralTransition,
  skyFeatureTransition,
  namesTransition,
  headerOrnamentTransition,
  flipHeroBottomFloralY,
  plaqueThemeVariant,
}) {
  const MidWrapper = useMotionParallax ? motion.div : 'div';
  const FocalWrapper = useMotionParallax ? motion.div : 'div';
  const HeaderWrapper = useMotionParallax ? motion.div : 'div';

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative w-full h-[100dvh] min-h-[620px] max-h-[1060px] overflow-hidden select-none ${p.canvas}`}
    >
      {/* 1. ATMOSPHERIC SKY & CLIENT COVER PHOTO / CELESTIAL SKY (zero CSS filter, static outer mask only) */}
      <div className="absolute inset-0">
        <img
          src={assets.sky}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
          draggable="false"
        />

        {!noPhoto && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[66%] overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 48%, transparent 94%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 48%, transparent 94%)',
            }}
          >
            <img
              src={imgSampul}
              alt=""
              referrerPolicy="no-referrer"
              decoding="async"
              className="w-full h-full object-cover object-center"
              style={{
                opacity: isOpened ? 0.44 : 0,
                transition: skyFeatureTransition,
              }}
              draggable="false"
            />
          </div>
        )}

        {p.skyTint && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundColor: p.skyTint }}
          />
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: p.heroGradient }}
        />
      </div>

      {/* 2. LAYER PARALLAX: DISTANT SCENIC MID-GROUND (bottom alpha feather baked in WebP, zero CSS mask/filter) */}
      {assets.mid && (
        <MidWrapper
          style={useMotionParallax && parallaxActive ? { y: midScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[52px] sm:bottom-[58px] z-[2] flex justify-center"
        >
          <div
            className="w-full max-w-[1920px]"
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 26%, 0)',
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

      {/* 3. LAYER FOCAL: SIGNATURE ARCHITECTURAL LANDMARK (feather + tone baked in WebP) */}
      <FocalWrapper
        style={useMotionParallax && parallaxActive ? { y: focalScrollY } : undefined}
        className={`pointer-events-none absolute inset-x-0 ${cfg.focalBottomClass} z-[3] flex justify-center px-2 sm:px-6`}
      >
        <div
          className="w-full flex justify-center"
          style={{
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 48%, 0)',
            transition: focalTransition,
            willChange: introDone ? 'auto' : 'transform',
          }}
        >
          <img
            src={assets.focal}
            alt={cfg.focalAlt}
            decoding="async"
            fetchPriority="high"
            className={cfg.focalImgClass}
            draggable="false"
          />
        </div>
      </FocalWrapper>

      {/* 4. FOREGROUND CORNER FLORALS SLIDING SYMMETRICALLY OVER 2.15s-2.3s */}
      <div
        className="pointer-events-none absolute -bottom-3 -left-4 sm:-left-6 z-[4]"
        style={{
          transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(-115%, 0, 0)',
          transition: floralTransition,
          willChange: introDone ? 'auto' : 'transform',
        }}
      >
        <img
          src={assets.floral}
          alt=""
          decoding="async"
          className={`w-28 sm:w-40 md:w-48 lg:w-52 h-auto ${flipHeroBottomFloralY ? '-scale-y-100' : ''}`}
          draggable="false"
        />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -right-4 sm:-right-6 z-[4] -scale-x-100">
        <div
          style={{
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(-115%, 0, 0)',
            transition: floralTransition,
            willChange: introDone ? 'auto' : 'transform',
          }}
        >
          <img
            src={assets.floral}
            alt=""
            decoding="async"
            className={`w-28 sm:w-40 md:w-48 lg:w-52 h-auto ${flipHeroBottomFloralY ? '-scale-y-100' : ''}`}
            draggable="false"
          />
        </div>
      </div>

      {/* Bottom horizon blend into first divider ribbon */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 z-[4]"
        style={{
          background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 74%, ${p.canvasHex})`,
        }}
      />

      {/* 5. TOP SAFE SKY HEADER — TEXT <= 0.8s, ORNAMENTS & FRAME ~2.15s */}
      <HeaderWrapper
        style={useMotionParallax && parallaxActive ? { y: headerScrollY } : undefined}
        className="relative z-[6] pt-16 sm:pt-20 md:pt-22 px-5 text-center pointer-events-none"
      >
        <div
          style={{
            opacity: isOpened ? 1 : 0,
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
            transition: headerOrnamentTransition,
          }}
        >
          {!noPhoto ? (
            <div className="mb-3 flex justify-center">
              <div className={`w-14 h-16 sm:w-16 sm:h-20 rounded-t-full rounded-b-lg border-2 p-0.5 shadow-lg ${p.borderStrong} ${p.card}`}>
                <img
                  src={imgSampul}
                  alt={`${data.nama_wanita} & ${data.nama_pria}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-t-full rounded-b-md object-cover"
                  draggable="false"
                />
              </div>
            </div>
          ) : (
            <ScenicCrest
              themeId={themeId}
              stroke={p.heroStroke}
              strokeSoft={p.strokeLight}
              className="w-32 sm:w-40 mx-auto mb-1.5 opacity-95"
            />
          )}
        </div>

        <div
          style={{
            opacity: isOpened ? 1 : 0,
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, -10px, 0)',
            transition: namesTransition,
          }}
        >
          <p
            className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.34em] mb-1.5 ${p.heroTitleAccent}`}
            style={{ textShadow: p.heroTitleShadow }}
          >
            {preset.kicker}
          </p>

          <h1
            className={`max-w-2xl mx-auto font-serif tracking-wide break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'compact-stage').nameClass} ${p.heroTitleInk}`}
            style={{ textShadow: p.heroTitleShadow }}
          >
            <span className="block">{data.nama_wanita}</span>
            <span
              className={`block font-serif italic font-normal ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'compact-stage').ampClass} ${p.heroTitleAccent}`}
            >
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h1>

          {formattedDate && (
            <p
              className={`mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] ${p.heroTitleInk} opacity-95`}
              style={{ textShadow: p.heroTitleShadow }}
            >
              {formattedDate}
            </p>
          )}
        </div>

        {noPhoto && (
          <div
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
              transition: headerOrnamentTransition,
            }}
          >
            <ScenicSkyMandala
              themeId={themeId}
              stroke={p.heroStroke}
              strokeSoft={p.strokeLight}
              initials={initials}
              className="mt-2 sm:mt-3"
            />
          </div>
        )}
      </HeaderWrapper>

      {/* Scroll cue at bottom edge once intro settles */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-3 z-[7] flex justify-center transition-opacity duration-500 ${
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

      {/* 6. TWIN CARVED GATE DOORS (unmounted completely once intro finishes, zero runtime CSS filter) */}
      {!introDone && (
        <div
          className={`pointer-events-none ${isOpened ? 'absolute inset-0 z-[20]' : 'fixed inset-0 z-[100]'} flex overflow-hidden`}
          aria-hidden="true"
        >
          <div
            className="relative w-1/2 h-full overflow-hidden"
            style={{
              transform: isOpened ? 'translate3d(-102%, 0, 0)' : 'translate3d(0, 0, 0)',
              opacity: isOpened ? 0 : 1,
              transition: doorTransition,
              willChange: 'transform, opacity',
            }}
          >
            <img
              src={assets.doorLeft}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-right"
              draggable="false"
            />
            <div className="absolute inset-0 pointer-events-none" style={{ background: p.doorVignette }} />
          </div>
          <div
            className="relative w-1/2 h-full overflow-hidden"
            style={{
              transform: isOpened ? 'translate3d(102%, 0, 0)' : 'translate3d(0, 0, 0)',
              opacity: isOpened ? 0 : 1,
              transition: doorTransition,
              willChange: 'transform, opacity',
            }}
          >
            <img
              src={assets.doorRight}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-left"
              draggable="false"
            />
            <div className="absolute inset-0 pointer-events-none" style={{ background: p.doorVignette }} />
          </div>
        </div>
      )}

      {/* 7. CENTERED HARMONIZED IVORY INVITATION PLAQUE OVER CLOSED DOORS */}
      {!introDone && (
        <div
          className={`${isOpened ? 'absolute' : 'fixed'} inset-0 z-[110] flex items-center justify-center px-4 pt-12 pb-6 transition-all duration-500 ease-out ${
            isOpened ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          <div className="w-full max-w-[308px] sm:max-w-[348px]">
            <div
              className={`rounded-t-[8.5rem] rounded-b-2xl border-2 ${p.coverPlaqueBorderStrong} ${p.coverPlaqueCard} p-1.5 shadow-[0_24px_60px_rgba(16,12,8,0.54)]`}
            >
              <div
                className={`rounded-t-[8rem] rounded-b-xl border ${p.coverPlaqueBorder} px-5 sm:px-7 pt-5 pb-6 text-center`}
              >
                <ScenicCrest
                  themeId={themeId}
                  stroke={p.coverPlaqueStroke}
                  strokeSoft={p.strokeLight}
                  className="w-32 sm:w-40 mx-auto mb-1"
                />

                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2.5 ${p.coverPlaqueAccent}`}>
                  {preset.kicker}
                </p>

                <div className={`w-22 h-26 sm:w-26 sm:h-30 mx-auto mb-3 rounded-t-full rounded-b-xl overflow-hidden border-2 p-0.5 shadow-sm ${p.coverPlaqueBorderStrong}`}>
                  <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
                    {noPhoto ? (
                      <NoPhotoCoverVisual theme={themeId} colorVariant={plaqueThemeVariant} initials={initials} />
                    ) : (
                      <img
                        src={imgSampul}
                        alt="Sampul Undangan"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        draggable="false"
                      />
                    )}
                  </div>
                </div>

                <h2
                  className={`font-serif break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').nameClass} ${p.coverPlaqueInk}`}
                >
                  <span className="block">{data.nama_wanita}</span>
                  <span
                    className={`block font-serif italic ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').ampClass} ${p.coverPlaqueAccent}`}
                  >
                    &amp;
                  </span>
                  <span className="block">{data.nama_pria}</span>
                </h2>

                <div className={`my-3.5 py-2.5 border-y ${p.coverPlaqueBorder}`}>
                  <p className={`text-[10px] uppercase tracking-[0.24em] mb-0.5 ${p.coverPlaqueMuted}`}>Kepada Yth.</p>
                  <p className={`text-lg font-serif capitalize leading-snug ${p.coverPlaqueInk}`}>{tamu}</p>
                  <p className={`text-[11px] italic mt-1 leading-snug ${p.coverPlaqueMuted}`}>
                    {isSpecificGuest
                      ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                      : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={!assetsReady}
                  aria-busy={!assetsReady}
                  className={`w-full min-h-[44px] py-3 rounded-full text-[11px] font-bold uppercase tracking-[0.24em] transition-all shadow-md ${p.coverPlaqueBtn} ${
                    assetsReady ? 'cursor-pointer opacity-100' : 'cursor-wait opacity-75'
                  }`}
                >
                  {assetsReady ? 'Buka Undangan' : 'Menyiapkan Undangan...'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. TOMBOL LEWATI INTRO — visible at top-right while opening intro runs */}
      {isOpened && !introDone && (
        <button
          type="button"
          onClick={onSkipIntro}
          className={`fixed top-4 right-4 z-[95] min-h-[44px] px-4 py-2 rounded-full border text-[10px] font-bold uppercase tracking-[0.22em] shadow-lg transition-colors cursor-pointer whitespace-nowrap ${p.skipBtn}`}
        >
          Lewati Intro →
        </button>
      )}
    </section>
  );
}

function HeroSectionParallax({ introDone, prefersReducedMotion, isDocVisible, ...props }) {
  const heroRef = useRef(null);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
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
  const midScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const focalScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);
  const headerScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <HeroStageSection
      {...props}
      introDone={introDone}
      heroRef={heroRef}
      useMotionParallax
      parallaxActive={parallaxActive}
      midScrollY={midScrollY}
      focalScrollY={focalScrollY}
      headerScrollY={headerScrollY}
    />
  );
}

/**
 * Shared Choreographed Entrance & Multi-Layer WebP Diorama Stage for all 6 Scenic Themes.
 * - Critical Hero images (sky, doorLeft, doorRight, focal) gate "Buka Undangan" up to 4s max.
 * - Zero runtime CSS filter & zero mask-image on moving layers (baked into WebPs).
 * - Text finishes within <= 0.8s; ornaments/frames/illustrations move gracefully over 2.0-2.5s.
 * - All scenic themes disable scroll parallax completely on phone screens.
 */
export function ScenicStageHero({
  themeId = 'mahligai',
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

  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);
  const assets = useMemo(() => resolveScenicHeroAssets(themeId, p), [themeId, p]);
  const criticalAssetKey = `${assets.sky}|${assets.doorLeft}|${assets.doorRight}|${assets.focal}`;
  const assetsReady = readyKey === criticalAssetKey;

  // Gate "Buka Undangan" until sky, gate doors, and focal landmark are decoded (4s max timeout fallback)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setReadyKey(criticalAssetKey);
    };

    const timeoutId = window.setTimeout(markReady, CRITICAL_READY_TIMEOUT_MS);
    const criticalUrls = [assets.sky, assets.doorLeft, assets.doorRight, assets.focal].filter(Boolean);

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
  }, [criticalAssetKey, assets.sky, assets.doorLeft, assets.doorRight, assets.focal]);

  // Warm-up secondary Hero assets & couple avatars only (NEVER preloads gallery images)
  useEffect(() => {
    if (typeof window === 'undefined' || !data) return undefined;
    const key = `${themeId}:${colorVariant}:${data.id || 'demo'}:${data.photo_mode || ''}:${data.avatar_style || ''}`;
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
        assets.floral,
        assets.horizon !== assets.focal ? assets.horizon : null,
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
  }, [themeId, colorVariant, assets, data, isOpened]);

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
  const t = cfg.timings;

  const doorTransition = skipMotion ? 'none' : t.door;
  const midTransition = skipMotion ? 'none' : t.mid;
  const focalTransition = skipMotion ? 'none' : t.focal;
  const floralTransition = skipMotion ? 'none' : t.floral;
  const skyFeatureTransition = skipMotion ? 'none' : t.skyFeature;
  const namesTransition = skipMotion ? 'none' : t.names;
  const headerOrnamentTransition = skipMotion
    ? 'none'
    : 'opacity 1400ms ease-out 260ms, transform 2150ms cubic-bezier(0.2, 0.7, 0.2, 1) 260ms';

  const flipHeroBottomFloralY = cfg.floralOrientation === 'top-left';
  const plaqueThemeVariant = p.isDark ? LIGHT_PLAQUE_VARIANT[themeId] || colorVariant : colorVariant;

  const sharedHeroProps = {
    themeId,
    data,
    isOpened,
    introDone,
    handleOpen,
    onSkipIntro,
    tamu,
    imgSampul,
    colorVariant,
    p,
    cfg,
    assets,
    assetsReady,
    preset,
    isSpecificGuest,
    noPhoto,
    initials,
    formattedDate,
    doorTransition,
    midTransition,
    focalTransition,
    floralTransition,
    skyFeatureTransition,
    namesTransition,
    headerOrnamentTransition,
    flipHeroBottomFloralY,
    plaqueThemeVariant,
  };

  return (
    <>
      {isScenic && isPhone ? (
        <HeroStageSection {...sharedHeroProps} useMotionParallax={false} />
      ) : (
        <HeroSectionParallax
          {...sharedHeroProps}
          prefersReducedMotion={prefersReducedMotion}
          isDocVisible={isDocVisible}
        />
      )}

      {/* QUOTE ARCH SECTION — SLOW FRAME & CREST (2.15s-2.35s) + FAST QUOTE TEXT (<= 0.8s) */}
      {data.quotes && (
        <>
          <ScenicDivider themeId={themeId} palette={p} />
          <section className={`relative w-full py-14 sm:py-22 overflow-hidden ${p.canvas}`}>
            <ScenicSectionAtmosphere themeId={themeId} palette={p} variant="canvas" withHorizon />
            <ScenicCornerFlorals themeId={themeId} showBottom />
            <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-14 text-center">
              <ScenicArchCard themeId={themeId} palette={p} frameVariant="bloom" frameDuration={2.35}>
                <ScenicStageReveal variant="drop" duration={2.15}>
                  <ScenicCrest
                    themeId={themeId}
                    stroke={p.stroke}
                    strokeSoft={p.strokeLight}
                    className="w-36 mx-auto mb-3 opacity-90"
                  />
                </ScenicStageReveal>
                <ScenicTextReveal duration={0.68}>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-4 ${p.accent}`}>
                    {resolveQuoteHeading(data)}
                  </p>
                  <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                    &ldquo;{data.quotes}&rdquo;
                  </p>
                </ScenicTextReveal>
              </ScenicArchCard>
            </div>
          </section>
        </>
      )}
    </>
  );
}
