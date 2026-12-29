'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest, getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function VelvetGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const v = getVelvetPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-2 ${v.brass}`}>
              Potret Abadi
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic">Galeri Kami</h2>
            <VelvetArchCrest colorVariant={colorVariant} className="mt-4" />
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-10">
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="dark"
              frameClass={`w-full p-2 rounded-2xl border ${v.borderStrong} ${v.card}`}
            />
          </div>
        )}

        {hasPhotos && (
          <div className={getGalleryContainerClass(sortedGalleries.length)}>
            {sortedGalleries.map((item, idx) => (
              <Reveal
                key={item.id || idx}
                delay={idx * 0.05}
                direction="up"
                className={getGalleryItemLayout(idx, sortedGalleries.length)}
              >
                <div className={`w-full h-full p-1 rounded-xl border ${v.border} overflow-hidden stationery-card-dark ${v.card}`}>
                  <img
                    src={item.image_url}
                    alt={`Gallery ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-lg"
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
