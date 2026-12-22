'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import {
  BotanicalDivider,
  getGalleryContainerClass,
  getGalleryItemLayout,
} from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', textMain: 'text-[#243628]', accent: 'text-[#4F6E52]', border: 'border-[#CEDBC6]' },
  terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', textMain: 'text-[#4A261A]', accent: 'text-[#A85032]', border: 'border-[#E6C7B5]' },
  blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', textMain: 'text-[#4A2934]', accent: 'text-[#A05069]', border: 'border-[#E8CCD4]' },
  olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', textMain: 'text-[#31361F]', accent: 'text-[#5E6831]', border: 'border-[#D1D5BA]' },
  eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', textMain: 'text-[#213636]', accent: 'text-[#3D6666]', border: 'border-[#C4D7D6]' },
  cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', textMain: 'text-[#40281B]', accent: 'text-[#7A4B33]', border: 'border-[#D7C0AD]' },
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
    <section id="gallery" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-5 sm:px-10 py-12 sm:py-16`}>
        <div className="text-center mb-10 sm:mb-12">
          <Reveal direction="down">
            <span className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-2`}>
              Momen Bahagia
            </span>
            <h2 className={`text-3xl sm:text-4xl font-serif ${c.textMain}`}>Galeri Foto</h2>
            <BotanicalDivider colorVariant={colorVariant} />
          </Reveal>
        </div>

        {hasVideo && videoId && (
          <Reveal direction="up">
            <div className={`w-full mb-8 p-2 bg-white rounded-2xl border ${c.border} shadow-sm`}>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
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
                <div className={`w-full h-full rounded-2xl overflow-hidden border-[3px] border-white shadow-sm ${c.border}`}>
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
