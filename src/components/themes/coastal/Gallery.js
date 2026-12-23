'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCoastalPalette } from './palette';
import { getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';
import VideoEmbed from '@/components/VideoEmbed';

export default function CoastalGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const hasPhotos = tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = getCoastalPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
              Kenangan Bersama
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic">Galeri Kami</h2>
            <svg viewBox="0 0 120 14" className="w-28 h-3.5 mx-auto mt-4" fill="none" aria-hidden="true">
              <path d="M2 7c12-6 24-6 36 0s24 6 36 0 24-6 44 0" stroke={c.wave} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
              <circle cx="60" cy="7" r="2" fill={c.wave} opacity="0.85" />
            </svg>
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-10">
            <VideoEmbed
              url={videoUrl}
              coverImage={sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="light"
              frameClass={`w-full p-2 rounded-3xl border ${c.card}`}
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
                <div className={`w-full h-full p-1.5 rounded-2xl border overflow-hidden ${c.card}`}>
                  <img
                    src={item.image_url}
                    alt={`Galeri ${idx + 1}`}
                    referrerPolicy="no-referrer"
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
