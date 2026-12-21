'use client';
import { useState, useEffect, useRef } from 'react';
import Reveal from '@/components/Reveal';
import Guestbook from '@/components/Guestbook';
import ClosingSection from '@/components/ClosingSection';
import InvitationFooter from '@/components/InvitationFooter';
import useSecurity from '@/hooks/useSecurity';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from '@/components/themes/classic/palette';
import { getLuxuryPalette } from '@/components/themes/luxury/palette';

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

export default function InvitationClient({ data, tamu }) {
  useSecurity();

  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const audioRef = useRef(null);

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
  };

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

  const imgSampul =
    data?.foto_sampul ||
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000';

  const currentTheme = data.theme || 'luxury';
  const colorVariant = data.theme_color || 'default';
  const tierCfg = getTierConfig(data.tier);
  const showLoveStory = tierCfg.allowLoveStory;
  const showGallery = tierCfg.maxGallery > 0 || tierCfg.allowVideoPrewedding;
  const showGift = tierCfg.allowDigitalGift || tierCfg.allowPhysicalGift || tierCfg.allowQris;

  // 1. TEMA BOTANICAL (1 continuous soft tinted paper canvas + floating watercolor stationery cards)
  if (currentTheme === 'botanical') {
    const botPalettes = {
      sage: { shell: 'bg-[#E7EDE3] text-[#243628]', border: 'border-[#CEDBC6]' },
      terracotta: { shell: 'bg-[#F0E2D8] text-[#4A261A]', border: 'border-[#E6C7B5]' },
      blush: { shell: 'bg-[#F2E4E8] text-[#4A2934]', border: 'border-[#E8CCD4]' },
      olive: { shell: 'bg-[#EAECE0] text-[#31361F]', border: 'border-[#D1D5BA]' },
    };
    const bp = botPalettes[colorVariant] || botPalettes.sage;

    return (
      <div className={`${bp.shell} texture-paper min-h-screen font-sans overflow-x-hidden relative`}>
        <BotanicalCover
          data={data}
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
          <BotanicalHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <BotanicalCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <BotanicalLoveStory data={data} colorVariant={colorVariant} />}
          <BotanicalEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <BotanicalGallery data={data} colorVariant={colorVariant} />}
          {showGift && <BotanicalGift data={data} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="botanical" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={data} theme="botanical" colorVariant={colorVariant} />
          <InvitationFooter data={data} theme="botanical" colorVariant={colorVariant} />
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
        : isLightHeritage
        ? 'bg-[#F8F3EA] text-[#2D2216]'
        : 'bg-[#1D1510] text-[#F8EFE2]';

    return (
      <div className={`${heritageBg} ${heritageTexture} min-h-screen font-sans overflow-x-hidden relative`}>
        <HeritageCover
          data={data}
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
          <HeritageHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <HeritageCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <HeritageLoveStory data={data} colorVariant={colorVariant} />}
          <HeritageEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <HeritageGallery data={data} colorVariant={colorVariant} />}
          {showGift && <HeritageGift data={data} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="heritage" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={data} theme="heritage" colorVariant={colorVariant} />
          <InvitationFooter data={data} theme="heritage" colorVariant={colorVariant} />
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
        <ClassicCover
          data={data}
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
          <ClassicHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <ClassicCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <ClassicLoveStory data={data} colorVariant={colorVariant} />}
          <ClassicEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <ClassicGallery data={data} colorVariant={colorVariant} />}
          {showGift && <ClassicGift data={data} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="classic" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={data} theme="classic" colorVariant={colorVariant} />
          <InvitationFooter data={data} theme="classic" colorVariant={colorVariant} />
        </div>
        <ClassicFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 4. TEMA MODERN (Editorial Vogue wedding magazine on seamless warm obsidian)
  if (currentTheme === 'modern') {
    return (
      <div className="bg-[#100F0D] text-[#F5F0E6] min-h-screen font-sans overflow-x-hidden relative">
        <ModernCover
          data={data}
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
          <ModernHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <ModernCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <ModernLoveStory data={data} colorVariant={colorVariant} />}
          <ModernEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <ModernGallery data={data} colorVariant={colorVariant} />}
          {showGift && <ModernGift data={data} colorVariant={colorVariant} />}
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme="modern" colorVariant={colorVariant} />
          </Reveal>
          <ClosingSection data={data} theme="modern" colorVariant={colorVariant} />
          <InvitationFooter data={data} theme="modern" colorVariant={colorVariant} />
        </div>
        <ModernFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 5. TEMA LUXURY (Unified full dark midnight obsidian + metallic accents)
  const lx = getLuxuryPalette(colorVariant);
  return (
    <div className={`bg-[#0A0D14] texture-obsidian min-h-screen font-sans text-[#F5F0E6] overflow-x-hidden relative ${lx.selection}`}>
      <Cover
        data={data}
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
        <Hero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
        <Couple data={data} colorVariant={colorVariant} />
        {showLoveStory && <LoveStory data={data} colorVariant={colorVariant} />}
        <Event data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showGallery && <Gallery data={data} imgSampul={imgSampul} colorVariant={colorVariant} />}
        {showGift && <Gift data={data} colorVariant={colorVariant} />}
        <Reveal direction="up">
          <Guestbook invitationId={data.id} theme="luxury" colorVariant={colorVariant} />
        </Reveal>
        <ClosingSection data={data} theme="luxury" colorVariant={colorVariant} />
        <InvitationFooter data={data} theme="luxury" colorVariant={colorVariant} />
      </div>

      <FloatingNav isOpened={isOpened} colorVariant={colorVariant} />
    </div>
  );
}