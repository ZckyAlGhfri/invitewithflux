'use client';
import { useState, useEffect } from 'react';
import { submitRSVP, getGuestbook } from '@/lib/actions';
import { getClassicPalette } from '@/components/themes/classic/palette';
import { getCelestialPalette } from '@/components/themes/celestial/palette';
import { getVelvetPalette } from '@/components/themes/velvet/palette';
import { getPaperPalette } from '@/components/themes/paper/palette';
import { getCoastalPalette } from '@/components/themes/coastal/palette';
import { getDecoPalette } from '@/components/themes/deco/palette';
import { ClassicCornerTicks } from '@/components/ThemeOrnaments';
import { getScenicConfig, isScenicTheme } from '@/components/themes/scenic/themeRegistry';
import {
  ScenicArchCard,
  ScenicCornerFlorals,
  ScenicCrest,
  ScenicDivider,
  ScenicSectionAtmosphere,
  ScenicStageReveal,
  ScenicTextReveal,
} from '@/components/themes/scenic/ScenicPrimitives';
import {
  PavilionBotanicalCard,
  PavilionGarlandDivider,
} from '@/components/themes/pavilion/PavilionPrimitives';
import {
  ChateauCandlelightGlow,
  ChateauDivider,
  ChateauSectionHeader,
  ScenicTextReveal as ChateauTextReveal,
  getChateauSurface,
} from '@/components/themes/chateau/ChateauPrimitives';
import {
  NabawiGeometricDivider,
  NabawiSectionHeader,
  getNabawiSurface,
} from '@/components/themes/nabawi/NabawiPrimitives';
import {
  MahligaiSectionHeader,
  MahligaiSongketDivider,
  getMahligaiSurface,
} from '@/components/themes/mahligai/MahligaiPrimitives';

