'use client';
import { getPaperPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function PaperCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const shortDate = data.tanggal_akad
    ? new Date(data.tanggal_akad).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col overflow-hidden ${p.canvas} ${p.ink} transition-opacity duration-[950ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top Split Full-Bleed Editorial Photo or Monogram Crest */}
      <div className="relative w-full h-[48vh] min-h-[250px] shrink-0 overflow-hidden flex items-center justify-center">
        {noPhoto ? (
          <>
            <div className={`w-full h-full ${p.band} flex items-center justify-center pt-6`}>
              <div className={`w-36 sm:w-44 aspect-[4/5] border ${p.rule} overflow-hidden shadow-sm`}>
                <NoPhotoCoverVisual theme="paper" colorVariant={colorVariant} initials={initials} />
              </div>
            </div>
            <div className={`absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.28em] ${p.muted}`}>
              <span>Edisi Pernikahan</span>
              {shortDate && <span className="tabular-nums">{shortDate}</span>}
            </div>
          </>
        ) : (
          <>
            <img
              src={imgSampul}
              alt={`${data.nama_wanita} & ${data.nama_pria}`}
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              draggable="false"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.28em] text-white/95">
              <span>Edisi Pernikahan</span>
              {shortDate && <span className="tabular-nums">{shortDate}</span>}
            </div>
          </>
        )}
      </div>

      {/* Bottom Swiss Broadsheet Typography Sheet — No Boxed Card */}
      <div className={`flex-1 flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8 max-w-2xl w-full mx-auto border-t-2 ${p.rule}`}>
        <div>
          <div className={`flex items-center justify-between text-[10px] uppercase tracking-[0.26em] pb-3 border-b ${p.rule} ${p.accent}`}>
            <span>{preset.kicker}</span>
            <span className="tabular-nums">No. 01</span>
          </div>

          <h1 className="mt-5 text-[2.5rem] sm:text-6xl font-serif font-normal tracking-[-0.025em] leading-[0.98] text-left">
            {data.nama_wanita}
            <span className={`font-serif italic font-light ml-2 ${p.accent}`}>&amp;</span>
            <br />
            {data.nama_pria}
          </h1>
        </div>

        <div className={`pt-5 mt-4 border-t ${p.rule} flex flex-col sm:flex-row sm:items-end justify-between gap-4`}>
          <div className="text-left min-w-0">
            <p className={`text-[10px] uppercase tracking-[0.22em] mb-1 ${p.muted}`}>
              Kepada Yth.
            </p>
            <p className="text-lg sm:text-xl font-serif capitalize leading-snug truncate">{tamu}</p>
            <p className={`text-[11px] mt-1 ${p.muted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`shrink-0 w-full sm:w-auto px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors cursor-pointer whitespace-nowrap ${p.btn}`}
          >
            Buka Undangan →
          </button>
        </div>
      </div>
    </div>
  );
}
