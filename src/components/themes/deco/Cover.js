'use client';
import { getDecoPalette, OCTAGON_CLIP, OCTAGON_CLIP_SM } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function DecoCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const isSpecificGuest = tamu !== 'Tamu Undangan';
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-5 py-6 ${d.marble} transition-opacity duration-[1050ms] ease-out ${
        isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-Viewport Art Deco Sunburst Fan SVG */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.13]"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 19 }).map((_, idx) => {
          const angle = (-90 + idx * 10) * (Math.PI / 180);
          const x = 500 + Math.sin(angle) * 900;
          const y = 700 - Math.cos(angle) * 900;
          return <line key={idx} x1="500" y1="700" x2={x} y2={y} stroke={d.stroke} strokeWidth="1.2" />;
        })}
        <circle cx="500" cy="700" r="240" stroke={d.stroke} strokeWidth="1.4" />
        <circle cx="500" cy="700" r="360" stroke={d.stroke} strokeWidth="1" />
        <circle cx="500" cy="700" r="490" stroke={d.stroke} strokeWidth="0.8" />
      </svg>

      {/* Architectural flanking pinstripes */}
      <div className="pointer-events-none absolute inset-y-4 left-3 sm:left-6 w-px opacity-45" style={{ backgroundColor: d.stroke }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-4 right-3 sm:right-6 w-px opacity-45" style={{ backgroundColor: d.stroke }} aria-hidden="true" />

      {/* Chamfered Octagonal Jewel Poster Card on Sunlit Marble */}
      <div
        className={`relative z-10 w-full max-w-sm p-[3px] shadow-2xl`}
        style={{ backgroundColor: d.stroke, clipPath: OCTAGON_CLIP }}
      >
        <div
          className={`${d.lacquer} px-6 sm:px-9 py-9 sm:py-11 text-center`}
          style={{ clipPath: OCTAGON_CLIP }}
        >
          <p className={`text-[10px] font-semibold uppercase tracking-[0.42em] mb-5 ${d.lacquerAccent}`}>
            {preset.kicker}
          </p>

          {/* Octagonal Portrait Cutout */}
          <div
            className="w-40 h-48 mx-auto mb-6 p-[2px]"
            style={{ backgroundColor: d.strokeLight, clipPath: OCTAGON_CLIP }}
          >
            <div className="w-full h-full overflow-hidden" style={{ clipPath: OCTAGON_CLIP }}>
              {noPhoto ? (
                <NoPhotoCoverVisual theme="deco" colorVariant={colorVariant} initials={initials} />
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

          <h1 className="text-4xl sm:text-5xl font-serif tracking-wide leading-[1.06] mb-1">
            {data.nama_wanita}
            <span className={`block text-2xl font-serif italic my-1 ${d.lacquerAccent}`}>&amp;</span>
            {data.nama_pria}
          </h1>

          <div className={`my-6 py-4 border-y ${d.lacquerBorder}`}>
            <p className={`text-[10px] uppercase tracking-[0.28em] mb-1.5 ${d.lacquerMuted}`}>
              Kepada Yth.
            </p>
            <p className="text-xl font-serif capitalize leading-snug">{tamu}</p>
            <p className={`text-[11px] italic mt-1.5 ${d.lacquerMuted}`}>
              {isSpecificGuest
                ? 'Mohon maaf apabila ada kesalahan penulisan nama atau gelar'
                : 'Merupakan kehormatan bagi kami atas kehadiran Anda'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`w-full py-3.5 text-[11px] font-bold uppercase tracking-[0.28em] transition-colors cursor-pointer ${d.lacquerBtn}`}
            style={{ clipPath: OCTAGON_CLIP_SM }}
          >
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
