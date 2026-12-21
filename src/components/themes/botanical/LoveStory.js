'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';

const PALETTES = {
  sage: { bg: 'bg-[#F4F6F1]', textMain: 'text-[#253629]', textMuted: 'text-[#5A6E5E]', accent: 'text-[#5B7B5E]', badge: 'bg-[#E5ECE1] text-[#2E4632]', border: 'border-[#CEDBC6]' },
  terracotta: { bg: 'bg-[#FAF3EE]', textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#B55939]', badge: 'bg-[#F3DFD4] text-[#8F4026]', border: 'border-[#E6C7B5]' },
  blush: { bg: 'bg-[#FAF4F5]', textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#B35D76]', badge: 'bg-[#F5DFE5] text-[#7E3F53]', border: 'border-[#E8CCD4]' },
  olive: { bg: 'bg-[#F5F5EE]', textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#6F7B38]', badge: 'bg-[#E6E9D5] text-[#4B5326]', border: 'border-[#D1D5BA]' },
};

export default function BotanicalLoveStory({ data, colorVariant }) {
  if (!data || !data.love_story || !getTierConfig(data.tier).allowLoveStory) return null;

  let parsedStory = [];
  try {
    parsedStory = typeof data.love_story === 'string' ? JSON.parse(data.love_story) : data.love_story;
  } catch {
    parsedStory = [];
  }
  if (!Array.isArray(parsedStory) || parsedStory.length === 0) return null;

  const c = PALETTES[colorVariant] || PALETTES.sage;

  return (
    <section id="lovestory" className={`py-24 px-6 ${c.bg}`}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Reveal direction="down">
            <span className={`text-[11px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-3`}>
              Perjalanan Cinta
            </span>
            <h2 className={`text-4xl md:text-5xl font-serif ${c.textMain}`}>Kisah Kami</h2>
          </Reveal>
        </div>

        <div className="space-y-6">
          {parsedStory.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className={`bg-white p-7 md:p-8 rounded-3xl border ${c.border} shadow-sm flex flex-col md:flex-row gap-4 md:gap-8 items-start`}>
                <span className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-widest shrink-0 ${c.badge}`}>
                  {story.year}
                </span>
                <div>
                  <h3 className={`text-xl font-serif ${c.textMain} mb-2`}>{story.title}</h3>
                  <p className={`text-sm ${c.textMuted} leading-relaxed whitespace-pre-line`}>{story.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
