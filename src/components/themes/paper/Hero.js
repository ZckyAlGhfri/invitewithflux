'use client';
import Reveal from '@/components/Reveal';
import { getPaperPalette } from './palette';
import { getGreetingPreset, getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function PaperHero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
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
    <section id="hero" className={`relative w-full ${p.canvas} pt-14 sm:pt-16 pb-16 sm:pb-24`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {/* Horizontal Ruled Masthead Bar */}
        <Reveal direction="down" delay={0.06}>
          <div className={`flex flex-wrap items-center justify-between gap-2 pb-4 border-b ${p.rule} text-[10px] uppercase tracking-[0.26em] ${p.muted}`}>
            <span className={p.accent}>{preset.kicker}</span>
            {formattedDate && <span className="tabular-nums">{formattedDate}</span>}
          </div>
        </Reveal>

        {/* Asymmetric Broadsheet Headline */}
        <div className="py-10 sm:py-14 grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-6">
          <Reveal direction="up" delay={0.12}>
            <h1
              className={`font-serif font-normal tracking-[-0.03em] text-left break-words ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
            >
              <span className="block">{data.nama_wanita}</span>
              <span
                className={`block font-serif italic font-light ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${p.accent}`}
              >
                &amp;
              </span>
              <span className="block">{data.nama_pria}</span>
            </h1>
          </Reveal>

          <Reveal direction="fade" delay={0.2}>
            <div className="text-left md:text-right max-w-[200px]">
              <p className={`text-[10px] uppercase tracking-[0.24em] mb-1.5 ${p.accent}`}>Lokasi Utama</p>
              <p className={`text-xs leading-relaxed ${p.muted}`}>
                {data.tempat_akad || data.tempat_resepsi || 'Undangan Pernikahan'}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Sharp Edge Editorial Photo or Portrait Monogram */}
        <Reveal direction="up" delay={0.22}>
          {noPhoto ? (
            <div className={`w-64 sm:w-72 mx-auto aspect-[4/5] border ${p.rule} overflow-hidden`}>
              <NoPhotoCoverVisual theme="paper" colorVariant={colorVariant} initials={initials} />
            </div>
          ) : (
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
              <img
                src={imgSampul}
                alt={`${data.nama_wanita} & ${data.nama_pria}`}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                draggable="false"
              />
            </div>
          )}
        </Reveal>

        {/* Editorial Caption & Quote Split */}
        {data.quotes && (
          <Reveal direction="up" delay={0.28}>
            <div className={`mt-8 pt-6 border-t ${p.rule} grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-3 sm:gap-8 items-start`}>
              <span className={`text-[10px] font-medium uppercase tracking-[0.24em] ${p.accent}`}>
                {resolveQuoteHeading(data)}
              </span>
              <p className={`text-base sm:text-xl font-serif font-normal leading-relaxed max-w-2xl whitespace-pre-line ${p.ink}`}>
                &ldquo;{data.quotes}&rdquo;
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
