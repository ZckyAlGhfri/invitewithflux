'use client';
import Reveal from '@/components/Reveal';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest } from '@/components/ThemeOrnaments';
import { getTierConfig } from '@/lib/tierConfig';

export default function VelvetLoveStory({ data, colorVariant }) {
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

  const v = getVelvetPalette(colorVariant);

  return (
    <section id="lovestory" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-2 ${v.brass}`}>
              Perjalanan Cinta
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic">Kisah Kami</h2>
            <VelvetArchCrest colorVariant={colorVariant} className="mt-4" />
          </div>
        </Reveal>

        <div className="relative pl-7 sm:pl-9 space-y-5">
          <div className={`absolute left-[6px] top-3 bottom-3 w-px ${v.line}`} aria-hidden="true" />
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className={`relative border rounded-2xl p-6 sm:p-7 stationery-card-dark ${v.card}`}>
                <span
                  className={`absolute -left-[27px] sm:-left-[35px] top-8 w-3 h-3 rounded-full ${v.dot} ring-4 ${v.ring}`}
                  aria-hidden="true"
                />
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-1.5 ${v.brass}`}>
                  {story.year}
                </p>
                <h3 className="text-xl sm:text-2xl font-serif italic mb-2">{story.title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${v.muted}`}>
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
