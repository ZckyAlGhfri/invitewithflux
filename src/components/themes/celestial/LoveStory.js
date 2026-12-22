'use client';
import Reveal from '@/components/Reveal';
import { getCelestialPalette } from './palette';
import { CelestialPearlDivider } from '@/components/ThemeOrnaments';
import { getTierConfig } from '@/lib/tierConfig';

export default function CelestialLoveStory({ data, colorVariant }) {
  if (!data || !data.love_story) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowLoveStory) return null;

  let parsedStory = [];
  try {
    parsedStory = typeof data.love_story === 'string' ? JSON.parse(data.love_story) : data.love_story;
  } catch {
    parsedStory = [];
  }
  if (!Array.isArray(parsedStory) || parsedStory.length === 0) return null;
  const stories = parsedStory.slice(0, tierCfg.maxLoveStory || 99);

  const c = getCelestialPalette(colorVariant);

  return (
    <section id="lovestory" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16`}>
        <Reveal direction="up">
          <div className="text-center mb-10">
            <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
              Perjalanan Cinta
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif italic">Kisah Kami</h2>
            <CelestialPearlDivider colorVariant={colorVariant} className="mt-4" />
          </div>
        </Reveal>

        <div className="relative pl-6 sm:pl-8 space-y-5">
          <div className={`absolute left-[5px] top-3 bottom-3 w-px ${c.divider}`} aria-hidden="true" />
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className={`relative rounded-2xl border p-5 sm:p-6 ${c.inner}`}>
                <span
                  className={`absolute -left-[25px] sm:-left-[33px] top-7 w-2.5 h-2.5 rounded-full ${c.dot} ring-4 ${c.ring}`}
                  aria-hidden="true"
                />
                <p className={`text-[10px] font-bold uppercase tracking-[0.28em] mb-1 ${c.accent}`}>
                  {story.year}
                </p>
                <h3 className="text-xl font-serif italic mb-1.5">{story.title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${c.muted}`}>
                  {story.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
