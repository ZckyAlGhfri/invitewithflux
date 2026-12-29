'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';
import { getMahligaiPalette } from './palette';
import {
  MahligaiArchCard,
  MahligaiCornerFlorals,
  MahligaiGonjongCrest,
  MahligaiSongketDivider,
} from './MahligaiPrimitives';

/**
 * Mahligai Nusantara Choreographed Entrance & Multi-Layer WebP Diorama Stage.
 * - Initial (`!isOpened`): Carved Minang wooden doors meet seam-to-seam with 0px center gap + arched cover plaque.
 * - On Open (`isOpened`):
 *     0.0s–0.7s: Cover plaque fades out cleanly
 *     0.0s–1.8s: Doors part outward left & right
 *     0.6s–4.2s: Distant emerald mountain silhouette glides upward behind palace
 *     1.3s–4.9s: Watercolor Rumah Gadang palace glides up into lower-center focus
 *     2.0s–5.0s: Lush peony floral corners slide inward from left & right
 *     4.3s–5.5s: Couple names & date fade in LAST in upper safe sky band (never overlapping Rumah Gadang spires)
 * - Skip ("Lewati"): Visible at top-right while intro is running (`isOpened && !introDone`), snaps all layers instantly.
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
  const prefersReducedMotion = useReducedMotion();
  const p = getMahligaiPalette(colorVariant);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxActive = introDone && !prefersReducedMotion;
  const mtScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const rgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);
  const headerScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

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
    : 'transform 1800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease 1400ms';

  const mountainTransition = skipMotion
    ? 'none'
    : 'transform 3600ms cubic-bezier(0.2, 0.7, 0.2, 1) 600ms';

  const houseTransition = skipMotion
    ? 'none'
    : 'transform 3800ms cubic-bezier(0.2, 0.7, 0.2, 1) 1300ms';

  const floralTransition = skipMotion
    ? 'none'
    : 'transform 3200ms cubic-bezier(0.2, 0.7, 0.2, 1) 2000ms';

  const namesTransition = skipMotion
    ? 'none'
    : 'opacity 1200ms ease-out 4300ms, transform 1200ms ease-out 4300ms';

  return (
    <>
      <section
        id="hero"
        ref={heroRef}
        className={`relative w-full h-[100dvh] min-h-[600px] max-h-[1060px] overflow-hidden select-none ${p.canvas}`}
      >
        {/* 1. ATMOSPHERIC SKY BACKDROP */}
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

        {/* 2. LAYER PARALLAX: DISTANT SUMATRAN MOUNTAIN RANGE */}
        <motion.div
          style={parallaxActive ? { y: mtScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[10%] sm:bottom-[12%] z-[2] flex justify-center"
        >
          <div
            className="w-full max-w-[1920px]"
            style={{
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 62%, 0)',
              transition: mountainTransition,
              willChange: 'transform',
            }}
          >
            <img
              src="/assets/images/themes/mahligai/mountain.webp"
              alt=""
              decoding="async"
              className="w-full h-auto max-h-[26dvh] sm:max-h-[30dvh] md:max-h-[32dvh] object-cover object-bottom opacity-95"
              style={{ filter: p.scenicFilter || 'none' }}
              draggable="false"
            />
          </div>
        </motion.div>

        {/* 3. LAYER FOCAL: RUMAH GADANG PALACE (never obscured by couple text or monogram) */}
        <motion.div
          style={parallaxActive ? { y: rgScrollY } : undefined}
          className="pointer-events-none absolute inset-x-0 bottom-[3%] sm:bottom-[4%] z-[3] flex justify-center px-2 sm:px-6"
        >
          <div
            className="w-full flex justify-center"
            style={{
              transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(0, 120%, 0)',
              transition: houseTransition,
              willChange: 'transform',
            }}
          >
            <img
              src="/assets/images/themes/mahligai/rumah-gadang.webp"
              alt="Ilustrasi Rumah Gadang Mahligai Nusantara"
              decoding="async"
              className="w-[96%] max-w-[520px] sm:max-w-[640px] lg:max-w-[740px] xl:max-w-[820px] h-auto max-h-[41dvh] sm:max-h-[45dvh] lg:max-h-[47dvh] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(12,6,4,0.34)]"
              style={{ filter: p.scenicFilter || 'none' }}
              draggable="false"
            />
          </div>
        </motion.div>

        {/* 4. FOREGROUND CORNER FLORALS SLIDING FROM LEFT & RIGHT */}
        <div
          className="pointer-events-none absolute -bottom-3 -left-4 sm:-left-6 z-[4]"
          style={{
            transform: isOpened ? 'translate3d(0, 0, 0)' : 'translate3d(-115%, 0, 0)',
            transition: floralTransition,
            willChange: 'transform',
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
              willChange: 'transform',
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 z-[4]"
          style={{
            background: `linear-gradient(to bottom, transparent, ${p.canvasHex}e6 88%, ${p.canvasHex})`,
          }}
        />

        {/* 5. TOP SAFE SKY HEADER — NAMES FADE IN LAST ABOVE RUMAH GADANG */}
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
            {/* Compact sky crest / cameo photo — strictly above text in upper sky, never touching Rumah Gadang */}
            {!noPhoto ? (
              <div className="mb-2.5 flex justify-center">
                <div className={`w-12 h-14 sm:w-14 sm:h-16 rounded-t-full rounded-b-lg border p-0.5 shadow-md ${p.borderStrong} ${p.card}`}>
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
                className="w-28 sm:w-36 mx-auto mb-1 opacity-90"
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
                className={`mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] ${p.heroTitleInk} opacity-90`}
                style={{ textShadow: p.heroTitleShadow }}
              >
                {formattedDate}
              </p>
            )}
          </div>
        </motion.div>

        {/* Scroll cue at bottom margin once intro is finished */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-4 z-[7] flex justify-center transition-opacity duration-700 ${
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

        {/* 6. TWIN CARVED WOOD DOORS — CLOSED OVER HERO BEFORE OPEN, PART SEAMLESSLY LEFT & RIGHT */}
        <div
          className={`pointer-events-none absolute inset-0 z-[20] flex overflow-hidden ${
            isOpened ? '' : ''
          }`}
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
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: p.doorVignette }}
            />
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
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: p.doorVignette }}
            />
          </div>
        </div>

        {/* 7. CENTERED ARCHED INVITATION PLAQUE OVER CLOSED DOORS */}
        <div
          className={`absolute inset-0 z-[30] flex items-center justify-center px-4 pt-12 pb-6 transition-all duration-700 ease-out ${
            isOpened ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          <div className="w-full max-w-[350px] sm:max-w-sm">
            <div
              className={`rounded-t-[9rem] rounded-b-2xl border-2 ${p.borderStrong} ${p.coverCard} backdrop-blur-md p-1.5 shadow-2xl`}
            >
              <div
                className={`rounded-t-[8.5rem] rounded-b-xl border ${p.border} px-6 sm:px-7 pt-5 pb-7 text-center`}
              >
                <MahligaiGonjongCrest
                  stroke={p.stroke}
                  strokeSoft={p.strokeLight}
                  className="w-36 sm:w-44 mx-auto mb-1"
                />

                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-3 ${p.accent}`}>
                  {preset.kicker}
                </p>

                {/* Arched Cover Frame — photo or clean ornamental crest inside closed cover card */}
                <div className={`w-24 h-28 sm:w-28 sm:h-34 mx-auto mb-3.5 rounded-t-full rounded-b-xl overflow-hidden border-2 p-0.5 shadow-inner ${p.borderStrong}`}>
                  <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
                    {noPhoto ? (
                      <NoPhotoCoverVisual theme="mahligai" colorVariant={colorVariant} initials={initials} />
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

                <h2 className={`text-3xl sm:text-4xl font-serif leading-[1.06] ${p.ink}`}>
                  {data.nama_wanita}
                  <span className={`block text-lg font-serif italic my-0.5 ${p.accent}`}>&amp;</span>
                  {data.nama_pria}
                </h2>

                <div className={`my-4 py-3 border-y ${p.border}`}>
                  <p className={`text-[10px] uppercase tracking-[0.26em] mb-0.5 ${p.muted}`}>Kepada Yth.</p>
                  <p className={`text-lg sm:text-xl font-serif capitalize leading-snug ${p.ink}`}>{tamu}</p>
                  <p className={`text-[11px] italic mt-1 leading-snug ${p.muted}`}>
                    {isSpecificGuest
                      ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                      : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpen}
                  className={`w-full min-h-[44px] py-3 rounded-full text-[11px] font-bold uppercase tracking-[0.24em] transition-colors cursor-pointer shadow-lg ${p.btn}`}
                >
                  Buka Undangan
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 8. TOMBOL LEWATI (SKIP INTRO) — visible cleanly at top-right during opening animation */}
        {isOpened && !introDone && (
          <button
            type="button"
            onClick={onSkipIntro}
            className={`fixed top-4 right-4 z-[95] min-h-[44px] px-4 py-2 rounded-full border backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.22em] shadow-lg transition-colors cursor-pointer whitespace-nowrap ${p.skipBtn}`}
          >
            Lewati Intro →
          </button>
        )}
      </section>

      {/* QUOTE / AR-RUM 21 ARCH SECTION RIGHT BELOW HERO */}
      {data.quotes && (
        <>
          <MahligaiSongketDivider palette={p} topBgHex={p.canvasHex} bottomBgHex={p.canvasHex} />
          <section className={`relative w-full py-16 sm:py-24 overflow-hidden ${p.canvas}`}>
            <MahligaiCornerFlorals />
            <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-10 text-center">
              <Reveal direction="up">
                <MahligaiArchCard palette={p}>
                  <MahligaiGonjongCrest
                    stroke={p.stroke}
                    strokeSoft={p.strokeLight}
                    className="w-36 mx-auto mb-3 opacity-85"
                  />
                  <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-4 ${p.accent}`}>
                    Firman &amp; Doa
                  </p>
                  <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                    &ldquo;{data.quotes}&rdquo;
                  </p>
                </MahligaiArchCard>
              </Reveal>
            </div>
          </section>
        </>
      )}
    </>
  );
}
