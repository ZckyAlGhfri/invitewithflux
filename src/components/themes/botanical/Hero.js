'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { BotanicalWatercolorHeader, BotanicalDivider } from '@/components/ThemeOrnaments';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

const PALETTES = {
  sage: {
    card: 'bg-[#FCFDFB] border-[#D7E2D1]',
    textMain: 'text-[#243628]',
    textMuted: 'text-[#556B59]',
    accent: 'text-[#4F6E52]',
    border: 'border-[#CEDBC6]',
    dateWrap: 'border-[#C6D4BE] text-[#2B3F2F]',
  },
  terracotta: {
    card: 'bg-[#FFFCFA] border-[#EBD1C1]',
    textMain: 'text-[#4A261A]',
    textMuted: 'text-[#7E5445]',
    accent: 'text-[#A85032]',
    border: 'border-[#E6C7B5]',
    dateWrap: 'border-[#DFBBA6] text-[#5B2E1E]',
  },
  blush: {
    card: 'bg-[#FFFCFD] border-[#EDD5DC]',
    textMain: 'text-[#4A2934]',
    textMuted: 'text-[#825966]',
    accent: 'text-[#A05069]',
    border: 'border-[#E8CCD4]',
    dateWrap: 'border-[#DFBAC6] text-[#5D3241]',
  },
  olive: {
    card: 'bg-[#FDFDF9] border-[#DCE0C7]',
    textMain: 'text-[#31361F]',
    textMuted: 'text-[#666C4D]',
    accent: 'text-[#5E6831]',
    border: 'border-[#D1D5BA]',
    dateWrap: 'border-[#C9CFAF] text-[#3C4225]',
  },
  eucalyptus: {
    card: 'bg-[#FAFCFC] border-[#CFE0DF]',
    textMain: 'text-[#213636]',
    textMuted: 'text-[#4F6B6B]',
    accent: 'text-[#3D6666]',
    border: 'border-[#C4D7D6]',
    dateWrap: 'border-[#BCD1D0] text-[#284545]',
  },
  cinnamon: {
    card: 'bg-[#FDFBF9] border-[#E0CEBF]',
    textMain: 'text-[#40281B]',
    textMuted: 'text-[#755340]',
    accent: 'text-[#7A4B33]',
    border: 'border-[#D7C0AD]',
    dateWrap: 'border-[#CFB59F] text-[#4E3121]',
  },
};

export default function BotanicalHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
  const preset = getGreetingPreset(data.salam_pembuka);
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
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card overflow-hidden relative`}>
        <BotanicalWatercolorHeader colorVariant={colorVariant} className="-mt-3 sm:-mt-5 -mb-6 sm:-mb-10" />

        <div className="px-6 sm:px-10 md:px-14 pb-12 sm:pb-16 text-center relative z-10 flex flex-col items-center">
          <Reveal direction="down">
            <p className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.38em] ${c.accent} mb-4`}>
              {preset.kicker}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1
              className={`font-serif ${c.textMain} tracking-tight break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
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
            <div className={`mt-6 pt-3.5 pb-3.5 px-6 border-y ${c.dateWrap} text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]`}>
              {formatDate(data.tanggal_akad)}
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.28}>
            <div className={`mt-8 w-60 sm:w-72 aspect-[3/4] rounded-t-full rounded-b-[1.75rem] p-2.5 border ${c.border} bg-white/80 shadow-md overflow-hidden`}>
              <div className="w-full h-full rounded-t-full rounded-b-[1.25rem] overflow-hidden">
                {noPhoto ? (
                  <NoPhotoCoverVisual theme="botanical" colorVariant={colorVariant} initials={initials} />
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
                <BotanicalDivider colorVariant={colorVariant} />
                <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${c.accent}`}>
                  {resolveQuoteHeading(data)}
                </p>
                <blockquote className={`text-xs sm:text-sm ${c.textMuted} italic font-serif leading-relaxed whitespace-pre-line`}>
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
