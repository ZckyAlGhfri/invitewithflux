'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getLuxuryPalette } from './palette';
import { LuxuryGoldHairline, getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function Gallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = getLuxuryPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className="py-20 sm:py-28 px-5 sm:px-6 bg-transparent overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <Reveal direction="down">
            <span className={`text-[10px] font-bold tracking-[0.4em] uppercase ${c.accent} mb-3 block`}>
              Momen Abadi
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">Galeri Kami</h2>
            <LuxuryGoldHairline colorClass={c.via} />
          </Reveal>
        </div>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-10">
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="dark"
              frameClass={`w-full p-2 rounded-[1.75rem] border ${c.border} bg-white/[0.03]`}
            />
          </div>
        )}

        {hasPhotos && (
          <div className={getGalleryContainerClass(sortedGalleries.length)}>
            {sortedGalleries.map((item, idx) => (
              <Reveal
                key={item.id || idx}
                delay={idx * 0.06}
                direction="up"
                className={getGalleryItemLayout(idx, sortedGalleries.length)}
              >
                <div className={`w-full h-full rounded-2xl overflow-hidden border ${c.border} stationery-card-dark`}>
                  <img
                    src={item.image_url}
                    alt={`Gallery ${idx + 1}`}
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