'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getDecoPalette } from './palette';
import { getGalleryContainerClass, getGalleryItemLayout } from '@/components/ThemeOrnaments';
import VideoEmbed from '@/components/VideoEmbed';

export default function DecoGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const hasPhotos = tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const d = getDecoPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.4em] mb-2 ${d.brass}`}>
              Potret Abadi
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">Galeri Kami</h2>
            <svg viewBox="0 0 140 24" className="w-32 h-6 mx-auto mt-4" fill="none" aria-hidden="true">
              <path d="M4 12h44M92 12h44" stroke={d.stroke} strokeWidth="1" opacity="0.55" />
              <path d="M56 12L70 2l14 10-14 10-14-10z" stroke={d.stroke} strokeWidth="1.2" />
              <path d="M63 12L70 7l7 5-7 5-7-5z" fill={d.stroke} opacity="0.85" />
            </svg>
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-10">
            <VideoEmbed
              url={videoUrl}
              coverImage={sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="dark"
              frameClass={`w-full p-2 border ${d.borderStrong} ${d.card}`}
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
                <div className={`w-full h-full p-1.5 border ${d.border} ${d.card}`}>
                  <img
                    src={item.image_url}
                    alt={`Galeri ${idx + 1}`}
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
