'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCelestialPalette } from './palette';
import { CelestialPearlDivider, getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';

export default function CelestialGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const hasPhotos = tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && videoUrl;

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = getCelestialPalette(colorVariant);

  const getYouTubeID = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };
  const videoId = getYouTubeID(videoUrl);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-5 sm:px-10 py-12 sm:py-16`}>
        <Reveal direction="up">
          <div className="text-center mb-10">
            <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
              Momen Abadi
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif italic">Galeri Kami</h2>
            <CelestialPearlDivider colorVariant={colorVariant} className="mt-4" />
          </div>
        </Reveal>

        {hasVideo && videoId && (
          <Reveal direction="up">
            <div className={`w-full mb-8 p-2 rounded-2xl border ${c.inner}`}>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                  title="Pre-Wedding Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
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
                <div className={`w-full h-full p-1 rounded-2xl border ${c.inner} overflow-hidden`}>
                  <img
                    src={item.image_url}
                    alt={`Gallery ${idx + 1}`}
                    className="w-full h-full object-cover rounded-xl"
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
