'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import { getMahligaiPalette } from './palette';
import {
  MahligaiArchCard,
  MahligaiCornerFlorals,
  MahligaiGonjongCrest,
  MahligaiSectionAtmosphere,
  MahligaiSkyMandala,
  MahligaiSongketDivider,
  MahligaiStageReveal,
} from './MahligaiPrimitives';

/**
 * Mahligai Nusantara Choreographed Entrance & Multi-Layer WebP Diorama Stage.
 * - Initial (`!isOpened`): Twin carved Minang doors & warm ivory cover plaque sit fixed over viewport (zero scroll lock trap on reload).
 * - On Open (`isOpened`):
 *     0.0s–0.55s: Cover plaque fades out cleanly
 *     0.0s–1.70s: Doors glide outward left & right
 *     0.3s–3.10s: Misty emerald mountains glide smoothly upward (with bottom alpha dissolve — zero exposed hard seam)
 *     0.75s–3.95s: Watercolor Rumah Gadang palace rises gracefully into lower focal zone above bottom nav
 *     1.4s–4.20s: Lush peony floral corners slide inward symmetrically
 *     3.5s–4.80s: Upper sky atmosphere (blended cover photo panorama OR celestial Songket sunburst mandala), names & date fade in last above spires
 * - Skip ("Lewati Intro"): Available at top-right while intro plays.
 */
