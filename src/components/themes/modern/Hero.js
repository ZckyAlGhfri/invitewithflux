'use client';
import Reveal from '@/components/Reveal';
import { getModernPalette } from './palette';
import { getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function Hero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getModernPalette(colorVariant);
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
    <section id="hero" className="relative min-h-screen w-full flex flex-col justify-between bg-transparent overflow-hidden">
      {noPhoto ? (
        <div className="w-full pt-20 sm:pt-24 pb-24 flex justify-center px-6">
          <div className="w-56 sm:w-64 aspect-[3/4] border border-white/15 overflow-hidden shadow-2xl">
            <NoPhotoCoverVisual theme="modern" colorVariant={colorVariant} initials={initials} />
          </div>
        </div>
      ) : (
        <div className="relative w-full h-[64vh] min-h-[420px] max-h-[680px]">
          <img
            src={imgSampul}
            alt={`${data.nama_wanita} & ${data.nama_pria}`}
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#100F0D]/40 via-transparent to-[#100F0D]" />
        </div>
      )}

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 -mt-20 pb-16 sm:pb-24 text-center">
        <Reveal direction="down">
          <p className={`text-[10px] uppercase tracking-[0.45em] ${c.accent} mb-4`}>
            Save The Date
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <h1
            className={`font-serif text-[#F5F0E6] tracking-tight break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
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
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="w-10 h-px bg-white/25" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#F5F0E6]/80">
              {formatDate(data.tanggal_akad)}
            </p>
            <span className="w-10 h-px bg-white/25" aria-hidden="true" />
          </div>
        </Reveal>

        {data.quotes && (
          <Reveal delay={0.28}>
            <div className="mt-8 max-w-md mx-auto">
              <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${c.accent}`}>
                {resolveQuoteHeading(data)}
              </p>
              <blockquote className="text-xs sm:text-sm font-serif italic text-[#F5F0E6]/70 leading-relaxed whitespace-pre-line">
                &ldquo;{data.quotes}&rdquo;
              </blockquote>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}