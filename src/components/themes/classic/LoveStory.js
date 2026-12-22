'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider } from '@/components/ThemeOrnaments';

export default function LoveStory({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  if (!data || !data.love_story || !tierCfg.allowLoveStory) return null;
  let parsedStory = [];
  try {
    parsedStory = typeof data.love_story === 'string' ? JSON.parse(data.love_story) : data.love_story;
  } catch {
    parsedStory = [];
  }
  const stories = Array.isArray(parsedStory) ? parsedStory.slice(0, tierCfg.maxLoveStory || 99) : [];
  if (stories.length === 0) return null;

  const c = getClassicPalette(colorVariant);

  return (
    <section id="lovestory" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
        <div className={`relative border ${c.frame} px-6 sm:px-10 md:px-12 py-12 sm:py-16`}>
          <ClassicCornerTicks borderClass={c.tick} />
          <div className="text-center mb-10 sm:mb-12">
            <Reveal direction="down">
              <span className={`text-[10px] font-bold tracking-[0.38em] uppercase ${c.accent} mb-2 block`}>
                Perjalanan Cinta
              </span>
              <h2 className={`text-3xl sm:text-4xl font-serif ${c.main}`}>Kisah Kami</h2>
              <ClassicOrnamentDivider colorClass={c.accent} />
            </Reveal>
          </div>

          <div className="relative max-w-xl mx-auto pl-7 sm:pl-9 space-y-8">
            <div className={`absolute left-[6px] sm:left-[8px] top-2 bottom-2 w-px ${c.line}`} aria-hidden="true" />
            {stories.map((story, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 0.08}>
                <div className={`relative p-5 sm:p-6 border ${c.inner}`}>
                  <span
                    className={`absolute -left-[27px] sm:-left-[35px] top-6 w-3 h-3 rotate-45 ${c.dot} ring-4 ring-[#FBFBF8]`}
                    aria-hidden="true"
                  />
                  <p className={`${c.accent} text-[10px] font-bold uppercase tracking-[0.28em] mb-1`}>
                    {story.year}
                  </p>
                  <h4 className={`text-lg sm:text-xl font-serif ${c.main} mb-1.5`}>{story.title}</h4>
                  <p className={`${c.muted} text-xs sm:text-sm leading-relaxed whitespace-pre-line`}>{story.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}