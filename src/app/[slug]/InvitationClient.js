'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import DemoSwitcher from '@/components/DemoSwitcher';
import { resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import useSecurity from '@/hooks/useSecurity';
import { getTierConfig } from '@/lib/tierConfig';
import { getScenicConfig, isScenicTheme } from '@/components/themes/scenic/themeRegistry';

const PavilionInvitationView = dynamic(
  () => import('@/components/themes/pavilion/PavilionInvitationView'),
  { ssr: true }
);

const ChateauInvitationView = dynamic(
  () => import('@/components/themes/chateau/ChateauInvitationView'),
  { ssr: true }
);

const NabawiInvitationView = dynamic(
  () => import('@/components/themes/nabawi/NabawiInvitationView'),
  { ssr: true }
);

const MahligaiInvitationView = dynamic(
  () => import('@/components/themes/mahligai/MahligaiInvitationView'),
  { ssr: true }
);

const ScenicInvitationView = dynamic(
  () => import('@/components/themes/scenic/ScenicInvitationView'),
  { ssr: true }
);

const OtherThemesInvitationView = dynamic(
  () => import('@/components/themes/OtherThemesInvitationView'),
  { ssr: true }
);

export default function InvitationClient({ data, tamu, isDemo = false }) {
  useSecurity();

  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [demoColor, setDemoColor] = useState(data?.theme_color || 'default');
  const [demoTier, setDemoTier] = useState(data?.tier || 'basic');
  const [demoPhotoMode, setDemoPhotoMode] = useState(data?.photo_mode || 'photo');
  const [demoAvatarStyle, setDemoAvatarStyle] = useState(data?.avatar_style || 'islamic');
  const [scenicIntroDone, setScenicIntroDone] = useState(false);
  const [scenicInstant, setScenicInstant] = useState(false);
  const audioRef = useRef(null);
  const scenicTimerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    if (!data?.tanggal_akad) return;
    const rawDate = String(data.tanggal_akad).trim();
    const dateOnly = rawDate.includes('T') ? rawDate.split('T')[0] : rawDate;
    const rawTime = data?.waktu_akad ? String(data.waktu_akad).trim() : '';
    const timeMatch = rawTime.match(/(\d{1,2})[:.](\d{2})/);
    const timeOnly = timeMatch
      ? `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}`
      : '08:00';
    const parsedTarget = /^\d{4}-\d{2}-\d{2}$/.test(dateOnly)
      ? new Date(`${dateOnly}T${timeOnly}:00+07:00`).getTime()
      : new Date(rawDate).getTime();
    if (isNaN(parsedTarget)) return;

    const updateTimer = () => {
      const distance = parsedTarget - Date.now();
      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return false;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
      return true;
    };

    if (!updateTimer()) return;
    const interval = setInterval(() => {
      if (!updateTimer()) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [data?.tanggal_akad, data?.waktu_akad]);

  const handleOpen = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
    setIsOpened(true);

    const themeId = data?.theme || 'luxury';
    if (isScenicTheme(themeId)) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        setScenicIntroDone(true);
      } else {
        if (scenicTimerRef.current) clearTimeout(scenicTimerRef.current);
        const introDuration = getScenicConfig(themeId).introDurationMs;
        scenicTimerRef.current = setTimeout(() => {
          setScenicIntroDone(true);
        }, introDuration);
      }
    }
  };

  const handleSkipScenicIntro = () => {
    if (scenicTimerRef.current) {
      clearTimeout(scenicTimerRef.current);
      scenicTimerRef.current = null;
    }
    setScenicInstant(true);
    setScenicIntroDone(true);
  };

  useEffect(() => {
    return () => {
      if (scenicTimerRef.current) clearTimeout(scenicTimerRef.current);
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpened]);

  const currentTheme = data.theme || 'luxury';
  const colorVariant = isDemo ? demoColor : data.theme_color || 'default';
  const activeTier = isDemo ? demoTier : data.tier || 'basic';
  const activePhotoMode = isDemo ? demoPhotoMode : data?.photo_mode || 'photo';
  const activeAvatarStyle = isDemo ? demoAvatarStyle : data?.avatar_style || 'islamic';
  const activeData = isDemo
    ? {
        ...data,
        tier: activeTier,
        theme_color: colorVariant,
        photo_mode: activePhotoMode,
        avatar_style: activeAvatarStyle,
      }
    : data;
  const photoPolicy = resolvePhotoPolicy(activeData);
  const imgSampul =
    photoPolicy.cover === 'ornament'
      ? ''
      : data?.foto_sampul ||
        'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000';

  const tierCfg = getTierConfig(activeTier);
  const showLoveStory = tierCfg.allowLoveStory;
  const hasPhotos =
    photoPolicy.gallery !== 'hide' &&
    tierCfg.maxGallery > 0 &&
    Array.isArray(data?.galleries) &&
    data.galleries.length > 0;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(data?.video_prewedding);
  const showGallery = hasPhotos || hasVideo;
  const showGift = tierCfg.allowDigitalGift || tierCfg.allowPhysicalGift || tierCfg.allowQris;

  const demoControl = isDemo ? (
    <DemoSwitcher
      currentTheme={currentTheme}
      currentColor={colorVariant}
      currentTier={activeTier}
      currentPhotoMode={activePhotoMode}
      currentAvatarStyle={activeAvatarStyle}
      onColorChange={setDemoColor}
      onTierChange={setDemoTier}
      onPhotoModeChange={setDemoPhotoMode}
      onAvatarStyleChange={setDemoAvatarStyle}
    />
  ) : null;

  return (
    <>
      {demoControl}
      <audio ref={audioRef} src={data.music_url} loop />
      {currentTheme === 'pavilion' ? (
        <PavilionInvitationView
          data={data}
          activeData={activeData}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
          isOpened={isOpened}
          introDone={scenicIntroDone}
          introInstant={scenicInstant}
          isPlaying={isPlaying}
          timeLeft={timeLeft}
          showLoveStory={showLoveStory}
          showGallery={showGallery}
          showGift={showGift}
          handleOpen={handleOpen}
          onSkipIntro={handleSkipScenicIntro}
          toggleAudio={toggleAudio}
        />
      ) : currentTheme === 'chateau' ? (
        <ChateauInvitationView
          data={data}
          activeData={activeData}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
          isOpened={isOpened}
          introDone={scenicIntroDone}
          introInstant={scenicInstant}
          isPlaying={isPlaying}
          timeLeft={timeLeft}
          showLoveStory={showLoveStory}
          showGallery={showGallery}
          showGift={showGift}
          handleOpen={handleOpen}
          onSkipIntro={handleSkipScenicIntro}
          toggleAudio={toggleAudio}
        />
      ) : currentTheme === 'nabawi' ? (
        <NabawiInvitationView
          data={data}
          activeData={activeData}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
          isOpened={isOpened}
          introDone={scenicIntroDone}
          introInstant={scenicInstant}
          isPlaying={isPlaying}
          timeLeft={timeLeft}
          showLoveStory={showLoveStory}
          showGallery={showGallery}
          showGift={showGift}
          handleOpen={handleOpen}
          onSkipIntro={handleSkipScenicIntro}
          toggleAudio={toggleAudio}
        />
      ) : currentTheme === 'mahligai' ? (
        <MahligaiInvitationView
          data={data}
          activeData={activeData}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
          isOpened={isOpened}
          introDone={scenicIntroDone}
          introInstant={scenicInstant}
          isPlaying={isPlaying}
          timeLeft={timeLeft}
          showLoveStory={showLoveStory}
          showGallery={showGallery}
          showGift={showGift}
          handleOpen={handleOpen}
          onSkipIntro={handleSkipScenicIntro}
          toggleAudio={toggleAudio}
        />
      ) : isScenicTheme(currentTheme) ? (
        <ScenicInvitationView
          currentTheme={currentTheme}
          data={data}
          activeData={activeData}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
          isOpened={isOpened}
          introDone={scenicIntroDone}
          introInstant={scenicInstant}
          isPlaying={isPlaying}
          timeLeft={timeLeft}
          showLoveStory={showLoveStory}
          showGallery={showGallery}
          showGift={showGift}
          handleOpen={handleOpen}
          onSkipIntro={handleSkipScenicIntro}
          toggleAudio={toggleAudio}
        />
      ) : (
        <OtherThemesInvitationView
          currentTheme={currentTheme}
          data={data}
          activeData={activeData}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
          isOpened={isOpened}
          isPlaying={isPlaying}
          timeLeft={timeLeft}
          showLoveStory={showLoveStory}
          showGallery={showGallery}
          showGift={showGift}
          handleOpen={handleOpen}
          toggleAudio={toggleAudio}
        />
      )}
    </>
  );
}