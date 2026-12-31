'use client';

import Guestbook from '@/components/Guestbook';
import InvitationFooter from '@/components/InvitationFooter';
import { getScenicConfig } from '../scenic/themeRegistry';
import { ScenicPerfProvider, ScenicPetals, useDocumentVisible } from './PavilionPrimitives';
import { PavilionStageHero } from './PavilionStageHero';
import {
  PavilionClosingSection,
  PavilionCoupleSection,
  PavilionEventSection,
  PavilionFloatingNavSection,
  PavilionGallerySection,
  PavilionGiftSection,
  PavilionLoveStorySection,
} from './PavilionSections';

export default function PavilionInvitationView({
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
  const cfg = getScenicConfig('pavilion');
  const p = cfg.getPalette(colorVariant);
  const isDocVisible = useDocumentVisible();

  return (
    <ScenicPerfProvider
      themeId="pavilion"
      className={`${p.canvas} ${p.ink} min-h-screen font-sans overflow-x-hidden relative`}
    >
      {/* Audio toggle appears seamlessly after intro settles */}
      <button
        type="button"
        onClick={toggleAudio}
        className={`fixed top-4 right-4 z-[90] w-11 h-11 ${p.card} ${p.borderStrong} border rounded-xl flex items-center justify-center shadow-lg transition-opacity duration-300 ${
          isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
        } scenic-loop-anim mahligai-loop-anim ${
          isOpened && introDone ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ animationPlayState: isPlaying && isDocVisible ? 'running' : 'paused' }}
        aria-label="Toggle Musik"
      >
        <span className={`text-[11px] font-bold ${p.accent}`}>{isPlaying ? 'II' : '▶'}</span>
      </button>

      <ScenicPetals active={isOpened && introDone} colorHex={p.petalHex} />

      <div className="relative w-full">
        <PavilionStageHero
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
        <PavilionCoupleSection data={activeData} colorVariant={colorVariant} />
        <PavilionEventSection data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showLoveStory && (
          <PavilionLoveStorySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGallery && (
          <PavilionGallerySection data={activeData} colorVariant={colorVariant} />
        )}
        {showGift && (
          <PavilionGiftSection data={activeData} colorVariant={colorVariant} />
        )}
        <Guestbook invitationId={data.id} theme="pavilion" colorVariant={colorVariant} />
        <PavilionClosingSection data={activeData} colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme="pavilion" colorVariant={colorVariant} />
      </div>

      <PavilionFloatingNavSection visible={isOpened && introDone} colorVariant={colorVariant} />
    </ScenicPerfProvider>
  );
}
