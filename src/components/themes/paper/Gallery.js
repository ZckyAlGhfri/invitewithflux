'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getPaperPalette } from './palette';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function PaperGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const p = getPaperPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className={`relative w-full ${p.canvas} py-16 sm:py-24`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className={`pb-8 border-b ${p.rule} mb-10 flex flex-wrap items-end justify-between gap-4`}>
            <div>
              <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>
                04 · Arsip Visual
              </p>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-[-0.02em]">
                Galeri Foto
              </h2>
            </div>
            <span className={`text-[10px] uppercase tracking-[0.24em] tabular-nums ${p.muted}`}>
              {sortedGalleries.length} Bingkai
            </span>
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full mb-10">
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="light"
              frameClass="w-full overflow-hidden"
            />
          </div>
        )}

        {hasPhotos && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-8">
            {sortedGalleries.map((item, idx) => (
              <Reveal
                key={item.id || idx}
                delay={idx * 0.04}
                direction="up"
                className={idx === 0 && sortedGalleries.length >= 3 ? 'col-span-2 sm:col-span-2' : ''}
              >
                <figure className="w-full">
                  <div
                    className={`w-full overflow-hidden ${
                      idx === 0 && sortedGalleries.length >= 3 ? 'aspect-[16/10]' : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={item.image_url}
                      alt={`Dokumentasi ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      draggable="false"
                    />
                  </div>
                  <figcaption className={`mt-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] border-t pt-2 ${p.rule} ${p.muted}`}>
                    <span>Fig. {String(idx + 1).padStart(2, '0')}</span>
                    <span>{data.nama_wanita} &amp; {data.nama_pria}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
