'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { BotanicalCornerFrame, BotanicalDivider } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: {
    bg: 'bg-[#F4F6F1]',
    textMain: 'text-[#253629]',
    textMuted: 'text-[#5A6E5E]',
    accent: 'text-[#5B7B5E]',
    border: 'border-[#CEDBC6]',
    badgeBg: 'bg-white/80 border-[#CEDBC6]',
  },
  terracotta: {
    bg: 'bg-[#FAF3EE]',
    textMain: 'text-[#4A261A]',
    textMuted: 'text-[#7E5445]',
    accent: 'text-[#B55939]',
    border: 'border-[#E6C7B5]',
    badgeBg: 'bg-white/80 border-[#E6C7B5]',
  },
  blush: {
    bg: 'bg-[#FAF4F5]',
    textMain: 'text-[#4A2934]',
    textMuted: 'text-[#825966]',
    accent: 'text-[#B35D76]',
    border: 'border-[#E8CCD4]',
    badgeBg: 'bg-white/80 border-[#E8CCD4]',
  },
  olive: {
    bg: 'bg-[#F5F5EE]',
    textMain: 'text-[#31361F]',
    textMuted: 'text-[#666C4D]',
    accent: 'text-[#6F7B38]',
    border: 'border-[#D1D5BA]',
    badgeBg: 'bg-white/80 border-[#D1D5BA]',
  },
};

export default function BotanicalHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
  const preset = getGreetingPreset(data.salam_pembuka);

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
      className={`relative min-h-screen w-full flex flex-col items-center justify-center ${c.bg} texture-paper py-20 sm:py-24 px-5 sm:px-6 overflow-hidden`}
    >
      <BotanicalCornerFrame colorVariant={colorVariant} variant="hero" />
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        <div className="lg:col-span-6 text-center lg:text-left space-y-6">
          <Reveal direction="down">
            <p className={`text-[11px] font-bold uppercase tracking-[0.35em] ${c.accent}`}>
              {preset.kicker}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <h1 className={`text-5xl sm:text-6xl md:text-7xl font-serif ${c.textMain} leading-[1.08]`}>
              {data.nama_wanita}
              <span className={`block italic font-light text-3xl md:text-4xl my-2 ${c.accent}`}>
                &amp; {data.nama_pria}
              </span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.25}>
            <div className={`inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl border ${c.badgeBg} text-xs sm:text-sm font-semibold ${c.textMain} backdrop-blur-sm shadow-sm`}>
              {formatDate(data.tanggal_akad)}
            </div>
            <div className="lg:hidden mt-3">
              <BotanicalDivider colorVariant={colorVariant} />
            </div>
          </Reveal>

          {data.quotes && (
            <Reveal delay={0.35}>
              <blockquote className={`pt-4 border-t ${c.border} text-sm ${c.textMuted} italic font-serif leading-relaxed whitespace-pre-line max-w-lg mx-auto lg:mx-0`}>
                &ldquo;{data.quotes}&rdquo;
              </blockquote>
            </Reveal>
          )}
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <Reveal direction="up" delay={0.2}>
            <div className={`w-72 sm:w-80 md:w-96 aspect-[3/4] rounded-t-full rounded-b-[2rem] p-3 border ${c.border} bg-white shadow-xl`}>
              <img
                src={imgSampul}
                alt={`${data.nama_wanita} & ${data.nama_pria}`}
                className="w-full h-full object-cover rounded-t-full rounded-b-[1.5rem]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
