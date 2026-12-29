'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import { getGreetingPreset, getTierConfig } from '@/lib/tierConfig';
import {
  CoupleAvatarVisual,
  NoPhotoCoverVisual,
  isCoverNoPhoto,
  isCoupleNoPhoto,
  isGalleryHidden,
  resolvePhotoPolicy,
} from '@/components/NoPhotoVisuals';
import VideoEmbed from '@/components/VideoEmbed';
import GiftBankCarousel from '@/components/GiftBankCarousel';
import GiftQrisExperience from '@/components/GiftQrisExperience';
import { useState } from 'react';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

/**
 * Unique SVG architectural arch frame & door panels per scenic theme.
 */
export function ScenicArchOrnament({ archStyle = 'serambi', stroke = '#C59B52', strokeSoft = '#E2C992', className = '' }) {
  if (archStyle === 'nabawi') {
    return (
      <svg viewBox="0 0 400 110" fill="none" className={className} aria-hidden="true">
        <path d="M20 105 C20 65, 95 45, 200 12 C305 45, 380 65, 380 105" stroke={stroke} strokeWidth="1.5" />
        <path d="M40 105 C40 72, 108 54, 200 26 C292 54, 360 72, 360 105" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="3 4" />
        {/* Crescent finial & hanging lanterns */}
        <path d="M200 4 V16" stroke={stroke} strokeWidth="1.4" />
        <path d="M196 9 A6 6 0 1 0 205 14 A5 5 0 1 1 196 9 Z" fill={stroke} />
        {/* Left fanoos */}
        <line x1="78" y1="68" x2="78" y2="88" stroke={stroke} strokeWidth="1" />
        <polygon points="73,88 83,88 85,98 78,104 71,98" stroke={stroke} strokeWidth="1" fill={strokeSoft} fillOpacity="0.22" />
        {/* Right fanoos */}
        <line x1="322" y1="68" x2="322" y2="88" stroke={stroke} strokeWidth="1" />
        <polygon points="317,88 327,88 329,98 322,104 315,98" stroke={stroke} strokeWidth="1" fill={strokeSoft} fillOpacity="0.22" />
      </svg>
    );
  }

  if (archStyle === 'pavilion') {
    return (
      <svg viewBox="0 0 400 100" fill="none" className={className} aria-hidden="true">
        <path d="M24 95 C24 38, 105 14, 200 14 C295 14, 376 38, 376 95" stroke={stroke} strokeWidth="1.3" />
        <path d="M44 95 C44 48, 114 26, 200 26 C286 26, 356 48, 356 95" stroke={strokeSoft} strokeWidth="0.9" />
        {/* Conservatory spokes */}
        {[-52, -26, 0, 26, 52].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1="200"
              y1="95"
              x2={200 + Math.sin(rad) * 140}
              y2={95 - Math.cos(rad) * 76}
              stroke={strokeSoft}
              strokeWidth="0.7"
              strokeOpacity="0.7"
            />
          );
        })}
        <circle cx="200" cy="14" r="3.5" fill={stroke} />
      </svg>
    );
  }

  if (archStyle === 'mahligai') {
    return (
      <svg viewBox="0 0 400 110" fill="none" className={className} aria-hidden="true">
        {/* Minang / Aceh tiered curved roofline */}
        <path d="M18 82 Q115 88 200 14 Q285 88 382 82" stroke={stroke} strokeWidth="1.8" />
        <path d="M42 96 Q125 98 200 32 Q275 98 358 96" stroke={strokeSoft} strokeWidth="1" />
        <path d="M170 46 L200 18 L230 46 L200 62 Z" stroke={stroke} strokeWidth="1.1" fill={strokeSoft} fillOpacity="0.16" />
        <circle cx="200" cy="14" r="4" fill={stroke} />
        <circle cx="18" cy="82" r="2.5" fill={stroke} />
        <circle cx="382" cy="82" r="2.5" fill={stroke} />
      </svg>
    );
  }

  if (archStyle === 'dewata') {
    return (
      <svg viewBox="0 0 400 110" fill="none" className={className} aria-hidden="true">
        {/* Split Candi Bentar gateway silhouette */}
        <path d="M40 105 L56 54 L76 54 L84 22 L126 68 L138 105" stroke={stroke} strokeWidth="1.4" />
        <path d="M360 105 L344 54 L324 54 L316 22 L274 68 L262 105" stroke={stroke} strokeWidth="1.4" />
        {/* Frangipani lotus center */}
        <path d="M200 22 C209 36, 214 48, 200 58 C186 48, 191 36, 200 22 Z" stroke={stroke} strokeWidth="1.2" fill={strokeSoft} fillOpacity="0.22" />
        <path d="M180 34 C192 38, 197 48, 193 58 C182 54, 177 45, 180 34 Z" stroke={strokeSoft} strokeWidth="1" />
        <path d="M220 34 C208 38, 203 48, 207 58 C218 54, 223 45, 220 34 Z" stroke={strokeSoft} strokeWidth="1" />
        <line x1="110" y1="98" x2="290" y2="98" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="4 4" />
      </svg>
    );
  }

  if (archStyle === 'chateau') {
    return (
      <svg viewBox="0 0 400 105" fill="none" className={className} aria-hidden="true">
        {/* Classical French Chateau pediment & laurel crest */}
        <path d="M24 95 L200 20 L376 95" stroke={stroke} strokeWidth="1.5" />
        <path d="M48 95 L200 32 L352 95" stroke={strokeSoft} strokeWidth="0.9" />
        <circle cx="200" cy="64" r="18" stroke={stroke} strokeWidth="1.2" />
        <circle cx="200" cy="64" r="13" stroke={strokeSoft} strokeWidth="0.8" strokeDasharray="2 3" />
        <circle cx="200" cy="18" r="4" fill={stroke} />
      </svg>
    );
  }

  // serambi (default 2-layer Mediterranean / Nusantara veranda arch)
  return (
    <svg viewBox="0 0 400 95" fill="none" className={className} aria-hidden="true">
      <path d="M28 90 C28 38, 108 18, 200 18 C292 18, 372 38, 372 90" stroke={stroke} strokeWidth="1.4" />
      <path d="M52 90 C52 48, 120 30, 200 30 C280 30, 348 48, 348 90" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="4 4" />
      <circle cx="200" cy="18" r="3.5" fill={stroke} />
    </svg>
  );
}

