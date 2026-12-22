'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';

const PALETTES = {
  teak: { bg: 'bg-[#1D1510]', textMain: 'text-[#F8EFE2]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/40' },
  'ivory-gold': { bg: 'bg-[#F8F3EA]', textMain: 'text-[#2D2216]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/40' },
  'indigo-batik': { bg: 'bg-[#101829]', textMain: 'text-[#F3F4F8]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/40' },
  maroon: { bg: 'bg-[#2A1014]', textMain: 'text-[#FAF2EB]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/40' },
  'emerald-keraton': { bg: 'bg-[#10201A]', textMain: 'text-[#F3F2EA]', accent: 'text-[#DFBD78]', border: 'border-[#D8B268]/40' },
};

export default function HeritageGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const hasPhotos = tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && videoUrl;

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = PALETTES[colorVariant] || PALETTES.teak;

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
    <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <Reveal direction="down">
            <span className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} block mb-3`}>
              Dokumentasi
            </span>
            <h2 className={`text-4xl md:text-5xl font-serif ${c.textMain}`}>Galeri Mempelai</h2>
          </Reveal>
        </div>

        {hasVideo && videoId && (
          <Reveal direction="up">
            <div className={`w-full max-w-3xl mx-auto mb-12 p-2 border ${c.border}`}>
              <div className="relative w-full aspect-video bg-black overflow-hidden">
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
                <div className={`w-full h-full p-1.5 border ${c.border}`}>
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
