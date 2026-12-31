'use client';
import Reveal from '@/components/Reveal';
import { HeritageFrameCorners } from '@/components/ThemeOrnaments';
import { getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

const PALETTES = {
  teak: {
    bg: 'bg-[#1D1510]',
    textMain: 'text-[#F8EFE2]',
    textMuted: 'text-[#CBBBA6]',
    accent: 'text-[#D6A65A]',
    border: 'border-[#C89B54]/40',
  },
  'ivory-gold': {
    bg: 'bg-[#F8F3EA]',
    textMain: 'text-[#2D2216]',
    textMuted: 'text-[#6D5B47]',
    accent: 'text-[#B2832A]',
    border: 'border-[#C59B43]/50',
  },
  'indigo-batik': {
    bg: 'bg-[#101829]',
    textMain: 'text-[#F3F4F8]',
    textMuted: 'text-[#B0BED4]',
    accent: 'text-[#E1B66B]',
    border: 'border-[#D3A85E]/40',
  },
  maroon: {
    bg: 'bg-[#2A1014]',
    textMain: 'text-[#FAF2EB]',
    textMuted: 'text-[#D8BFC2]',
    accent: 'text-[#E3B56C]',
    border: 'border-[#D4A359]/40',
  },
  'emerald-keraton': {
    bg: 'bg-[#10201A]',
    textMain: 'text-[#F3F2EA]',
    textMuted: 'text-[#BCC9C1]',
    accent: 'text-[#DFBD78]',
    border: 'border-[#D8B268]/40',
  },
};

export default function HeritageHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.teak;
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
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-transparent py-14 sm:py-20 px-4 sm:px-6 overflow-hidden text-center"
    >
      <div className={`relative max-w-4xl w-full border ${c.border} p-2.5 sm:p-3`}>
        <HeritageFrameCorners colorVariant={colorVariant} />
        <div className={`relative z-10 border ${c.border} py-12 sm:py-14 px-5 sm:px-6 md:px-14 flex flex-col items-center`}>
          <Reveal direction="down">
            <p className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} mb-6`}>
              The Wedding Celebration
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <h1
              className={`w-full font-serif ${c.textMain} mb-8 break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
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

          <Reveal direction="up" delay={0.25}>
            <div className={`w-64 h-80 md:w-72 md:h-96 border ${c.border} p-2 mb-8 overflow-hidden`}>
              {noPhoto ? (
                <NoPhotoCoverVisual theme="heritage" colorVariant={colorVariant} initials={initials} />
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
          </Reveal>

          <Reveal direction="up" delay={0.35}>
            <p className={`text-xs md:text-sm font-bold uppercase tracking-[0.25em] ${c.accent} border-y ${c.border} py-3 px-8 mb-6`}>
              {formatDate(data.tanggal_akad)}
            </p>
          </Reveal>

          {data.quotes && (
            <Reveal delay={0.45}>
              <div className="max-w-xl mx-auto">
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${c.accent}`}>
                  {resolveQuoteHeading(data)}
                </p>
                <p className={`text-xs md:text-sm ${c.textMuted} italic font-serif leading-relaxed whitespace-pre-line`}>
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
