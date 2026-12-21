'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import {
  BotanicalCornerFrame,
  BotanicalDivider,
  getGalleryContainerClass,
  getGalleryItemLayout,
} from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { bg: 'bg-[#F4F6F1]', textMain: 'text-[#253629]', accent: 'text-[#5B7B5E]', border: 'border-[#CEDBC6]' },
  terracotta: { bg: 'bg-[#FAF3EE]', textMain: 'text-[#4A261A]', accent: 'text-[#B55939]', border: 'border-[#E6C7B5]' },
  blush: { bg: 'bg-[#FAF4F5]', textMain: 'text-[#4A2934]', accent: 'text-[#B35D76]', border: 'border-[#E8CCD4]' },
  olive: { bg: 'bg-[#F5F5EE]', textMain: 'text-[#31361F]', accent: 'text-[#6F7B38]', border: 'border-[#D1D5BA]' },
};

export default function BotanicalGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const hasPhotos = tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && videoUrl;

  if (!data || (!hasPhotos && !hasVideo)) return null;

  const c = PALETTES[colorVariant] || PALETTES.sage;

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
    <section id="gallery" className={`relative py-20 sm:py-24 px-5 sm:px-6 ${c.bg} texture-paper overflow-hidden`}>
      <BotanicalCornerFrame colorVariant={colorVariant} variant="section" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-14">
          <Reveal direction="down">
            <span className={`text-[11px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-3`}>
              Momen Bahagia
            </span>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif ${c.textMain}`}>Galeri Foto</h2>
            <BotanicalDivider colorVariant={colorVariant} />
          </Reveal>
        </div>

        {hasVideo && videoId && (
          <Reveal direction="up">
            <div className={`w-full max-w-3xl mx-auto mb-12 p-3 bg-white rounded-3xl border ${c.border} shadow-md`}>
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black">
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
                <div className={`w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-md ${c.border}`}>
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
