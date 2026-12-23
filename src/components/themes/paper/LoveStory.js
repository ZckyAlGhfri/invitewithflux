'use client';
import Reveal from '@/components/Reveal';
import { getPaperPalette } from './palette';
import { getTierConfig } from '@/lib/tierConfig';

export default function PaperLoveStory({ data, colorVariant }) {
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
  const p = getPaperPalette(colorVariant);

  return (
    <section id="lovestory" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] uppercase tracking-[0.34em] mb-2 ${p.accent}`}>Perjalanan</p>
            <h2 className="text-3xl sm:text-5xl font-serif font-normal">Kisah Kami</h2>
            <div className={`w-12 h-px mx-auto mt-5 ${p.line}`} />
          </div>
        </Reveal>

        <div className={`border divide-y ${p.sheet} ${p.rule}`}>
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.06}>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                <p className={`text-xs font-medium tracking-[0.26em] tabular-nums shrink-0 sm:w-20 ${p.accent}`}>
                  {story.year}
                </p>
                <div className="min-w-0">
                  <h3 className="text-xl font-serif font-normal mb-1.5">{story.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${p.muted}`}>
                    {story.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
