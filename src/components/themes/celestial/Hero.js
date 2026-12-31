'use client';
import Reveal from '@/components/Reveal';
import { getCelestialPalette } from './palette';
import { CelestialWatercolorHeader, CelestialPearlDivider } from '@/components/ThemeOrnaments';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function CelestialHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getCelestialPalette(colorVariant);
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
    <section id="hero" className="relative px-3.5 sm:px-6 pt-5 sm:pt-8 pb-3 sm:pb-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card overflow-hidden text-center relative`}>
        <CelestialWatercolorHeader colorVariant={colorVariant} className="-mb-12 sm:-mb-16 opacity-95" />

        <div className="relative z-10 px-6 sm:px-10 pb-12 sm:pb-16 pt-2 flex flex-col items-center">
          <Reveal direction="down" delay={0.15}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-4 ${c.accent}`}>
              {preset.kicker}
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <div className={`relative w-56 h-72 sm:w-64 sm:h-80 p-2 rounded-t-full rounded-b-[1.75rem] border ${c.archBorder} mb-7 bg-white/60 mx-auto`}>
              <div className={`w-full h-full p-1 rounded-t-full rounded-b-[1.35rem] border ${c.archBorder} opacity-100`}>
                <div className="w-full h-full rounded-t-full rounded-b-[1.15rem] overflow-hidden">
                  {noPhoto ? (
                    <NoPhotoCoverVisual theme="celestial" colorVariant={colorVariant} initials={initials} />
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
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <h2
              className={`w-full font-serif italic mb-3 break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
            >
              <span className="block">{data.nama_wanita}</span>
              <span
                className={`block not-italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${c.accentSoft}`}
              >
                &amp;
              </span>
              <span className="block">{data.nama_pria}</span>
            </h2>
          </Reveal>

          {formattedDate && (
            <Reveal direction="up" delay={0.35}>
              <p className={`text-xs sm:text-sm font-medium tracking-[0.18em] uppercase ${c.accent}`}>
                {formattedDate}
              </p>
            </Reveal>
          )}

          <CelestialPearlDivider colorVariant={colorVariant} className="my-5" />

          {data.quotes && (
            <Reveal direction="up" delay={0.4}>
              <div className="max-w-md mx-auto">
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${c.accent}`}>
                  {resolveQuoteHeading(data)}
                </p>
                <p className={`text-xs sm:text-sm font-serif italic leading-relaxed whitespace-pre-line ${c.muted}`}>
                  &ldquo;{data.quotes}&rdquo;
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
