'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getModernPalette } from './palette';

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

  const c = getModernPalette(colorVariant);

  return (
    <section id="lovestory" className="py-20 sm:py-28 px-6 bg-transparent">
      <div className="max-w-2xl mx-auto">
        <Reveal direction="down">
          <div className="text-center mb-14">
            <p className={`text-[10px] uppercase tracking-[0.42em] ${c.accent} mb-3`}>
              Our Chapter
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">Kisah Kami</h2>
          </div>
        </Reveal>

        <div className="border-t border-white/15">
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className="py-8 border-b border-white/15 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                <p className={`sm:col-span-3 text-xs font-serif italic tracking-widest ${c.accent}`}>
                  {story.year}
                </p>
                <div className="sm:col-span-9">
                  <h3 className="text-xl sm:text-2xl font-serif text-[#F5F0E6] mb-2">{story.title}</h3>
                  <p className="text-xs sm:text-sm text-[#F5F0E6]/65 leading-relaxed whitespace-pre-line">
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