'use client';
import Reveal from '@/components/Reveal';
import { getDecoPalette, OCTAGON_CLIP } from './palette';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function DecoHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const formattedDate = data.tanggal_akad
    ? new Date(data.tanggal_akad).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <section id="hero" className={`relative w-full ${d.marble} overflow-hidden pt-16 sm:pt-20 pb-20 sm:pb-24`}>
      {/* Continuous flanking vertical pinstripes */}
      <div className="pointer-events-none absolute inset-y-0 left-3 sm:left-6 w-px opacity-40" style={{ backgroundColor: d.stroke }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-3 sm:right-6 w-px opacity-40" style={{ backgroundColor: d.stroke }} aria-hidden="true" />

      {/* Architectural Sunburst Fan rising from bottom center */}
      <svg
        viewBox="0 0 1200 480"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] max-w-none h-[440px] opacity-[0.14]"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 17 }).map((_, idx) => {
          const angle = (-80 + idx * 10) * (Math.PI / 180);
          const x = 600 + Math.sin(angle) * 760;
          const y = 480 - Math.cos(angle) * 760;
          return <line key={idx} x1="600" y1="480" x2={x} y2={y} stroke={d.stroke} strokeWidth="1.2" />;
        })}
        <circle cx="600" cy="480" r="220" stroke={d.stroke} strokeWidth="1.3" />
        <circle cx="600" cy="480" r="340" stroke={d.stroke} strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 text-center">
        <Reveal direction="down" delay={0.08}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-10 sm:w-16 h-px" style={{ backgroundColor: d.stroke }} />
            <p className={`text-[10px] font-bold uppercase tracking-[0.42em] ${d.accent}`}>
              {preset.kicker}
            </p>
            <span className="w-10 sm:w-16 h-px" style={{ backgroundColor: d.stroke }} />
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.14}>
          <h1
            className={`font-serif tracking-[0.02em] mb-4 break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
          >
            <span className="block">{data.nama_wanita}</span>
            <span
              className={`block font-serif italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${d.accent}`}
            >
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h1>
        </Reveal>

        {formattedDate && (
          <Reveal direction="up" delay={0.2}>
            <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] mb-10 ${d.accent}`}>
              {formattedDate}
            </p>
          </Reveal>
        )}

        {/* Stepped Double-Octagonal Architectural Portrait */}
        <Reveal direction="up" delay={0.24}>
          <div
            className="w-full max-w-md mx-auto p-[3px] shadow-xl mb-10"
            style={{ backgroundColor: d.stroke, clipPath: OCTAGON_CLIP }}
          >
            <div className={`${d.marble} p-2`} style={{ clipPath: OCTAGON_CLIP }}>
              <div className="aspect-[4/5] w-full overflow-hidden" style={{ clipPath: OCTAGON_CLIP }}>
                {noPhoto ? (
                  <NoPhotoCoverVisual theme="deco" colorVariant={colorVariant} initials={initials} />
                ) : (
                  <img
                    src={imgSampul}
                    alt={`${data.nama_wanita} & ${data.nama_pria}`}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    draggable="false"
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {data.quotes && (
          <Reveal direction="up" delay={0.3}>
            <div className="max-w-lg mx-auto">
              <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${d.accent}`}>
                {resolveQuoteHeading(data)}
              </p>
              <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${d.muted}`}>
                &ldquo;{data.quotes}&rdquo;
              </p>
            </div>
          </Reveal>
        )}
      </div>

      {/* Stepped Chevron Art Deco Horizon Border into Lacquer Couple Band */}
      <div
        className="w-full h-4 absolute bottom-0 left-0"
        style={{
          backgroundImage: `linear-gradient(135deg, ${d.stroke} 25%, transparent 25%), linear-gradient(225deg, ${d.stroke} 25%, transparent 25%)`,
          backgroundSize: '32px 16px',
          opacity: 0.55,
        }}
        aria-hidden="true"
      />
    </section>
  );
}
