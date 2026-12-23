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
    <section id="lovestory" className={`relative w-full ${p.canvas} py-16 sm:py-24`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className={`pb-8 border-b ${p.rule}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>
              02 · Kronologi
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-[-0.02em]">
              Kisah Kami
            </h2>
          </div>
        </Reveal>

        <div className={`divide-y ${p.rule}`}>
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.06}>
              <div className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
                <p className={`sm:col-span-3 text-3xl sm:text-4xl font-serif font-normal tabular-nums ${p.numeral}`}>
                  {story.year}
                </p>
                <div className="sm:col-span-9 text-left">
                  <h3 className="text-xl sm:text-2xl font-serif font-normal mb-2">{story.title}</h3>
                  <p className={`text-sm leading-relaxed max-w-xl whitespace-pre-line ${p.muted}`}>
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
