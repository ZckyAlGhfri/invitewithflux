'use client';

import Guestbook from '@/components/Guestbook';
import InvitationFooter from '@/components/InvitationFooter';
import { getScenicConfig } from '../scenic/themeRegistry';
import { ScenicPerfProvider, useDocumentVisible } from './NabawiPrimitives';
import { NabawiStageHero } from './NabawiStageHero';
import {
  NabawiClosingSection,
  NabawiCoupleSection,
  NabawiEventSection,
  NabawiFloatingNavSection,
  NabawiGallerySection,
  NabawiGiftSection,
  NabawiLoveStorySection,
} from './NabawiSections';

export default function NabawiInvitationView({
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
  const cfg = getScenicConfig('nabawi');
  const p = cfg.getPalette(colorVariant);
  const isDocVisible = useDocumentVisible();

  return (
    <ScenicPerfProvider
      themeId="nabawi"
      className={`${p.canvas} ${p.ink} min-h-screen font-sans overflow-x-hidden relative`}
    >
      {/* Audio toggle settles cleanly after intro finishes */}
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

      {/* Zero floating petals/particles — Sakinah Nabawi uses calm dawn glow & distant birds */}
      <div className="relative w-full">
        <NabawiStageHero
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
        <NabawiCoupleSection data={activeData} colorVariant={colorVariant} />
        <NabawiEventSection data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showLoveStory && (
          <NabawiLoveStorySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGallery && (
          <NabawiGallerySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGift && (
          <NabawiGiftSection data={activeData} colorVariant={colorVariant} />
        )}
        <Guestbook invitationId={data.id} theme="nabawi" colorVariant={colorVariant} />
        <NabawiClosingSection data={activeData} colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme="nabawi" colorVariant={colorVariant} />
      </div>

      <NabawiFloatingNavSection visible={isOpened && introDone} colorVariant={colorVariant} />
    </ScenicPerfProvider>
  );
}
