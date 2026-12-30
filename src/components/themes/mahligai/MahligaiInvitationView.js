'use client';

import Guestbook from '@/components/Guestbook';
import ClosingSection from '@/components/ClosingSection';
import InvitationFooter from '@/components/InvitationFooter';
import {
  getMahligaiPalette,
  MahligaiHeroStage,
  MahligaiCouple,
  MahligaiEvent,
  MahligaiGallery,
  MahligaiLoveStory,
  MahligaiGift,
  MahligaiFloatingNav,
  MahligaiPetals,
} from '@/components/themes/mahligai';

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
  const mp = getMahligaiPalette(colorVariant);

  return (
    <div className={`${mp.canvas} ${mp.ink} min-h-screen font-sans overflow-x-hidden relative`}>
      {/* Audio toggle appears seamlessly after intro settles (no backdrop-blur for low-spec phone speed) */}
      <button
        type="button"
        onClick={toggleAudio}
        className={`fixed top-4 right-4 z-[90] w-11 h-11 ${mp.card} ${mp.borderStrong} border rounded-full flex items-center justify-center shadow-lg transition-opacity duration-300 ${
          isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
        } ${isOpened && introDone ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-label="Toggle Musik"
      >
        <span className={`text-[11px] font-bold ${mp.accent}`}>{isPlaying ? 'II' : '▶'}</span>
      </button>

      <MahligaiPetals active={isOpened && introDone} colorHex={mp.petalHex} />

      <div className="relative w-full">
        <MahligaiHeroStage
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
        <MahligaiCouple data={activeData} colorVariant={colorVariant} />
        <MahligaiEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showLoveStory && <MahligaiLoveStory data={activeData} colorVariant={colorVariant} />}
        {showGallery && <MahligaiGallery data={activeData} colorVariant={colorVariant} />}
        {showGift && <MahligaiGift data={activeData} colorVariant={colorVariant} />}
        <Guestbook invitationId={data.id} theme="mahligai" colorVariant={colorVariant} />
        <ClosingSection data={activeData} theme="mahligai" colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme="mahligai" colorVariant={colorVariant} />
      </div>
      <MahligaiFloatingNav visible={isOpened && introDone} colorVariant={colorVariant} />
    </div>
  );
}
