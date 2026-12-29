'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getModernPalette } from './palette';
import { getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function Gallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = getModernPalette(colorVariant);
  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];
  const total = sortedGalleries.length;

  return (
    <section id="gallery" className="py-20 sm:py-28 px-5 sm:px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="down">
          <div className="text-center mb-12 sm:mb-14">
            <p className={`text-[10px] uppercase tracking-[0.42em] ${c.accent} mb-3`}>
              Editorial Moments
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">Galeri Foto</h2>
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-10">
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="dark"
              frameClass="w-full p-1.5 border border-white/15"
            />
          </div>
        )}

        {hasPhotos && (
          <div className={getGalleryContainerClass(total)}>
            {sortedGalleries.map((item, idx) => (
              <Reveal key={item.id || idx} delay={idx * 0.06} direction="up" className={getGalleryItemLayout(idx, total)}>
                <div className="w-full h-full overflow-hidden border border-white/10">
                  <img
                    src={item.image_url}
                    alt={`Galeri ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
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