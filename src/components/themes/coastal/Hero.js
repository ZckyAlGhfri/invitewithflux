'use client';
import Reveal from '@/components/Reveal';
import { getCoastalPalette } from './palette';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function CoastalHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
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
    <section id="hero" className={`relative w-full ${c.canvas} overflow-hidden pt-12 sm:pt-16`}>
      {/* Subtle Mediterranean compass radial rings */}
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -top-36 -right-36 w-[440px] h-[440px] opacity-[0.07]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="300" cy="300" r="240" stroke={c.wave} strokeWidth="1" />
        <circle cx="300" cy="300" r="185" stroke={c.wave} strokeWidth="1" strokeDasharray="4 6" />
        <path d="M300 30v540M30 300h540M110 110l380 380M490 110L110 490" stroke={c.wave} strokeWidth="0.8" />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pb-10 sm:pb-16 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Left: Sunlit Full Arch Window Photo */}
        <Reveal direction="up" delay={0.1} className="md:col-span-6 flex justify-center md:justify-start">
          <div className="relative w-full max-w-[340px] sm:max-w-[390px]">
            <div className="w-full aspect-[3/4] rounded-t-full overflow-hidden">
              {noPhoto ? (
                <NoPhotoCoverVisual theme="coastal" colorVariant={colorVariant} initials={initials} />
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
            {/* Decorative floating offset arc line */}
            <div
              className="pointer-events-none absolute -bottom-3 -right-3 w-full h-full rounded-t-full border opacity-45"
              style={{ borderColor: c.wave }}
              aria-hidden="true"
            />
          </div>
        </Reveal>

        {/* Right: Airy Coastal Editorial Copy */}
        <div className="md:col-span-6 text-center md:text-left">
          <Reveal direction="down" delay={0.14}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-4 ${c.accent}`}>
              {preset.kicker}
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <h1
              className={`font-serif italic mb-4 break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
            >
              <span className="block">{data.nama_wanita}</span>
              <span
                className={`block not-italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${c.accent}`}
              >
                &amp;
              </span>
              <span className="block">{data.nama_pria}</span>
            </h1>
          </Reveal>

          {formattedDate && (
            <Reveal direction="up" delay={0.26}>
              <p className={`text-xs sm:text-sm font-medium uppercase tracking-[0.24em] pb-6 border-b ${c.border} ${c.accent}`}>
                {formattedDate}
              </p>
            </Reveal>
          )}

          {data.quotes && (
            <Reveal direction="up" delay={0.32}>
              <div className="mt-6 max-w-md mx-auto md:mx-0">
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${c.accent}`}>
                  {resolveQuoteHeading(data)}
                </p>
                <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${c.muted}`}>
                  &ldquo;{data.quotes}&rdquo;
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>

      {/* Seamless Full-Width Layered Wave Transition into Sea-Wash Couple Band */}
      <div className="relative w-full h-16 sm:h-24 -mb-px leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,38 C280,108 560,8 880,64 C1120,104 1300,32 1440,56 L1440,120 L0,120 Z" fill={c.waveFill} opacity="0.32" />
          <path d="M0,64 C320,18 680,116 1040,56 C1220,26 1350,70 1440,58 L1440,120 L0,120 Z" fill={c.seaHex} />
        </svg>
      </div>
    </section>
  );
}
