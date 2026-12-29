'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCoastalPalette } from './palette';
import VideoEmbed from '@/components/VideoEmbed';
import { isGalleryHidden } from '@/components/NoPhotoVisuals';

export default function CoastalGallery({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const c = getCoastalPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <section id="gallery" className={`relative w-full ${c.canvas} pt-12 sm:pt-16`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-14 sm:pb-20">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-2 ${c.accent}`}>
              Kenangan Bersama
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic">Galeri Kami</h2>
          </div>
        </Reveal>

        {hasVideo && (
          <div className="w-full max-w-3xl mx-auto mb-12">
            <VideoEmbed
              url={videoUrl}
              coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
              variant="light"
              frameClass="w-full rounded-[2rem] overflow-hidden shadow-lg"
            />
          </div>
        )}

        {hasPhotos && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 items-start">
            {sortedGalleries.map((item, idx) => (
              <Reveal
                key={item.id || idx}
                delay={idx * 0.05}
                direction="up"
                className={idx % 3 === 1 ? 'sm:mt-10' : ''}
              >
                <div
                  className={`w-full overflow-hidden ${
                    idx % 2 === 0 ? 'rounded-t-full rounded-b-2xl aspect-[3/4]' : 'rounded-2xl aspect-[4/5]'
                  }`}
                >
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

      {/* Wave seam flowing into Soft Sea-Wash Gift Band */}
      <div className="relative w-full h-16 sm:h-24 -mb-px leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,38 C320,108 660,12 1000,72 C1200,104 1340,40 1440,54 L1440,120 L0,120 Z" fill={c.waveFill} opacity="0.28" />
          <path d="M0,64 C360,16 740,112 1120,46 C1260,22 1360,64 1440,56 L1440,120 L0,120 Z" fill={c.seaHex} />
        </svg>
      </div>
    </section>
  );
}