/**
 * Multi-layer Scenic Parallax Cover Engine (2 layers for Basic, 3 for Premium, 4 for Exclusive).
 */
export function ScenicParallaxCover({
  themeId,
  data,
  isOpened,
  handleOpen,
  tamu,
  imgSampul,
  colorVariant,
  palette,
  scenicSrc,
  archStyle = 'serambi',
  layers = 2,
  tierLabel = 'SCENIC EDITION',
}) {
  const prefersReducedMotion = useReducedMotion();
  if (!data) return null;
  const p = palette;
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const durationClass =
    layers >= 4 ? 'duration-[1700ms]' : layers === 3 ? 'duration-[1450ms]' : 'duration-[1150ms]';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${p.canvas} transition-opacity ${durationClass} ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* LAYER 1: Atmospheric Scenic Painting Backdrop */}
      <div
        className={`absolute inset-0 transition-transform ${durationClass} ease-out ${
          isOpened && !prefersReducedMotion ? 'scale-110' : 'scale-100'
        }`}
      >
        <img
          src={scenicSrc}
          alt={data.nama_wanita ? `${data.nama_wanita} & ${data.nama_pria}` : 'Latar Undangan'}
          decoding="async"
          className="w-full h-full object-cover object-center"
          style={{ filter: p.scenicFilter || 'none' }}
          draggable="false"
        />
        <div className="absolute inset-0" style={{ background: p.coverOverlay }} />
      </div>

      {/* LAYER 2+: Distant Arch Colonnade & Vertical Framing Columns */}
      {layers >= 2 && (
        <div
          className={`pointer-events-none absolute inset-0 transition-transform ${durationClass} ease-out ${
            isOpened && !prefersReducedMotion ? '-translate-y-8 scale-105 opacity-0' : 'translate-y-0 scale-100 opacity-100'
          }`}
          aria-hidden="true"
        >
          <div
            className="hidden sm:block absolute inset-y-6 left-6 w-px opacity-50"
            style={{ backgroundColor: p.stroke }}
          />
          <div
            className="hidden sm:block absolute inset-y-6 right-6 w-px opacity-50"
            style={{ backgroundColor: p.stroke }}
          />
          <div
            className="absolute inset-x-4 sm:inset-x-10 top-5 bottom-5 rounded-t-[8rem] border opacity-35"
            style={{ borderColor: p.stroke }}
          />
        </div>
      )}

      {/* LAYER 3+: Twin Palace / Conservatory Gate Doors that Part Left & Right on Open */}
      {layers >= 3 && (
        <>
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 origin-left transition-transform ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpened && !prefersReducedMotion ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'
            }`}
            style={{
              background: `linear-gradient(90deg, ${p.doorBg || 'rgba(15,20,25,0.45)'}, transparent)`,
              borderRight: `1px solid ${p.stroke}33`,
            }}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 origin-right transition-transform ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpened && !prefersReducedMotion ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'
            }`}
            style={{
              background: `linear-gradient(270deg, ${p.doorBg || 'rgba(15,20,25,0.45)'}, transparent)`,
              borderLeft: `1px solid ${p.stroke}33`,
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* LAYER 4: Exclusive Atmospheric Mist, Sparkle & Foreground Veil */}
      {layers >= 4 && (
        <div
          className={`pointer-events-none absolute inset-0 transition-all ${durationClass} ease-out ${
            isOpened && !prefersReducedMotion ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
          }`}
          aria-hidden="true"
        >
          <div
            className="absolute inset-x-0 bottom-0 h-56"
            style={{
              background: `linear-gradient(to top, ${p.mistHex || p.canvasHex}, transparent)`,
              opacity: 0.72,
            }}
          />
          <div
            className="absolute top-12 left-1/4 w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: p.strokeLight, boxShadow: `0 0 18px ${p.strokeLight}` }}
          />
          <div
            className="absolute top-24 right-1/4 w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: p.strokeLight, animationDelay: '0.8s' }}
          />
        </div>
      )}

      {/* Center Arched Invitation Plaque */}
      <div
        className={`relative z-10 w-full max-w-sm mx-4 transition-all duration-700 ease-out ${
          isOpened && !prefersReducedMotion ? 'scale-95 translate-y-4 opacity-0' : 'scale-100 translate-y-0 opacity-100'
        }`}
      >
        <div
          className={`rounded-t-[7.5rem] rounded-b-3xl border ${p.border} ${p.coverCard} backdrop-blur-md px-6 sm:px-8 pt-6 pb-8 text-center shadow-2xl`}
        >
          <ScenicArchOrnament
            archStyle={archStyle}
            stroke={p.stroke}
            strokeSoft={p.strokeLight}
            className="w-52 mx-auto -mt-1 mb-2"
          />

          <p className={`text-[10px] font-bold uppercase tracking-[0.34em] mb-4 ${p.accent}`}>
            {preset.kicker}
          </p>

          {/* Arched Couple Cutout / No-Photo Crest */}
          <div
            className={`w-36 h-44 mx-auto mb-5 rounded-t-full rounded-b-xl overflow-hidden border-2 p-1 shadow-inner ${p.borderStrong}`}
          >
            <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
              {noPhoto ? (
                <NoPhotoCoverVisual theme={themeId} colorVariant={colorVariant} initials={initials} />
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

          <h1 className={`text-3xl sm:text-4xl font-serif leading-[1.08] mb-1 ${p.ink}`}>
            {data.nama_wanita}
            <span className={`block text-xl font-serif italic my-0.5 ${p.accent}`}>&amp;</span>
            {data.nama_pria}
          </h1>

          <div className={`my-5 py-3.5 border-y ${p.border}`}>
            <p className={`text-[10px] uppercase tracking-[0.26em] mb-1 ${p.muted}`}>Kepada Yth.</p>
            <p className={`text-lg sm:text-xl font-serif capitalize leading-snug ${p.ink}`}>{tamu}</p>
            <p className={`text-[11px] italic mt-1 ${p.muted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full py-3.5 rounded-full text-[11px] font-bold uppercase tracking-[0.26em] transition-all cursor-pointer shadow-lg ${p.btn}`}
          >
            Buka Undangan
          </button>

          <p className={`text-[9px] uppercase tracking-[0.28em] mt-3 opacity-60 ${p.muted}`}>
            {tierLabel}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Scroll-Linked Scenic Parallax Hero Banner for all 6 scenic themes.
 */
export function ScenicParallaxHero({
  themeId,
  data,
  imgSampul,
  colorVariant,
  palette,
  scenicSrc,
  archStyle = 'serambi',
  layers = 2,
  scenicCaption = '',
}) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  if (!data) return null;
  const p = palette;
  const preset = getGreetingPreset(data.salam_pembuka);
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

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative w-full overflow-hidden ${p.canvas} pb-20 sm:pb-24`}
    >
      {/* Top Panorama Parallax Scenic Arch Window */}
      <div className="relative w-full h-[54vh] min-h-[340px] max-h-[540px] overflow-hidden">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgY }}
          className="absolute inset-0 -top-6 -bottom-6"
        >
          <img
            src={scenicSrc}
            alt={scenicCaption || 'Pemandangan Latar'}
            decoding="async"
            className="w-full h-full object-cover object-center"
            style={{ filter: p.scenicFilter || 'none' }}
            draggable="false"
          />
        </motion.div>

        {/* Layer 2 atmospheric gradient wash */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: midY }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="w-full h-full" style={{ background: p.heroGradient }} />
        </motion.div>

        {/* Layer 3+ architectural cornice & hanging/crest overlay */}
        {layers >= 3 && (
          <motion.div
            style={prefersReducedMotion ? undefined : { y: fgY }}
            className="pointer-events-none absolute inset-x-0 top-6 flex justify-center z-10"
          >
            <ScenicArchOrnament
              archStyle={archStyle}
              stroke={p.heroStroke || p.strokeLight}
              strokeSoft={p.strokeLight}
              className="w-72 sm:w-96 opacity-85 drop-shadow"
            />
          </motion.div>
        )}

        {/* Bottom horizon blend into canvas */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{
            background: `linear-gradient(to bottom, transparent, ${p.canvasHex})`,
          }}
        />
      </div>

      {/* Overlapping Arched Couple Frame & Titles */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-10 -mt-36 sm:-mt-44 text-center">
        <Reveal direction="up">
          <div
            className={`w-56 h-72 sm:w-64 sm:h-80 mx-auto rounded-t-full rounded-b-2xl border-2 p-2 shadow-2xl mb-8 ${p.borderStrong} ${p.card}`}
          >
            <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
              {noPhoto ? (
                <NoPhotoCoverVisual theme={themeId} colorVariant={colorVariant} initials={initials} />
              ) : (
                <img
                  src={imgSampul}
                  alt={`${data.nama_wanita} & ${data.nama_pria}`}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  draggable="false"
                />
              )}
            </div>
          </div>
        </Reveal>

        <Reveal direction="down" delay={0.08}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 sm:w-14 h-px" style={{ backgroundColor: p.stroke }} />
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] ${p.accent}`}>
              {preset.kicker}
            </p>
            <span className="w-8 sm:w-14 h-px" style={{ backgroundColor: p.stroke }} />
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.14}>
          <h1 className={`text-4xl sm:text-6xl font-serif tracking-wide leading-[1.05] mb-3 ${p.ink}`}>
            {data.nama_wanita}
            <span className={`font-serif italic font-light mx-3 text-3xl sm:text-5xl ${p.accent}`}>
              &amp;
            </span>
            {data.nama_pria}
          </h1>
        </Reveal>

        {formattedDate && (
          <Reveal direction="up" delay={0.18}>
            <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] mb-8 ${p.accent}`}>
              {formattedDate}
            </p>
          </Reveal>
        )}

        {data.quotes && (
          <Reveal direction="up" delay={0.22}>
            <div className={`max-w-xl mx-auto border-y ${p.border} py-5 px-4`}>
              <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                &ldquo;{data.quotes}&rdquo;
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/**
 * Shared Scenic Couple Section with arch portrait frames & full No-Photo avatar support.
 */
export function ScenicCoupleSection({ themeId, data, colorVariant, palette, archStyle = 'serambi' }) {
  if (!data) return null;
  const p = palette;
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const wanita = {
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    rawFoto: data.foto_wanita || '',
  };
  const pria = {
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    rawFoto: data.foto_pria || '',
  };

  const renderPerson = (person, gender) => {
    const showAvatar = noPhoto || !person.rawFoto;
    return (
      <div className="text-center flex flex-col items-center">
        <div className={`w-48 h-60 sm:w-56 sm:h-72 p-1.5 rounded-t-full rounded-b-2xl border-2 mb-6 shadow-xl ${p.borderStrong} ${p.card}`}>
          <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
            {showAvatar ? (
              <CoupleAvatarVisual
                gender={gender}
                avatarStyle={avatarStyle}
                coupleMode={photoPolicy.couple}
                personName={person.namaPanggilan}
                theme={themeId}
                colorVariant={colorVariant}
              />
            ) : (
              <img
                src={person.rawFoto}
                alt={person.namaPanggilan}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                draggable="false"
              />
            )}
          </div>
        </div>

        <p className={`text-[10px] font-bold uppercase tracking-[0.34em] mb-1.5 ${p.accent}`}>
          {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
        </p>
        <h3 className={`text-3xl sm:text-4xl font-serif mb-1 ${p.ink}`}>{person.namaPanggilan}</h3>
        <p className={`text-xs sm:text-sm font-medium mb-3 ${p.ink} opacity-90`}>{person.namaLengkap}</p>
        <div className="w-10 h-px mx-auto mb-3 opacity-60" style={{ backgroundColor: p.stroke }} />
        <p className={`text-xs sm:text-sm leading-relaxed max-w-xs ${p.muted}`}>
          {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
        </p>
      </div>
    );
  };

  return (
    <section id="couple" className={`relative w-full ${p.band} py-20 sm:py-26 border-y ${p.border}`}>
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 text-center">
        <Reveal direction="up">
          <ScenicArchOrnament archStyle={archStyle} stroke={p.stroke} strokeSoft={p.strokeLight} className="w-48 mx-auto mb-3 opacity-80" />
          <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>Mempelai</p>
          <h2 className={`text-3xl sm:text-5xl font-serif mb-4 ${p.ink}`}>{preset.greeting}</h2>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-14 ${p.muted}`}>
            Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12 md:gap-8">
          <Reveal direction="up" delay={0.08}>{renderPerson(wanita, 'wanita')}</Reveal>
          <Reveal direction="fade" delay={0.14} className="md:pt-24">
            <div className="flex flex-col items-center gap-2">
              <span className="w-px h-8 hidden md:block opacity-45" style={{ backgroundColor: p.stroke }} />
              <span className={`block text-5xl font-serif italic ${p.accent}`}>&amp;</span>
              <span className="w-px h-8 hidden md:block opacity-45" style={{ backgroundColor: p.stroke }} />
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>{renderPerson(pria, 'pria')}</Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Shared Scenic Love Story Section
 */
export function ScenicLoveStorySection({ data, palette }) {
  if (!data || !data.love_story) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowLoveStory) return null;

  let parsedStory = [];
  try {
    parsedStory = typeof data.love_story === 'string' ? JSON.parse(data.love_story) : data.love_story;
  } catch {
    parsedStory = [];
  }
  if (!Array.isArray(parsedStory) || parsedStory.length === 0) return null;
  const stories = parsedStory.slice(0, tierCfg.maxLoveStory || 99);
  const p = palette;

  return (
    <section id="lovestory" className={`relative w-full ${p.canvas} py-20 sm:py-26`}>
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>
              Perjalanan Cinta
            </p>
            <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Kisah Kami</h2>
          </div>
        </Reveal>

        <div className="space-y-6">
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.06}>
              <div className={`border ${p.border} ${p.card} rounded-2xl p-6 sm:p-8 shadow-sm`}>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] tabular-nums w-fit ${p.badge}`}>
                    {story.year}
                  </span>
                  <h3 className={`text-xl sm:text-2xl font-serif ${p.ink}`}>{story.title}</h3>
                </div>
                <p className={`text-sm leading-relaxed whitespace-pre-line ${p.muted}`}>{story.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Shared Scenic Event Section with countdown, Maps, Calendar & House Rules
 */
export function ScenicEventSection({ data, timeLeft, palette }) {
  if (!data) return null;
  const p = palette;
  const tierCfg = getTierConfig(data.tier);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  let parsedRules = [];
  try {
    parsedRules = data.house_rules
      ? typeof data.house_rules === 'string'
        ? JSON.parse(data.house_rules)
        : data.house_rules
      : [];
  } catch {
    parsedRules = [];
  }
  const rules = parsedRules.slice(0, tierCfg.maxHouseRules || 0);

  const generateGCalLink = (title, date, time, location) => {
    if (!date || !time) return '#';
    try {
      const timeMatch = String(time).match(/(\d{1,2})[:.](\d{2})/);
      const timeOnly = timeMatch ? `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}` : '08:00';
      const dateOnly = String(date).includes('T') ? String(date).split('T')[0] : String(date);
      const startDt = new Date(`${dateOnly}T${timeOnly}:00+07:00`);
      const endDt = new Date(startDt.getTime() + 2 * 60 * 60 * 1000);
      const formatDt = (dt) => dt.toISOString().replace(/-|:|\.\d+/g, '');
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        title
      )}&dates=${formatDt(startDt)}/${formatDt(endDt)}&location=${encodeURIComponent(location || '')}`;
    } catch {
      return '#';
    }
  };

  const events = [
    { label: 'I · Prosesi Suci', title: 'Akad / Pemberkatan', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { label: 'II · Jamuan', title: 'Resepsi Pernikahan', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className={`relative w-full ${p.band} py-20 sm:py-26 border-y ${p.border}`}>
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className="text-center mb-10">
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>
              Save The Date
            </p>
            <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Rangkaian Acara</h2>
          </div>
        </Reveal>

        {timeLeft && (
          <div className={`grid grid-cols-4 max-w-lg mx-auto mb-12 py-5 px-4 rounded-2xl border ${p.border} ${p.card} text-center shadow-sm`}>
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label}>
                <span className={`block text-2xl sm:text-4xl font-serif tabular-nums ${p.accent}`}>
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[10px] uppercase tracking-[0.22em] ${p.muted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className={`${p.card} border ${p.border} rounded-t-[4rem] rounded-b-2xl p-8 sm:p-10 text-center h-full flex flex-col shadow-md`}>
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>{ev.label}</p>
                <h3 className={`text-2xl sm:text-3xl font-serif mb-3 ${p.ink}`}>{ev.title}</h3>
                <p className={`text-xs font-semibold uppercase tracking-[0.2em] mb-1 ${p.accent}`}>
                  {formatDate(ev.date)}
                </p>
                <p className={`text-sm mb-5 ${p.ink}`}>Pukul {ev.time || '-'} WIB</p>
                <div className="w-10 h-px mx-auto mb-5" style={{ backgroundColor: p.stroke }} />
                <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${p.muted}`}>{ev.loc}</p>

                <div className="mt-auto flex flex-col gap-2.5">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.24em] transition-colors ${p.btn}`}
                    >
                      Buka Google Maps
                    </a>
                  )}
                  {tierCfg.allowSaveCalendar && (
                    <a
                      href={generateGCalLink(
                        `${ev.title} ${data.nama_wanita} & ${data.nama_pria}`,
                        ev.date,
                        ev.time,
                        ev.loc
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.24em] transition-colors ${p.btnOutline}`}
                    >
                      Simpan Kalender
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {tierCfg.allowHouseRules && rules.length > 0 && (
          <div className={`mt-14 pt-10 border-t ${p.border} text-center`}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${p.accent}`}>Etiquette</p>
            <h3 className={`text-2xl sm:text-3xl font-serif mb-8 ${p.ink}`}>Tata Tertib Acara</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              {rules.map((rule, idx) => (
                <div key={idx} className={`${p.card} border ${p.border} rounded-xl p-4`}>
                  <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Shared Scenic Gallery Section (respects No-Photo Mode & Exclusive Prewedding Video)
 */
export function ScenicGallerySection({ data, palette }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const p = palette;

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className={`relative w-full ${p.canvas} py-20 sm:py-26`}>
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>
              Dokumentasi
            </p>
            <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Galeri Momen</h2>
          </div>
        </Reveal>

        {hasVideo && (
          <div className={`w-full max-w-3xl mx-auto mb-12 p-1.5 rounded-2xl border ${p.border} ${p.card} shadow-md`}>
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant={p.isDark ? 'dark' : 'light'}
              frameClass="w-full rounded-xl overflow-hidden"
            />
          </div>
        )}

        {hasPhotos && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {sortedGalleries.map((item, idx) => (
              <Reveal key={item.id || idx} delay={idx * 0.05} direction="up">
                <div className={`aspect-[4/5] w-full rounded-t-[3.5rem] rounded-b-xl border ${p.border} overflow-hidden shadow-sm`}>
                  <img
                    src={item.image_url}
                    alt={`Galeri ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    draggable="false"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Shared Scenic Gift Section
 */
export function ScenicGiftSection({ themeId, data, palette }) {
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState('bank');
  if (!data) return null;

  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const validBanks = tierCfg.allowDigitalGift
    ? (data.bank_accounts?.filter((b) => b.bank_name?.trim() && b.account_number?.trim()) || []).slice(
        0,
        tierCfg.maxBankAccounts || 1
      )
    : [];
  const hasQris = tierCfg.allowQris && Boolean(data.qris_url && String(data.qris_url).trim());
  const hasPhysicalAddress =
    tierCfg.allowPhysicalGift && Boolean(data.alamat_kado_fisik && data.alamat_kado_fisik.trim());
  const hasPhysicalMap = hasPhysicalAddress && isValidMapUrl(data.map_link_kado_fisik);

  if (validBanks.length === 0 && !hasQris && !hasPhysicalAddress) return null;

  const methods = [
    ...(validBanks.length > 0 ? [{ id: 'bank', label: 'Transfer' }] : []),
    ...(hasQris ? [{ id: 'qris', label: 'QRIS' }] : []),
    ...(hasPhysicalAddress ? [{ id: 'physical', label: 'Kado Fisik' }] : []),
  ];
  const currentTab = methods.some((m) => m.id === activeTab) ? activeTab : methods[0].id;

  const handleCopy = (value, id) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const p = palette;

  return (
    <section id="gift" className={`relative w-full ${p.band} py-20 sm:py-26 border-y ${p.border}`}>
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>Tanda Kasih</p>
          <h2 className={`text-3xl sm:text-5xl font-serif mb-3 ${p.ink}`}>Wedding Gift</h2>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-10 ${p.muted}`}>
            Kehadiran dan doa restu Anda merupakan karunia terindah. Apabila berkenan memberikan tanda kasih, dapat disalurkan melalui opsi di bawah ini.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`max-w-md mx-auto inline-flex rounded-full p-1 border ${p.border} ${p.card} mb-10`}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  currentTab === m.id ? p.btn : `${p.muted} hover:opacity-80`
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        {currentTab === 'bank' && validBanks.length > 0 && (
          <GiftBankCarousel
            banks={validBanks}
            copiedId={copiedId}
            onCopy={handleCopy}
            cardClass={`${p.card} border ${p.border} shadow-md`}
            accentClass={p.accent}
            numberClass={p.ink}
            mutedClass={p.muted}
            metaClass={p.muted}
            btnClass={p.btn}
            arrowClass={p.btnOutline}
            dotActiveClass={p.dotActive || 'bg-current opacity-95'}
            dotInactiveClass="bg-current opacity-25"
            roundedCard="rounded-2xl"
            roundedBtn="rounded-full"
          />
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme={themeId}
            containerClass={`${p.card} border ${p.border} rounded-2xl p-7 max-w-md mx-auto shadow-md`}
            accentClass={p.accent}
            mutedClass={p.muted}
            btnClass={p.btn}
            btnOutlineClass={p.btnOutline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`${p.card} border ${p.border} rounded-2xl p-8 max-w-md mx-auto shadow-md text-center space-y-4`}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${p.accent}`}>Kirim Kado Fisik</p>
            <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{data.alamat_kado_fisik}</p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer ${p.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-6 py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] text-center ${p.btnOutline}`}
                >
                  Buka Maps
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Shared Floating Bottom Nav for Scenic Themes
 */
export function ScenicFloatingNav({ isOpened, palette }) {
  const p = palette;
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: 80 }}
      animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="fixed bottom-4 left-1/2 z-[90] -translate-x-1/2"
    >
      <div className={`flex items-center gap-0.5 backdrop-blur-md px-3 py-1.5 rounded-full border shadow-xl ${p.nav}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
