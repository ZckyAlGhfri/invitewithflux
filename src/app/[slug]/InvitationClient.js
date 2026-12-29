'use client';
import { useState, useEffect, useRef } from 'react';
import Reveal from '@/components/Reveal';
import Guestbook from '@/components/Guestbook';
import ClosingSection from '@/components/ClosingSection';
import InvitationFooter from '@/components/InvitationFooter';
import DemoSwitcher from '@/components/DemoSwitcher';
import { resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import useSecurity from '@/hooks/useSecurity';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from '@/components/themes/classic/palette';
import { getLuxuryPalette } from '@/components/themes/luxury/palette';
import { getCelestialPalette } from '@/components/themes/celestial/palette';
import { getVelvetPalette } from '@/components/themes/velvet/palette';
import { getPaperPalette } from '@/components/themes/paper/palette';
import { getCoastalPalette } from '@/components/themes/coastal/palette';
import { getDecoPalette } from '@/components/themes/deco/palette';

// IMPORT COMPONENT TEMA LUXURY
import Cover from '@/components/themes/luxury/Cover';
import Hero from '@/components/themes/luxury/Hero';
import Couple from '@/components/themes/luxury/Couple';
import Event from '@/components/themes/luxury/Event';
import Gallery from '@/components/themes/luxury/Gallery';
import LoveStory from '@/components/themes/luxury/LoveStory';
import Gift from '@/components/themes/luxury/Gift';
import FloatingNav from '@/components/themes/luxury/FloatingNav';

// IMPORT COMPONENT TEMA CLASSIC
import ClassicCover from '@/components/themes/classic/Cover';
import ClassicHero from '@/components/themes/classic/Hero';
import ClassicCouple from '@/components/themes/classic/Couple';
import ClassicEvent from '@/components/themes/classic/Event';
import ClassicGallery from '@/components/themes/classic/Gallery';
import ClassicLoveStory from '@/components/themes/classic/LoveStory';
import ClassicGift from '@/components/themes/classic/Gift';
import ClassicFloatingNav from '@/components/themes/classic/FloatingNav';

// IMPORT COMPONENT TEMA MODERN
import ModernCover from '@/components/themes/modern/Cover';
import ModernHero from '@/components/themes/modern/Hero';
import ModernCouple from '@/components/themes/modern/Couple';
import ModernEvent from '@/components/themes/modern/Event';
import ModernGallery from '@/components/themes/modern/Gallery';
import ModernLoveStory from '@/components/themes/modern/LoveStory';
import ModernGift from '@/components/themes/modern/Gift';
import ModernFloatingNav from '@/components/themes/modern/FloatingNav';

// IMPORT COMPONENT TEMA BOTANICAL
import BotanicalCover from '@/components/themes/botanical/Cover';
import BotanicalHero from '@/components/themes/botanical/Hero';
import BotanicalCouple from '@/components/themes/botanical/Couple';
import BotanicalEvent from '@/components/themes/botanical/Event';
import BotanicalGallery from '@/components/themes/botanical/Gallery';
import BotanicalLoveStory from '@/components/themes/botanical/LoveStory';
import BotanicalGift from '@/components/themes/botanical/Gift';
import BotanicalFloatingNav from '@/components/themes/botanical/FloatingNav';

// IMPORT COMPONENT TEMA HERITAGE
import HeritageCover from '@/components/themes/heritage/Cover';
import HeritageHero from '@/components/themes/heritage/Hero';
import HeritageCouple from '@/components/themes/heritage/Couple';
import HeritageEvent from '@/components/themes/heritage/Event';
import HeritageGallery from '@/components/themes/heritage/Gallery';
import HeritageLoveStory from '@/components/themes/heritage/LoveStory';
import HeritageGift from '@/components/themes/heritage/Gift';
import HeritageFloatingNav from '@/components/themes/heritage/FloatingNav';

// IMPORT COMPONENT TEMA CELESTIAL
import CelestialCover from '@/components/themes/celestial/Cover';
import CelestialHero from '@/components/themes/celestial/Hero';
import CelestialCouple from '@/components/themes/celestial/Couple';
import CelestialEvent from '@/components/themes/celestial/Event';
import CelestialGallery from '@/components/themes/celestial/Gallery';
import CelestialLoveStory from '@/components/themes/celestial/LoveStory';
import CelestialGift from '@/components/themes/celestial/Gift';
import CelestialFloatingNav from '@/components/themes/celestial/FloatingNav';

// IMPORT COMPONENT TEMA VELVET NOIR
import VelvetCover from '@/components/themes/velvet/Cover';
import VelvetHero from '@/components/themes/velvet/Hero';
import VelvetCouple from '@/components/themes/velvet/Couple';
import VelvetEvent from '@/components/themes/velvet/Event';
import VelvetGallery from '@/components/themes/velvet/Gallery';
import VelvetLoveStory from '@/components/themes/velvet/LoveStory';
import VelvetGift from '@/components/themes/velvet/Gift';
import VelvetFloatingNav from '@/components/themes/velvet/FloatingNav';

// IMPORT COMPONENT TEMA PAPER MINIMAL
import PaperCover from '@/components/themes/paper/Cover';
import PaperHero from '@/components/themes/paper/Hero';
import PaperCouple from '@/components/themes/paper/Couple';
import PaperEvent from '@/components/themes/paper/Event';
import PaperGallery from '@/components/themes/paper/Gallery';
import PaperLoveStory from '@/components/themes/paper/LoveStory';
import PaperGift from '@/components/themes/paper/Gift';
import PaperFloatingNav from '@/components/themes/paper/FloatingNav';

// IMPORT COMPONENT TEMA COASTAL LINEN
import CoastalCover from '@/components/themes/coastal/Cover';
import CoastalHero from '@/components/themes/coastal/Hero';
import CoastalCouple from '@/components/themes/coastal/Couple';
import CoastalEvent from '@/components/themes/coastal/Event';
import CoastalGallery from '@/components/themes/coastal/Gallery';
import CoastalLoveStory from '@/components/themes/coastal/LoveStory';
import CoastalGift from '@/components/themes/coastal/Gift';
import CoastalFloatingNav from '@/components/themes/coastal/FloatingNav';

// IMPORT COMPONENT TEMA DECO ATELIER
import DecoCover from '@/components/themes/deco/Cover';
import DecoHero from '@/components/themes/deco/Hero';
import DecoCouple from '@/components/themes/deco/Couple';
import DecoEvent from '@/components/themes/deco/Event';
import DecoGallery from '@/components/themes/deco/Gallery';
import DecoLoveStory from '@/components/themes/deco/LoveStory';
import DecoGift from '@/components/themes/deco/Gift';
import DecoFloatingNav from '@/components/themes/deco/FloatingNav';

// IMPORT 6 TEMA SCENIC PARALLAX (11–16)
import { getSerambiPalette } from '@/components/themes/serambi/palette';
import { SerambiCover, SerambiHero, SerambiCouple, SerambiEvent, SerambiGallery, SerambiLoveStory, SerambiGift, SerambiFloatingNav } from '@/components/themes/serambi';
import { getNabawiPalette } from '@/components/themes/nabawi/palette';
import { NabawiCover, NabawiHero, NabawiCouple, NabawiEvent, NabawiGallery, NabawiLoveStory, NabawiGift, NabawiFloatingNav } from '@/components/themes/nabawi';
import { getPavilionPalette } from '@/components/themes/pavilion/palette';
import { PavilionCover, PavilionHero, PavilionCouple, PavilionEvent, PavilionGallery, PavilionLoveStory, PavilionGift, PavilionFloatingNav } from '@/components/themes/pavilion';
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
import { getDewataPalette } from '@/components/themes/dewata/palette';
import { DewataCover, DewataHero, DewataCouple, DewataEvent, DewataGallery, DewataLoveStory, DewataGift, DewataFloatingNav } from '@/components/themes/dewata';
import { getChateauPalette } from '@/components/themes/chateau/palette';
import { ChateauCover, ChateauHero, ChateauCouple, ChateauEvent, ChateauGallery, ChateauLoveStory, ChateauGift, ChateauFloatingNav } from '@/components/themes/chateau';

export default function InvitationClient({ data, tamu, isDemo = false }) {
  useSecurity();

  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [demoColor, setDemoColor] = useState(data?.theme_color || 'default');
  const [demoTier, setDemoTier] = useState(data?.tier || 'basic');
  const [demoPhotoMode, setDemoPhotoMode] = useState(
    data?.photo_mode || 'photo'
  );
  const [demoAvatarStyle, setDemoAvatarStyle] = useState(data?.avatar_style || 'islamic');
  const [mahligaiIntroDone, setMahligaiIntroDone] = useState(false);
  const [mahligaiInstant, setMahligaiInstant] = useState(false);
  const audioRef = useRef(null);
  const mahligaiTimerRef = useRef(null);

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

    if ((data?.theme || 'luxury') === 'mahligai') {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        setMahligaiIntroDone(true);
      } else {
        if (mahligaiTimerRef.current) clearTimeout(mahligaiTimerRef.current);
        mahligaiTimerRef.current = setTimeout(() => {
          setMahligaiIntroDone(true);
        }, 4900);
      }
    }
  };

  const handleSkipMahligaiIntro = () => {
    if (mahligaiTimerRef.current) {
      clearTimeout(mahligaiTimerRef.current);
      mahligaiTimerRef.current = null;
    }
    setMahligaiInstant(true);
    setMahligaiIntroDone(true);
  };

  useEffect(() => {
    return () => {
      if (mahligaiTimerRef.current) clearTimeout(mahligaiTimerRef.current);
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

  // 1. TEMA BOTANICAL (1 continuous soft tinted paper canvas + floating watercolor stationery cards)
  if (currentTheme === 'botanical') {
    const botPalettes = {
      sage: { shell: 'bg-[#E7EDE3] text-[#243628]', border: 'border-[#CEDBC6]' },
      terracotta: { shell: 'bg-[#F0E2D8] text-[#4A261A]', border: 'border-[#E6C7B5]' },
      blush: { shell: 'bg-[#F2E4E8] text-[#4A2934]', border: 'border-[#E8CCD4]' },
      olive: { shell: 'bg-[#EAECE0] text-[#31361F]', border: 'border-[#D1D5BA]' },
      eucalyptus: { shell: 'bg-[#E6EEED] text-[#213636]', border: 'border-[#C4D7D6]' },
      cinnamon: { shell: 'bg-[#F0E6DE] text-[#40281B]', border: 'border-[#D7C0AD]' },
    };
    const bp = botPalettes[colorVariant] || botPalettes.sage;

    return (
      <div className={`${bp.shell} texture-paper min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <BotanicalCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 bg-[#FCFDFB]/90 backdrop-blur-md border ${bp.border} rounded-full flex items-center justify-center shadow-md transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px] font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <BotanicalHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <BotanicalCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <BotanicalLoveStory data={activeData} colorVariant={colorVariant} />}
          <BotanicalEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <BotanicalGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <BotanicalGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="botanical" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="botanical" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="botanical" colorVariant={colorVariant} />
        </div>
        <BotanicalFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 2. TEMA HERITAGE (1 uninterrupted seamless Kawung canvas from Hero to Footer!)
  if (currentTheme === 'heritage') {
    const isLightHeritage = colorVariant === 'ivory-gold';
    const heritageTexture = isLightHeritage ? 'texture-heritage-light' : 'texture-heritage';
    const heritageBg =
      colorVariant === 'indigo-batik'
        ? 'bg-[#101829] text-[#F3F4F8]'
        : colorVariant === 'maroon'
        ? 'bg-[#2A1014] text-[#FAF2EB]'
        : colorVariant === 'emerald-keraton'
        ? 'bg-[#10201A] text-[#F3F2EA]'
        : isLightHeritage
        ? 'bg-[#F8F3EA] text-[#2D2216]'
        : 'bg-[#1D1510] text-[#F8EFE2]';

    return (
      <div className={`${heritageBg} ${heritageTexture} min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <HeritageCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 bg-[#FFFDF8]/90 text-[#1D1510] border border-[#C89B54] flex items-center justify-center shadow-md transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px] font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <HeritageHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <HeritageCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <HeritageLoveStory data={activeData} colorVariant={colorVariant} />}
          <HeritageEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <HeritageGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <HeritageGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="heritage" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="heritage" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="heritage" colorVariant={colorVariant} />
        </div>
        <HeritageFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 3. TEMA CLASSIC (1 calm linen canvas + floating double-ruled ivory letterpress cards)
  if (currentTheme === 'classic') {
    const c = getClassicPalette(colorVariant);
    return (
      <div className={`${c.canvas} texture-linen min-h-screen font-sans ${c.main} overflow-x-hidden relative`}>
        {demoControl}
        <ClassicCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 bg-[#FCFBF7]/95 backdrop-blur-md border ${c.frame} flex items-center justify-center shadow-md transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className={`text-[11px] font-bold ${c.main}`}>{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <ClassicHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <ClassicCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <ClassicLoveStory data={activeData} colorVariant={colorVariant} />}
          <ClassicEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <ClassicGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <ClassicGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="classic" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="classic" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="classic" colorVariant={colorVariant} />
        </div>
        <ClassicFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 4. TEMA MODERN (Editorial Vogue wedding magazine on seamless warm obsidian)
  if (currentTheme === 'modern') {
    return (
      <div className="bg-[#100F0D] text-[#F5F0E6] min-h-screen font-sans overflow-x-hidden relative">
        {demoControl}
        <ModernCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 bg-[#161512]/85 backdrop-blur-md border border-white/20 text-[#F5F0E6] flex items-center justify-center shadow-lg transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px]">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <ModernHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <ModernCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <ModernLoveStory data={activeData} colorVariant={colorVariant} />}
          <ModernEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <ModernGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <ModernGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="modern" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="modern" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="modern" colorVariant={colorVariant} />
        </div>
        <ModernFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 5. TEMA CELESTIAL PEARL (Pearlescent watercolor wash + floating arch stationery cards)
  if (currentTheme === 'celestial') {
    const cel = getCelestialPalette(colorVariant);
    return (
      <div className={`${cel.shell} texture-paper min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <CelestialCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 ${cel.musicBtn} backdrop-blur-md border rounded-full flex items-center justify-center shadow-md transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px] font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <CelestialHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <CelestialCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <CelestialLoveStory data={activeData} colorVariant={colorVariant} />}
          <CelestialEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <CelestialGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <CelestialGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="celestial" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="celestial" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="celestial" colorVariant={colorVariant} />
        </div>
        <CelestialFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 6. TEMA VELVET NOIR (Haute-couture dark satin ballroom + antique brass arches)
  if (currentTheme === 'velvet') {
    const vel = getVelvetPalette(colorVariant);
    return (
      <div className={`${vel.shell} texture-obsidian min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <VelvetCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 ${vel.musicBtn} backdrop-blur-md border rounded-full flex items-center justify-center shadow-xl transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px] font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <VelvetHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <VelvetCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <VelvetLoveStory data={activeData} colorVariant={colorVariant} />}
          <VelvetEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <VelvetGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <VelvetGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="velvet" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="velvet" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="velvet" colorVariant={colorVariant} />
        </div>
        <VelvetFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 7. TEMA PAPER MINIMAL (Archival fine-art letterpress stationery)
  if (currentTheme === 'paper') {
    const pp = getPaperPalette(colorVariant);
    return (
      <div className={`${pp.canvas} ${pp.ink} min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <PaperCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 ${pp.canvas} ${pp.rule} backdrop-blur-md border flex items-center justify-center shadow-sm transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px] font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <PaperHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <PaperCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <PaperLoveStory data={activeData} colorVariant={colorVariant} />}
          <PaperEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <PaperGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <PaperGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="paper" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="paper" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="paper" colorVariant={colorVariant} />
        </div>
        <PaperFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 8. TEMA COASTAL LINEN (Sunlit Mediterranean villa breeze)
  if (currentTheme === 'coastal') {
    const cl = getCoastalPalette(colorVariant);
    return (
      <div className={`${cl.canvas} ${cl.ink} min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <CoastalCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 ${cl.card} backdrop-blur-md border rounded-full flex items-center justify-center shadow-md transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-[11px] font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <CoastalHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <CoastalCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <CoastalLoveStory data={activeData} colorVariant={colorVariant} />}
          <CoastalEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <CoastalGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <CoastalGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="coastal" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="coastal" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="coastal" colorVariant={colorVariant} />
        </div>
        <CoastalFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 9. TEMA DECO ATELIER (1920s Parisian Art Deco couture gala)
  if (currentTheme === 'deco') {
    const dc = getDecoPalette(colorVariant);
    return (
      <div className={`${dc.marble} min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <DecoCover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 ${dc.lacquer} backdrop-blur-md border ${dc.lacquerBorder} flex items-center justify-center shadow-xl transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className={`text-[11px] font-bold ${dc.lacquerAccent}`}>{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <DecoHero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <DecoCouple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <DecoLoveStory data={activeData} colorVariant={colorVariant} />}
          <DecoEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <DecoGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <DecoGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="deco" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="deco" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="deco" colorVariant={colorVariant} />
        </div>
        <DecoFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 14. TEMA MAHLIGAI NUSANTARA (Pilot Diorama 4-Layer Stage + Songket & Arch Editorial Below Hero)
  if (currentTheme === 'mahligai') {
    const mp = getMahligaiPalette(colorVariant);
    return (
      <div className={`${mp.canvas} ${mp.ink} min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <audio ref={audioRef} src={data.music_url} loop />

        {/* Audio toggle appears seamlessly after intro settles (zero overlap with Lewati button) */}
        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-4 right-4 z-[90] w-11 h-11 ${mp.card} ${mp.borderStrong} backdrop-blur-md border rounded-full flex items-center justify-center shadow-lg transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened && mahligaiIntroDone ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className={`text-[11px] font-bold ${mp.accent}`}>{isPlaying ? 'II' : '▶'}</span>
        </button>

        <MahligaiPetals active={isOpened && mahligaiIntroDone} colorHex={mp.petalHex} />

        <div className="relative w-full">
          <MahligaiHeroStage
            data={activeData}
            isOpened={isOpened}
            introDone={mahligaiIntroDone}
            introInstant={mahligaiInstant}
            handleOpen={handleOpen}
            onSkipIntro={handleSkipMahligaiIntro}
            tamu={tamu}
            imgSampul={imgSampul}
            colorVariant={colorVariant}
          />
          <MahligaiCouple data={activeData} colorVariant={colorVariant} />
          <MahligaiEvent data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showLoveStory && <MahligaiLoveStory data={activeData} colorVariant={colorVariant} />}
          {showGallery && <MahligaiGallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <MahligaiGift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="mahligai" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme="mahligai" colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme="mahligai" colorVariant={colorVariant} />
        </div>
        <MahligaiFloatingNav visible={isOpened && mahligaiIntroDone} colorVariant={colorVariant} />
      </div>
    );
  }

  // 11–13, 15–16. TEMA SCENIC PARALLAX LAINNYA (Serambi, Nabawi, Pavilion, Dewata, Chateau)
  const scenicThemes = {
    serambi: { pal: getSerambiPalette(colorVariant), Cover: SerambiCover, Hero: SerambiHero, Couple: SerambiCouple, LoveStory: SerambiLoveStory, Event: SerambiEvent, Gallery: SerambiGallery, Gift: SerambiGift, Nav: SerambiFloatingNav },
    nabawi: { pal: getNabawiPalette(colorVariant), Cover: NabawiCover, Hero: NabawiHero, Couple: NabawiCouple, LoveStory: NabawiLoveStory, Event: NabawiEvent, Gallery: NabawiGallery, Gift: NabawiGift, Nav: NabawiFloatingNav },
    pavilion: { pal: getPavilionPalette(colorVariant), Cover: PavilionCover, Hero: PavilionHero, Couple: PavilionCouple, LoveStory: PavilionLoveStory, Event: PavilionEvent, Gallery: PavilionGallery, Gift: PavilionGift, Nav: PavilionFloatingNav },
    dewata: { pal: getDewataPalette(colorVariant), Cover: DewataCover, Hero: DewataHero, Couple: DewataCouple, LoveStory: DewataLoveStory, Event: DewataEvent, Gallery: DewataGallery, Gift: DewataGift, Nav: DewataFloatingNav },
    chateau: { pal: getChateauPalette(colorVariant), Cover: ChateauCover, Hero: ChateauHero, Couple: ChateauCouple, LoveStory: ChateauLoveStory, Event: ChateauEvent, Gallery: ChateauGallery, Gift: ChateauGift, Nav: ChateauFloatingNav },
  };

  if (scenicThemes[currentTheme]) {
    const S = scenicThemes[currentTheme];
    const sp = S.pal;
    return (
      <div className={`${sp.canvas} ${sp.ink} min-h-screen font-sans overflow-x-hidden relative`}>
        {demoControl}
        <S.Cover
          data={activeData}
          isOpened={isOpened}
          handleOpen={handleOpen}
          tamu={tamu}
          imgSampul={imgSampul}
          colorVariant={colorVariant}
        />
        <audio ref={audioRef} src={data.music_url} loop />

        <button
          type="button"
          onClick={toggleAudio}
          className={`fixed top-5 right-5 z-[90] w-11 h-11 ${sp.card} ${sp.borderStrong} backdrop-blur-md border rounded-full flex items-center justify-center shadow-lg transition-all ${
            isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className={`text-[11px] font-bold ${sp.accent}`}>{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <S.Hero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
          <S.Couple data={activeData} colorVariant={colorVariant} />
          {showLoveStory && <S.LoveStory data={activeData} colorVariant={colorVariant} />}
          <S.Event data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <S.Gallery data={activeData} colorVariant={colorVariant} />}
          {showGift && <S.Gift data={activeData} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme={currentTheme} colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={activeData} theme={currentTheme} colorVariant={colorVariant} />
          <InvitationFooter data={activeData} theme={currentTheme} colorVariant={colorVariant} />
        </div>
        <S.Nav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 10. TEMA LUXURY (Unified full dark midnight obsidian + metallic accents)
  const lx = getLuxuryPalette(colorVariant);
  return (
    <div className={`bg-[#0A0D14] texture-obsidian min-h-screen font-sans text-[#F5F0E6] overflow-x-hidden relative ${lx.selection}`}>
      {demoControl}
      <Cover
        data={activeData}
        isOpened={isOpened}
        handleOpen={handleOpen}
        tamu={tamu}
        imgSampul={imgSampul}
        colorVariant={colorVariant}
      />

      <audio ref={audioRef} src={data.music_url} loop />
      <button
        type="button"
        onClick={toggleAudio}
        className={`fixed top-5 right-5 z-[90] w-11 h-11 bg-[#10131D]/85 backdrop-blur-md border ${lx.borderStrong} rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-105 ${
          isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
        } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-label="Toggle Musik"
      >
        <span className={`text-[11px] font-bold ${lx.icon}`}>{isPlaying ? 'II' : '▶'}</span>
      </button>

      <div className="relative w-full">
        <Hero data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />
        <Couple data={activeData} colorVariant={colorVariant} />
        {showLoveStory && <LoveStory data={activeData} colorVariant={colorVariant} />}
        <Event data={activeData} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showGallery && <Gallery data={activeData} imgSampul={imgSampul} colorVariant={colorVariant} />}
        {showGift && <Gift data={activeData} colorVariant={colorVariant} />}
        <Reveal direction="up">
          <Guestbook invitationId={data.id} theme="luxury" colorVariant={colorVariant} />
        </Reveal>
        <ClosingSection data={activeData} theme="luxury" colorVariant={colorVariant} />
        <InvitationFooter data={activeData} theme="luxury" colorVariant={colorVariant} />
      </div>

      <FloatingNav isOpened={isOpened} colorVariant={colorVariant} />
    </div>
  );
}