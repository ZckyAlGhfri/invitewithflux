'use client';
import Reveal from '@/components/Reveal';
import { getCoastalPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';

export default function CoastalHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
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
    <section id="hero" className="relative px-4 sm:px-6 pt-6 sm:pt-10 pb-10 sm:pb-14">
      <div className={`max-w-3xl mx-auto rounded-t-[10rem] sm:rounded-t-[14rem] rounded-b-[2rem] border shadow-sm px-6 sm:px-12 pt-14 sm:pt-16 pb-12 sm:pb-16 text-center ${c.card}`}>
        <Reveal direction="down" delay={0.08}>
          <p className={`text-[10px] font-semibold uppercase tracking-[0.36em] mb-6 ${c.accent}`}>
            {preset.kicker}
          </p>
        </Reveal>

        <Reveal direction="up" delay={0.16}>
          <div className={`w-56 h-72 sm:w-64 sm:h-80 mx-auto mb-8 p-2 rounded-t-full rounded-b-2xl border ${c.soft}`}>
            <img
              src={imgSampul}
              alt={`${data.nama_wanita} & ${data.nama_pria}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-t-full rounded-b-xl"
              draggable="false"
            />
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.24}>
          <h2 className="text-4xl sm:text-6xl font-serif italic leading-[1.08] mb-3">
            {data.nama_wanita}{' '}
            <span className={`not-italic font-light mx-1 ${c.accent}`}>&amp;</span>{' '}
            {data.nama_pria}
          </h2>
        </Reveal>

        {formattedDate && (
          <Reveal direction="up" delay={0.3}>
            <p className={`text-xs sm:text-sm font-medium uppercase tracking-[0.22em] ${c.accent}`}>
              {formattedDate}
            </p>
          </Reveal>
        )}

        <svg viewBox="0 0 120 14" className="w-28 h-3.5 mx-auto my-6" fill="none" aria-hidden="true">
          <path
            d="M2 7c12-6 24-6 36 0s24 6 36 0 24-6 44 0"
            stroke={c.wave}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="60" cy="7" r="2" fill={c.wave} opacity="0.85" />
        </svg>

        {data.quotes && (
          <Reveal direction="up" delay={0.36}>
            <p className={`text-sm font-serif italic leading-relaxed max-w-md mx-auto whitespace-pre-line ${c.muted}`}>
              &ldquo;{data.quotes}&rdquo;
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