export function MahligaiHeroStage({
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
  const heroRef = useRef(null);
  const predecodedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const p = getMahligaiPalette(colorVariant);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const isLowSpec =
    typeof navigator !== 'undefined' &&
    ((typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
      (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 3));

  const parallaxActive = introDone && !prefersReducedMotion && !isLowSpec;
  const mtScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const rgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);
  const headerScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  // Silently warm up & GPU-decode all Mahligai WebP assets + couple/gallery media while door/intro displays
  useEffect(() => {
    if (typeof window === 'undefined' || !data || predecodedRef.current) return;
    const warmUp = () => {
      predecodedRef.current = true;
      const policy = resolvePhotoPolicy(data);
      const avatarStyle =
        policy.avatarStyle === 'adat' || policy.avatarStyle === 'universal'
          ? policy.avatarStyle
          : 'islamic';

      const urls = [
        '/assets/images/themes/mahligai/mountain.webp',
        '/assets/images/themes/mahligai/rumah-gadang.webp',
        '/assets/images/themes/mahligai/floral-corner.webp',
        '/assets/images/themes/mahligai/mountain-horizon.webp',
        `/assets/avatars/${avatarStyle}-bride.webp`,
        `/assets/avatars/${avatarStyle}-groom.webp`,
      ];

      if (policy.couple === 'photo') {
        if (data.foto_wanita) urls.push(data.foto_wanita);
        if (data.foto_pria) urls.push(data.foto_pria);
      }

      if (policy.gallery !== 'hide' && Array.isArray(data.galleries)) {
        data.galleries.slice(0, 12).forEach((item) => {
          if (item?.image_url) urls.push(item.image_url);
        });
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

    const timer = setTimeout(warmUp, 450);
    return () => clearTimeout(timer);
  }, [data, isOpened]);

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

  const doorTransition = skipMotion
    ? 'none'
    : 'transform 1700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease 1250ms';

  const mountainTransition = skipMotion
    ? 'none'
    : 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 300ms, opacity 1200ms ease 250ms';

  const houseTransition = skipMotion
    ? 'none'
    : 'transform 3200ms cubic-bezier(0.2, 0.7, 0.2, 1) 750ms';

  const floralTransition = skipMotion
    ? 'none'
    : 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 1400ms';

  const skyFeatureTransition = skipMotion
    ? 'none'
    : 'opacity 1400ms ease-out 2600ms, transform 1400ms ease-out 2600ms';

  const namesTransition = skipMotion
    ? 'none'
    : 'opacity 1200ms ease-out 3500ms, transform 1200ms ease-out 3500ms';

  return (
    <>
      <section
        id="hero"
        ref={heroRef}
        className={`relative w-full h-[100dvh] min-h-[620px] max-h-[1060px] overflow-hidden select-none ${p.canvas}`}
      >
        {/* 1. ATMOSPHERIC SKY & CLIENT PHOTO / CELESTIAL SKY COMPOSITION */}
        <div className="absolute inset-0">
          <img
            src="/assets/images/themes/mahligai/sky.webp"
            alt=""
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
            style={{ filter: p.scenicFilter || 'none' }}
            draggable="false"
          />

          {/* Client Cover Photo blended seamlessly as atmospheric upper sky panorama when Cover Photo mode is active */}
          {!noPhoto && (
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[66%] overflow-hidden"
              style={{
                opacity: isOpened ? 1 : 0,
                transform: isOpened ? 'scale(1)' : 'scale(1.06)',
                transition: skyFeatureTransition,
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 48%, transparent 94%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 48%, transparent 94%)',
              }}
            >
              <img
                src={imgSampul}
                alt=""
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover object-center opacity-50 sm:opacity-45"
                style={{ filter: 'saturate(0.88) contrast(1.03)' }}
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

        {/* 2. LAYER PARALLAX: DISTANT SUMATRAN MOUNTAIN RANGE (bottom feathered cleanly into horizon) */}
        <motion.div
          style={parallaxActive ? { y: mtScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[52px] sm:bottom-[58px] z-[2] flex justify-center"
        >
          <div
            className="w-full max-w-[1920px]"
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 26%, 0)',
              transition: mountainTransition,
              willChange: introDone ? 'auto' : 'transform, opacity',
              maskImage: 'linear-gradient(to bottom, #000 0%, #000 66%, rgba(0,0,0,0.4) 86%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 66%, rgba(0,0,0,0.4) 86%, transparent 100%)',
            }}
          >
            <img
              src="/assets/images/themes/mahligai/mountain.webp"
              alt=""
              decoding="async"
              className="w-full h-[30dvh] sm:h-[36dvh] lg:h-[40dvh] object-cover object-bottom opacity-95"
              style={{ filter: p.scenicFilter || 'none' }}
              draggable="false"
            />
          </div>
        </motion.div>

        {/* 3. LAYER FOCAL: RUMAH GADANG PALACE (grounded cleanly above FloatingNav dock) */}
        <motion.div
          style={parallaxActive ? { y: rgScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[64px] sm:bottom-[70px] z-[3] flex justify-center px-2 sm:px-6"
        >
          <div
            className="w-full flex justify-center"
            style={{
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 48%, 0)',
              transition: houseTransition,
              willChange: introDone ? 'auto' : 'transform',
            }}
          >
            <img
              src="/assets/images/themes/mahligai/rumah-gadang.webp"
              alt="Ilustrasi Rumah Gadang Mahligai Nusantara"
              decoding="async"
              className="w-[95%] max-w-[500px] sm:max-w-[620px] lg:max-w-[720px] xl:max-w-[790px] h-auto max-h-[38dvh] sm:max-h-[42dvh] lg:max-h-[45dvh] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(12,6,4,0.34)]"
              style={{ filter: p.scenicFilter || 'none' }}
              draggable="false"
            />
          </div>
        </motion.div>

        {/* 4. FOREGROUND CORNER FLORALS SLIDING SYMMETRICALLY FROM LEFT & RIGHT */}
        <div
          className="pointer-events-none absolute -bottom-3 -left-4 sm:-left-6 z-[4]"
          style={{
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(-115%, 0, 0)',
            transition: floralTransition,
            willChange: introDone ? 'auto' : 'transform',
          }}
        >
          <img
            src="/assets/images/themes/mahligai/floral-corner.webp"
            alt=""
            decoding="async"
            className="w-28 sm:w-40 md:w-48 lg:w-52 h-auto"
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
              src="/assets/images/themes/mahligai/floral-corner.webp"
              alt=""
              decoding="async"
              className="w-28 sm:w-40 md:w-48 lg:w-52 h-auto"
              draggable="false"
            />
          </div>
        </div>

        {/* Bottom horizon blend into Songket border strip */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 z-[4]"
          style={{
            background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 74%, ${p.canvasHex})`,
          }}
        />

        {/* 5. TOP SAFE SKY HEADER — COUPLE NAMES, CAMEO OR CELESTIAL MANDALA STRICTLY ABOVE RUMAH GADANG */}
        <motion.div
          style={parallaxActive ? { y: headerScrollY } : undefined}
          className="relative z-[6] pt-16 sm:pt-20 md:pt-22 px-5 text-center pointer-events-none"
        >
          <div
            style={{
              opacity: isOpened ? 1 : 0,
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, -10px, 0)',
              transition: namesTransition,
              willChange: 'opacity, transform',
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
              <MahligaiGonjongCrest
                stroke={p.heroStroke}
                strokeSoft={p.strokeLight}
                className="w-32 sm:w-40 mx-auto mb-1.5 opacity-95"
              />
            )}

            <p
              className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.34em] mb-1.5 ${p.heroTitleAccent}`}
              style={{ textShadow: p.heroTitleShadow }}
            >
              {preset.kicker}
            </p>

            <h1
              className={`text-4xl sm:text-6xl md:text-7xl font-serif leading-[1.06] tracking-wide ${p.heroTitleInk}`}
              style={{ textShadow: p.heroTitleShadow }}
            >
              <span>{data.nama_wanita}</span>
              <span className={`font-serif italic font-normal mx-2 sm:mx-3 text-3xl sm:text-5xl ${p.heroTitleAccent}`}>
                &amp;
              </span>
              <span>{data.nama_pria}</span>
            </h1>

            {formattedDate && (
              <p
                className={`mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] ${p.heroTitleInk} opacity-95`}
                style={{ textShadow: p.heroTitleShadow }}
              >
                {formattedDate}
              </p>
            )}

            {/* Fill empty upper sky zone harmoniously in No-Photo mode without touching Rumah Gadang spires */}
            {noPhoto && (
              <MahligaiSkyMandala
                stroke={p.heroStroke}
                strokeSoft={p.strokeLight}
                initials={initials}
                className="mt-2 sm:mt-3"
              />
            )}
          </div>
        </motion.div>

        {/* Scroll cue at bottom margin once intro settles */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-3 z-[7] flex justify-center transition-opacity duration-700 ${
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

        {/* 6. TWIN CARVED WOOD DOORS (unmounted completely once intro finishes to free mobile GPU RAM!) */}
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
                src="/assets/images/themes/mahligai/door-left.webp"
                alt=""
                decoding="async"
                className="w-full h-full object-cover object-right"
                style={{ filter: p.doorFilter || 'none' }}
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
                src="/assets/images/themes/mahligai/door-right.webp"
                alt=""
                decoding="async"
                className="w-full h-full object-cover object-left"
                style={{ filter: p.doorFilter || 'none' }}
                draggable="false"
              />
              <div className="absolute inset-0 pointer-events-none" style={{ background: p.doorVignette }} />
            </div>
          </div>
        )}

        {/* 7. CENTERED HARMONIZED IVORY PARCHMENT INVITATION PLAQUE OVER CLOSED DOORS */}
        {!introDone && (
          <div
            className={`${isOpened ? 'absolute' : 'fixed'} inset-0 z-[110] flex items-center justify-center px-4 pt-12 pb-6 transition-all duration-550 ease-out ${
              isOpened ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
            }`}
          >
            <div className="w-full max-w-[308px] sm:max-w-[348px]">
              <div
                className={`rounded-t-[8.5rem] rounded-b-2xl border-2 ${p.coverPlaqueBorderStrong} ${p.coverPlaqueCard} p-1.5 shadow-[0_24px_60px_rgba(12,4,6,0.58)]`}
              >
                <div
                  className={`rounded-t-[8rem] rounded-b-xl border ${p.coverPlaqueBorder} px-5 sm:px-7 pt-5 pb-6 text-center`}
                >
                  <MahligaiGonjongCrest
                    stroke={p.coverPlaqueStroke}
                    strokeSoft="#D8B36A"
                    className="w-32 sm:w-40 mx-auto mb-1"
                  />

                  <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2.5 ${p.coverPlaqueAccent}`}>
                    {preset.kicker}
                  </p>

                  {/* Arched Cover Frame — photo or clean ornamental crest inside closed cover card */}
                  <div className={`w-22 h-26 sm:w-26 sm:h-30 mx-auto mb-3 rounded-t-full rounded-b-xl overflow-hidden border-2 p-0.5 shadow-sm ${p.coverPlaqueBorderStrong}`}>
                    <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
                      {noPhoto ? (
                        <NoPhotoCoverVisual theme="mahligai" colorVariant="gading-pelaminan" initials={initials} />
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

                  <h2 className={`text-3xl sm:text-4xl font-serif leading-[1.06] ${p.coverPlaqueInk}`}>
                    {data.nama_wanita}
                    <span className={`block text-lg font-serif italic my-0.5 ${p.coverPlaqueAccent}`}>&amp;</span>
                    {data.nama_pria}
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
                    className={`w-full min-h-[44px] py-3 rounded-full text-[11px] font-bold uppercase tracking-[0.24em] transition-colors cursor-pointer shadow-md ${p.coverPlaqueBtn}`}
                  >
                    Buka Undangan
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 8. TOMBOL LEWATI (SKIP INTRO) — visible cleanly at top-right during opening animation */}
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

      {/* QUOTE / AR-RUM 21 ARCH SECTION WITH RICH ATMOSPHERE & DIORAMA REVEAL */}
      {data.quotes && (
        <>
          <MahligaiSongketDivider palette={p} />
          <section className={`relative w-full py-14 sm:py-22 overflow-hidden ${p.canvas}`}>
            <MahligaiSectionAtmosphere palette={p} variant="canvas" withMountain />
            <MahligaiCornerFlorals showBottom />
            <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-14 text-center">
              <MahligaiStageReveal duration={2.15} y={42}>
                <MahligaiArchCard palette={p}>
                  <MahligaiGonjongCrest
                    stroke={p.stroke}
                    strokeSoft={p.strokeLight}
                    className="w-36 mx-auto mb-3 opacity-90"
                  />
                  <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-4 ${p.accent}`}>
                    Firman &amp; Doa
                  </p>
                  <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                    &ldquo;{data.quotes}&rdquo;
                  </p>
                </MahligaiArchCard>
              </MahligaiStageReveal>
            </div>
          </section>
        </>
      )}
    </>
  );
}
