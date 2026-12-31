'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import { getScenicConfig, resolveScenicHeroAssets } from '../scenic/themeRegistry';
import {
  PAVILION_ASSETS,
  PavilionBotanicalCard,
  PavilionBotanicalCorner,
  PavilionGarlandDivider,
  ScenicTextReveal,
  useDocumentVisible,
  useScenicPerf,
} from './PavilionPrimitives';

const CRITICAL_READY_TIMEOUT_MS = 4000;

function PavilionHeroSectionMarkup({
  heroRef,
  useMotionParallax = false,
  parallaxActive = false,
  midScrollY,
  focalScrollY,
  wreathScrollY,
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
  curtainTransition,
  midTransition,
  focalTransition,
  wreathTransition,
  namesTransition,
  skyFeatureTransition,
  plaqueThemeVariant,
}) {
  const MidWrapper = useMotionParallax ? motion.div : 'div';
  const FocalWrapper = useMotionParallax ? motion.div : 'div';
  const WreathWrapper = useMotionParallax ? motion.div : 'div';

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative w-full h-[100dvh] min-h-[640px] max-h-[1060px] overflow-hidden select-none ${p.canvas}`}
    >
      {/* 1. ATMOSPHERIC SKY & OPTIONAL COVER PHOTO */}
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
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.56) 50%, transparent 94%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.56) 50%, transparent 94%)',
            }}
          >
            <img
              src={imgSampul}
              alt=""
              referrerPolicy="no-referrer"
              decoding="async"
              className="w-full h-full object-cover object-center"
              style={{
                opacity: isOpened ? 0.42 : 0,
                transition: skyFeatureTransition,
              }}
              draggable="false"
            />
          </div>
        )}

        {p.skyTint && (
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: p.skyTint }} />
        )}
        <div className="absolute inset-0 pointer-events-none" style={{ background: p.heroGradient }} />
      </div>

      {/* 2. GARDEN MID-GROUND */}
      {assets.mid && (
        <MidWrapper
          style={useMotionParallax && parallaxActive ? { y: midScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[38px] sm:bottom-[48px] z-[2] flex justify-center"
        >
          <div
            className="w-full max-w-[1920px]"
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22%, 0)',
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

      {/* 3. EXISTING GLASSHOUSE LANDMARK AS BACKDROP */}
      <FocalWrapper
        style={useMotionParallax && parallaxActive ? { y: focalScrollY } : undefined}
        className="pointer-events-none absolute inset-x-0 bottom-[36px] sm:bottom-[46px] z-[3] flex justify-center px-2 sm:px-6"
      >
        <div
          className="w-full flex justify-center"
          style={{
            opacity: isOpened ? 0.94 : 0.35,
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 38%, 0)',
            transition: focalTransition,
            willChange: introDone ? 'auto' : 'transform, opacity',
          }}
        >
          <img
            src={assets.focal}
            alt={cfg.focalAlt}
            decoding="async"
            fetchPriority="high"
            className="w-[98%] max-w-[540px] sm:max-w-[680px] lg:max-w-[820px] h-auto max-h-[36dvh] sm:max-h-[40dvh] lg:max-h-[44dvh] object-contain object-bottom drop-shadow-[0_14px_26px_rgba(18,30,20,0.24)]"
            draggable="false"
          />
        </div>
      </FocalWrapper>

      {/* Subtle bottom horizon fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 z-[4]"
        style={{
          background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 74%, ${p.canvasHex})`,
        }}
      />

      {/* 4. CENTERPIECE BOTANICAL OVAL WREATH WITH COUPLE NAMES INSIDE */}
      <WreathWrapper
        style={useMotionParallax && parallaxActive ? { y: wreathScrollY } : undefined}
        className="relative z-[6] h-full flex items-center justify-center px-4 pb-16 sm:pb-20 pointer-events-none"
      >
        <div className="relative w-[308px] sm:w-[376px] md:w-[416px] max-w-[92vw] flex items-center justify-center">
          {/* Animated floral wreath frame (2.2s–2.35s, zero scale) */}
          <div
            className="w-full"
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
              transition: wreathTransition,
              willChange: introDone ? 'auto' : 'transform, opacity',
            }}
          >
            <img
              src={PAVILION_ASSETS.wreath}
              alt="Karangan Bunga Botanica Pavilion"
              decoding="async"
              fetchPriority="high"
              className="w-full h-auto object-contain drop-shadow-[0_12px_28px_rgba(24,36,26,0.16)]"
              draggable="false"
            />
          </div>

          {/* Names, kicker & date centered neatly inside wreath opening (<= 0.8s) */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-12 sm:px-16 text-center"
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, -8px, 0)',
              transition: namesTransition,
            }}
          >
            {/* Soft mist halo so text remains crisp over any sky/photo */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full"
              style={{
                background: `radial-gradient(circle, ${p.canvasHex}cc 0%, ${p.canvasHex}75 52%, transparent 78%)`,
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p
                className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${p.heroTitleAccent}`}
                style={{ textShadow: p.heroTitleShadow }}
              >
                {preset.kicker}
              </p>

              <h1
                className={`w-full font-serif tracking-wide break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').nameClass} ${p.heroTitleInk}`}
                style={{ textShadow: p.heroTitleShadow }}
              >
                <span className="block">{data.nama_wanita}</span>
                <span className={`block font-serif italic font-normal ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').ampClass} ${p.heroTitleAccent}`}>
                  &amp;
                </span>
                <span className="block">{data.nama_pria}</span>
              </h1>

              {formattedDate && (
                <p
                  className={`mt-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] ${p.heroTitleInk} opacity-95`}
                  style={{ textShadow: p.heroTitleShadow }}
                >
                  {formattedDate}
                </p>
              )}

              {noPhoto && (
                <span
                  className={`mt-3 inline-flex items-center justify-center px-3 py-0.5 border text-[10px] font-serif italic tracking-[0.24em] rounded-md ${p.borderStrong} ${p.heroTitleAccent}`}
                >
                  {initials}
                </span>
              )}
            </div>
          </div>
        </div>
      </WreathWrapper>

      {/* Scroll cue */}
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

      {/* 5. BOTANICAL FLORAL CURTAIN OPENER (Left & Right Curtains + Sliding Sage-to-Ivory Gradient Backing, Zero Doors) */}
      {!introDone && (
        <div
          className={`pointer-events-none ${isOpened ? 'absolute inset-0 z-[20]' : 'fixed inset-0 z-[100]'} overflow-hidden`}
          aria-hidden="true"
        >
          {/* Left sliding panel + overflowing floral curtain */}
          <div
            className="absolute inset-y-0 left-0 w-[50.5%] h-full"
            style={{
              transform: isOpened ? 'translate3d(-150%, 0, 0)' : 'translate3d(0, 0, 0)',
              opacity: isOpened ? 0 : 1,
              transition: curtainTransition,
              willChange: 'transform, opacity',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(115deg, #D5E2CF 0%, #E7EEE1 48%, #FAF7EF 100%)',
              }}
            />
            <img
              src={PAVILION_ASSETS.curtainLeft}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="absolute inset-y-0 left-0 h-full w-[142%] sm:w-[122%] max-w-none object-cover object-left"
              draggable="false"
            />
          </div>

          {/* Right sliding panel + overflowing floral curtain */}
          <div
            className="absolute inset-y-0 right-0 w-[50.5%] h-full"
            style={{
              transform: isOpened ? 'translate3d(150%, 0, 0)' : 'translate3d(0, 0, 0)',
              opacity: isOpened ? 0 : 1,
              transition: curtainTransition,
              willChange: 'transform, opacity',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(245deg, #D5E2CF 0%, #E7EEE1 48%, #FAF7EF 100%)',
              }}
            />
            <img
              src={PAVILION_ASSETS.curtainRight}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="absolute inset-y-0 right-0 h-full w-[142%] sm:w-[122%] max-w-none object-cover object-right"
              draggable="false"
            />
          </div>
        </div>
      )}

      {/* 6. CENTERED BOTANICAL HERBARIUM INVITATION PLAQUE OVER CURTAINS */}
      {!introDone && (
        <div
          className={`${isOpened ? 'absolute' : 'fixed'} inset-0 z-[110] flex items-center justify-center px-4 pt-12 pb-6 transition-opacity duration-500 ease-out ${
            isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="w-full max-w-[312px] sm:max-w-[356px]">
            <div
              className={`relative rounded-2xl border-2 ${p.coverPlaqueBorderStrong} ${p.coverPlaqueCard} p-1.5 shadow-[0_24px_60px_rgba(22,36,25,0.28)]`}
            >
              <PavilionBotanicalCorner position="tl" sizeClass="w-20 sm:w-24" lazy={false} />
              <PavilionBotanicalCorner position="br" sizeClass="w-20 sm:w-24" lazy={false} />

              <div className={`relative z-10 rounded-xl border ${p.coverPlaqueBorder} px-5 sm:px-7 pt-6 pb-6 text-center`}>
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-3 ${p.coverPlaqueAccent}`}>
                  {preset.kicker}
                </p>

                <div className={`w-24 h-28 sm:w-28 sm:h-32 mx-auto mb-3.5 rounded-xl overflow-hidden border-2 p-1 shadow-sm ${p.coverPlaqueBorderStrong}`}>
                  <div className="w-full h-full rounded-lg overflow-hidden">
                    {noPhoto ? (
                      <NoPhotoCoverVisual theme="pavilion" colorVariant={plaqueThemeVariant} initials={initials} />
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
                  <span className={`block font-serif italic ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath').ampClass} ${p.coverPlaqueAccent}`}>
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
                  className={`w-full min-h-[44px] py-3 rounded-xl text-[11px] font-bold uppercase tracking-[0.24em] transition-all shadow-md ${p.coverPlaqueBtn} ${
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

      {/* 7. LEWATI INTRO BUTTON */}
      {isOpened && !introDone && (
        <button
          type="button"
          onClick={onSkipIntro}
          className={`fixed top-4 right-4 z-[95] min-h-[44px] px-4 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-[0.22em] shadow-lg transition-colors cursor-pointer whitespace-nowrap ${p.skipBtn}`}
        >
          Lewati Intro →
        </button>
      )}
    </section>
  );
}

function PavilionHeroParallaxWrapper({ introDone, prefersReducedMotion, isDocVisible, ...props }) {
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
  const midScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const focalScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);
  const wreathScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <PavilionHeroSectionMarkup
      {...props}
      introDone={introDone}
      heroRef={heroRef}
      useMotionParallax
      parallaxActive={parallaxActive}
      midScrollY={midScrollY}
      focalScrollY={focalScrollY}
      wreathScrollY={wreathScrollY}
    />
  );
}

export function PavilionStageHero({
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

  const cfg = getScenicConfig('pavilion');
  const p = cfg.getPalette(colorVariant);
  const assets = useMemo(() => resolveScenicHeroAssets('pavilion', p), [p]);
  const criticalAssetKey = `${PAVILION_ASSETS.curtainLeft}|${PAVILION_ASSETS.curtainRight}|${PAVILION_ASSETS.wreath}|${assets.focal}|${assets.sky}`;
  const assetsReady = readyKey === criticalAssetKey;

  // Gate "Buka Undangan" until curtains, wreath, glasshouse, and sky are decoded (4s max timeout)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setReadyKey(criticalAssetKey);
    };

    const timeoutId = window.setTimeout(markReady, CRITICAL_READY_TIMEOUT_MS);
    const criticalUrls = [
      PAVILION_ASSETS.curtainLeft,
      PAVILION_ASSETS.curtainRight,
      PAVILION_ASSETS.wreath,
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

  // Warm-up secondary assets & couple avatars only (never gallery photos)
  useEffect(() => {
    if (typeof window === 'undefined' || !data) return undefined;
    const key = `pavilion:${colorVariant}:${data.id || 'demo'}:${data.photo_mode || ''}:${data.avatar_style || ''}`;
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
        PAVILION_ASSETS.cardCorner,
        PAVILION_ASSETS.garlandDivider,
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

  const curtainTransition = skipMotion
    ? 'none'
    : 'transform 2050ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease 1450ms';
  const midTransition = skipMotion
    ? 'none'
    : 'transform 2250ms cubic-bezier(0.2, 0.7, 0.2, 1) 180ms, opacity 1050ms ease 180ms';
  const focalTransition = skipMotion
    ? 'none'
    : 'transform 2350ms cubic-bezier(0.2, 0.7, 0.2, 1) 280ms, opacity 1200ms ease 280ms';
  const wreathTransition = skipMotion
    ? 'none'
    : 'transform 2200ms cubic-bezier(0.18, 0.72, 0.2, 1) 360ms, opacity 1250ms ease 360ms';
  const namesTransition = skipMotion
    ? 'none'
    : 'opacity 580ms ease-out 220ms, transform 620ms cubic-bezier(0.22, 1, 0.36, 1) 220ms';
  const skyFeatureTransition = skipMotion ? 'none' : cfg.timings.skyFeature;

  const plaqueThemeVariant = p.isDark ? 'glasshouse' : colorVariant;

  const sharedHeroProps = {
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
    curtainTransition,
    midTransition,
    focalTransition,
    wreathTransition,
    namesTransition,
    skyFeatureTransition,
    plaqueThemeVariant,
  };

  return (
    <>
      {isScenic && isPhone ? (
        <PavilionHeroSectionMarkup {...sharedHeroProps} useMotionParallax={false} />
      ) : (
        <PavilionHeroParallaxWrapper
          {...sharedHeroProps}
          prefersReducedMotion={prefersReducedMotion}
          isDocVisible={isDocVisible}
        />
      )}

      {/* QUOTE BOTANICAL CARD SECTION */}
      {data.quotes && (
        <>
          <PavilionGarlandDivider palette={p} />
          <section className={`relative w-full py-12 sm:py-20 overflow-hidden ${p.canvas}`}>
            <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
              <div className="w-full max-w-2xl mx-auto">
                <PavilionBotanicalCard
                  palette={p}
                  frameVariant="rise"
                  frameDuration={2.25}
                  corners="tr-bl"
                  cornerSizeClass="w-24 sm:w-32"
                  innerClassName="pt-14 pb-16 px-12 sm:pt-16 sm:pb-20 sm:px-20 text-center"
                >
                  <ScenicTextReveal duration={0.68}>
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                      <p className={`text-[10px] font-bold uppercase tracking-[0.34em] ${p.accent}`}>
                        {resolveQuoteHeading(data)}
                      </p>
                      <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                    </div>
                    <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                      &ldquo;{data.quotes}&rdquo;
                    </p>
                  </ScenicTextReveal>
                </PavilionBotanicalCard>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
