'use client';

import Guestbook from '@/components/Guestbook';
import InvitationFooter from '@/components/InvitationFooter';
import { getScenicConfig } from '../scenic/themeRegistry';
import { ScenicPerfProvider, useDocumentVisible } from './MahligaiPrimitives';
import { MahligaiStageHero } from './MahligaiStageHero';
import {
  MahligaiClosingSection,
  MahligaiCoupleSection,
  MahligaiEventSection,
  MahligaiFloatingNavSection,
  MahligaiGallerySection,
  MahligaiGiftSection,
  MahligaiLoveStorySection,
} from './MahligaiSections';

export default function MahligaiInvitationView({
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
  const cfg = getScenicConfig('mahligai');
  const p = cfg.getPalette(colorVariant);
  const isDocVisible = useDocumentVisible();

  return (
    <ScenicPerfProvider
      themeId="mahligai"
      className={`${p.canvas} ${p.ink} min-h-screen font-sans overflow-x-hidden relative`}
    >
      {/* Audio toggle settles cleanly after the opener finishes */}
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

      {/* Zero floating petals/particles — Mahligai Nusantara uses calm warm royal glow */}
      <div className="relative w-full">
        <MahligaiStageHero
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
        <MahligaiCoupleSection data={activeData} colorVariant={colorVariant} />
        <MahligaiEventSection data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showLoveStory && (
          <MahligaiLoveStorySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGallery && (
          <MahligaiGallerySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGift && (
          <MahligaiGiftSection data={activeData} colorVariant={colorVariant} />
        )}
        <Guestbook invitationId={data.id} theme="mahligai" colorVariant={colorVariant} />
        <MahligaiClosingSection data={activeData} colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme="mahligai" colorVariant={colorVariant} />
      </div>

      <MahligaiFloatingNavSection visible={isOpened && introDone} colorVariant={colorVariant} />
    </ScenicPerfProvider>
  );
}
