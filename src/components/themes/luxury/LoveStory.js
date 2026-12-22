'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getLuxuryPalette } from './palette';
import { LuxuryGoldHairline } from '@/components/ThemeOrnaments';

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

  const c = getLuxuryPalette(colorVariant);

  return (
    <section id="lovestory" className="relative py-20 sm:py-24 px-5 sm:px-6 bg-transparent overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-14">
          <Reveal direction="down">
            <span className={`text-[10px] font-bold tracking-[0.4em] uppercase ${c.accent} mb-3 block`}>
              Perjalanan Cinta
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">Kisah Kami</h2>
            <LuxuryGoldHairline colorClass={c.via} />
          </Reveal>
        </div>

        <div className="relative pl-7 sm:pl-9 space-y-6">
          <div className={`absolute left-[6px] sm:left-[8px] top-3 bottom-3 w-px ${c.line}`} aria-hidden="true" />
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className={`relative p-6 sm:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-sm border ${c.border} stationery-card-dark`}>
                <span
                  className={`absolute -left-[27px] sm:-left-[35px] top-8 w-3 h-3 rounded-full ${c.dot} ring-4 ring-[#0A0D14]`}
                  aria-hidden="true"
                />
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${c.accent} mb-1.5`}>
                  {story.year}
                </p>
                <h4 className="text-xl sm:text-2xl font-serif italic text-[#F5F0E6] mb-2">
                  {story.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#C8C2B8]/80 leading-relaxed whitespace-pre-line">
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