'use client';
import Reveal from '@/components/Reveal';
import { getDecoPalette } from './palette';
import { getTierConfig } from '@/lib/tierConfig';

export default function DecoLoveStory({ data, colorVariant }) {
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
  const d = getDecoPalette(colorVariant);

  return (
    <section id="lovestory" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.4em] mb-2 ${d.brass}`}>
              Perjalanan Cinta
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">Kisah Kami</h2>
            <svg viewBox="0 0 140 24" className="w-32 h-6 mx-auto mt-4" fill="none" aria-hidden="true">
              <path d="M4 12h44M92 12h44" stroke={d.stroke} strokeWidth="1" opacity="0.55" />
              <path d="M56 12L70 2l14 10-14 10-14-10z" stroke={d.stroke} strokeWidth="1.2" />
              <path d="M63 12L70 7l7 5-7 5-7-5z" fill={d.stroke} opacity="0.85" />
            </svg>
          </div>
        </Reveal>

        <div className="relative pl-7 sm:pl-9 space-y-5">
          <div className={`absolute left-[6px] top-3 bottom-3 w-px ${d.line}`} aria-hidden="true" />
          {stories.map((story, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.08}>
              <div className={`relative border p-6 sm:p-7 ${d.card}`}>
                <span
                  className={`absolute -left-[27px] sm:-left-[35px] top-8 w-3 h-3 rotate-45 ${d.dot} ring-4 ${d.ring}`}
                  aria-hidden="true"
                />
                <p className={`text-[10px] font-bold uppercase tracking-[0.32em] mb-1.5 tabular-nums ${d.brass}`}>
                  {story.year}
                </p>
                <h3 className="text-xl sm:text-2xl font-serif tracking-wide mb-2">{story.title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${d.muted}`}>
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
