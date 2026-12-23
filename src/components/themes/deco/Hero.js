'use client';
import Reveal from '@/components/Reveal';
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

export default function DecoHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);

  const formattedDate = data.tanggal_akad
    ? new Date(data.tanggal_akad).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <section id="hero" className="relative px-4 sm:px-6 pt-8 sm:pt-12 pb-10 sm:pb-14">
      <div className={`relative max-w-3xl mx-auto border p-2 ${d.borderStrong} ${d.card}`}>
        <div className={`relative border ${d.border} px-6 sm:px-12 py-12 sm:py-16 text-center`}>
          <span className={`absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 ${d.borderStrong}`} />
          <span className={`absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 ${d.borderStrong}`} />
          <span className={`absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 ${d.borderStrong}`} />
          <span className={`absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 ${d.borderStrong}`} />

          <Reveal direction="down" delay={0.08}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.42em] mb-7 ${d.brass}`}>
              {preset.kicker}
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.16}>
            <div className={`w-60 h-72 sm:w-72 sm:h-80 mx-auto mb-8 p-2 border ${d.borderStrong}`}>
              <img
                src={imgSampul}
                alt={`${data.nama_wanita} & ${data.nama_pria}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                draggable="false"
              />
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.24}>
            <h2 className="text-4xl sm:text-6xl font-serif tracking-wide leading-[1.08] mb-3">
              {data.nama_wanita}{' '}
              <span className={`italic font-light mx-1 ${d.brassSoft}`}>&amp;</span>{' '}
              {data.nama_pria}
            </h2>
          </Reveal>

          {formattedDate && (
            <Reveal direction="up" delay={0.3}>
              <p className={`text-xs sm:text-sm font-medium uppercase tracking-[0.26em] ${d.brass}`}>
                {formattedDate}
              </p>
            </Reveal>
          )}

          <DecoCrest stroke={d.stroke} className="my-6" />

          {data.quotes && (
            <Reveal direction="up" delay={0.36}>
              <p className={`text-xs sm:text-sm font-serif italic leading-relaxed max-w-md mx-auto whitespace-pre-line ${d.muted}`}>
                &ldquo;{data.quotes}&rdquo;
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
