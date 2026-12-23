'use client';
import { getDecoPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';

function DecoCrest({ stroke, className = '' }) {
  return (
    <svg viewBox="0 0 140 24" className={`w-32 h-6 mx-auto ${className}`} fill="none" aria-hidden="true">
      <path d="M4 12h44M92 12h44" stroke={stroke} strokeWidth="1" opacity="0.55" />
      <path d="M56 12L70 2l14 10-14 10-14-10z" stroke={stroke} strokeWidth="1.2" />
      <path d="M63 12L70 7l7 5-7 5-7-5z" fill={stroke} opacity="0.85" />
      <path d="M44 8l6 4-6 4M96 8l-6 4 6 4" stroke={stroke} strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

export default function DecoCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-4 py-6 ${d.shell} transition-opacity duration-[1200ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src={imgSampul}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
        draggable="false"
      />

      <div className={`relative z-10 w-full max-w-md border p-2 ${d.borderStrong} ${d.card} shadow-2xl`}>
        <div className={`relative border ${d.border} px-6 sm:px-9 py-9 text-center`}>
          {/* Stepped geometric corners */}
          <span className={`absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 ${d.borderStrong}`} />
          <span className={`absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 ${d.borderStrong}`} />
          <span className={`absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 ${d.borderStrong}`} />
          <span className={`absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 ${d.borderStrong}`} />

          <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-4 ${d.brass}`}>
            {preset.kicker}
          </p>

          <div className={`w-40 h-48 mx-auto mb-5 p-1.5 border ${d.borderStrong}`}>
            <img
              src={imgSampul}
              alt="Sampul Undangan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              draggable="false"
            />
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif tracking-wide leading-[1.08] mb-1">
            {data.nama_wanita}{' '}
            <span className={`font-light italic ${d.brassSoft}`}>&amp;</span>{' '}
            {data.nama_pria}
          </h1>

          <DecoCrest stroke={d.stroke} className="my-4" />

          <div className={`border ${d.border} px-5 py-4 mb-6 ${d.inner}`}>
            <p className={`text-[9px] uppercase tracking-[0.28em] mb-1.5 ${d.muted}`}>
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="text-xl font-serif font-medium capitalize leading-snug">{tamu}</p>
            <p className={`text-[10px] italic mt-1.5 ${d.muted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full sm:w-auto px-10 py-3.5 text-[11px] font-bold uppercase tracking-[0.26em] transition-transform active:scale-95 cursor-pointer ${d.btn}`}
          >
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
