'use client';
import { BotanicalCornerFrame, BotanicalDivider } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: {
    bg: 'bg-[#F4F6F1]',
    card: 'bg-[#FAFBF8]/95 border-[#D8E2D2]',
    textMain: 'text-[#253629]',
    textMuted: 'text-[#5A6E5E]',
    accent: 'text-[#5B7B5E]',
    btn: 'bg-[#2E4632] hover:bg-[#3F5E44] text-white',
    ornament: 'text-[#7A987D]',
  },
  terracotta: {
    bg: 'bg-[#FAF3EE]',
    card: 'bg-[#FFFDFB]/95 border-[#E9D1C3]',
    textMain: 'text-[#4A261A]',
    textMuted: 'text-[#7E5445]',
    accent: 'text-[#B55939]',
    btn: 'bg-[#8F4026] hover:bg-[#A64E31] text-white',
    ornament: 'text-[#C67D63]',
  },
  blush: {
    bg: 'bg-[#FAF4F5]',
    card: 'bg-white/95 border-[#EAD5DA]',
    textMain: 'text-[#4A2934]',
    textMuted: 'text-[#825966]',
    accent: 'text-[#B35D76]',
    btn: 'bg-[#7E3F53] hover:bg-[#944D64] text-white',
    ornament: 'text-[#C98599]',
  },
  olive: {
    bg: 'bg-[#F5F5EE]',
    card: 'bg-[#FCFCF8]/95 border-[#D7DAC3]',
    textMain: 'text-[#31361F]',
    textMuted: 'text-[#666C4D]',
    accent: 'text-[#6F7B38]',
    btn: 'bg-[#4B5326] hover:bg-[#5E6831] text-white',
    ornament: 'text-[#8D965D]',
  },
};

export default function BotanicalCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
  const isSpecificGuest = tamu !== 'Tamu Undangan';

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-[1400ms] ease-in-out texture-paper ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${c.bg}`}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={imgSampul}
          alt="Cover"
          className="w-full h-full object-cover opacity-20"
        />
        <div className={`absolute inset-0 ${c.bg} opacity-80 texture-paper`}></div>
      </div>

      <BotanicalCornerFrame colorVariant={colorVariant} variant="section" />

      <div className="relative z-10 w-full max-w-md px-5 sm:px-6 text-center">
        <div className={`relative rounded-[2.25rem] sm:rounded-[2.5rem] border ${c.card} p-8 sm:p-10 md:p-12 shadow-xl backdrop-blur-md`}>
          {/* Botanical Leaf SVG */}
          <svg
            className={`w-12 h-12 mx-auto mb-5 ${c.ornament}`}
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M32 54V16" strokeLinecap="round" />
            <path d="M32 42C20 40 14 31 15 21C25 22 31 30 32 42Z" />
            <path d="M32 32C44 30 50 21 49 11C39 12 33 20 32 32Z" />
          </svg>

          <p className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.textMuted} mb-5`}>
            The Wedding Celebration
          </p>

          <h1 className={`text-4xl md:text-5xl font-serif ${c.textMain} leading-tight mb-6`}>
            {data.nama_wanita}
            <span className={`block text-2xl italic font-light my-1 ${c.accent}`}>&amp;</span>
            {data.nama_pria}
          </h1>

          <BotanicalDivider colorVariant={colorVariant} />

          <p className={`text-[10px] uppercase tracking-[0.25em] ${c.textMuted} mb-2`}>
            Kepada Yth.
          </p>
          <p className={`text-xl font-serif font-bold ${c.textMain} mb-2 capitalize`}>{tamu}</p>
          <p className={`text-[11px] italic ${c.textMuted} mb-8`}>
            {isSpecificGuest
              ? 'Mohon maaf apabila terdapat kesalahan penulisan nama atau gelar'
              : 'Kami mengundang Anda untuk merayakan hari bahagia kami'}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full py-4 px-8 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95 ${c.btn}`}
          >
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
