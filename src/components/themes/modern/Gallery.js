'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getModernPalette } from './palette';
import { getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';

export default function Gallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const hasPhotos = tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && videoUrl;

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = getModernPalette(colorVariant);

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

        {hasVideo && videoId && (
          <Reveal direction="up">
            <div className="w-full max-w-3xl mx-auto mb-10 p-1.5 border border-white/15">
              <div className="relative w-full aspect-video bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                  title="Pre-Wedding Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </Reveal>
        )}

        {hasPhotos && (
          <div className={getGalleryContainerClass(total)}>
            {sortedGalleries.map((item, idx) => (
              <Reveal key={item.id || idx} delay={idx * 0.06} direction="up" className={getGalleryItemLayout(idx, total)}>
                <div className="w-full h-full overflow-hidden border border-white/10">
                  <img
                    src={item.image_url}
                    alt={`Galeri ${idx + 1}`}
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