'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from './palette';
import {
  ClassicCornerTicks,
  ClassicOrnamentDivider,
  getGalleryContainerClass,
  getGalleryItemLayout,
} from '@/components/ThemeOrnaments';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function Gallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;

  const c = getClassicPalette(colorVariant);
  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  const total = sortedGalleries.length;

  return (
    <section id="gallery" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
        <div className={`relative border ${c.frame} px-5 sm:px-10 py-12 sm:py-16`}>
          <ClassicCornerTicks borderClass={c.tick} />
          <div className="text-center mb-10 sm:mb-12">
            <Reveal direction="down">
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] ${c.accent} mb-2`}>
                Momen Bahagia
              </p>
              <h2 className={`text-3xl sm:text-4xl font-serif ${c.main}`}>Galeri Foto</h2>
              <ClassicOrnamentDivider colorClass={c.accent} />
            </Reveal>
          </div>

          {hasVideo && (
            <div className="w-full mb-8">
              <VideoEmbed
                url={videoUrl}
                coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
                variant="light"
                frameClass={`w-full p-2 bg-white border ${c.frame}`}
              />
            </div>
          )}

          {hasPhotos && (
            <div className={getGalleryContainerClass(total)}>
              {sortedGalleries.map((item, idx) => (
                <Reveal key={item.id || idx} delay={idx * 0.06} direction="up" className={getGalleryItemLayout(idx, total)}>
                  <div className={`w-full h-full p-1 bg-white border ${c.frame} overflow-hidden`}>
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
      </div>
    </section>
  );
}