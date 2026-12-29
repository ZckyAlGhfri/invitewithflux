'use client';
import { getModernPalette } from './palette';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function Cover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const c = getModernPalette(colorVariant);
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col ${noPhoto ? 'justify-center' : 'justify-end'} overflow-hidden transition-opacity duration-[1100ms] ease-out bg-[#100F0D] ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {noPhoto ? (
        <div className="relative z-10 w-40 h-52 sm:w-44 sm:h-56 mx-auto mb-2 border border-white/15 overflow-hidden">
          <NoPhotoCoverVisual theme="modern" colorVariant={colorVariant} initials={initials} />
        </div>
      ) : (
        <>
          <img
            src={imgSampul}
            alt={`${data.nama_wanita} & ${data.nama_pria}`}
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#100F0D] via-[#100F0D]/45 to-[#100F0D]/55" />
        </>
      )}

      <div className="relative z-10 w-full max-w-md mx-auto px-7 pt-6 pb-12 sm:pb-16 text-center flex flex-col items-center">
        <div className={`w-10 h-px ${c.rule} mb-5`} />
        <p className={`text-[10px] uppercase tracking-[0.42em] ${c.accent} mb-4`}>
          The Wedding Issue
        </p>

        <h1 className="text-5xl sm:text-6xl font-serif text-[#F5F0E6] leading-[1.08] tracking-tight mb-6">
          {data.nama_wanita}
          <span className={`block italic font-light text-2xl sm:text-3xl my-1.5 ${c.accent}`}>
            &amp;
          </span>
          {data.nama_pria}
        </h1>

        <p className="text-[10px] uppercase tracking-[0.3em] text-[#F5F0E6]/60 mb-1.5">
          Kepada Yth.
        </p>
        <p className="text-xl font-serif italic text-[#F5F0E6] mb-1.5 capitalize">{tamu}</p>
        <p className="text-[11px] text-[#F5F0E6]/55 mb-8 max-w-xs leading-relaxed">
          {isSpecificGuest
            ? 'Mohon maaf bila ada kesalahan penulisan nama atau gelar'
            : 'Dengan hormat kami mengundang Anda merayakan hari bahagia kami'}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className={`w-full py-4 px-8 text-[10px] font-semibold uppercase tracking-[0.32em] transition-colors ${c.btn}`}
        >
          Buka Undangan
        </button>
      </div>
    </div>
  );
}