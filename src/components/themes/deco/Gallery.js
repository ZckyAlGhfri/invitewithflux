'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getDecoPalette, OCTAGON_CLIP } from './palette';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function DecoGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const d = getDecoPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className={`relative w-full ${d.marble} py-20 sm:py-28`}>
      <div className="pointer-events-none absolute inset-y-0 left-3 sm:left-6 w-px opacity-40" style={{ backgroundColor: d.stroke }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-3 sm:right-6 w-px opacity-40" style={{ backgroundColor: d.stroke }} aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-12">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.42em] mb-2 ${d.accent}`}>
              Dokumentasi
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">Galeri Atelier</h2>
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-12 p-[2px]" style={{ backgroundColor: d.stroke, clipPath: OCTAGON_CLIP }}>
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="light"
              frameClass="w-full overflow-hidden"
            />
          </div>
        )}

        {hasPhotos && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {sortedGalleries.map((item, idx) => (
              <Reveal key={item.id || idx} delay={idx * 0.05} direction="up">
                <div
                  className="p-[2px] aspect-[4/5] w-full shadow-md"
                  style={{ backgroundColor: d.stroke, clipPath: OCTAGON_CLIP }}
                >
                  <img
                    src={item.image_url}
                    alt={`Galeri ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    style={{ clipPath: OCTAGON_CLIP }}
                    draggable="false"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
