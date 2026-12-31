'use client';
import Reveal from '@/components/Reveal';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest } from '@/components/ThemeOrnaments';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function VelvetHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const v = getVelvetPalette(colorVariant);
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
    <section id="hero" className="relative px-4 sm:px-6 pt-6 sm:pt-10 pb-8 sm:pb-12 overflow-hidden">
      <div className={`absolute inset-x-0 top-0 h-96 bg-gradient-to-b ${v.glow} pointer-events-none`} />

      <div className={`relative max-w-3xl mx-auto border p-2 ${v.border} rounded-t-[10rem] sm:rounded-t-[16rem] rounded-b-2xl stationery-card-dark`}>
        <div className={`relative border ${v.border} rounded-t-[9.5rem] sm:rounded-t-[15.5rem] rounded-b-xl ${v.card} px-6 sm:px-10 pt-14 sm:pt-16 pb-12 sm:pb-16 text-center`}>
          <Reveal direction="down" delay={0.1}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-6 ${v.brass}`}>
              {preset.kicker}
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.18}>
            <div className={`w-52 h-68 sm:w-64 sm:h-80 mx-auto mb-8 p-2 rounded-t-full rounded-b-2xl border ${v.borderStrong}`}>
              <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
                {noPhoto ? (
                  <NoPhotoCoverVisual theme="velvet" colorVariant={colorVariant} initials={initials} />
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

          <Reveal direction="up" delay={0.28}>
            <h2
              className={`w-full font-serif italic mb-3 break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
            >
              <span className="block">{data.nama_wanita}</span>
              <span
                className={`block not-italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${v.brassSoft}`}
              >
                &amp;
              </span>
              <span className="block">{data.nama_pria}</span>
            </h2>
          </Reveal>

          {formattedDate && (
            <Reveal direction="up" delay={0.34}>
              <p className={`text-xs sm:text-sm font-medium uppercase tracking-[0.22em] ${v.brass}`}>
                {formattedDate}
              </p>
            </Reveal>
          )}

          <VelvetArchCrest colorVariant={colorVariant} className="my-5" />

          {data.quotes && (
            <Reveal direction="up" delay={0.4}>
              <div className="max-w-md mx-auto">
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${v.brass}`}>
                  {resolveQuoteHeading(data)}
                </p>
                <p className={`text-xs sm:text-sm font-serif italic leading-relaxed whitespace-pre-line ${v.muted}`}>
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
