'use client';
import { useState, useEffect, useRef } from 'react';
import Reveal from '@/components/Reveal';
import Guestbook from '@/components/Guestbook';
import ClosingSection from '@/components/ClosingSection';
import { motion } from 'framer-motion';
import useSecurity from '@/hooks/useSecurity';
import { getTierConfig } from '@/lib/tierConfig';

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

  // 1. TEMA BOTANICAL
  if (currentTheme === 'botanical') {
    const botPalettes = {
      sage: {
        shell: 'bg-[#F4F6F1] text-[#253629]',
        border: 'border-[#CEDBC6]',
        rsvpBg: 'bg-[#F4F6F1] border-[#CEDBC6]',
        muted: 'text-[#5A6E5E]',
      },
      terracotta: {
        shell: 'bg-[#FAF3EE] text-[#4A261A]',
        border: 'border-[#E6C7B5]',
        rsvpBg: 'bg-[#FAF3EE] border-[#E6C7B5]',
        muted: 'text-[#7E5445]',
      },
      blush: {
        shell: 'bg-[#FAF4F5] text-[#4A2934]',
        border: 'border-[#E8CCD4]',
        rsvpBg: 'bg-[#FAF4F5] border-[#E8CCD4]',
        muted: 'text-[#825966]',
      },
      olive: {
        shell: 'bg-[#F5F5EE] text-[#31361F]',
        border: 'border-[#D1D5BA]',
        rsvpBg: 'bg-[#F5F5EE] border-[#D1D5BA]',
        muted: 'text-[#666C4D]',
      },
    };
    const bp = botPalettes[colorVariant] || botPalettes.sage;

    return (
      <div className={`${bp.shell} min-h-screen font-sans overflow-x-hidden relative`}>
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
          onClick={toggleAudio}
          className={`fixed top-6 right-6 z-[90] w-12 h-12 bg-white/90 border ${bp.border} rounded-full flex items-center justify-center shadow-lg transition-all ${
            isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-xs font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <BotanicalHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <BotanicalCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <BotanicalLoveStory data={data} colorVariant={colorVariant} />}
          <BotanicalEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <BotanicalGallery data={data} colorVariant={colorVariant} />}
          {showGift && <BotanicalGift data={data} colorVariant={colorVariant} />}
          <div id="rsvp" className={`${bp.rsvpBg} texture-paper border-t`}>
            <Reveal direction="up">
              <Guestbook invitationId={data.id} theme="botanical" colorVariant={colorVariant} />
            </Reveal>
          </div>
          <ClosingSection data={data} theme="botanical" colorVariant={colorVariant} />
          <footer className={`bg-white text-center py-20 pb-36 border-t ${bp.border}`}>
            <h2 className="text-4xl font-serif mb-4">
              {data.nama_wanita} &amp; {data.nama_pria}
            </h2>
            <p className={`text-[10px] font-bold tracking-[0.35em] uppercase ${bp.muted}`}>
              FluxWedding
            </p>
          </footer>
        </div>
        <BotanicalFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 2. TEMA HERITAGE
  if (currentTheme === 'heritage') {
    const isLightHeritage = colorVariant === 'ivory-gold';
    const heritageBg =
      colorVariant === 'indigo-batik'
        ? 'bg-[#101829] text-[#F3F4F8]'
        : colorVariant === 'maroon'
        ? 'bg-[#2A1014] text-[#FAF2EB]'
        : isLightHeritage
        ? 'bg-[#F8F3EA] text-[#2D2216]'
        : 'bg-[#1D1510] text-[#F8EFE2]';

    return (
      <div className={`${heritageBg} min-h-screen font-sans overflow-x-hidden relative`}>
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
          onClick={toggleAudio}
          className={`fixed top-6 right-6 z-[90] w-12 h-12 bg-white/90 text-[#1D1510] border border-[#C89B54] flex items-center justify-center shadow-lg transition-all ${
            isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
          } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Toggle Musik"
        >
          <span className="text-xs font-bold">{isPlaying ? 'II' : '▶'}</span>
        </button>

        <div className="relative w-full">
          <HeritageHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <HeritageCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <HeritageLoveStory data={data} colorVariant={colorVariant} />}
          <HeritageEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <HeritageGallery data={data} colorVariant={colorVariant} />}
          {showGift && <HeritageGift data={data} colorVariant={colorVariant} />}
          <div id="rsvp" className="border-t border-[#C89B54]/30">
            <Reveal direction="up">
              <Guestbook invitationId={data.id} theme="heritage" colorVariant={colorVariant} />
            </Reveal>
          </div>
          <ClosingSection data={data} theme="heritage" colorVariant={colorVariant} />
          <footer className="text-center py-20 pb-36 border-t border-[#C89B54]/30">
            <h2 className="text-4xl font-serif mb-4">
              {data.nama_wanita} &amp; {data.nama_pria}
            </h2>
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-60">
              FluxWedding
            </p>
          </footer>
        </div>
        <HeritageFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 3. TEMA CLASSIC
  if (currentTheme === 'classic') {
    return (
      <div className="bg-[#FCFBF7] min-h-screen font-sans text-stone-800 overflow-x-hidden relative selection:bg-stone-200">
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-stone-200/50 blur-[120px]"></div>
          <div className="absolute top-[30%] -right-[20%] w-[60vw] h-[60vw] rounded-full bg-amber-100/30 blur-[120px]"></div>
          <div className="absolute -bottom-[10%] left-[10%] w-[80vw] h-[80vw] rounded-full bg-stone-200/50 blur-[150px]"></div>

          {[
            { top: '5%', left: '10%', size: 240, delay: 0, op: 0.07 },
            { top: '15%', left: '80%', size: 80, delay: 2, op: 0.12 },
            { top: '35%', left: '50%', size: 200, delay: 4, op: 0.08 },
            { top: '60%', left: '5%', size: 60, delay: 1, op: 0.15 },
            { top: '85%', left: '15%', size: 300, delay: 6, op: 0.1 },
          ].map((ornament, i) => (
            <motion.div
              key={i}
              className="absolute text-stone-500"
              style={{
                top: ornament.top,
                left: ornament.left,
                width: ornament.size,
                height: ornament.size,
                opacity: ornament.op,
              }}
              animate={{
                y: [0, i % 2 === 0 ? -40 : 40, 0],
                x: [0, i % 3 === 0 ? 30 : -30, 0],
                rotate: [0, 360],
              }}
              transition={{ duration: 7 + i * 5, repeat: Infinity, ease: 'linear', delay: ornament.delay }}
            >
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M50 0 C50 25 75 50 100 50 C75 50 50 75 50 100 C50 75 25 50 0 50 C25 50 50 25 50 0 Z" />
              </svg>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10">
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
            onClick={toggleAudio}
            className={`fixed top-6 right-6 z-[90] w-12 h-12 bg-white/90 border border-stone-300 flex items-center justify-center shadow-lg transition-all hover:bg-stone-100 ${
              isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
            } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            {isPlaying ? (
              <span className="text-stone-800 text-xs tracking-widest">II</span>
            ) : (
              <span className="text-stone-800 text-xs tracking-widest">▶</span>
            )}
          </button>

          <div className="relative w-full">
            <ClassicHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
            <ClassicCouple data={data} colorVariant={colorVariant} />
            {showLoveStory && <ClassicLoveStory data={data} colorVariant={colorVariant} />}
            <ClassicEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
            {showGallery && <ClassicGallery data={data} colorVariant={colorVariant} />}
            {showGift && <ClassicGift data={data} colorVariant={colorVariant} />}

            <div id="rsvp" className="relative bg-white border-t border-stone-300 pt-10">
              <Reveal direction="up">
                <Guestbook invitationId={data.id} theme="classic" colorVariant={colorVariant} />
              </Reveal>
            </div>

            <ClosingSection data={data} theme="classic" colorVariant={colorVariant} />
            <footer className="bg-stone-100 text-stone-500 text-center py-20 pb-36 border-t border-stone-300">
              <Reveal direction="up">
                <h2 className="text-3xl font-serif text-stone-900 mb-6">
                  {data.nama_wanita} &amp; {data.nama_pria}
                </h2>
                <div className="w-10 h-px bg-stone-400 mx-auto my-6"></div>
                <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-800">
                  FluxWedding
                </p>
              </Reveal>
            </footer>
          </div>
          <ClassicFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
        </div>
      </div>
    );
  }

  // 4. TEMA MODERN
  if (currentTheme === 'modern') {
    return (
      <div className="bg-black min-h-screen font-sans selection:bg-amber-500 selection:text-white">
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
          onClick={toggleAudio}
          className={`fixed top-6 right-6 z-[90] w-12 h-12 bg-white text-black flex items-center justify-center shadow-[4px_4px_0px_rgba(245,158,11,1)] transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] ${
            isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {isPlaying ? (
            <span className="text-[10px] font-black tracking-tighter uppercase">Stop</span>
          ) : (
            <span className="text-[10px] font-black tracking-tighter uppercase">Play</span>
          )}
        </button>

        <div className="relative w-full">
          <ModernHero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
          <ModernCouple data={data} colorVariant={colorVariant} />
          {showLoveStory && <ModernLoveStory data={data} colorVariant={colorVariant} />}
          <ModernEvent data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
          {showGallery && <ModernGallery data={data} colorVariant={colorVariant} />}
          {showGift && <ModernGift data={data} colorVariant={colorVariant} />}

          <div id="rsvp" className="bg-stone-900 py-24 px-6 border-y border-white/5">
            <Reveal direction="up">
              <Guestbook invitationId={data.id} theme="modern" colorVariant={colorVariant} />
            </Reveal>
          </div>

          <ClosingSection data={data} theme="modern" colorVariant={colorVariant} />
          <footer className="bg-black text-center py-24 pb-36 border-t border-white/5">
            <h2 className="text-4xl font-black uppercase text-white tracking-tighter">
              {data.nama_wanita} <span className="text-amber-500">&amp;</span> {data.nama_pria}
            </h2>
            <p className="text-[10px] tracking-[0.4em] text-white/30 uppercase mt-8">FluxWedding</p>
          </footer>
        </div>

        <ModernFloatingNav isOpened={isOpened} colorVariant={colorVariant} />
      </div>
    );
  }

  // 5. TEMA LUXURY (DEFAULT)
  const luxuryStyles = {
    gold: { audio: 'text-amber-600', footer: 'text-amber-300', selection: 'selection:bg-amber-100' },
    silver: { audio: 'text-slate-500', footer: 'text-slate-300', selection: 'selection:bg-slate-200' },
    'rose-gold': { audio: 'text-rose-600', footer: 'text-rose-300', selection: 'selection:bg-rose-100' },
  };
  const curLux = luxuryStyles[colorVariant] || luxuryStyles.gold;

  return (
    <div className={`bg-slate-50 min-h-screen font-sans text-slate-800 overflow-x-hidden relative ${curLux.selection}`}>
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
        onClick={toggleAudio}
        className={`fixed top-6 right-6 z-[90] w-12 h-12 bg-white/70 backdrop-blur-md border border-slate-200 rounded-full flex items-center justify-center shadow-xl transition-all hover:bg-white hover:scale-110 ${
          isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
        } ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {isPlaying ? (
          <svg className={`w-5 h-5 ${curLux.audio}`} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-slate-400 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <div className="relative w-full">
        <Hero data={data} imgSampul={imgSampul} colorVariant={colorVariant} />
        <Couple data={data} colorVariant={colorVariant} />
        {showLoveStory && <LoveStory data={data} colorVariant={colorVariant} />}
        <Event data={data} timeLeft={timeLeft} colorVariant={colorVariant} />
        {showGallery && <Gallery data={data} imgSampul={imgSampul} colorVariant={colorVariant} />}
        {showGift && <Gift data={data} colorVariant={colorVariant} />}

        <div id="rsvp" className="relative bg-slate-50 border-t border-slate-200/50">
          <Reveal direction="up">
            <Guestbook invitationId={data.id} theme={data.theme} colorVariant={data.theme_color} />
          </Reveal>
        </div>

        <ClosingSection data={data} theme="luxury" colorVariant={colorVariant} />
        <footer className="bg-slate-950 text-white text-center py-24 pb-40 relative overflow-hidden">
          <Reveal direction="up">
            <h2 className={`text-5xl md:text-7xl font-serif italic mb-8 ${curLux.footer} drop-shadow-lg`}>
              {data.nama_wanita} &amp; {data.nama_pria}
            </h2>
            <p className="text-sm text-white/60 mb-16 tracking-[0.4em] uppercase font-light">
              #invitewithflux
            </p>
            <div className="w-20 h-px bg-white/20 mx-auto my-10"></div>
            <p className="text-xs font-bold text-white/60 tracking-[0.3em] uppercase mt-2">
              FluxWedding
            </p>
          </Reveal>
        </footer>
      </div>

      <FloatingNav isOpened={isOpened} colorVariant={colorVariant} />
    </div>
  );
}