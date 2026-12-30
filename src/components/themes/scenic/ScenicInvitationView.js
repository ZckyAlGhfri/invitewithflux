'use client';

import Guestbook from '@/components/Guestbook';
import ClosingSection from '@/components/ClosingSection';
import InvitationFooter from '@/components/InvitationFooter';
import { getScenicConfig } from './themeRegistry';
import { ScenicPerfProvider, ScenicPetals, useDocumentVisible } from './ScenicPrimitives';
import { ScenicStageHero } from './ScenicStageHero';
import {
  ScenicCoupleSection,
  ScenicEventSection,
  ScenicFloatingNavSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicLoveStorySection,
} from './ScenicSections';

export default function ScenicInvitationView({
  currentTheme,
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
  const cfg = getScenicConfig(currentTheme);
  const p = cfg.getPalette(colorVariant);
  const isDocVisible = useDocumentVisible();
  const isMahligai = currentTheme === 'mahligai';

  return (
    <ScenicPerfProvider
      themeId={currentTheme}
      className={`${p.canvas} ${p.ink} min-h-screen font-sans overflow-x-hidden relative`}
    >
      {/* Audio toggle appears seamlessly after intro settles (zero backdrop-blur, auto-paused when tab hidden or Mahligai scrolling) */}
      <button
        type="button"
        onClick={toggleAudio}
        className={`fixed top-4 right-4 z-[90] w-11 h-11 ${p.card} ${p.borderStrong} border rounded-full flex items-center justify-center shadow-lg transition-opacity duration-300 ${
          isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
        } ${isMahligai ? 'mahligai-loop-anim' : ''} ${
          isOpened && introDone ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ animationPlayState: isPlaying && isDocVisible ? 'running' : 'paused' }}
        aria-label="Toggle Musik"
      >
        <span className={`text-[11px] font-bold ${p.accent}`}>{isPlaying ? 'II' : '▶'}</span>
      </button>

      <ScenicPetals active={isOpened && introDone} colorHex={p.petalHex} />

      <div className="relative w-full">
        <ScenicStageHero
          themeId={currentTheme}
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
        <ScenicCoupleSection themeId={currentTheme} data={activeData} colorVariant={colorVariant} />
        <ScenicEventSection themeId={currentTheme} data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showLoveStory && (
          <ScenicLoveStorySection themeId={currentTheme} data={activeData} colorVariant={colorVariant} />
        )}
        {showGallery && (
          <ScenicGallerySection themeId={currentTheme} data={activeData} colorVariant={colorVariant} />
        )}
        {showGift && (
          <ScenicGiftSection themeId={currentTheme} data={activeData} colorVariant={colorVariant} />
        )}
        <Guestbook invitationId={data.id} theme={currentTheme} colorVariant={colorVariant} />
        <ClosingSection data={activeData} theme={currentTheme} colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme={currentTheme} colorVariant={colorVariant} />
      </div>
      <ScenicFloatingNavSection themeId={currentTheme} visible={isOpened && introDone} colorVariant={colorVariant} />
    </ScenicPerfProvider>
  );
}
