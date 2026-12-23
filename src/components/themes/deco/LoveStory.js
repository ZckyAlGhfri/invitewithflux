'use client';
import Reveal from '@/components/Reveal';
import { getDecoPalette, OCTAGON_CLIP_SM } from './palette';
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
    <section id="lovestory" className={`relative w-full ${d.marble} py-20 sm:py-28`}>
      <div className="pointer-events-none absolute inset-y-0 left-3 sm:left-6 w-px opacity-40" style={{ backgroundColor: d.stroke }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-3 sm:right-6 w-px opacity-40" style={{ backgroundColor: d.stroke }} aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12">
        <Reveal direction="up">
          <div className="text-center mb-14">
            <p className={`text-[10px] font-bold uppercase tracking-[0.42em] mb-2 ${d.accent}`}>
              Perjalanan
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">Kisah Kami</h2>
          </div>
        </Reveal>

        {/* Alternating Symmetrical Art Deco Diamond Spine */}
        <div className="relative">
          <div
            className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px opacity-55"
            style={{ backgroundColor: d.stroke }}
            aria-hidden="true"
          />
          <div className="space-y-8 sm:space-y-10">
            {stories.map((story, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <Reveal key={idx} direction="up" delay={idx * 0.06}>
                  <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-12 items-start">
                    <span
                      className="hidden sm:block absolute left-1/2 top-2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 border-2"
                      style={{ borderColor: d.stroke, backgroundColor: d.marbleHex }}
                      aria-hidden="true"
                    />
                    <div className={isLeft ? 'sm:text-right sm:pr-4' : 'sm:col-start-2 sm:text-left sm:pl-4'}>
                      <span
                        className={`inline-block px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.26em] tabular-nums mb-2.5 ${d.lacquer}`}
                        style={{ clipPath: OCTAGON_CLIP_SM }}
                      >
                        {story.year}
                      </span>
                      <h3 className="text-2xl font-serif tracking-wide mb-2">{story.title}</h3>
                      <p className={`text-sm leading-relaxed whitespace-pre-line ${d.muted}`}>
                        {story.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
