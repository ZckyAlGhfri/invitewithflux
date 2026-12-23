'use client';
import Reveal from '@/components/Reveal';
import { getCoastalPalette } from './palette';
import { getTierConfig } from '@/lib/tierConfig';

export default function CoastalLoveStory({ data, colorVariant }) {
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
  const c = getCoastalPalette(colorVariant);

  return (
    <section id="lovestory" className={`relative w-full ${c.sandBand} pt-12 sm:pt-16`}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 pb-14 sm:pb-20">
        <Reveal direction="up">
          <div className="text-center mb-14">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-2 ${c.accent}`}>
              Perjalanan Cinta
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic">Kisah Kami</h2>
          </div>
        </Reveal>

        {/* Continuous Open Timeline — Zero Cards */}
        <div className="relative pl-8 sm:pl-12">
          <div className={`absolute left-2 sm:left-3 top-2 bottom-2 w-px ${c.line}`} aria-hidden="true" />
          <div className="space-y-10">
            {stories.map((story, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 0.08}>
                <div className={`relative pb-8 border-b last:border-b-0 ${c.border}`}>
                  <span
                    className={`absolute -left-[29px] sm:-left-[41px] top-1.5 w-3 h-3 rounded-full ${c.dot} ring-4 ${c.ring}`}
                    aria-hidden="true"
                  />
                  <p className={`text-xs font-semibold uppercase tracking-[0.3em] mb-1.5 tabular-nums ${c.accent}`}>
                    {story.year}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-serif italic mb-2">{story.title}</h3>
                  <p className={`text-sm leading-relaxed max-w-2xl whitespace-pre-line ${c.muted}`}>
                    {story.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Wave seam plunging into Deep Twilight Ocean Event Band */}
      <div className="relative w-full h-16 sm:h-24 -mb-px leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,42 C300,115 620,10 980,72 C1180,106 1340,42 1440,56 L1440,120 L0,120 Z" fill={c.waveFill} opacity="0.45" />
          <path d="M0,72 C360,18 720,118 1100,54 C1260,28 1360,74 1440,66 L1440,120 L0,120 Z" fill={c.deepHex} />
        </svg>
      </div>
    </section>
  );
}
