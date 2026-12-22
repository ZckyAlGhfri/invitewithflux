'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';

const PALETTES = {
  teak: { bg: 'bg-[#1D1510]', textMain: 'text-[#F8EFE2]', textMuted: 'text-[#CBBBA6]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/35', card: 'bg-[#281E17]' },
  'ivory-gold': { bg: 'bg-[#F8F3EA]', textMain: 'text-[#2D2216]', textMuted: 'text-[#6D5B47]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/40', card: 'bg-white' },
  'indigo-batik': { bg: 'bg-[#101829]', textMain: 'text-[#F3F4F8]', textMuted: 'text-[#B0BED4]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/35', card: 'bg-[#18233A]' },
  maroon: { bg: 'bg-[#2A1014]', textMain: 'text-[#FAF2EB]', textMuted: 'text-[#D8BFC2]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/35', card: 'bg-[#39171C]' },
  'emerald-keraton': { bg: 'bg-[#10201A]', textMain: 'text-[#F3F2EA]', textMuted: 'text-[#BCC9C1]', accent: 'text-[#DFBD78]', border: 'border-[#D8B268]/35', card: 'bg-[#172E25]' },
};

export default function HeritageLoveStory({ data, colorVariant }) {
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

  const c = PALETTES[colorVariant] || PALETTES.teak;

  return (
    <section id="lovestory" className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Reveal direction="down">
            <span className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} block mb-3`}>
              Jejak Langkah
            </span>
            <h2 className={`text-4xl md:text-5xl font-serif ${c.textMain}`}>Kisah Kasih</h2>
          </Reveal>
        </div>

        <div className="space-y-6">
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className={`${c.card} border ${c.border} p-7 md:p-8 flex flex-col md:flex-row gap-4 md:gap-8 items-start`}>
                <span className={`text-xs font-bold uppercase tracking-[0.25em] ${c.accent} border ${c.border} px-4 py-2 shrink-0`}>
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
