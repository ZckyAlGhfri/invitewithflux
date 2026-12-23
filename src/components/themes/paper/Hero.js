'use client';
import Reveal from '@/components/Reveal';
import { getPaperPalette } from './palette';
import { getGreetingPreset } from '@/lib/tierConfig';

export default function PaperHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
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
      <div className={`max-w-3xl mx-auto border p-2 ${p.rule} ${p.sheet}`}>
        <div className={`border ${p.sheet} px-6 sm:px-12 py-12 sm:py-16 text-center`}>
          <Reveal direction="down" delay={0.1}>
            <div className={`flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.34em] mb-8 ${p.accent}`}>
              <span className={`w-8 h-px ${p.line}`} />
              <span>{preset.kicker}</span>
              <span className={`w-8 h-px ${p.line}`} />
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.16}>
            <h2 className="text-4xl sm:text-6xl font-serif font-normal tracking-tight leading-[1.06] mb-3">
              {data.nama_wanita}{' '}
              <span className={`font-serif italic font-light ${p.accent}`}>&amp;</span>{' '}
              {data.nama_pria}
            </h2>
          </Reveal>

          {formattedDate && (
            <Reveal direction="up" delay={0.22}>
              <p className={`text-xs uppercase tracking-[0.26em] mb-9 ${p.muted}`}>
                {formattedDate}
              </p>
            </Reveal>
          )}

          <Reveal direction="up" delay={0.28}>
            <div className={`w-full max-w-md mx-auto aspect-[4/3] border p-1.5 mb-9 ${p.rule}`}>
              <img
                src={imgSampul}
                alt={`${data.nama_wanita} & ${data.nama_pria}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                draggable="false"
              />
            </div>
          </Reveal>

          {data.quotes && (
            <Reveal direction="up" delay={0.34}>
              <div className={`max-w-md mx-auto border-t border-b py-6 ${p.rule}`}>
                <p className={`text-sm font-serif italic leading-relaxed whitespace-pre-line ${p.muted}`}>
                  &ldquo;{data.quotes}&rdquo;
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
