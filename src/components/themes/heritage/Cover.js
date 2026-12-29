'use client';
import { isCoverNoPhoto } from '@/components/NoPhotoVisuals';

const PALETTES = {
  teak: {
    bg: 'bg-[#1D1510]',
    card: 'bg-[#281E17] border-[#C89B54]/40',
    textMain: 'text-[#F8EFE2]',
    textMuted: 'text-[#CBBBA6]',
    accent: 'text-[#D6A65A]',
    btn: 'bg-[#C89B54] hover:bg-[#D9AC65] text-[#1D1510]',
  },
  'ivory-gold': {
    bg: 'bg-[#F8F3EA]',
    card: 'bg-[#FFFDF9] border-[#C59B43]/50',
    textMain: 'text-[#2D2216]',
    textMuted: 'text-[#6D5B47]',
    accent: 'text-[#B2832A]',
    btn: 'bg-[#2D2216] hover:bg-[#463624] text-[#F8F3EA]',
  },
  'indigo-batik': {
    bg: 'bg-[#101829]',
    card: 'bg-[#18233A] border-[#D3A85E]/40',
    textMain: 'text-[#F3F4F8]',
    textMuted: 'text-[#B0BED4]',
    accent: 'text-[#E1B66B]',
    btn: 'bg-[#E1B66B] hover:bg-[#ECC57F] text-[#101829]',
  },
  maroon: {
    bg: 'bg-[#2A1014]',
    card: 'bg-[#39171C] border-[#D4A359]/40',
    textMain: 'text-[#FAF2EB]',
    textMuted: 'text-[#D8BFC2]',
    accent: 'text-[#E3B56C]',
    btn: 'bg-[#E3B56C] hover:bg-[#F0C682] text-[#2A1014]',
  },
  'emerald-keraton': {
    bg: 'bg-[#10201A]',
    card: 'bg-[#172E25] border-[#D8B268]/40',
    textMain: 'text-[#F3F2EA]',
    textMuted: 'text-[#BCC9C1]',
    accent: 'text-[#DFBD78]',
    btn: 'bg-[#DFBD78] hover:bg-[#ECD094] text-[#10201A]',
  },
};

export default function HeritageCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.teak;
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-[1200ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${c.bg}`}
    >
      {!noPhoto && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={imgSampul}
            alt="Cover"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-20"
          />
          <div className={`absolute inset-0 ${c.bg} opacity-80`}></div>
        </div>
      )}

      <div className="relative z-10 w-full max-w-md px-6 text-center">
        <div className={`relative border ${c.card} p-2 shadow-2xl`}>
          <div className={`border ${c.card} p-9 md:p-11`}>
            {/* Sacred Architectural Crest SVG */}
            <svg
              className={`w-12 h-8 mx-auto mb-5 ${c.accent}`}
              viewBox="0 0 64 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M4 34 L32 6 L60 34" />
              <path d="M16 34 L32 18 L48 34" />
              <circle cx="32" cy="27" r="3" fill="currentColor" />
            </svg>

            <p className={`text-[10px] font-bold uppercase tracking-[0.4em] ${c.accent} mb-5`}>
              Pawiwahan · Undangan Resmi
            </p>

            <h1 className={`text-4xl md:text-5xl font-serif ${c.textMain} leading-tight mb-6`}>
              {data.nama_wanita}
              <span className={`block text-2xl italic font-light my-1.5 ${c.accent}`}>&amp;</span>
              {data.nama_pria}
            </h1>

            <div className="w-20 h-px bg-current opacity-20 mx-auto my-6"></div>

            <p className={`text-[10px] uppercase tracking-[0.25em] ${c.textMuted} mb-2`}>
              Kepada Yth.
            </p>
            <p className={`text-xl font-serif font-bold ${c.textMain} mb-2 capitalize`}>{tamu}</p>
            <p className={`text-[11px] italic ${c.textMuted} mb-8`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila terdapat kekeliruan penulisan nama atau gelar'
                : 'Merupakan suatu kehormatan apabila Anda berkenan hadir'}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className={`w-full py-4 px-8 text-xs font-bold uppercase tracking-[0.25em] transition-all shadow-lg active:scale-95 ${c.btn}`}
            >
              Buka Undangan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