export default function Guestbook({ invitationId, theme = 'luxury', colorVariant = 'gold' }) {
  const [listUcapan, setListUcapan] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [statusNote, setStatusNote] = useState(null);

  useEffect(() => {
    async function fetchComments() {
      if (!invitationId) return;
      const data = await getGuestbook(invitationId);
      setListUcapan(data);
      setLoading(false);
    }
    fetchComments();
  }, [invitationId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusNote(null);
    const formData = new FormData(e.target);

    try {
      const response = await submitRSVP(invitationId, formData);
      e.target.reset();

      if (response && response.isDemo) {
        setListUcapan((prev) => [response.data, ...prev]);
        setStatusNote(response.message || 'Ucapan tersampaikan (Demo Mode).');
      } else {
        const newData = await getGuestbook(invitationId);
        setListUcapan(newData);
        setStatusNote('Terima kasih! Ucapan dan doa Anda telah tersimpan.');
      }
    } catch (error) {
      setStatusNote(error.message || 'Gagal mengirim ucapan.');
    }
    setIsSending(false);
  };

  const getColorData = (t, v) => {
    if (t === 'luxury') {
      const map = {
        gold: { accent: 'text-amber-300', border: 'border-amber-300/20', focus: 'focus:border-amber-300/60', btn: 'bg-amber-300 hover:bg-amber-200 text-[#0B0D14]' },
        silver: { accent: 'text-slate-200', border: 'border-slate-300/20', focus: 'focus:border-slate-300/60', btn: 'bg-slate-200 hover:bg-white text-[#0B0D14]' },
        'rose-gold': { accent: 'text-rose-300', border: 'border-rose-300/20', focus: 'focus:border-rose-300/60', btn: 'bg-rose-300 hover:bg-rose-200 text-[#0B0D14]' },
        champagne: { accent: 'text-[#E5CFA8]', border: 'border-[#E5CFA8]/22', focus: 'focus:border-[#E5CFA8]/60', btn: 'bg-[#E5CFA8] hover:bg-[#EFE0C3] text-[#0B0D14]' },
        'emerald-noir': { accent: 'text-emerald-300', border: 'border-emerald-300/20', focus: 'focus:border-emerald-300/60', btn: 'bg-emerald-300 hover:bg-emerald-200 text-[#071510]' },
      };
      return map[v] || map.gold;
    }
    if (t === 'classic') {
      return getClassicPalette(v);
    }
    if (t === 'celestial') {
      return getCelestialPalette(v);
    }
    if (t === 'velvet') {
      return getVelvetPalette(v);
    }
    if (t === 'paper') {
      return getPaperPalette(v);
    }
    if (t === 'coastal') {
      return getCoastalPalette(v);
    }
    if (t === 'deco') {
      return getDecoPalette(v);
    }
    if (t === 'modern') {
      const map = {
        slate: { text: 'text-[#C8D1DC]', focus: 'focus:border-[#C8D1DC]/70' },
        indigo: { text: 'text-[#B5C0F0]', focus: 'focus:border-[#B5C0F0]/70' },
        rose: { text: 'text-[#E5B5C0]', focus: 'focus:border-[#E5B5C0]/70' },
        teal: { text: 'text-[#A6D3CB]', focus: 'focus:border-[#A6D3CB]/70' },
        amber: { text: 'text-[#E2C289]', focus: 'focus:border-[#E2C289]/70' },
        ivory: { text: 'text-[#EFE8DB]', focus: 'focus:border-[#EFE8DB]/70' },
        burgundy: { text: 'text-[#D28A96]', focus: 'focus:border-[#D28A96]/70' },
      };
      return map[v] || map.amber;
    }
    if (t === 'botanical') {
      const map = {
        sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', inner: 'bg-[#F5F8F2] border-[#DDE7D8]', border: 'border-[#CEDBC6]', text: 'text-[#243628]', muted: 'text-[#556B59]', accent: 'text-[#4F6E52]', btn: 'bg-[#2E4632] hover:bg-[#3F5E44] text-white' },
        terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', inner: 'bg-[#FAF3EE] border-[#EBD4C6]', border: 'border-[#E6C7B5]', text: 'text-[#4A261A]', muted: 'text-[#7E5445]', accent: 'text-[#A85032]', btn: 'bg-[#8F4026] hover:bg-[#A64E31] text-white' },
        blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', inner: 'bg-[#FAF3F5] border-[#EDD5DC]', border: 'border-[#E8CCD4]', text: 'text-[#4A2934]', muted: 'text-[#825966]', accent: 'text-[#A05069]', btn: 'bg-[#7E3F53] hover:bg-[#944D64] text-white' },
        olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', inner: 'bg-[#F5F6EE] border-[#DCE0C7]', border: 'border-[#D1D5BA]', text: 'text-[#31361F]', muted: 'text-[#666C4D]', accent: 'text-[#5E6831]', btn: 'bg-[#4B5326] hover:bg-[#5E6831] text-white' },
        eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', inner: 'bg-[#F1F6F6] border-[#CFE0DF]', border: 'border-[#C4D7D6]', text: 'text-[#213636]', muted: 'text-[#4F6B6B]', accent: 'text-[#3D6666]', btn: 'bg-[#2E5252] hover:bg-[#3B6868] text-white' },
        cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', inner: 'bg-[#F7F1EC] border-[#E0CEBF]', border: 'border-[#D7C0AD]', text: 'text-[#40281B]', muted: 'text-[#755340]', accent: 'text-[#7A4B33]', btn: 'bg-[#633B27] hover:bg-[#7A4B33] text-white' },
      };
      return map[v] || map.sage;
    }
    if (t === 'heritage') {
      const map = {
        teak: { card: 'bg-[#231A14]/75 border-[#C89B54]/40 text-[#F8EFE2]', input: 'bg-[#1D1510]/80 border-[#C89B54]/35 text-[#F8EFE2]', label: 'text-[#D6A65A]', btn: 'bg-[#C89B54] hover:bg-[#D9AC65] text-[#1D1510]', muted: 'text-[#CBBBA6]' },
        'ivory-gold': { card: 'bg-[#FFFDF8]/85 border-[#C59B43]/50 text-[#2D2216]', input: 'bg-[#F8F3EA] border-[#C59B43]/40 text-[#2D2216]', label: 'text-[#B2832A]', btn: 'bg-[#2D2216] hover:bg-[#463624] text-[#F8F3EA]', muted: 'text-[#6D5B47]' },
        'indigo-batik': { card: 'bg-[#151F34]/75 border-[#D3A85E]/40 text-[#F3F4F8]', input: 'bg-[#101829]/80 border-[#D3A85E]/35 text-[#F3F4F8]', label: 'text-[#E1B66B]', btn: 'bg-[#E1B66B] hover:bg-[#ECC57F] text-[#101829]', muted: 'text-[#B0BED4]' },
        maroon: { card: 'bg-[#331419]/75 border-[#D4A359]/40 text-[#FAF2EB]', input: 'bg-[#2A1014]/80 border-[#D4A359]/35 text-[#FAF2EB]', label: 'text-[#E3B56C]', btn: 'bg-[#E3B56C] hover:bg-[#F0C682] text-[#2A1014]', muted: 'text-[#D8BFC2]' },
        'emerald-keraton': { card: 'bg-[#172E25]/75 border-[#D8B268]/40 text-[#F3F2EA]', input: 'bg-[#10201A]/80 border-[#D8B268]/35 text-[#F3F2EA]', label: 'text-[#DFBD78]', btn: 'bg-[#DFBD78] hover:bg-[#ECD094] text-[#10201A]', muted: 'text-[#BCC9C1]' },
      };
      return map[v] || map.teak;
    }
    if (isScenicTheme(t)) return getScenicConfig(t).getPalette(v);
    return {};
  };

  const c = getColorData(theme, colorVariant);
  const scenicCfg = isScenicTheme(theme) ? getScenicConfig(theme) : null;
  const isPavilion = theme === 'pavilion';
  const isChateau = theme === 'chateau';
  const isNabawi = theme === 'nabawi';
  const isMahligai = theme === 'mahligai';

  const chateauSurface = isChateau ? getChateauSurface(c, 'light') : null;
  const nabawiSurface = isNabawi ? getNabawiSurface(c, 'light') : null;
  const mahligaiSurface = isMahligai ? getMahligaiSurface(c, 'light') : null;

  const scenicStyle = scenicCfg
    ? {
        section:
          isChateau
            ? `relative overflow-hidden px-5 sm:px-10 py-16 sm:py-24 ${chateauSurface.canvas}`
            : isNabawi
            ? `relative overflow-hidden px-5 sm:px-10 py-16 sm:py-22 ${nabawiSurface.canvas}`
            : isMahligai
            ? `relative overflow-hidden px-5 sm:px-10 py-16 sm:py-22 ${mahligaiSurface.canvas}`
            : isPavilion
            ? `relative overflow-hidden px-5 sm:px-10 py-16 sm:py-24 ${c.canvas}`
            : `relative overflow-hidden px-5 sm:px-14 py-16 sm:py-24 ${c.canvas}`,
        wrap: isPavilion || isNabawi || isMahligai
          ? 'relative z-10 max-w-5xl mx-auto'
          : isChateau
          ? 'relative z-10 max-w-3xl mx-auto'
          : 'relative z-10 max-w-3xl mx-auto',
        title: `text-3xl sm:text-5xl font-serif ${isChateau ? chateauSurface.ink : isNabawi ? nabawiSurface.ink : isMahligai ? mahligaiSurface.ink : c.ink} mb-2`,
        sub: `${isChateau ? chateauSurface.muted : isNabawi ? nabawiSurface.muted : isMahligai ? mahligaiSurface.muted : c.muted} text-xs sm:text-sm italic font-serif`,
        container: 'mb-10',
        label: `text-[10px] font-bold uppercase tracking-[0.26em] ${isChateau ? chateauSurface.accent : isNabawi ? nabawiSurface.accent : isMahligai ? mahligaiSurface.accent : c.accent}`,
        input: isChateau
          ? `w-full min-h-[44px] px-4 py-3 ${chateauSurface.input} border ${chateauSurface.borderStrong} rounded-sm outline-none text-sm ${chateauSurface.focus || ''}`
          : isNabawi
          ? `w-full min-h-[44px] px-4 py-3 ${nabawiSurface.input} border ${nabawiSurface.borderStrong} rounded-sm outline-none text-sm ${nabawiSurface.focus || ''}`
          : isMahligai
          ? `w-full min-h-[44px] px-4 py-3 ${mahligaiSurface.input} border ${mahligaiSurface.borderStrong} rounded-sm outline-none text-sm ${mahligaiSurface.focus || ''}`
          : `w-full min-h-[44px] px-4 py-3 ${c.isDark ? 'bg-black/25 text-white placeholder:text-white/35' : 'bg-white text-slate-900 placeholder:text-slate-400'} border ${c.borderStrong || c.border} rounded-xl outline-none text-sm ${c.focus || ''}`,
        button: isChateau
          ? `w-full min-h-[44px] py-3.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.24em] transition-colors cursor-pointer ${chateauSurface.btn}`
          : isNabawi
          ? `w-full min-h-[44px] py-3.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.24em] transition-colors cursor-pointer ${nabawiSurface.btn}`
          : isMahligai
          ? `w-full min-h-[44px] py-3.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.24em] transition-colors cursor-pointer ${mahligaiSurface.btn}`
          : `w-full min-h-[44px] py-3.5 ${isPavilion ? 'rounded-xl' : 'rounded-full'} text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${c.btn}`,
        pesan: isChateau
          ? `divide-y ${chateauSurface.border} max-h-[520px] overflow-y-auto pr-1 custom-scrollbar`
          : isNabawi
          ? `divide-y ${nabawiSurface.border} max-h-[500px] overflow-y-auto pr-1 custom-scrollbar`
          : isMahligai
          ? `divide-y ${mahligaiSurface.border} max-h-[500px] overflow-y-auto pr-1 custom-scrollbar`
          : isPavilion
          ? 'space-y-3.5 max-h-[540px] overflow-y-auto pr-1 custom-scrollbar'
          : 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
        item: isChateau || isNabawi || isMahligai
          ? 'py-5 px-2 sm:px-3'
          : `${c.card} border ${c.borderStrong || c.border} rounded-2xl p-5 shadow-sm`,
        name: `font-serif text-lg ${isChateau ? chateauSurface.ink : isNabawi ? nabawiSurface.ink : isMahligai ? mahligaiSurface.ink : c.ink}`,
        badgeBase: `text-[9px] px-2.5 py-0.5 font-semibold uppercase tracking-wider ${isPavilion || isChateau || isNabawi || isMahligai ? 'rounded-sm' : 'rounded-full'}`,
        text: `${isChateau ? chateauSurface.muted : isNabawi ? nabawiSurface.muted : isMahligai ? mahligaiSurface.muted : c.muted} text-xs sm:text-sm leading-relaxed`,
        tanggal: `text-[10px] ${isChateau ? chateauSurface.muted : isNabawi ? nabawiSurface.muted : isMahligai ? mahligaiSurface.muted : c.muted} opacity-75`,
      }
    : null;

  const styles = {
    luxury: {
      section: 'py-20 sm:py-24 px-5 sm:px-6 bg-transparent',
      wrap: 'max-w-3xl mx-auto',
      title: 'text-3xl sm:text-5xl font-serif italic text-[#F5F0E6] mb-3',
      sub: 'text-[#C8C2B8]/70 text-xs sm:text-sm italic font-serif',
      container: `bg-white/[0.03] backdrop-blur-sm p-6 sm:p-10 rounded-[2rem] border ${c.border} stationery-card-dark mb-8`,
      label: `text-[10px] font-bold uppercase tracking-[0.26em] ${c.accent}`,
      input: `w-full px-4 py-3.5 bg-[#0A0D14]/70 border ${c.border} rounded-xl outline-none transition-colors text-[#F5F0E6] placeholder:text-[#C8C2B8]/35 text-sm ${c.focus}`,
      button: `w-full py-3.5 rounded-full font-bold tracking-[0.22em] uppercase text-[10px] transition-colors active:scale-[0.98] ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[520px] overflow-y-auto pr-1 custom-scrollbar',
      item: `bg-white/[0.03] p-5 sm:p-6 rounded-2xl border ${c.border}`,
      name: 'font-serif text-lg text-[#F5F0E6]',
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-semibold uppercase tracking-wider rounded-full',
      text: 'text-[#C8C2B8]/80 text-xs sm:text-sm leading-relaxed',
      tanggal: 'text-[10px] text-[#C8C2B8]/45',
    },
    classic: {
      section: 'px-3.5 sm:px-6 py-3 sm:py-4 bg-transparent',
      wrap: `max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`,
      innerWrap: `relative border ${c.frame} px-6 sm:px-10 py-12 sm:py-16`,
      title: `text-3xl sm:text-4xl font-serif ${c.main} mb-2`,
      sub: `${c.muted} font-serif italic text-xs sm:text-sm`,
      container: `p-6 sm:p-8 border ${c.inner} mb-8`,
      label: `${c.accent} font-bold text-[10px] uppercase tracking-[0.26em]`,
      input: `w-full bg-[#FCFBF7] border ${c.frame} px-3.5 py-3 outline-none transition-colors ${c.main} text-sm`,
      button: `w-full py-3.5 font-bold uppercase tracking-[0.24em] text-[10px] transition-colors ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `p-5 border ${c.inner}`,
      name: `font-serif text-lg ${c.main}`,
      badgeBase: 'text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider border',
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-60`,
    },
    modern: {
      section: 'py-20 sm:py-24 px-5 sm:px-6 bg-transparent',
      wrap: 'max-w-3xl mx-auto',
      title: 'text-3xl sm:text-5xl font-serif italic text-[#F5F0E6] mb-2',
      sub: 'text-[#F5F0E6]/55 uppercase text-[10px] tracking-[0.35em]',
      container: 'border border-white/15 bg-white/[0.025] p-6 sm:p-10 mb-8',
      label: `${c.text} uppercase tracking-[0.28em] text-[10px] font-semibold`,
      input: `w-full bg-[#100F0D]/80 border border-white/15 px-4 py-3.5 outline-none transition-colors text-[#F5F0E6] placeholder:text-white/30 text-sm ${c.focus}`,
      button: 'w-full py-4 bg-[#F5F0E6] text-[#100F0D] font-semibold uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-colors',
      pesan: 'space-y-4 max-h-[520px] overflow-y-auto pr-1 custom-scrollbar',
      item: 'border-b border-white/12 pb-5',
      name: 'font-serif text-lg text-[#F5F0E6]',
      badgeBase: 'text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider border border-white/20',
      text: 'text-[#F5F0E6]/70 text-xs sm:text-sm leading-relaxed',
      tanggal: 'text-[10px] text-[#F5F0E6]/40',
    },
    botanical: {
      section: 'px-3.5 sm:px-6 py-3 sm:py-4 bg-transparent',
      wrap: `max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16`,
      title: `text-3xl sm:text-4xl font-serif ${c.text} mb-2`,
      sub: `${c.muted} text-xs sm:text-sm italic font-serif`,
      container: `${c.inner} p-5 sm:p-8 rounded-2xl border mb-8`,
      label: `text-[10px] font-bold uppercase tracking-[0.22em] ${c.accent}`,
      input: `w-full px-4 py-3 bg-white border ${c.border} rounded-xl outline-none ${c.text} text-sm`,
      button: `w-full py-3.5 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `${c.inner} p-5 rounded-2xl border`,
      name: `font-serif text-lg font-semibold ${c.text}`,
      badgeBase: 'text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider rounded-full',
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-65`,
    },
    heritage: {
      section: 'py-16 sm:py-24 px-4 sm:px-6 bg-transparent',
      wrap: 'max-w-3xl mx-auto',
      title: `text-3xl sm:text-5xl font-serif ${theme === 'heritage' && colorVariant === 'ivory-gold' ? 'text-[#2D2216]' : 'text-[#F8EFE2]'} mb-3`,
      sub: `${theme === 'heritage' && colorVariant === 'ivory-gold' ? 'text-[#6D5B47]' : 'text-[#CBBBA6]'} font-serif italic text-xs sm:text-sm`,
      container: `p-6 sm:p-9 border backdrop-blur-[2px] ${c.card} mb-8`,
      label: `text-[10px] font-bold uppercase tracking-[0.24em] ${c.label}`,
      input: `w-full px-4 py-3 border ${c.input} outline-none text-sm`,
      button: `w-full py-3.5 text-[10px] font-bold uppercase tracking-[0.25em] transition-colors ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `p-5 border backdrop-blur-[2px] ${c.card}`,
      name: 'font-serif text-lg font-semibold',
      badgeBase: 'text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider',
      text: `text-xs sm:text-sm leading-relaxed ${c.muted}`,
      tanggal: 'text-[10px] opacity-60',
    },
    celestial: {
      section: 'px-3.5 sm:px-6 py-3 sm:py-4 bg-transparent',
      wrap: `max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16`,
      title: 'text-3xl sm:text-4xl font-serif italic mb-2',
      sub: `${c.muted} text-xs sm:text-sm italic font-serif`,
      container: `${c.inner} p-5 sm:p-8 rounded-2xl border mb-8`,
      label: `text-[10px] font-bold uppercase tracking-[0.24em] ${c.accent}`,
      input: `w-full px-4 py-3 bg-white border ${c.archBorder} rounded-xl outline-none text-sm`,
      button: `w-full py-3.5 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `${c.inner} p-5 rounded-2xl border`,
      name: 'font-serif text-lg font-medium',
      badgeBase: 'text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider rounded-full',
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-65`,
    },
    velvet: {
      section: 'px-4 sm:px-6 py-12 sm:py-16 bg-transparent',
      wrap: 'max-w-3xl mx-auto',
      title: 'text-3xl sm:text-5xl font-serif italic mb-2',
      sub: `${c.muted} text-xs sm:text-sm italic font-serif`,
      container: `${c.card} border p-6 sm:p-9 rounded-2xl stationery-card-dark mb-8`,
      label: `text-[10px] font-bold uppercase tracking-[0.28em] ${c.brass}`,
      input: `w-full px-4 py-3 bg-black/35 border ${c.border} rounded-xl outline-none text-sm placeholder:opacity-45`,
      button: `w-full py-3.5 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `${c.card} border p-5 rounded-xl`,
      name: 'font-serif text-lg',
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-semibold uppercase tracking-wider rounded-full',
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-60`,
    },
    paper: {
      section: `px-6 sm:px-10 py-16 sm:py-24 ${c.canvas}`,
      wrap: 'max-w-4xl mx-auto',
      title: `text-3xl sm:text-5xl font-serif font-normal tracking-[-0.02em] ${c.ink} mb-2`,
      sub: `${c.muted} text-xs sm:text-sm`,
      container: `py-8 border-y ${c.rule} mb-10`,
      label: `text-[10px] font-semibold uppercase tracking-[0.26em] ${c.accent}`,
      input: `w-full px-3.5 py-3 border outline-none text-sm ${c.input}`,
      button: `w-full py-3.5 text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors cursor-pointer ${c.btn}`,
      pesan: `divide-y ${c.rule} max-h-[500px] overflow-y-auto pr-1 custom-scrollbar`,
      item: 'py-5',
      name: `font-serif text-lg ${c.ink}`,
      badgeBase: 'text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider border',
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-65`,
    },
    coastal: {
      section: `px-6 sm:px-10 py-16 sm:py-24 ${c.canvas}`,
      wrap: 'max-w-3xl mx-auto',
      title: `text-3xl sm:text-5xl font-serif italic ${c.ink} mb-2`,
      sub: `${c.muted} text-xs sm:text-sm italic font-serif`,
      container: `${c.seaBand} border ${c.border} rounded-3xl p-6 sm:p-9 mb-8`,
      label: `text-[10px] font-semibold uppercase tracking-[0.26em] ${c.accent}`,
      input: `w-full px-4 py-3 bg-white border ${c.border} rounded-xl outline-none text-sm ${c.ink}`,
      button: `w-full py-3.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `${c.seaBand} border ${c.border} rounded-2xl p-5`,
      name: `font-serif text-lg ${c.ink}`,
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-semibold uppercase tracking-wider rounded-full',
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-65`,
    },
    deco: {
      section: `px-8 sm:px-12 py-20 sm:py-28 ${c.marble}`,
      wrap: 'max-w-3xl mx-auto',
      title: `text-3xl sm:text-5xl font-serif tracking-wide ${c.ink} mb-2`,
      sub: `${c.muted} text-xs sm:text-sm italic font-serif`,
      container: `bg-white/80 border ${c.border} p-6 sm:p-9 mb-8`,
      label: `text-[10px] font-bold uppercase tracking-[0.28em] ${c.accent}`,
      input: `w-full px-4 py-3 border outline-none text-sm ${c.input}`,
      button: `w-full py-3.5 text-[10px] font-bold uppercase tracking-[0.26em] transition-colors cursor-pointer ${c.btn}`,
      pesan: 'space-y-3.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
      item: `bg-white/75 border ${c.border} p-5`,
      name: `font-serif text-lg tracking-wide ${c.ink}`,
      badgeBase: `text-[9px] px-2 py-0.5 font-semibold uppercase tracking-wider border ${c.border}`,
      text: `${c.muted} text-xs sm:text-sm leading-relaxed`,
      tanggal: `text-[10px] ${c.muted} opacity-65`,
    },
  };

  const getBadgeColor = (status, currentTheme) => {
    const map = {
      luxury: { Hadir: 'bg-emerald-500/15 text-emerald-200', 'Tidak Hadir': 'bg-rose-500/15 text-rose-200', 'Masih Ragu': 'bg-amber-500/15 text-amber-200' },
      classic: { Hadir: 'border-stone-300 text-stone-700', 'Tidak Hadir': 'border-stone-300 text-stone-500', 'Masih Ragu': 'border-stone-300 text-stone-600' },
      modern: { Hadir: 'text-emerald-200', 'Tidak Hadir': 'text-rose-200', 'Masih Ragu': 'text-amber-200' },
      botanical: { Hadir: 'bg-emerald-100/80 text-emerald-900', 'Tidak Hadir': 'bg-rose-100/80 text-rose-900', 'Masih Ragu': 'bg-amber-100/80 text-amber-900' },
      celestial: { Hadir: 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': 'bg-amber-50 text-amber-900 border border-amber-200' },
      velvet: { Hadir: 'bg-emerald-400/15 text-emerald-200', 'Tidak Hadir': 'bg-rose-400/15 text-rose-200', 'Masih Ragu': 'bg-amber-400/15 text-amber-200' },
      paper: { Hadir: 'border-slate-500 text-slate-900', 'Tidak Hadir': 'border-slate-300 text-slate-500', 'Masih Ragu': 'border-slate-300 text-slate-600' },
      coastal: { Hadir: 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': 'bg-amber-50 text-amber-900 border border-amber-200' },
      deco: { Hadir: 'bg-emerald-50 text-emerald-900 border-emerald-200', 'Tidak Hadir': 'bg-rose-50 text-rose-900 border-rose-200', 'Masih Ragu': 'bg-amber-50 text-amber-900 border-amber-200' },
      heritage: { Hadir: 'bg-emerald-900/50 text-emerald-200 border border-emerald-700/60', 'Tidak Hadir': 'bg-red-900/50 text-red-200 border border-red-700/60', 'Masih Ragu': 'bg-amber-900/50 text-amber-200 border border-amber-700/60' },
      serambi: { Hadir: c.isDark ? 'bg-emerald-500/15 text-emerald-200' : 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': c.isDark ? 'bg-rose-500/15 text-rose-200' : 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': c.isDark ? 'bg-amber-500/15 text-amber-200' : 'bg-amber-50 text-amber-900 border border-amber-200' },
      nabawi: { Hadir: 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': 'bg-amber-50 text-amber-900 border border-amber-200' },
      pavilion: { Hadir: c.isDark ? 'bg-emerald-500/15 text-emerald-200' : 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': c.isDark ? 'bg-rose-500/15 text-rose-200' : 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': c.isDark ? 'bg-amber-500/15 text-amber-200' : 'bg-amber-50 text-amber-900 border border-amber-200' },
      mahligai: { Hadir: 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': 'bg-amber-50 text-amber-900 border border-amber-200' },
      dewata: { Hadir: c.isDark ? 'bg-emerald-500/15 text-emerald-200' : 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': c.isDark ? 'bg-rose-500/15 text-rose-200' : 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': c.isDark ? 'bg-amber-500/15 text-amber-200' : 'bg-amber-50 text-amber-900 border border-amber-200' },
      chateau: { Hadir: 'bg-emerald-50 text-emerald-900 border border-emerald-200', 'Tidak Hadir': 'bg-rose-50 text-rose-900 border border-rose-200', 'Masih Ragu': 'bg-amber-50 text-amber-900 border border-amber-200' },
    };
    return map[currentTheme]?.[status] || 'opacity-70';
  };

  const current = scenicStyle || styles[theme] || styles.luxury;

  const formBlock = (
    <>
      {statusNote && (
        <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
          {statusNote}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5 text-left">
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`website-${invitationId}`}>Website</label>
          <input
            id={`website-${invitationId}`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <label className={`block mb-2 ${current.label}`}>Nama Lengkap</label>
          <input type="text" name="nama" maxLength={80} placeholder="Masukkan nama Anda" className={current.input} required />
        </div>

        <div>
          <label className={`block mb-2 ${current.label}`}>Konfirmasi Kehadiran</label>
          <select name="kehadiran" className={current.input} required>
            <option value="Hadir">Hadir</option>
            <option value="Tidak Hadir">Tidak Hadir</option>
            <option value="Masih Ragu">Masih Ragu</option>
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${current.label}`}>Ucapan &amp; Doa</label>
          <textarea name="pesan" rows="4" maxLength={500} placeholder="Tuliskan ucapan Anda..." className={current.input + ' resize-none'} required />
        </div>

        <button type="submit" disabled={isSending} className={current.button}>
          {isSending ? 'Mengirim...' : 'Kirim Ucapan'}
        </button>
      </form>
    </>
  );

  const messageList = (
    <div className={current.pesan}>
      {loading ? (
        <p className="text-center opacity-55 italic font-serif text-sm">Memuat doa &amp; harapan...</p>
      ) : listUcapan.length > 0 ? (
        listUcapan.map((item, idx) => (
          <div
            key={item.id}
            className={`${current.item} ${isPavilion && idx % 2 === 1 ? 'sm:ml-4' : ''}`}
          >
            <div className="flex justify-between items-start mb-2 gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className={current.name}>{item.nama}</h4>
                <span className={`${current.badgeBase} ${getBadgeColor(item.kehadiran, theme)}`}>
                  {item.kehadiran}
                </span>
              </div>
              <span className={current.tanggal}>{new Date(item.created_at).toLocaleDateString('id-ID')}</span>
            </div>
            <p className={current.text}>{item.pesan}</p>
          </div>
        ))
      ) : (
        <p className="text-center opacity-55 font-serif italic text-sm">Belum ada ucapan. Jadilah yang pertama!</p>
      )}
    </div>
  );

  if (isPavilion) {
    return (
      <>
        <PavilionGarlandDivider palette={c} />
        <section id="rsvp" className={current.section}>
          <div className={current.wrap}>
            <ScenicTextReveal duration={0.68} className="mb-10 sm:mb-12 md:max-w-lg text-left">
              <p className={`text-[10px] font-bold uppercase tracking-[0.34em] ${c.accent} mb-2.5`}>
                Doa &amp; Kehadiran
              </p>
              <h2 className={current.title}>Ucapan &amp; Doa</h2>
              <p className={current.sub}>Berikan doa restu Anda untuk kedua mempelai</p>
            </ScenicTextReveal>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 items-start">
              <div className="md:col-span-6">
                <PavilionBotanicalCard
                  palette={c}
                  frameVariant="left"
                  frameDuration={2.25}
                  corners="tr-bl"
                  cornerSizeClass="w-28 sm:w-32"
                  innerClassName="pt-10 pb-14 pl-6 pr-12 sm:pt-11 sm:pb-16 sm:pl-9 sm:pr-16"
                >
                  <ScenicTextReveal duration={0.68}>{formBlock}</ScenicTextReveal>
                </PavilionBotanicalCard>
              </div>

              <div className="md:col-span-6 md:mt-7">
                {messageList}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (isChateau) {
    return (
      <>
        <ChateauDivider palette={c} tone="light" />
        <section id="rsvp" className={current.section}>
          <ChateauCandlelightGlow palette={c} tone="light" />
          <div className={current.wrap}>
            <ChateauSectionHeader
              roman="VII"
              kicker="Registrasi Tamu"
              title="Buku Tamu"
              subtitle="Berikan doa restu Anda untuk kedua mempelai"
              palette={c}
              tone="light"
              className="mb-8 sm:mb-10 text-center"
            />

            {/* Formal horizontal-ruled parchment guest registry book */}
            <div className={`relative border-y-2 ${chateauSurface.borderStrong} ${chateauSurface.card} shadow-[0_14px_38px_rgba(16,12,8,0.08)] mb-10`}>
              <div className="border-y my-1 px-5 py-8 sm:px-10 sm:py-11" style={{ borderColor: chateauSurface.strokeLight }}>
                <div className={`flex items-center justify-between gap-2 pb-4 mb-6 border-b text-[10px] font-bold uppercase tracking-[0.26em] ${chateauSurface.border} ${chateauSurface.accent}`}>
                  <span>Catatan Kehadiran</span>
                  <span>No. Seri · {String(listUcapan.length + 1).padStart(2, '0')}</span>
                </div>
                <ChateauTextReveal duration={0.68}>{formBlock}</ChateauTextReveal>
              </div>
            </div>

            {/* Guest Ledger Entries */}
            <div className={`border-y-2 ${chateauSurface.borderStrong} ${chateauSurface.innerCard}`}>
              <div className="border-y my-1 px-4 sm:px-7 py-4" style={{ borderColor: chateauSurface.strokeLight }}>
                <div className={`flex items-center justify-between pb-3 border-b text-[10px] font-bold uppercase tracking-[0.26em] ${chateauSurface.border} ${chateauSurface.accent}`}>
                  <span>Daftar Ucapan &amp; Doa</span>
                  <span>{listUcapan.length} Tamu</span>
                </div>
                {messageList}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (isNabawi) {
    return (
      <>
        <NabawiGeometricDivider palette={c} tone="light" compact />
        <section id="rsvp" className={current.section}>
          <div className={current.wrap}>
            <NabawiSectionHeader
              kicker="Kehadiran & Doa"
              title="Buku Tamu"
              subtitle="Berikan doa restu Anda untuk kedua mempelai"
              palette={c}
              tone="light"
              className="mb-10 sm:mb-12 text-center"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Calm form column */}
              <div className={`lg:col-span-5 border ${nabawiSurface.borderStrong} ${nabawiSurface.card} rounded-sm p-6 sm:p-8 shadow-sm`}>
                <div className={`flex items-center justify-between gap-2 pb-4 mb-5 border-b text-[10px] font-bold uppercase tracking-[0.26em] ${nabawiSurface.border} ${nabawiSurface.accent}`}>
                  <span>Konfirmasi</span>
                  <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: nabawiSurface.stroke }} aria-hidden="true" />
                </div>
                <ScenicTextReveal duration={0.66}>{formBlock}</ScenicTextReveal>
              </div>

              {/* Calm horizontal-ruled message ledger */}
              <div className={`lg:col-span-7 border-y ${nabawiSurface.borderStrong} ${nabawiSurface.innerCard} px-5 sm:px-7 py-5`}>
                <div className={`flex items-center justify-between gap-2 pb-3 border-b text-[10px] font-bold uppercase tracking-[0.26em] ${nabawiSurface.border} ${nabawiSurface.accent}`}>
                  <span>Daftar Ucapan &amp; Doa</span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: nabawiSurface.stroke }} aria-hidden="true" />
                    {listUcapan.length} Tamu
                  </span>
                </div>
                {messageList}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (isMahligai) {
    return (
      <>
        <MahligaiSongketDivider palette={c} tone="light" compact />
        <section id="rsvp" className={current.section}>
          <div className={current.wrap}>
            <MahligaiSectionHeader
              kicker="Kehadiran & Doa"
              title="Buku Tamu"
              subtitle="Berikan doa restu Anda untuk kedua mempelai"
              palette={c}
              tone="light"
              className="mb-10 sm:mb-12 text-center"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Calm form column */}
              <div className={`lg:col-span-5 border ${mahligaiSurface.borderStrong} ${mahligaiSurface.card} rounded-sm p-6 sm:p-8 shadow-sm`}>
                <div className={`flex items-center justify-between gap-2 pb-4 mb-5 border-b text-[10px] font-bold uppercase tracking-[0.26em] ${mahligaiSurface.border} ${mahligaiSurface.accent}`}>
                  <span>Konfirmasi</span>
                  <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: mahligaiSurface.stroke }} aria-hidden="true" />
                </div>
                <ScenicTextReveal duration={0.66}>{formBlock}</ScenicTextReveal>
              </div>

              {/* Calm horizontal-ruled message ledger */}
              <div className={`lg:col-span-7 border-y ${mahligaiSurface.borderStrong} ${mahligaiSurface.innerCard} px-5 sm:px-7 py-5`}>
                <div className={`flex items-center justify-between gap-2 pb-3 border-b text-[10px] font-bold uppercase tracking-[0.26em] ${mahligaiSurface.border} ${mahligaiSurface.accent}`}>
                  <span>Daftar Ucapan &amp; Doa</span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: mahligaiSurface.stroke }} aria-hidden="true" />
                    {listUcapan.length} Tamu
                  </span>
                </div>
                {messageList}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  const content = (
    <>
      {scenicCfg ? (
        <div className="text-center mb-10">
          <ScenicStageReveal variant="drop" duration={2.15}>
            <ScenicCrest themeId={theme} stroke={c.stroke} strokeSoft={c.strokeLight} className="w-36 mx-auto mb-3 opacity-85" />
          </ScenicStageReveal>
          <ScenicTextReveal duration={0.68}>
            <h2 className={current.title}>Ucapan &amp; Doa</h2>
            <p className={current.sub}>Berikan doa restu Anda untuk kedua mempelai</p>
          </ScenicTextReveal>
        </div>
      ) : (
        <div className="text-center mb-10">
          <h2 className={current.title}>Ucapan &amp; Doa</h2>
          <p className={current.sub}>Berikan doa restu Anda untuk kedua mempelai</p>
        </div>
      )}

      {scenicCfg ? (
        <ScenicArchCard
          themeId={theme}
          palette={c}
          frameVariant="rise"
          frameDuration={2.3}
          className="mb-10"
          innerClassName="pt-12 sm:pt-14"
        >
          <ScenicTextReveal duration={0.68}>
            {formBlock}
          </ScenicTextReveal>
        </ScenicArchCard>
      ) : (
        <div className={current.container}>{formBlock}</div>
      )}

      {messageList}
    </>
  );

  return (
    <>
      {scenicCfg && <ScenicDivider themeId={theme} palette={c} />}
      <section id="rsvp" className={current.section}>
        {scenicCfg && <ScenicSectionAtmosphere themeId={theme} palette={c} variant="canvas" withHorizon />}
        {scenicCfg && <ScenicCornerFlorals themeId={theme} showBottom />}
        <div className={current.wrap}>
          {theme === 'classic' ? (
            <div className={current.innerWrap}>
              <ClassicCornerTicks borderClass={c.tick} />
              {content}
            </div>
          ) : (
            content
          )}
        </div>
      </section>
    </>
  );
}