'use client';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest } from '@/components/ThemeOrnaments';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function VelvetCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const v = getVelvetPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-4 py-6 ${v.shell} texture-obsidian transition-opacity duration-[1100ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {!noPhoto && (
        <img
          src={imgSampul}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          draggable="false"
        />
      )}
      <div className={`absolute inset-0 bg-gradient-to-b ${v.glow} pointer-events-none`} />

      <div className={`relative z-10 w-full max-w-md border p-2 ${v.borderStrong} bg-black/25 backdrop-blur-md rounded-t-[10rem] rounded-b-2xl`}>
        <div className={`border ${v.border} px-6 sm:px-8 pt-10 pb-8 text-center rounded-t-[9.5rem] rounded-b-xl ${v.card}`}>
          <div className={`w-32 h-40 sm:w-36 sm:h-44 mx-auto mb-5 p-1.5 rounded-t-full rounded-b-xl border ${v.borderStrong}`}>
            <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
              {noPhoto ? (
                <NoPhotoCoverVisual theme="velvet" colorVariant={colorVariant} initials={initials} />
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

          <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${v.brass}`}>
            {preset.kicker}
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif italic leading-[1.08] mb-1">
            {data.nama_wanita}{' '}
            <span className={`font-light not-italic ${v.brassSoft}`}>&amp;</span>{' '}
            {data.nama_pria}
          </h1>

          <VelvetArchCrest colorVariant={colorVariant} className="my-3.5" />

          <div className={`border ${v.border} rounded-xl px-5 py-4 mb-6 ${v.inner}`}>
            <p className={`text-[9px] uppercase tracking-[0.26em] mb-1.5 ${v.muted}`}>
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="text-xl sm:text-2xl font-serif font-medium capitalize leading-snug">
              {tamu}
            </p>
            <p className={`text-[10px] italic mt-1.5 ${v.muted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami menyambut kehadiran Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full sm:w-auto px-9 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-[0.24em] transition-transform active:scale-95 flex items-center justify-center gap-2.5 mx-auto cursor-pointer ${v.btn}`}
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
