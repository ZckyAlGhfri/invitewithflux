'use client';
import { getCoastalPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function CoastalCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col overflow-hidden ${c.deepBand} transition-opacity duration-[1100ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-bleed atmospheric background photo or No-Photo soft wash */}
      {!noPhoto && (
        <img
          src={imgSampul}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
          draggable="false"
        />
      )}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: noPhoto
            ? `radial-gradient(circle at 50% 35%, rgba(255,255,255,0.12) 0%, ${c.deepHex} 74%)`
            : `linear-gradient(180deg, ${c.deepHex}66 0%, ${c.deepHex}22 38%, ${c.deepHex}DD 76%, ${c.deepHex} 100%)`,
        }}
      />

      {/* Organic Horizon Wave Overlay at Bottom */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-24 sm:h-32 pointer-events-none opacity-25"
        aria-hidden="true"
      >
        <path d="M0,45 C320,120 640,0 960,65 C1200,115 1340,75 1440,40 L1440,120 L0,120 Z" fill="#FFFFFF" />
      </svg>

      {/* Top Centered Sunburst Coordinates */}
      <div className="relative z-10 pt-10 text-center px-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.42em] text-white/90">
          {preset.kicker}
        </p>
      </div>

      {noPhoto && (
        <div className="relative z-10 my-auto px-6 flex justify-center">
          <div className="w-40 h-52 sm:w-44 sm:h-56 rounded-t-full overflow-hidden border border-white/25 shadow-2xl">
            <NoPhotoCoverVisual theme="coastal" colorVariant={colorVariant} initials={initials} />
          </div>
        </div>
      )}

      {/* Bottom Open Shoreline Content */}
      <div className={`relative z-10 ${noPhoto ? '' : 'mt-auto'} pb-12 sm:pb-16 px-6 text-center max-w-lg mx-auto w-full`}>
        <h1 className="text-5xl sm:text-6xl font-serif italic text-white leading-[1.06] mb-3 drop-shadow-sm">
          {data.nama_wanita}
          <span className="not-italic font-light text-3xl sm:text-4xl mx-2.5 text-white/80">&amp;</span>
          {data.nama_pria}
        </h1>

        <div className="my-6 pt-5 border-t border-white/25">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/75 mb-1.5">
            Kepada Yth.
          </p>
          <p className="text-xl sm:text-2xl font-serif text-white capitalize leading-snug">{tamu}</p>
          <p className="text-[11px] italic text-white/75 mt-1.5">
            {isSpecificGuest
              ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
              : 'Merupakan kebahagiaan kami menyambut kehadiran Anda'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className={`w-full sm:w-auto px-10 py-3.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.26em] transition-transform active:scale-95 cursor-pointer shadow-lg ${c.deepBtn}`}
        >
          Buka Undangan
        </button>
      </div>
    </div>
  );
}
