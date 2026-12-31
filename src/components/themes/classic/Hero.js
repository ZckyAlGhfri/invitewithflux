'use client';
import Reveal from '@/components/Reveal';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider } from '@/components/ThemeOrnaments';
import { getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function Hero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getClassicPalette(colorVariant);
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const formatDate = (dateString) => {
    if (!dateString) return 'Segera';
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <section id="hero" className="relative px-3.5 sm:px-6 pt-5 pb-3 sm:pt-8 sm:pb-4">
      <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
        <div className={`relative border ${c.frame} px-6 sm:px-10 md:px-14 py-12 sm:py-16 flex flex-col items-center text-center`}>
          <ClassicCornerTicks borderClass={c.tick} />

          <Reveal direction="down">
            <p className={`text-[10px] tracking-[0.42em] uppercase ${c.accent} mb-4 font-bold`}>
              The Wedding Celebration
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1
              className={`font-serif ${c.main} tracking-tight break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
            >
              <span className="block">{data.nama_wanita}</span>
              <span
                className={`block italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${c.accent}`}
              >
                &amp;
              </span>
              <span className="block">{data.nama_pria}</span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <div className={`mt-6 px-6 py-2.5 border-y ${c.frame} text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] ${c.muted}`}>
              {formatDate(data.tanggal_akad)}
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.28}>
            <div className={`mt-8 border ${c.frame} p-2 bg-white shadow-sm`}>
              <div className="w-60 sm:w-72 aspect-[3/4] overflow-hidden">
                {noPhoto ? (
                  <NoPhotoCoverVisual theme="classic" colorVariant={colorVariant} initials={initials} />
                ) : (
                  <img
                    src={imgSampul}
                    alt={`${data.nama_wanita} & ${data.nama_pria}`}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </Reveal>

          {data.quotes && (
            <Reveal delay={0.34}>
              <div className="mt-7 max-w-md mx-auto">
                <ClassicOrnamentDivider colorClass={c.accent} />
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${c.accent}`}>
                  {resolveQuoteHeading(data)}
                </p>
                <blockquote className={`text-xs sm:text-sm ${c.muted} italic font-serif leading-relaxed whitespace-pre-line`}>
                  &ldquo;{data.quotes}&rdquo;
                </blockquote>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}