'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import {
  BotanicalWatercolorFooterSwag,
  CelestialWatercolorFooter,
  VelvetArchCrest,
  ClassicCornerTicks,
  LuxuryGoldHairline,
} from '@/components/ThemeOrnaments';
import { getClassicPalette } from '@/components/themes/classic/palette';
import { getCelestialPalette } from '@/components/themes/celestial/palette';
import { getVelvetPalette } from '@/components/themes/velvet/palette';

const BOT_CARD = {
  sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', label: 'text-[#4F6E52]', body: 'text-[#556B59]', divider: 'bg-[#CEDBC6]', couple: 'text-[#243628]', muted: 'text-[#556B59]' },
  terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', label: 'text-[#A85032]', body: 'text-[#7E5445]', divider: 'bg-[#E6C7B5]', couple: 'text-[#4A261A]', muted: 'text-[#7E5445]' },
  blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', label: 'text-[#A05069]', body: 'text-[#825966]', divider: 'bg-[#E8CCD4]', couple: 'text-[#4A2934]', muted: 'text-[#825966]' },
  olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', label: 'text-[#5E6831]', body: 'text-[#666C4D]', divider: 'bg-[#D1D5BA]', couple: 'text-[#31361F]', muted: 'text-[#666C4D]' },
  eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', label: 'text-[#3D6666]', body: 'text-[#4F6B6B]', divider: 'bg-[#C4D7D6]', couple: 'text-[#213636]', muted: 'text-[#4F6B6B]' },
  cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', label: 'text-[#7A4B33]', body: 'text-[#755340]', divider: 'bg-[#D7C0AD]', couple: 'text-[#40281B]', muted: 'text-[#755340]' },
};

const HERITAGE_STYLES = {
  teak: { label: 'text-[#D6A65A]', body: 'text-[#CBBBA6]', divider: 'bg-[#C89B54]/60', couple: 'text-[#F8EFE2]', muted: 'text-[#CBBBA6]/80', card: 'border-[#C89B54]/35 bg-[#231A14]/65' },
  'ivory-gold': { label: 'text-[#B2832A]', body: 'text-[#6D5B47]', divider: 'bg-[#C59B43]/60', couple: 'text-[#2D2216]', muted: 'text-[#6D5B47]/80', card: 'border-[#C59B43]/45 bg-[#FFFDF8]/75' },
  'indigo-batik': { label: 'text-[#E1B66B]', body: 'text-[#B0BED4]', divider: 'bg-[#D3A85E]/60', couple: 'text-[#F3F4F8]', muted: 'text-[#B0BED4]/80', card: 'border-[#D3A85E]/35 bg-[#151F34]/65' },
  maroon: { label: 'text-[#E3B56C]', body: 'text-[#D8BFC2]', divider: 'bg-[#D4A359]/60', couple: 'text-[#FAF2EB]', muted: 'text-[#D8BFC2]/80', card: 'border-[#D4A359]/35 bg-[#331419]/65' },
  'emerald-keraton': { label: 'text-[#DFBD78]', body: 'text-[#BCC9C1]', divider: 'bg-[#D8B268]/60', couple: 'text-[#F3F2EA]', muted: 'text-[#BCC9C1]/80', card: 'border-[#D8B268]/35 bg-[#172E25]/65' },
};

const MODERN_ACCENTS = {
  slate: 'text-[#C8D1DC]',
  indigo: 'text-[#B5C0F0]',
  rose: 'text-[#E5B5C0]',
  teal: 'text-[#A6D3CB]',
  amber: 'text-[#E2C289]',
  ivory: 'text-[#EFE8DB]',
  burgundy: 'text-[#D28A96]',
};

const LUXURY_STYLES = {
  gold: { label: 'text-amber-300', via: 'via-amber-300/60', border: 'border-amber-300/20' },
  silver: { label: 'text-slate-200', via: 'via-slate-300/60', border: 'border-slate-300/20' },
  'rose-gold': { label: 'text-rose-300', via: 'via-rose-300/60', border: 'border-rose-300/20' },
  champagne: { label: 'text-[#E5CFA8]', via: 'via-[#E5CFA8]/65', border: 'border-[#E5CFA8]/22' },
  'emerald-noir': { label: 'text-emerald-300', via: 'via-emerald-300/60', border: 'border-emerald-300/20' },
};

export default function ClosingSection({ data, theme = 'luxury', colorVariant = 'gold' }) {
  if (!data) return null;

  const preset = getGreetingPreset(data.salam_pembuka);
  const message =
    data.closing_text && String(data.closing_text).trim()
      ? String(data.closing_text).trim()
      : preset.closingDefault;

  // Botanical floating card with unique bottom floral wreath swag
  if (theme === 'botanical') {
    const b = BOT_CARD[colorVariant] || BOT_CARD.sage;
    return (
      <section className="relative px-3.5 sm:px-6 pt-3 pb-4">
        <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${b.card} stationery-card overflow-hidden text-center`}>
          <div className="px-6 sm:px-10 pt-12 sm:pt-16 pb-4">
            <Reveal direction="up">
              <p className={`text-[10px] font-bold uppercase tracking-[0.35em] mb-4 ${b.label}`}>
                Terima Kasih
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line max-w-md mx-auto ${b.body}`}>
                {message}
              </p>
              <div className={`w-10 h-px mx-auto my-7 ${b.divider}`} />
              <p className={`text-[10px] uppercase tracking-[0.25em] mb-1.5 ${b.muted}`}>
                Kami yang berbahagia,
              </p>
              <p className={`text-3xl sm:text-4xl font-serif italic ${b.couple}`}>
                {data.nama_wanita} &amp; {data.nama_pria}
              </p>
            </Reveal>
          </div>
          <BotanicalWatercolorFooterSwag colorVariant={colorVariant} className="-mt-2 -mb-2" />
        </div>
      </section>
    );
  }

  // Classic double-ruled ivory letterpress card
  if (theme === 'classic') {
    const c = getClassicPalette(colorVariant);
    return (
      <section className="relative px-3.5 sm:px-6 pt-3 pb-4">
        <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
          <div className={`relative border ${c.frame} px-6 sm:px-10 py-12 sm:py-16 text-center`}>
            <ClassicCornerTicks borderClass={c.tick} />
            <Reveal direction="up">
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-4 ${c.accent}`}>
                Terima Kasih
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line max-w-md mx-auto ${c.muted}`}>
                {message}
              </p>
              <div className={`w-10 h-px mx-auto my-7 ${c.line}`} />
              <p className={`text-[10px] uppercase tracking-[0.25em] mb-1.5 ${c.muted}`}>
                Kami yang berbahagia,
              </p>
              <p className={`text-3xl sm:text-4xl font-serif italic ${c.main}`}>
                {data.nama_wanita} &amp; {data.nama_pria}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  // Heritage seamless transparent canvas with subtle framed card
  if (theme === 'heritage') {
    const h = HERITAGE_STYLES[colorVariant] || HERITAGE_STYLES.teak;
    return (
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent text-center">
        <div className={`max-w-xl mx-auto border ${h.card} backdrop-blur-[2px] px-7 sm:px-10 py-12 sm:py-14`}>
          <Reveal direction="up">
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-4 ${h.label}`}>
              Terima Kasih
            </p>
            <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${h.body}`}>
              {message}
            </p>
            <div className={`w-12 h-px mx-auto my-7 ${h.divider}`} />
            <p className={`text-[10px] uppercase tracking-[0.25em] mb-1.5 ${h.muted}`}>
              Kami yang berbahagia,
            </p>
            <p className={`text-3xl sm:text-4xl font-serif italic ${h.couple}`}>
              {data.nama_wanita} &amp; {data.nama_pria}
            </p>
          </Reveal>
        </div>
      </section>
    );
  }

  // Modern Editorial Vogue
  if (theme === 'modern') {
    const accent = MODERN_ACCENTS[colorVariant] || MODERN_ACCENTS.amber;
    return (
      <section className="py-20 sm:py-24 px-6 bg-transparent text-center">
        <div className="max-w-xl mx-auto border-t border-white/15 pt-14">
          <Reveal direction="up">
            <p className={`text-[10px] uppercase tracking-[0.42em] mb-4 ${accent}`}>
              Terima Kasih
            </p>
            <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line text-[#F5F0E6]/70">
              {message}
            </p>
            <div className="w-10 h-px bg-white/25 mx-auto my-8" />
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#F5F0E6]/50 mb-2">
              Kami yang berbahagia,
            </p>
            <p className="text-3xl sm:text-4xl font-serif italic text-[#F5F0E6]">
              {data.nama_wanita} &amp; {data.nama_pria}
            </p>
          </Reveal>
        </div>
      </section>
    );
  }

  // Celestial Pearl floating card with bottom watercolor wash
  if (theme === 'celestial') {
    const cel = getCelestialPalette(colorVariant);
    return (
      <section className="relative px-3.5 sm:px-6 pt-3 pb-4">
        <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${cel.card} stationery-card overflow-hidden text-center`}>
          <div className="px-6 sm:px-10 pt-12 sm:pt-16 pb-2">
            <Reveal direction="up">
              <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-4 ${cel.accent}`}>
                Terima Kasih
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line max-w-md mx-auto ${cel.muted}`}>
                {message}
              </p>
              <div className={`w-10 h-px mx-auto my-7 ${cel.divider}`} />
              <p className={`text-[10px] uppercase tracking-[0.25em] mb-1.5 ${cel.muted}`}>
                Kami yang berbahagia,
              </p>
              <p className="text-3xl sm:text-4xl font-serif italic">
                {data.nama_wanita} &amp; {data.nama_pria}
              </p>
            </Reveal>
          </div>
          <CelestialWatercolorFooter colorVariant={colorVariant} className="-mt-6 sm:-mt-10 -mb-2" />
        </div>
      </section>
    );
  }

  // Velvet Noir haute-couture arch card
  if (theme === 'velvet') {
    const v = getVelvetPalette(colorVariant);
    return (
      <section className="relative px-4 sm:px-6 py-12 sm:py-16 bg-transparent text-center">
        <div className={`max-w-xl mx-auto border p-2 ${v.border} rounded-t-[4rem] rounded-b-2xl stationery-card-dark`}>
          <div className={`border ${v.border} ${v.card} rounded-t-[3.6rem] rounded-b-xl px-7 sm:px-10 py-12 sm:py-14`}>
            <Reveal direction="up">
              <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-4 ${v.brass}`}>
                Terima Kasih
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${v.muted}`}>
                {message}
              </p>
              <VelvetArchCrest colorVariant={colorVariant} className="my-6" />
              <p className={`text-[10px] uppercase tracking-[0.26em] mb-2 ${v.muted}`}>
                Kami yang berbahagia,
              </p>
              <p className="text-3xl sm:text-4xl font-serif italic">
                {data.nama_wanita} &amp; {data.nama_pria}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  // Luxury Unified Dark Obsidian
  const lx = LUXURY_STYLES[colorVariant] || LUXURY_STYLES.gold;
  return (
    <section className="py-20 sm:py-24 px-5 sm:px-6 bg-transparent text-center">
      <div className={`max-w-xl mx-auto bg-white/[0.03] backdrop-blur-sm border ${lx.border} rounded-[2rem] px-7 sm:px-10 py-14 stationery-card-dark`}>
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-4 ${lx.label}`}>
            Terima Kasih
          </p>
          <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line text-[#C8C2B8]/80">
            {message}
          </p>
          <LuxuryGoldHairline colorClass={lx.via} />
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8C2B8]/55 mb-2">
            Kami yang berbahagia,
          </p>
          <p className="text-3xl sm:text-4xl font-serif italic text-[#F5F0E6]">
            {data.nama_wanita} &amp; {data.nama_pria}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
