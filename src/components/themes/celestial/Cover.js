'use client';
import { getCelestialPalette } from './palette';
import { CelestialWatercolorHeader, CelestialPearlDivider } from '@/components/ThemeOrnaments';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function CelestialCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getCelestialPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-4 py-6 ${c.shell} texture-paper transition-opacity duration-[1200ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className={`relative w-full max-w-md rounded-[2.25rem] border ${c.card} stationery-card overflow-hidden flex flex-col items-center text-center`}>
        <CelestialWatercolorHeader colorVariant={colorVariant} className="-mb-10 opacity-95" />

        <div className="relative z-10 w-full px-6 sm:px-8 pb-8 pt-1 flex flex-col items-center">
          <div className={`w-36 h-44 sm:w-40 sm:h-48 p-1.5 rounded-t-full rounded-b-2xl border ${c.archBorder} mb-5 bg-white/70`}>
            <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
              {noPhoto ? (
                <NoPhotoCoverVisual theme="celestial" colorVariant={colorVariant} initials={initials} />
              ) : (
                <img
                  src={imgSampul}
                  alt="Sampul Undangan"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  draggable="false"
                />
              )}
            </div>
          </div>

          <p className={`text-[10px] font-bold uppercase tracking-[0.34em] mb-2 ${c.accent}`}>
            {preset.kicker}
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif italic leading-[1.08] mb-1">
            {data.nama_wanita} <span className={`font-light not-italic ${c.accentSoft}`}>&amp;</span> {data.nama_pria}
          </h1>
          <CelestialPearlDivider colorVariant={colorVariant} className="my-3.5" />

          <div className={`w-full rounded-2xl border px-5 py-4 mb-6 ${c.inner}`}>
            <p className={`text-[9px] uppercase tracking-[0.24em] mb-1.5 ${c.muted}`}>
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="text-xl sm:text-2xl font-serif font-medium capitalize leading-snug">
              {tamu}
            </p>
            <p className={`text-[10px] italic mt-1.5 ${c.muted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Kami menantikan kehadiran dan doa restu Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full sm:w-auto px-9 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-[0.24em] transition-transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer ${c.btn}`}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
              <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
            </svg>
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
