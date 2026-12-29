'use client';
import { BotanicalWatercolorCrest, BotanicalWatercolorCorners, BotanicalDivider } from '@/components/ThemeOrnaments';
import { isCoverNoPhoto } from '@/components/NoPhotoVisuals';

const PALETTES = {
  sage: { bg: 'bg-[#E9EFE5]', card: 'bg-[#FCFDFB] border-[#D7E2D1]', textMain: 'text-[#243628]', textMuted: 'text-[#556B59]', accent: 'text-[#4F6E52]', btn: 'bg-[#2E4632] hover:bg-[#3F5E44] text-white' },
  terracotta: { bg: 'bg-[#F2E5DC]', card: 'bg-[#FFFCFA] border-[#EBD1C1]', textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#A85032]', btn: 'bg-[#8F4026] hover:bg-[#A64E31] text-white' },
  blush: { bg: 'bg-[#F3E6EA]', card: 'bg-[#FFFCFD] border-[#EDD5DC]', textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#A05069]', btn: 'bg-[#7E3F53] hover:bg-[#944D64] text-white' },
  olive: { bg: 'bg-[#ECEEE2]', card: 'bg-[#FDFDF9] border-[#DCE0C7]', textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#5E6831]', btn: 'bg-[#4B5326] hover:bg-[#5E6831] text-white' },
  eucalyptus: { bg: 'bg-[#E6EEED]', card: 'bg-[#FAFCFC] border-[#CFE0DF]', textMain: 'text-[#213636]', textMuted: 'text-[#4F6B6B]', accent: 'text-[#3D6666]', btn: 'bg-[#2E5252] hover:bg-[#3B6868] text-white' },
  cinnamon: { bg: 'bg-[#F0E6DE]', card: 'bg-[#FDFBF9] border-[#E0CEBF]', textMain: 'text-[#40281B]', textMuted: 'text-[#755340]', accent: 'text-[#7A4B33]', btn: 'bg-[#633B27] hover:bg-[#7A4B33] text-white' },
};

export default function BotanicalCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-[1100ms] ease-out texture-paper ${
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
            className="w-full h-full object-cover opacity-15"
          />
          <div className={`absolute inset-0 ${c.bg} opacity-80 texture-paper`} />
        </div>
      )}

      <div className="relative z-10 w-full max-w-md px-4 sm:px-6 text-center">
        <div className={`relative rounded-[2.25rem] border ${c.card} stationery-card overflow-hidden`}>
          <div className="px-7 sm:px-10 pt-9 sm:pt-11 pb-2 relative z-10">
            <BotanicalWatercolorCrest colorVariant={colorVariant} className="mb-3" />

            <p className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.textMuted} mb-4`}>
              The Wedding Celebration
            </p>

            <h1 className={`text-4xl sm:text-5xl font-serif ${c.textMain} leading-tight mb-4`}>
              {data.nama_wanita}
              <span className={`block text-2xl italic font-light my-1 ${c.accent}`}>&amp;</span>
              {data.nama_pria}
            </h1>

            <BotanicalDivider colorVariant={colorVariant} />

            <p className={`text-[10px] uppercase tracking-[0.25em] ${c.textMuted} mt-4 mb-1.5`}>
              Kepada Yth.
            </p>
            <p className={`text-xl font-serif font-semibold ${c.textMain} mb-1.5 capitalize`}>{tamu}</p>
            <p className={`text-[11px] italic ${c.textMuted} mb-6`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila terdapat kesalahan penulisan nama atau gelar'
                : 'Kami mengundang Anda untuk merayakan hari bahagia kami'}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className={`w-full py-3.5 px-8 rounded-full text-xs font-bold uppercase tracking-[0.22em] transition-all shadow-md active:scale-95 ${c.btn}`}
            >
              Buka Undangan
            </button>
          </div>
          <BotanicalWatercolorCorners colorVariant={colorVariant} className="-mt-4 -mb-1" />
        </div>
      </div>
    </div>
  );
}
