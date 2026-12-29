'use client';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider } from '@/components/ThemeOrnaments';
import { isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function Cover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const c = getClassicPalette(colorVariant);
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-[1100ms] ease-out texture-linen ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${c.canvas}`}
    >
      {!noPhoto && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={imgSampul}
            alt="Cover"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-15 grayscale-[35%]"
          />
          <div className={`absolute inset-0 ${c.canvas} opacity-80 texture-linen`} />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 w-full max-w-md">
        <div className={`relative w-full border ${c.card} p-2.5 stationery-card`}>
          <div className={`relative border ${c.frame} px-7 sm:px-9 py-12 sm:py-14 flex flex-col items-center`}>
            <ClassicCornerTicks borderClass={c.tick} />
            <p className={`${c.accent} tracking-[0.36em] text-[10px] font-bold uppercase mb-5`}>
              The Wedding Of
            </p>

            <h1 className={`text-4xl sm:text-5xl font-serif ${c.main} mb-4 leading-tight`}>
              {data.nama_wanita}
              <span className={`block text-2xl sm:text-3xl italic ${c.accent} font-light my-1`}>
                &amp;
              </span>
              {data.nama_pria}
            </h1>

            <ClassicOrnamentDivider colorClass={c.accent} />

            <p className={`${c.muted} text-[10px] mt-3 mb-2 uppercase tracking-[0.28em]`}>
              Kepada Yth.
            </p>
            <p className={`text-xl sm:text-2xl font-serif ${c.main} font-semibold mb-2 capitalize`}>
              {tamu}
            </p>
            <p className={`text-[11px] ${c.muted} italic mb-8 max-w-xs leading-relaxed`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila terdapat kesalahan penulisan nama atau gelar'
                : 'Kami menantikan kehadiran dan doa restu Anda'}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className={`w-full py-3.5 px-8 ${c.btn} font-semibold uppercase tracking-[0.25em] text-[10px] transition-all active:scale-95 shadow-md`}
            >
              Buka Undangan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}