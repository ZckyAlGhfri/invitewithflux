'use client';

import Guestbook from '@/components/Guestbook';
import InvitationFooter from '@/components/InvitationFooter';
import { getScenicConfig } from '../scenic/themeRegistry';
import { ScenicPerfProvider, useDocumentVisible } from './ChateauPrimitives';
import { ChateauStageHero } from './ChateauStageHero';
import {
  ChateauClosingSection,
  ChateauCoupleSection,
  ChateauEventSection,
  ChateauFloatingNavSection,
  ChateauGallerySection,
  ChateauGiftSection,
  ChateauLoveStorySection,
} from './ChateauSections';

export default function ChateauInvitationView({
  data,
  activeData,
  tamu,
  imgSampul,
  colorVariant,
  isOpened,
  introDone,
  introInstant,
  isPlaying,
  timeLeft,
  showLoveStory,
  showGallery,
  showGift,
  handleOpen,
  onSkipIntro,
  toggleAudio,
}) {
  const cfg = getScenicConfig('chateau');
  const p = cfg.getPalette(colorVariant);
  const isDocVisible = useDocumentVisible();

  return (
    <ScenicPerfProvider
      themeId="chateau"
      className={`${p.canvas} ${p.ink} min-h-screen font-sans overflow-x-hidden relative`}
    >
      {/* Audio toggle appears cleanly after intro settles */}
      <button
        type="button"
        onClick={toggleAudio}
        className={`fixed top-4 right-4 z-[90] w-11 h-11 ${p.card} ${p.borderStrong} border rounded-sm flex items-center justify-center shadow-lg transition-opacity duration-300 ${
          isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
        } scenic-loop-anim mahligai-loop-anim ${
          isOpened && introDone ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ animationPlayState: isPlaying && isDocVisible ? 'running' : 'paused' }}
        aria-label="Toggle Musik"
      >
        <span className={`text-[11px] font-bold ${p.accent}`}>{isPlaying ? 'II' : '▶'}</span>
      </button>

      {/* Zero floating petals/particles — Imperial Chateau uses warm candlelight glow only */}
      <div className="relative w-full">
        <ChateauStageHero
          data={activeData}
          isOpened={isOpened}
          introDone={introDone}
          introInstant={introInstant}
          handleOpen={handleOpen}
          onSkipIntro={onSkipIntro}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <ChateauCoupleSection data={activeData} colorVariant={colorVariant} />
        <ChateauEventSection data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showLoveStory && (
          <ChateauLoveStorySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGallery && (
          <ChateauGallerySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGift && (
          <ChateauGiftSection data={activeData} colorVariant={colorVariant} />
        )}
        <Guestbook invitationId={data.id} theme="chateau" colorVariant={colorVariant} />
        <ChateauClosingSection data={activeData} colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme="chateau" colorVariant={colorVariant} />
      </div>

      <ChateauFloatingNavSection visible={isOpened && introDone} colorVariant={colorVariant} />
    </ScenicPerfProvider>
  );
}
