'use client';
import { getPaperPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';

export default function PaperCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-4 py-6 ${p.canvas} ${p.ink} transition-opacity duration-[1100ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className={`relative z-10 w-full max-w-md border p-2 ${p.rule} ${p.sheet} shadow-sm`}>
        <div className={`border ${p.sheet} px-6 sm:px-9 py-10 text-center`}>
          <p className={`text-[10px] font-medium uppercase tracking-[0.34em] mb-6 ${p.accent}`}>
            {preset.kicker}
          </p>

          <div className={`w-full aspect-[4/3] mx-auto mb-7 border p-1 ${p.rule} overflow-hidden`}>
            <img
              src={imgSampul}
              alt={`${data.nama_wanita} & ${data.nama_pria}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              draggable="false"
            />
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight leading-[1.08] mb-2">
            {data.nama_wanita}
            <span className={`block text-2xl font-serif italic my-1 ${p.accent}`}>&amp;</span>
            {data.nama_pria}
          </h1>

          <div className={`w-12 h-px mx-auto my-6 ${p.line}`} />

          <div className={`border-t border-b py-4 mb-7 ${p.rule}`}>
            <p className={`text-[10px] uppercase tracking-[0.26em] mb-1.5 ${p.muted}`}>
              Kepada Yth.
            </p>
            <p className="text-xl font-serif capitalize leading-snug">{tamu}</p>
            <p className={`text-[11px] italic mt-1.5 ${p.muted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full sm:w-auto px-10 py-3.5 text-[11px] font-semibold uppercase tracking-[0.26em] transition-colors cursor-pointer ${p.btn}`}
          >
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
