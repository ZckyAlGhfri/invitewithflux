'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { BotanicalDivider } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', textMain: 'text-[#243628]', textMuted: 'text-[#556B59]', accent: 'text-[#4F6E52]', line: 'bg-[#CEDBC6]', dot: 'bg-[#4F6E52]' },
  terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#A85032]', line: 'bg-[#E6C7B5]', dot: 'bg-[#A85032]' },
  blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#A05069]', line: 'bg-[#E8CCD4]', dot: 'bg-[#A05069]' },
  olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#5E6831]', line: 'bg-[#D1D5BA]', dot: 'bg-[#5E6831]' },
  eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', textMain: 'text-[#213636]', textMuted: 'text-[#4F6B6B]', accent: 'text-[#3D6666]', line: 'bg-[#C4D7D6]', dot: 'bg-[#3D6666]' },
  cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', textMain: 'text-[#40281B]', textMuted: 'text-[#755340]', accent: 'text-[#7A4B33]', line: 'bg-[#D7C0AD]', dot: 'bg-[#7A4B33]' },
};

export default function BotanicalLoveStory({ data, colorVariant }) {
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

  const c = PALETTES[colorVariant] || PALETTES.sage;

  return (
    <section id="lovestory" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 md:px-12 py-12 sm:py-16`}>
        <div className="text-center mb-10 sm:mb-12">
          <Reveal direction="down">
            <span className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-2`}>
              Perjalanan Cinta
            </span>
            <h2 className={`text-3xl sm:text-4xl font-serif ${c.textMain}`}>Kisah Kami</h2>
            <BotanicalDivider colorVariant={colorVariant} />
          </Reveal>
        </div>

        <div className="relative max-w-xl mx-auto pl-7 sm:pl-9 space-y-8">
          <div className={`absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px ${c.line}`} aria-hidden="true" />
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className="relative">
                <span
                  className={`absolute -left-7 sm:-left-9 top-1.5 w-3.5 h-3.5 rounded-full ${c.dot} ring-4 ring-white`}
                  aria-hidden="true"
                />
                <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${c.accent} mb-1`}>
                  {story.year}
                </p>
                <h3 className={`text-lg sm:text-xl font-serif ${c.textMain} mb-1.5`}>{story.title}</h3>
                <p className={`text-xs sm:text-sm ${c.textMuted} leading-relaxed whitespace-pre-line`}>{story.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
