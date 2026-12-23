'use client';
import { getCoastalPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';

function CoastalWaveDivider({ stroke, className = '' }) {
  return (
    <svg
      viewBox="0 0 120 14"
      className={`w-28 h-3.5 mx-auto ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 7c12-6 24-6 36 0s24 6 36 0 24-6 44 0"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="60" cy="7" r="2" fill={stroke} opacity="0.85" />
    </svg>
  );
}

export default function CoastalCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-4 py-6 ${c.canvas} ${c.ink} transition-opacity duration-[1150ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src={imgSampul}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-15 scale-105"
        draggable="false"
      />

      <div className={`relative z-10 w-full max-w-md rounded-t-[10rem] rounded-b-3xl border shadow-xl p-7 sm:p-9 text-center backdrop-blur-sm ${c.card}`}>
        <div className={`w-36 h-44 mx-auto mb-5 rounded-t-full rounded-b-2xl overflow-hidden border p-1 ${c.soft}`}>
          <img
            src={imgSampul}
            alt="Sampul Undangan"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-t-full rounded-b-xl"
            draggable="false"
          />
        </div>

        <p className={`text-[10px] font-semibold uppercase tracking-[0.34em] mb-2 ${c.accent}`}>
          {preset.kicker}
        </p>
        <h1 className="text-4xl sm:text-5xl font-serif italic leading-[1.1] mb-1">
          {data.nama_wanita} <span className={`not-italic font-light ${c.accent}`}>&amp;</span> {data.nama_pria}
        </h1>

        <CoastalWaveDivider stroke={c.wave} className="my-4" />

        <div className={`rounded-2xl border px-5 py-4 mb-6 ${c.soft}`}>
          <p className={`text-[10px] uppercase tracking-[0.24em] mb-1 ${c.muted}`}>
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="text-xl font-serif font-medium capitalize leading-snug">{tamu}</p>
          <p className={`text-[11px] italic mt-1 ${c.muted}`}>
            {isSpecificGuest
              ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
              : 'Merupakan kebahagiaan kami menyambut kehadiran Anda'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className={`w-full sm:w-auto px-9 py-3.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.22em] transition-transform active:scale-95 cursor-pointer ${c.btn}`}
        >
          Buka Undangan
        </button>
      </div>
    </div>
  );
}
