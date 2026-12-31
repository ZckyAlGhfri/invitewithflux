'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { isCoverNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import { getScenicConfig, resolveScenicHeroAssets } from '../scenic/themeRegistry';
import {
  MAHLIGAI_ASSETS,
  MahligaiCornerCard,
  MahligaiGoldFrame,
  MahligaiMonogramBadge,
  MahligaiSongketDivider,
  MahligaiWarmGlow,
  ScenicTextReveal,
  getMahligaiSurface,
  resolveMahligaiCurtain,
  resolveMahligaiPelaminan,
  useDocumentVisible,
  useScenicPerf,
} from './MahligaiPrimitives';

const CRITICAL_READY_TIMEOUT_MS = 4000;

/**
 * 2-Layer Real-Image Split Opener:
 * Layer 1 (front): Single 9:16 carved wooden door split 50/50 in code.
 * Layer 2 (behind): Single 9:16 royal songket curtain split 50/50 in code.
 * Readable warm ivory plaque sits over the carved wood before click.
 */
function MahligaiDoorCurtainOverlay({
  data,
  tamu,
  preset,
  formattedDate,
  isSpecificGuest,
  p,
  curtainSrc,
  isOpened,
  introDone,
  assetsReady,
  handleOpen,
  skipMotion,
}) {
  if (introDone) return null;

  const overlayFadeTransition = skipMotion
    ? 'none'
    : 'opacity 600ms ease 2050ms';
  const plaqueFadeTransition = skipMotion
    ? 'none'
    : 'opacity 380ms ease-out, transform 400ms ease-out';
  const doorTransition = skipMotion
    ? 'none'
    : 'transform 1350ms cubic-bezier(0.22, 0.9, 0.32, 1) 160ms, opacity 360ms ease 1180ms';
  const curtainTransition = skipMotion
    ? 'none'
    : 'transform 1400ms cubic-bezier(0.22, 0.86, 0.3, 1) 720ms, opacity 420ms ease 1650ms';

  const coupleType = getHeroCoupleTypography(data.nama_wanita, data.nama_pria, 'wreath');

  return (
    <div
      className={`${isOpened ? 'absolute' : 'fixed'} inset-0 z-[105] flex items-center justify-center overflow-hidden select-none ${
        isOpened ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{
        background: p.openerGradient,
        opacity: isOpened ? 0 : 1,
        transition: overlayFadeTransition,
      }}
    >
      {/* LAYER 2 (BEHIND DOORS): SONGKET SILK CURTAIN SPLIT 50/50 */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        <img
          src={curtainSrc}
          alt=""
          decoding="async"
          fetchPriority="high"
          draggable="false"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{
            clipPath: 'polygon(0% 0%, 50.2% 0%, 50.2% 100%, 0% 100%)',
            transformOrigin: '0% 50%',
            transform: isOpened
              ? 'translate3d(-102%, 0, 0) scaleX(0.86)'
              : 'translate3d(0, 0, 0) scaleX(1)',
            opacity: isOpened ? 0 : 1,
            transition: curtainTransition,
            willChange: 'transform, opacity',
          }}
        />
        <img
          src={curtainSrc}
          alt=""
          decoding="async"
          fetchPriority="high"
          draggable="false"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{
            clipPath: 'polygon(49.8% 0%, 100% 0%, 100% 100%, 49.8% 100%)',
            transformOrigin: '100% 50%',
            transform: isOpened
              ? 'translate3d(102%, 0, 0) scaleX(0.86)'
              : 'translate3d(0, 0, 0) scaleX(1)',
            opacity: isOpened ? 0 : 1,
            transition: curtainTransition,
            willChange: 'transform, opacity',
          }}
        />
      </div>

      {/* LAYER 1 (FRONT): CARVED WOODEN DOUBLE DOOR SPLIT 50/50 */}
      <div className="pointer-events-none absolute inset-0 z-[4]" aria-hidden="true">
        <img
          src={MAHLIGAI_ASSETS.doorClosed}
          alt=""
          decoding="async"
          fetchPriority="high"
          draggable="false"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{
            clipPath: 'polygon(0% 0%, 50.2% 0%, 50.2% 100%, 0% 100%)',
            transform: isOpened ? 'translate3d(-104%, 0, 0)' : 'translate3d(0, 0, 0)',
            opacity: isOpened ? 0 : 1,
            transition: doorTransition,
            willChange: 'transform, opacity',
          }}
        />
        <img
          src={MAHLIGAI_ASSETS.doorClosed}
          alt=""
          decoding="async"
          fetchPriority="high"
          draggable="false"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{
            clipPath: 'polygon(49.8% 0%, 100% 0%, 100% 100%, 49.8% 100%)',
            transform: isOpened ? 'translate3d(104%, 0, 0)' : 'translate3d(0, 0, 0)',
            opacity: isOpened ? 0 : 1,
            transition: doorTransition,
            willChange: 'transform, opacity',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: p.doorVignette,
            opacity: isOpened ? 0 : 1,
            transition: plaqueFadeTransition,
          }}
        />
      </div>

      {/* READABLE PRE-OPEN PLAQUE PANEL OVER CARVED DOOR */}
      <div
        className="relative z-[8] w-full max-w-[324px] sm:max-w-[372px] mx-5"
        style={{
          opacity: isOpened ? 0 : 1,
          transform: isOpened ? 'translate3d(0, -10px, 0) scale3d(0.98, 0.98, 1)' : 'translate3d(0, 0, 0) scale3d(1, 1, 1)',
          transition: plaqueFadeTransition,
        }}
      >
        <div
          className={`relative rounded-sm border-2 p-1.5 shadow-[0_24px_60px_rgba(8,4,2,0.58)] ${p.coverPlaqueCard} ${p.coverPlaqueBorderStrong}`}
        >
          <div className={`border px-5 py-7 sm:px-7 sm:py-8 text-center ${p.coverPlaqueBorder}`}>
            <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.32em] mb-2 ${p.coverPlaqueAccent}`}>
              {preset.kicker}
            </p>

            <h2 className={`font-serif break-words mb-2 ${coupleType.nameClass} ${p.coverPlaqueInk}`}>
              <span className="block">{data.nama_wanita}</span>
              <span className={`block font-serif italic font-light ${coupleType.ampClass} ${p.coverPlaqueAccent}`}>
                &amp;
              </span>
              <span className="block">{data.nama_pria}</span>
            </h2>

            {formattedDate && (
              <p className={`text-[10px] font-medium uppercase tracking-[0.2em] mb-4 opacity-85 ${p.coverPlaqueMuted}`}>
                {formattedDate}
              </p>
            )}

            <img
              src={MAHLIGAI_ASSETS.songketDivider}
              alt=""
              decoding="async"
              className="w-36 sm:w-44 h-auto object-contain mx-auto mb-4 opacity-95"
              draggable="false"
            />

            <p className={`text-[10px] uppercase tracking-[0.26em] mb-1 ${p.coverPlaqueMuted}`}>
              Kepada Yth.
            </p>
            <p className={`text-xl sm:text-2xl font-serif capitalize leading-snug mb-1.5 ${p.coverPlaqueInk}`}>
              {tamu}
            </p>
            <p className={`text-[11px] italic leading-snug mb-5 ${p.coverPlaqueMuted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              disabled={!assetsReady}
              aria-busy={!assetsReady}
              className={`w-full min-h-[46px] py-3 px-6 rounded-sm text-[11px] font-bold uppercase tracking-[0.24em] transition-opacity shadow-md border ${p.coverPlaqueBtn} ${p.coverPlaqueBorderStrong} ${
                assetsReady ? 'cursor-pointer opacity-100' : 'cursor-wait opacity-75'
              }`}
            >
              {assetsReady ? 'Buka Undangan' : 'Menyiapkan Undangan...'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MahligaiHeroSectionMarkup({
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
  assets,
  pelaminanSrc,
  curtainSrc,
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
    : 'transform 1900ms cubic-bezier(0.2, 0.72, 0.2, 1) 1280ms, opacity 950ms ease 1220ms';
  const pelaminanTransition = skipMotion
    ? 'none'
    : 'transform 1350ms cubic-bezier(0.18, 0.78, 0.24, 1) 1380ms, opacity 980ms ease 1320ms';
  const heroCopyTransition = skipMotion
    ? 'none'
    : 'opacity 680ms ease-out 1780ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 1780ms';

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden select-none ${p.canvas}`}
    >
      {/* 1. SKY BACKDROP + WARM GLOW */}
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
        <MahligaiWarmGlow palette={p} />
      </div>

      {/* Subtle gold perimeter border inside hero */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 z-[7]" aria-hidden="true">
        <div className="w-full h-full border opacity-40" style={{ borderColor: p.stroke }} />
      </div>

      {/* 2. BALANCED TOP/MIDDLE HERO CONTENT (360x740 and 412x915 safe) */}
      <div className="relative z-[8] flex-1 flex flex-col items-center justify-center pt-6 sm:pt-9 pb-2 px-4 text-center pointer-events-none">
        <div
          className="w-full max-w-xl mx-auto flex flex-col items-center"
          style={{
            opacity: isOpened ? 1 : 0,
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
            transition: heroCopyTransition,
          }}
        >
          <div className="flex items-center justify-center gap-2.5 mb-2">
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
            className={`w-full font-serif tracking-wide break-words mb-2.5 sm:mb-3.5 ${heroCoupleType.nameClass} ${p.heroTitleInk}`}
            style={{ textShadow: p.heroTitleShadow }}
          >
            <span className="block">{data.nama_wanita}</span>
            <span className={`block font-serif italic font-light ${heroCoupleType.ampClass} ${p.heroTitleAccent}`}>
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h1>

          {/* Large client cover photo or monogram badge tightly inset inside carved gold-frame.webp */}
          <MahligaiGoldFrame
            src={!noPhoto ? imgSampul : ''}
            alt={`${data.nama_wanita} & ${data.nama_pria}`}
            sizeClass="w-[min(54vw,216px,27dvh)] sm:w-[min(226px,30dvh)]"
            className="mb-2 sm:mb-3"
            lazy={false}
            animate={false}
            avatarFallback={
              noPhoto ? <MahligaiMonogramBadge initials={initials} palette={p} tone="hero" /> : null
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

      {/* 3. LOWER STAGE: MOUNTAIN SILHOUETTE + PELAMINAN NUSANTARA RISING FLUSH AT BASE */}
      <div className="relative w-full h-[25dvh] min-h-[155px] max-h-[260px] sm:h-[31dvh] sm:max-h-[350px] shrink-0 overflow-hidden pointer-events-none">
        {assets.mid && (
          <MidWrapper
            style={useMotionParallax && parallaxActive ? { y: midScrollY } : undefined}
            className="absolute inset-x-0 bottom-0 z-[2] flex justify-center"
          >
            <div
              className="w-full max-w-[1920px]"
              style={{
                opacity: isOpened ? 0.72 : 0,
                transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14%, 0)',
                transition: midTransition,
                willChange: introDone ? 'auto' : 'transform, opacity',
              }}
            >
              <img
                src={assets.mid}
                alt=""
                decoding="async"
                className="w-full h-[18dvh] min-h-[115px] sm:h-[24dvh] object-cover object-bottom opacity-85"
                draggable="false"
              />
            </div>
          </MidWrapper>
        )}

        <FocalWrapper
          style={useMotionParallax && parallaxActive ? { y: focalScrollY } : undefined}
          className="absolute inset-x-0 bottom-0 z-[4] flex justify-center px-1 sm:px-4"
        >
          <div
            className="w-full flex justify-center"
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14%, 0)',
              transition: pelaminanTransition,
              willChange: introDone ? 'auto' : 'transform, opacity',
            }}
          >
            <img
              src={pelaminanSrc}
              alt="Ilustrasi Pelaminan Kerajaan Mahligai Nusantara"
              decoding="async"
              fetchPriority="high"
              className="w-[100%] max-w-[520px] sm:max-w-[700px] lg:max-w-[840px] h-auto max-h-[24dvh] min-h-[140px] sm:max-h-[30dvh] object-contain object-bottom drop-shadow-[0_12px_26px_rgba(8,4,2,0.36)]"
              draggable="false"
            />
          </div>
        </FocalWrapper>

        {/* Bottom blend into Kutipan */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 z-[5]"
          style={{
            background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 74%, ${p.canvasHex})`,
          }}
        />
      </div>

      {/* Scroll indicator after intro completes */}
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

      {/* 4. 2-LAYER CARVED DOOR + SONGKET CURTAIN OPENER */}
      <MahligaiDoorCurtainOverlay
        data={data}
        tamu={tamu}
        preset={preset}
        formattedDate={formattedDate}
        isSpecificGuest={isSpecificGuest}
        p={p}
        curtainSrc={curtainSrc}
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

function MahligaiHeroParallaxWrapper({ introDone, prefersReducedMotion, isDocVisible, ...props }) {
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
  const midScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const focalScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '2.5%']);

  return (
    <MahligaiHeroSectionMarkup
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

export function MahligaiStageHero({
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

  const cfg = getScenicConfig('mahligai');
  const p = cfg.getPalette(colorVariant);
  const assets = useMemo(() => resolveScenicHeroAssets('mahligai', p), [p]);
  const pelaminanSrc = useMemo(() => resolveMahligaiPelaminan(p), [p]);
  const curtainSrc = useMemo(() => resolveMahligaiCurtain(p), [p]);

  const criticalAssetKey = `${MAHLIGAI_ASSETS.doorClosed}|${curtainSrc}|${MAHLIGAI_ASSETS.goldFrame}|${pelaminanSrc}|${assets.sky}`;
  const assetsReady = readyKey === criticalAssetKey;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setReadyKey(criticalAssetKey);
    };

    const timeoutId = window.setTimeout(markReady, CRITICAL_READY_TIMEOUT_MS);
    const criticalUrls = [
      MAHLIGAI_ASSETS.doorClosed,
      curtainSrc,
      MAHLIGAI_ASSETS.goldFrame,
      MAHLIGAI_ASSETS.songketDivider,
      pelaminanSrc,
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
  }, [criticalAssetKey, curtainSrc, pelaminanSrc, assets.sky]);

  // Quietly warm secondary assets & avatars (never gallery photos)
  useEffect(() => {
    if (typeof window === 'undefined' || !data) return undefined;
    const key = `mahligai:${colorVariant}:${data.id || 'demo'}:${data.photo_mode || ''}:${data.avatar_style || ''}`;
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
        MAHLIGAI_ASSETS.cornerOrnament,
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
  const quoteSurface = getMahligaiSurface(p, 'light');

  const sharedHeroProps = {
    data,
    isOpened,
    introDone,
    handleOpen,
    onSkipIntro,
    tamu,
    imgSampul,
    p,
    assets,
    pelaminanSrc,
    curtainSrc,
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
        <MahligaiHeroSectionMarkup {...sharedHeroProps} useMotionParallax={false} />
      ) : (
        <MahligaiHeroParallaxWrapper
          {...sharedHeroProps}
          prefersReducedMotion={prefersReducedMotion}
          isDocVisible={isDocVisible}
        />
      )}

      {/* KUTIPAN — Standalone centered royal statement card on Light Ivory with corner filigree */}
      {data.quotes && (
        <>
          <MahligaiSongketDivider palette={p} tone="light" />
          <section className={`relative w-full py-14 sm:py-22 overflow-hidden ${quoteSurface.canvas}`}>
            <MahligaiWarmGlow palette={p} tone="light" />
            <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8 text-center">
              <MahligaiCornerCard
                palette={p}
                tone="light"
                cornerSizeClass="w-11 h-11 sm:w-14 sm:h-14"
                innerClassName="px-9 py-12 sm:px-16 sm:py-16 text-center"
              >
                <ScenicTextReveal duration={0.68}>
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="w-7 sm:w-10 h-px opacity-65" style={{ backgroundColor: quoteSurface.stroke }} />
                    <p className={`text-[10px] font-bold uppercase tracking-[0.32em] ${quoteSurface.accent}`}>
                      {resolveQuoteHeading(data)}
                    </p>
                    <span className="w-7 sm:w-10 h-px opacity-65" style={{ backgroundColor: quoteSurface.stroke }} />
                  </div>
                  <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${quoteSurface.muted}`}>
                    &ldquo;{data.quotes}&rdquo;
                  </p>
                </ScenicTextReveal>
              </MahligaiCornerCard>
            </div>
          </section>
        </>
      )}
    </>
  );
}
