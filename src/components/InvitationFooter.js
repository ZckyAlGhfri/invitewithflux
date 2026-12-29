'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { getSerambiPalette } from '@/components/themes/serambi/palette';
import { getNabawiPalette } from '@/components/themes/nabawi/palette';
import { getPavilionPalette } from '@/components/themes/pavilion/palette';
import { getMahligaiPalette } from '@/components/themes/mahligai/palette';
import { getDewataPalette } from '@/components/themes/dewata/palette';
import { getChateauPalette } from '@/components/themes/chateau/palette';

const IconClose = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
);
const IconCode = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
);
const IconPalette = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
);
const IconSparkles = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
);
const IconChat = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
);
const IconExternal = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
);

function getFooterThemeStyles(theme, colorVariant) {
  if (theme === 'botanical') {
    const map = {
      sage: {
        wrap: 'text-[#253629]',
        muted: 'text-[#546B57]',
        link: 'text-[#2E4632] hover:text-[#1D2F20]',
        divider: 'bg-[#B9CBB2]',
        modal: 'bg-[#FCFDFB] text-[#253629] border-[#CEDBC6]',
        modalRow: 'bg-[#F2F6EF] border-[#D8E3D2]',
        icon: 'text-[#4B6B4F]',
        btn: 'bg-[#2E4632] text-white hover:bg-[#3F5E44]',
        btnGhost: 'border-[#CEDBC6] text-[#2E4632] hover:bg-[#EFF4EC]',
      },
      terracotta: {
        wrap: 'text-[#4A261A]',
        muted: 'text-[#7E5445]',
        link: 'text-[#8F4026] hover:text-[#662B18]',
        divider: 'bg-[#DEC0AE]',
        modal: 'bg-[#FFFCFA] text-[#4A261A] border-[#E6C7B5]',
        modalRow: 'bg-[#FAF1EB] border-[#EAD0C0]',
        icon: 'text-[#A85032]',
        btn: 'bg-[#8F4026] text-white hover:bg-[#A64E31]',
        btnGhost: 'border-[#E6C7B5] text-[#8F4026] hover:bg-[#F7ECE4]',
      },
      blush: {
        wrap: 'text-[#4A2934]',
        muted: 'text-[#825966]',
        link: 'text-[#7E3F53] hover:text-[#5B2C3B]',
        divider: 'bg-[#E2C2CC]',
        modal: 'bg-[#FFFCFD] text-[#4A2934] border-[#E8CCD4]',
        modalRow: 'bg-[#FBF1F4] border-[#ECD5DC]',
        icon: 'text-[#A05069]',
        btn: 'bg-[#7E3F53] text-white hover:bg-[#944D64]',
        btnGhost: 'border-[#E8CCD4] text-[#7E3F53] hover:bg-[#F9EDF1]',
      },
      olive: {
        wrap: 'text-[#31361F]',
        muted: 'text-[#666C4D]',
        link: 'text-[#4B5326] hover:text-[#333919]',
        divider: 'bg-[#C7CCA8]',
        modal: 'bg-[#FDFDF9] text-[#31361F] border-[#D1D5BA]',
        modalRow: 'bg-[#F3F4EB] border-[#D9DCC5]',
        icon: 'text-[#5C6631]',
        btn: 'bg-[#4B5326] text-white hover:bg-[#5E6831]',
        btnGhost: 'border-[#D1D5BA] text-[#4B5326] hover:bg-[#F0F1E7]',
      },
      eucalyptus: {
        wrap: 'text-[#213636]',
        muted: 'text-[#4F6B6B]',
        link: 'text-[#2E5252] hover:text-[#1A3333]',
        divider: 'bg-[#B9D0CF]',
        modal: 'bg-[#FAFCFC] text-[#213636] border-[#CFE0DF]',
        modalRow: 'bg-[#F1F6F6] border-[#CFE0DF]',
        icon: 'text-[#3D6666]',
        btn: 'bg-[#2E5252] text-white hover:bg-[#3B6868]',
        btnGhost: 'border-[#C4D7D6] text-[#2E5252] hover:bg-[#EBF2F2]',
      },
      cinnamon: {
        wrap: 'text-[#40281B]',
        muted: 'text-[#755340]',
        link: 'text-[#633B27] hover:text-[#452718]',
        divider: 'bg-[#D2B9A5]',
        modal: 'bg-[#FDFBF9] text-[#40281B] border-[#E0CEBF]',
        modalRow: 'bg-[#F7F1EC] border-[#E0CEBF]',
        icon: 'text-[#7A4B33]',
        btn: 'bg-[#633B27] text-white hover:bg-[#7A4B33]',
        btnGhost: 'border-[#D7C0AD] text-[#633B27] hover:bg-[#F4ECE4]',
      },
    };
    return map[colorVariant] || map.sage;
  }

  if (theme === 'classic') {
    const map = {
      emerald: {
        wrap: 'text-[#1B2E25]',
        muted: 'text-[#53685D]',
        link: 'text-[#1D3E31] hover:text-[#11261E]',
        divider: 'bg-[#C2CFC7]',
        modal: 'bg-[#FCFBF7] text-[#1B2E25] border-[#B8C6BD]',
        modalRow: 'bg-[#F2F5F2] border-[#CED9D2]',
        icon: 'text-[#2D5142]',
        btn: 'bg-[#1D3E31] text-[#FCFBF7] hover:bg-[#275140]',
        btnGhost: 'border-[#B8C6BD] text-[#1D3E31] hover:bg-[#EDF2EE]',
      },
      sapphire: {
        wrap: 'text-[#1A2639]',
        muted: 'text-[#515F73]',
        link: 'text-[#1D3252] hover:text-[#122036]',
        divider: 'bg-[#C1CCD9]',
        modal: 'bg-[#FCFBF7] text-[#1A2639] border-[#B9C5D4]',
        modalRow: 'bg-[#F1F4F8] border-[#CFD8E4]',
        icon: 'text-[#2F4A73]',
        btn: 'bg-[#1D3252] text-[#FCFBF7] hover:bg-[#28436D]',
        btnGhost: 'border-[#B9C5D4] text-[#1D3252] hover:bg-[#ECF0F6]',
      },
      ruby: {
        wrap: 'text-[#3A1E24]',
        muted: 'text-[#745158]',
        link: 'text-[#5E2531] hover:text-[#401820]',
        divider: 'bg-[#D7C0C4]',
        modal: 'bg-[#FCFBF7] text-[#3A1E24] border-[#CEB6BA]',
        modalRow: 'bg-[#F8F2F3] border-[#E0CFD2]',
        icon: 'text-[#7E3443]',
        btn: 'bg-[#5E2531] text-[#FCFBF7] hover:bg-[#74303E]',
        btnGhost: 'border-[#CEB6BA] text-[#5E2531] hover:bg-[#F3EAEC]',
      },
      gold: {
        wrap: 'text-[#332717]',
        muted: 'text-[#6E5C42]',
        link: 'text-[#6A4E1E] hover:text-[#473413]',
        divider: 'bg-[#D6C6AA]',
        modal: 'bg-[#FCFBF7] text-[#332717] border-[#CEBC9B]',
        modalRow: 'bg-[#F7F3EA] border-[#E0D4BE]',
        icon: 'text-[#8C6A2E]',
        btn: 'bg-[#543E1A] text-[#FCFBF7] hover:bg-[#6A4E22]',
        btnGhost: 'border-[#CEBC9B] text-[#543E1A] hover:bg-[#F3EDE0]',
      },
      monochrome: {
        wrap: 'text-[#242321]',
        muted: 'text-[#64615C]',
        link: 'text-[#2C2A27] hover:text-black',
        divider: 'bg-[#CBC8C2]',
        modal: 'bg-[#FCFBF7] text-[#242321] border-[#C7C4BE]',
        modalRow: 'bg-[#F3F2EE] border-[#DAD7D1]',
        icon: 'text-[#4E4C47]',
        btn: 'bg-[#242321] text-[#FCFBF7] hover:bg-[#3A3834]',
        btnGhost: 'border-[#C7C4BE] text-[#242321] hover:bg-[#EFEDE8]',
      },
      mocha: {
        wrap: 'text-[#3A281D]',
        muted: 'text-[#6F5848]',
        link: 'text-[#5C4332] hover:text-[#3A281D]',
        divider: 'bg-[#C9B7A6]',
        modal: 'bg-[#FCFBF8] text-[#3A281D] border-[#D4C5B6]',
        modalRow: 'bg-[#F4EFE9] border-[#DECFC1]',
        icon: 'text-[#8C6843]',
        btn: 'bg-[#5C4332] text-[#FCFBF7] hover:bg-[#70533F]',
        btnGhost: 'border-[#C4B2A0] text-[#5C4332] hover:bg-[#EFE9E2]',
      },
      sage: {
        wrap: 'text-[#283629]',
        muted: 'text-[#5A6B5B]',
        link: 'text-[#536655] hover:text-[#283629]',
        divider: 'bg-[#BFCAB9]',
        modal: 'bg-[#FBFCFA] text-[#283629] border-[#C9D3C7]',
        modalRow: 'bg-[#F1F4F0] border-[#D5DDD3]',
        icon: 'text-[#7F6D45]',
        btn: 'bg-[#536655] text-[#FCFBF7] hover:bg-[#647B66]',
        btnGhost: 'border-[#B5C3B3] text-[#536655] hover:bg-[#EAEEE9]',
      },
    };
    return map[colorVariant] || map.emerald;
  }

  if (theme === 'heritage') {
    const isLight = colorVariant === 'ivory-gold';
    if (isLight) {
      return {
        wrap: 'text-[#2D2216]',
        muted: 'text-[#6D5B47]',
        link: 'text-[#8D641C] hover:text-[#634411]',
        divider: 'bg-[#C59B43]/50',
        modal: 'bg-[#FBF7F0] text-[#2D2216] border-[#C59B43]/55',
        modalRow: 'bg-[#F4ECDD] border-[#C59B43]/30',
        icon: 'text-[#9A7024]',
        btn: 'bg-[#2D2216] text-[#F8F3EA] hover:bg-[#433322]',
        btnGhost: 'border-[#C59B43]/55 text-[#2D2216] hover:bg-[#F1E8D7]',
      };
    }
    const baseBg =
      colorVariant === 'indigo-batik'
        ? 'bg-[#131D31] border-[#D3A85E]/40'
        : colorVariant === 'maroon'
        ? 'bg-[#311318] border-[#D4A359]/40'
        : colorVariant === 'emerald-keraton'
        ? 'bg-[#172E25] border-[#D8B268]/40'
        : 'bg-[#231A14] border-[#C89B54]/40';
    return {
      wrap: 'text-[#F8EFE2]',
      muted: 'text-[#CBBBA6]/80',
      link: 'text-[#E1B66B] hover:text-[#F0CB85]',
      divider: 'bg-[#C89B54]/40',
      modal: `${baseBg} text-[#F8EFE2]`,
      modalRow: 'bg-white/[0.04] border-[#C89B54]/25',
      icon: 'text-[#E1B66B]',
      btn: 'bg-[#D6A65A] text-[#1D1510] hover:bg-[#E4B86F]',
      btnGhost: 'border-[#C89B54]/45 text-[#F8EFE2] hover:bg-white/[0.06]',
    };
  }

  if (theme === 'modern') {
    return {
      wrap: 'text-[#F6F2EA]',
      muted: 'text-[#F6F2EA]/55',
      link: 'text-[#E8C587] hover:text-white',
      divider: 'bg-white/20',
      modal: 'bg-[#141311] text-[#F6F2EA] border-white/15',
      modalRow: 'bg-white/[0.03] border-white/10',
      icon: 'text-[#E8C587]',
      btn: 'bg-[#F6F2EA] text-[#11100E] hover:bg-white',
      btnGhost: 'border-white/25 text-[#F6F2EA] hover:bg-white/[0.06]',
    };
  }

  if (theme === 'celestial') {
    const map = {
      pearl: { wrap: 'text-[#2F2A22]', muted: 'text-[#6D6353]', link: 'text-[#7A6133] hover:text-[#2F2A22]', divider: 'bg-[#D6C6A9]', modal: 'bg-[#FCFBFA] text-[#2F2A22] border-[#E4D9C6]', modalRow: 'bg-[#F6F2EA] border-[#E6DCC9]', icon: 'text-[#967A45]', btn: 'bg-[#2F2A22] text-[#FCFBFA] hover:bg-[#474035]', btnGhost: 'border-[#C9AE7C] text-[#7A6133] hover:bg-[#F5EFE3]' },
      moonlight: { wrap: 'text-[#202C3A]', muted: 'text-[#5A6C7F]', link: 'text-[#3B5269] hover:text-[#202C3A]', divider: 'bg-[#B8CADB]', modal: 'bg-[#FAFCFE] text-[#202C3A] border-[#CFDCE8]', modalRow: 'bg-[#F1F5F9] border-[#D4E0EC]', icon: 'text-[#4F6882]', btn: 'bg-[#243447] text-[#FAFCFE] hover:bg-[#324861]', btnGhost: 'border-[#6F869D] text-[#3B5269] hover:bg-[#EDF3F8]' },
      blossom: { wrap: 'text-[#3D242B]', muted: 'text-[#7A5B63]', link: 'text-[#7A4452] hover:text-[#3D242B]', divider: 'bg-[#DEC0C7]', modal: 'bg-[#FFFDFD] text-[#3D242B] border-[#E7D0D5]', modalRow: 'bg-[#F9F2F4] border-[#E9D4D9]', icon: 'text-[#965B69]', btn: 'bg-[#4E2C36] text-[#FFFDFD] hover:bg-[#663A47]', btnGhost: 'border-[#BA8490] text-[#7A4452] hover:bg-[#F8EDF0]' },
      lavender: { wrap: 'text-[#2B263B]', muted: 'text-[#665F7A]', link: 'text-[#51466B] hover:text-[#2B263B]', divider: 'bg-[#C6BDD7]', modal: 'bg-[#FCFBFE] text-[#2B263B] border-[#D8D2E3]', modalRow: 'bg-[#F3F1F7] border-[#DBD5E6]', icon: 'text-[#615580]', btn: 'bg-[#362E4D] text-[#FCFBFA] hover:bg-[#483E66]', btnGhost: 'border-[#867BA2] text-[#51466B] hover:bg-[#F1EEF6]' },
    };
    return map[colorVariant] || map.pearl;
  }

  if (theme === 'velvet') {
    const map = {
      obsidian: { wrap: 'text-[#F5EFE4]', muted: 'text-[#CFC6B8]/70', link: 'text-[#DFBD78] hover:text-[#ECD094]', divider: 'bg-[#C9A45C]/35', modal: 'bg-[#141217] text-[#F5EFE4] border-[#C9A45C]/35', modalRow: 'bg-white/[0.03] border-[#C9A45C]/20', icon: 'text-[#DFBD78]', btn: 'bg-[#DFBD78] text-[#110F14] hover:bg-[#ECD094]', btnGhost: 'border-[#DFBD78]/45 text-[#DFBD78] hover:bg-white/[0.05]' },
      emerald: { wrap: 'text-[#F3EFE6]', muted: 'text-[#CBD3CC]/70', link: 'text-[#E1C17E] hover:text-[#EED39B]', divider: 'bg-[#C9A863]/35', modal: 'bg-[#0C221B] text-[#F3EFE6] border-[#C9A863]/35', modalRow: 'bg-white/[0.03] border-[#C9A863]/20', icon: 'text-[#E1C17E]', btn: 'bg-[#E1C17E] text-[#081A14] hover:bg-[#EED39B]', btnGhost: 'border-[#E1C17E]/45 text-[#E1C17E] hover:bg-white/[0.05]' },
      burgundy: { wrap: 'text-[#F7EFE9]', muted: 'text-[#DEC8C5]/70', link: 'text-[#E5BE8B] hover:text-[#F0D1A8]', divider: 'bg-[#D4A770]/35', modal: 'bg-[#260E14] text-[#F7EFE9] border-[#D4A770]/35', modalRow: 'bg-white/[0.03] border-[#D4A770]/20', icon: 'text-[#E5BE8B]', btn: 'bg-[#E5BE8B] text-[#1D0A0F] hover:bg-[#F0D1A8]', btnGhost: 'border-[#E5BE8B]/45 text-[#E5BE8B] hover:bg-white/[0.05]' },
      plum: { wrap: 'text-[#F5EFF7]', muted: 'text-[#D4C8DA]/70', link: 'text-[#E3C693] hover:text-[#EED7AD]', divider: 'bg-[#D1B07A]/35', modal: 'bg-[#1F1429] text-[#F5EFF7] border-[#D1B07A]/35', modalRow: 'bg-white/[0.03] border-[#D1B07A]/20', icon: 'text-[#E3C693]', btn: 'bg-[#E3C693] text-[#180F20] hover:bg-[#EED7AD]', btnGhost: 'border-[#E3C693]/45 text-[#E3C693] hover:bg-white/[0.05]' },
    };
    return map[colorVariant] || map.obsidian;
  }

  if (theme === 'paper') {
    const map = {
      alabaster: { wrap: 'bg-[#FFFFFF] text-[#121212]', muted: 'text-[#5A5A56]', link: 'text-[#121212] hover:text-[#444440]', divider: 'bg-[#D8D8D4]', modal: 'bg-[#FFFFFF] text-[#121212] border-[#121212]', modalRow: 'bg-[#F3F3F1] border-[#D8D8D4]', icon: 'text-[#121212]', btn: 'bg-[#121212] text-[#FFFFFF] hover:bg-[#2C2C2A]', btnGhost: 'border-[#121212] text-[#121212] hover:bg-[#F3F3F1]' },
      inkblue: { wrap: 'bg-[#F8FAFC] text-[#10233F]', muted: 'text-[#4D607A]', link: 'text-[#1E4B85] hover:text-[#10233F]', divider: 'bg-[#CBD6E4]', modal: 'bg-[#F8FAFC] text-[#10233F] border-[#10233F]', modalRow: 'bg-[#EDF2F7] border-[#CBD6E4]', icon: 'text-[#1E4B85]', btn: 'bg-[#10233F] text-[#F8FAFC] hover:bg-[#1A3966]', btnGhost: 'border-[#CBD6E4] text-[#10233F] hover:bg-[#EDF2F7]' },
      graphite: { wrap: 'bg-[#F5F5F3] text-[#1F2124]', muted: 'text-[#5A5E63]', link: 'text-[#26292D] hover:text-[#000000]', divider: 'bg-[#CECFCA]', modal: 'bg-[#F5F5F3] text-[#1F2124] border-[#26292D]', modalRow: 'bg-[#E9E9E6] border-[#CECFCA]', icon: 'text-[#3A3E44]', btn: 'bg-[#26292D] text-[#F5F5F3] hover:bg-[#3A3F45]', btnGhost: 'border-[#CECFCA] text-[#1F2124] hover:bg-[#E9E9E6]' },
      vermilion: { wrap: 'bg-[#FAF9F7] text-[#1D1B1A]', muted: 'text-[#615A55]', link: 'text-[#A63A2E] hover:text-[#1D1B1A]', divider: 'bg-[#D9D4CE]', modal: 'bg-[#FAF9F7] text-[#1D1B1A] border-[#A63A2E]', modalRow: 'bg-[#F0EEE9] border-[#D9D4CE]', icon: 'text-[#A63A2E]', btn: 'bg-[#A63A2E] text-[#FAF9F7] hover:bg-[#8D3025]', btnGhost: 'border-[#D9D4CE] text-[#1D1B1A] hover:bg-[#F0EEE9]' },
      pine: { wrap: 'bg-[#F7F8F6] text-[#162C24]', muted: 'text-[#4E635B]', link: 'text-[#214C3D] hover:text-[#162C24]', divider: 'bg-[#CCD5CE]', modal: 'bg-[#F7F8F6] text-[#162C24] border-[#162C24]', modalRow: 'bg-[#E9EDE8] border-[#CCD5CE]', icon: 'text-[#214C3D]', btn: 'bg-[#162C24] text-[#F7F8F6] hover:bg-[#214C3D]', btnGhost: 'border-[#CCD5CE] text-[#162C24] hover:bg-[#E9EDE8]' },
    };
    const aliases = { ivory: map.alabaster, charcoal: map.graphite, linen: map.inkblue, olive: map.pine, espresso: map.vermilion };
    return map[colorVariant] || aliases[colorVariant] || map.alabaster;
  }

  if (theme === 'coastal') {
    const map = {
      aegean: { wrap: 'bg-[#F5F1EA] text-[#183142]', muted: 'text-[#4D687A]', link: 'text-[#245675] hover:text-[#183142]', divider: 'bg-[#C8DAE5]', modal: 'bg-[#FFFFFF] text-[#183142] border-[#C8DAE5]', modalRow: 'bg-[#E9F1F6] border-[#C8DAE5]', icon: 'text-[#245675]', btn: 'bg-[#245675] text-[#FFFFFF] hover:bg-[#1B425B]', btnGhost: 'border-[#C8DAE5] text-[#183142] hover:bg-[#E9F1F6]' },
      seaglass: { wrap: 'bg-[#F4F2EC] text-[#1A3633]', muted: 'text-[#486B67]', link: 'text-[#29635C] hover:text-[#1A3633]', divider: 'bg-[#C1DAD6]', modal: 'bg-[#FFFFFF] text-[#1A3633] border-[#C1DAD6]', modalRow: 'bg-[#E7F2F0] border-[#C1DAD6]', icon: 'text-[#29635C]', btn: 'bg-[#29635C] text-[#FFFFFF] hover:bg-[#1F4E48]', btnGhost: 'border-[#C1DAD6] text-[#1A3633] hover:bg-[#E7F2F0]' },
      sandstone: { wrap: 'bg-[#E9DFCE] text-[#33271B]', muted: 'text-[#6A5844]', link: 'text-[#685032] hover:text-[#33271B]', divider: 'bg-[#CDBCA2]', modal: 'bg-[#FFFDF9] text-[#33271B] border-[#DACDB8]', modalRow: 'bg-[#F3ECE1] border-[#DACDB8]', icon: 'text-[#735837]', btn: 'bg-[#685032] text-[#FFFFFF] hover:bg-[#523F26]', btnGhost: 'border-[#DACDB8] text-[#33271B] hover:bg-[#F3ECE1]' },
      driftwood: { wrap: 'bg-[#F3F2EE] text-[#222C35]', muted: 'text-[#556370]', link: 'text-[#3C4E5D] hover:text-[#222C35]', divider: 'bg-[#BEC8D0]', modal: 'bg-[#FFFFFF] text-[#222C35] border-[#CDD5DC]', modalRow: 'bg-[#ECEFF2] border-[#CDD5DC]', icon: 'text-[#3C4E5D]', btn: 'bg-[#3C4E5D] text-[#FFFFFF] hover:bg-[#2E3D49]', btnGhost: 'border-[#CDD5DC] text-[#222C35] hover:bg-[#ECEFF2]' },
      coral: { wrap: 'bg-[#F4F0EA] text-[#3A201D]', muted: 'text-[#74534F]', link: 'text-[#8D463E] hover:text-[#3A201D]', divider: 'bg-[#D7BAB2]', modal: 'bg-[#FFFCFB] text-[#3A201D] border-[#E2CBC5]', modalRow: 'bg-[#F6ECE9] border-[#E2CBC5]', icon: 'text-[#8D463E]', btn: 'bg-[#8D463E] text-[#FFFFFF] hover:bg-[#723730]', btnGhost: 'border-[#E2CBC5] text-[#3A201D] hover:bg-[#F6ECE9]' },
    };
    return map[colorVariant] || map.aegean;
  }

  if (theme === 'deco') {
    const map = {
      alabaster: { wrap: 'bg-[#0D3B40] text-[#FAF6EE]', muted: 'text-[#C5DAD9]', link: 'text-[#E3BE75] hover:text-[#F0D59B]', divider: 'bg-[#E3BE75]/35', modal: 'bg-[#F7F3EC] text-[#113132] border-[#C9B387]', modalRow: 'bg-[#EFE9DE] border-[#C9B387]', modalMuted: 'text-[#4E6464]', modalLink: 'text-[#0D3B40] hover:text-[#8E6520]', icon: 'text-[#8E6520]', btn: 'bg-[#0D3B40] text-[#FAF6EE] hover:bg-[#145359]', btnGhost: 'border-[#C9B387] text-[#113132] hover:bg-[#EFE9DE]' },
      claret: { wrap: 'bg-[#5E1E2C] text-[#FCF6F4]', muted: 'text-[#E6C8CD]', link: 'text-[#E7CE9F] hover:text-[#F4E2BE]', divider: 'bg-[#E7CE9F]/35', modal: 'bg-[#FBF5F4] text-[#451722] border-[#DCC3BE]', modalRow: 'bg-[#F3E8E6] border-[#DCC3BE]', modalMuted: 'text-[#6F4852]', modalLink: 'text-[#5E1E2C] hover:text-[#855A24]', icon: 'text-[#855A24]', btn: 'bg-[#5E1E2C] text-[#FCF6F4] hover:bg-[#772839]', btnGhost: 'border-[#DCC3BE] text-[#451722] hover:bg-[#F3E8E6]' },
      bronze: { wrap: 'bg-[#522F1C] text-[#FAF4EC]', muted: 'text-[#DEC9B8]', link: 'text-[#E7C284] hover:text-[#F4D9AC]', divider: 'bg-[#E7C284]/35', modal: 'bg-[#F7F1E8] text-[#3B2316] border-[#D9C6B2]', modalRow: 'bg-[#EFE5D8] border-[#D9C6B2]', modalMuted: 'text-[#6D5242]', modalLink: 'text-[#522F1C] hover:text-[#8A5621]', icon: 'text-[#8A5621]', btn: 'bg-[#522F1C] text-[#FAF4EC] hover:bg-[#6A3E26]', btnGhost: 'border-[#D9C6B2] text-[#3B2316] hover:bg-[#EFE5D8]' },
      tuxedo: { wrap: 'bg-[#131315] text-[#FAF9F6]', muted: 'text-[#C8C5BE]', link: 'text-[#D6C39A] hover:text-[#E8DAB8]', divider: 'bg-[#D6C39A]/35', modal: 'bg-[#FAF9F6] text-[#121213] border-[#D2CCC0]', modalRow: 'bg-[#F0EDE7] border-[#D2CCC0]', modalMuted: 'text-[#595650]', modalLink: 'text-[#131315] hover:text-[#786540]', icon: 'text-[#786540]', btn: 'bg-[#131315] text-[#FAF9F6] hover:bg-[#2B2B2F]', btnGhost: 'border-[#D2CCC0] text-[#121213] hover:bg-[#F0EDE7]' },
    };
    const aliases = { gilded: map.alabaster, riviera: map.claret, sapphire: map.claret, celadon: map.bronze, emerald: map.bronze, bordeaux: map.tuxedo };
    return map[colorVariant] || aliases[colorVariant] || map.alabaster;
  }

  if (theme === 'mahligai') {
    const mp = getMahligaiPalette(colorVariant);
    return {
      wrap: `${mp.band} ${mp.bandInk}`,
      muted: mp.bandMuted,
      link: `${mp.bandAccent} hover:opacity-80`,
      divider: mp.line,
      modal: `${mp.card} ${mp.ink} ${mp.border}`,
      modalRow: `${mp.isDark ? 'bg-black/20' : 'bg-[#F5EDE0]'} ${mp.border}`,
      modalMuted: mp.muted,
      modalLink: `${mp.accent} hover:opacity-80`,
      icon: mp.accent,
      btn: mp.btn,
      btnGhost: `${mp.border} ${mp.ink}`,
    };
  }

  if (['serambi', 'nabawi', 'pavilion', 'dewata', 'chateau'].includes(theme)) {
    const sp =
      theme === 'serambi'
        ? getSerambiPalette(colorVariant)
        : theme === 'nabawi'
        ? getNabawiPalette(colorVariant)
        : theme === 'pavilion'
        ? getPavilionPalette(colorVariant)
        : theme === 'dewata'
        ? getDewataPalette(colorVariant)
        : getChateauPalette(colorVariant);
    return {
      wrap: `${sp.band} ${sp.ink}`,
      muted: sp.muted,
      link: `${sp.accent} hover:opacity-80`,
      divider: sp.line,
      modal: `${sp.card} ${sp.ink} ${sp.border}`,
      modalRow: `${sp.band} ${sp.border}`,
      icon: sp.accent,
      btn: sp.btn,
      btnGhost: `${sp.border} ${sp.ink}`,
    };
  }

  // luxury (unified dark obsidian)
  const luxAccents = {
    gold: { link: 'text-amber-300 hover:text-amber-200', icon: 'text-amber-300', btn: 'bg-amber-300 text-[#0B0D14] hover:bg-amber-200', border: 'border-amber-300/25' },
    silver: { link: 'text-slate-200 hover:text-white', icon: 'text-slate-200', btn: 'bg-slate-200 text-[#0B0D14] hover:bg-white', border: 'border-slate-300/25' },
    'rose-gold': { link: 'text-rose-300 hover:text-rose-200', icon: 'text-rose-300', btn: 'bg-rose-300 text-[#0B0D14] hover:bg-rose-200', border: 'border-rose-300/25' },
    champagne: { link: 'text-[#E5CFA8] hover:text-[#EFE0C3]', icon: 'text-[#E5CFA8]', btn: 'bg-[#E5CFA8] text-[#0B0D14] hover:bg-[#EFE0C3]', border: 'border-[#E5CFA8]/25' },
    'emerald-noir': { link: 'text-emerald-300 hover:text-emerald-200', icon: 'text-emerald-300', btn: 'bg-emerald-300 text-[#071510] hover:bg-emerald-200', border: 'border-emerald-300/25' },
  };
  const la = luxAccents[colorVariant] || luxAccents.gold;
  return {
    wrap: 'text-[#F4EFE6]',
    muted: 'text-[#C8C2B8]/70',
    link: la.link,
    divider: 'bg-white/15',
    modal: `bg-[#10131C] text-[#F4EFE6] ${la.border}`,
    modalRow: 'bg-white/[0.03] border-white/10',
    icon: la.icon,
    btn: la.btn,
    btnGhost: `${la.border} text-[#F4EFE6] hover:bg-white/[0.06]`,
  };
}

export default function InvitationFooter({
  data,
  theme = 'luxury',
  colorVariant = 'gold',
}) {
  const [open, setOpen] = useState(false);
  const s = getFooterThemeStyles(theme, colorVariant);
  const waNumber = (process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392').replace(/\D/g, '');
  const coupleLabel = `${data?.nama_wanita || ''} & ${data?.nama_pria || ''}`.trim();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const visualCredit =
    theme === 'botanical'
      ? 'Ilustrasi botani cat air orisinal oleh InviteWithFlux Studio'
      : theme === 'celestial'
      ? 'Ilustrasi kabut cat air mutiara orisinal oleh InviteWithFlux Studio'
      : theme === 'velvet'
      ? 'Ornamen lengkung kuningan haute-couture oleh InviteWithFlux Studio'
      : theme === 'heritage'
      ? 'Ornamen geometris Kawung & bingkai klasik oleh InviteWithFlux Studio'
      : theme === 'paper'
      ? 'Tata letak editorial broadsheet oleh InviteWithFlux Studio'
      : theme === 'coastal'
      ? 'Transisi ombak penuh & aksen pesisir Mediterania oleh InviteWithFlux Studio'
      : theme === 'deco'
      ? 'Bingkai oktagonal & pola sunburst Art Deco oleh InviteWithFlux Studio'
      : theme === 'serambi'
      ? 'Ilustrasi lanskap Serambi Courtyard 2-lapisan oleh InviteWithFlux Studio'
      : theme === 'nabawi'
      ? 'Ilustrasi gerbang marmer Islami Sakinah Nabawi 3-lapisan oleh InviteWithFlux Studio'
      : theme === 'pavilion'
      ? 'Ilustrasi taman & konservatori Botanica Pavilion 3-lapisan oleh InviteWithFlux Studio'
      : theme === 'mahligai'
      ? 'Diorama 4-lapisan Mahligai Nusantara & aksen songket oleh InviteWithFlux Studio'
      : theme === 'dewata'
      ? 'Diorama 4-lapisan pura Candi Bentar Tirta Dewata oleh InviteWithFlux Studio'
      : theme === 'chateau'
      ? 'Diorama 4-lapisan istana & orangerie Imperial Chateau oleh InviteWithFlux Studio'
      : 'Tipografi editorial & tata letak oleh InviteWithFlux Studio';

  const roundedModal =
    theme === 'botanical' || theme === 'celestial' || theme === 'coastal' || theme === 'serambi' || theme === 'nabawi' || theme === 'pavilion'
      ? 'rounded-[2rem]'
      : theme === 'luxury' || theme === 'velvet' || theme === 'mahligai' || theme === 'dewata' || theme === 'chateau'
      ? 'rounded-3xl'
      : theme === 'modern' || theme === 'paper' || theme === 'deco'
      ? 'rounded-none'
      : 'rounded-xl';

  const roundedBtn =
    theme === 'botanical' || theme === 'celestial' || theme === 'luxury' || theme === 'velvet' || theme === 'coastal' || ['serambi', 'nabawi', 'pavilion', 'mahligai', 'dewata', 'chateau'].includes(theme)
      ? 'rounded-full'
      : theme === 'modern' || theme === 'paper' || theme === 'deco'
      ? 'rounded-none'
      : 'rounded-md';

  return (
    <>
      <footer className={`relative z-10 text-center pt-12 pb-36 px-6 ${s.wrap}`}>
        <div className="max-w-lg mx-auto">
          <div className={`w-12 h-px mx-auto mb-7 ${s.divider}`} />
          <p className="font-serif italic text-xl sm:text-2xl tracking-wide mb-1.5">
            {coupleLabel}
          </p>
          <p className={`text-[10px] uppercase tracking-[0.28em] mb-6 ${s.muted}`}>
            Undangan Pernikahan Digital
          </p>

          <p className={`text-[11px] tracking-wide mb-1.5 ${s.muted}`}>
            Dirancang dengan penuh kehangatan oleh
          </p>
          <div className="flex items-center justify-center gap-3 text-xs">
            <Link
              href="/"
              className={`font-semibold tracking-[0.16em] uppercase transition-colors underline-offset-4 hover:underline ${s.link}`}
            >
              InviteWithFlux
            </Link>
            <span className={`w-1 h-1 rounded-full opacity-50 bg-current`} aria-hidden="true" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`font-medium tracking-wide transition-colors underline-offset-4 hover:underline cursor-pointer ${s.link}`}
            >
              Credit &amp; Support
            </button>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="attribution-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md border p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto ${s.modal} ${roundedModal}`}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup jendela credit & support"
                className={`absolute top-5 right-5 w-9 h-9 border flex items-center justify-center transition-colors cursor-pointer ${s.btnGhost} ${roundedBtn}`}
              >
                <IconClose />
              </button>

              <div className="pr-10 mb-6">
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-1.5 ${s.modalMuted || s.muted}`}>
                  Atribusi &amp; Info
                </p>
                <h3 id="attribution-modal-title" className="text-2xl font-serif italic">
                  Credit &amp; Support
                </h3>
              </div>

              <div className="space-y-3 mb-7">
                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconCode className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.modalMuted || s.muted}`}>
                      Platform Undangan
                    </p>
                    <p className="text-sm font-semibold">InviteWithFlux</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${s.modalMuted || s.muted}`}>
                      Undangan pernikahan digital interaktif untuk {coupleLabel}.
                    </p>
                    <a
                      href="https://instagram.com/invitewithflux"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold mt-2 underline-offset-4 hover:underline ${s.modalLink || s.link}`}
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                      @invitewithflux
                    </a>
                  </div>
                </div>

                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconPalette className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.modalMuted || s.muted}`}>
                      Desain &amp; Ornamen
                    </p>
                    <p className="text-sm font-medium leading-snug">{visualCredit}</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${s.modalMuted || s.muted}`}>
                      Tipografi Playfair Display &amp; Montserrat.
                    </p>
                  </div>
                </div>

                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconSparkles className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.modalMuted || s.muted}`}>
                      Pengembang
                    </p>
                    <p className="text-sm font-semibold">Zacky Alghifari</p>
                    <a
                      href="https://instagram.com/_alghifaarii_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium mt-1 underline-offset-4 hover:underline ${s.modalLink || s.link}`}
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                      @_alghifaarii_
                    </a>
                    <p className={`text-xs mt-2 leading-relaxed ${s.modalMuted || s.muted}`}>
                      Ingin membuat undangan serupa atau butuh bantuan teknis terkait tampilan ini? Hubungi tim InviteWithFlux.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `Halo InviteWithFlux, saya melihat undangan ${coupleLabel} dan ingin bertanya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 py-3 px-4 text-[11px] font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors ${s.btn} ${roundedBtn}`}
                >
                  <IconChat className="w-3.5 h-3.5" />
                  Hubungi Admin
                </a>
                <Link
                  href="/"
                  className={`flex-1 py-3 px-4 border text-[11px] font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors ${s.btnGhost} ${roundedBtn}`}
                >
                  <IconExternal className="w-3.5 h-3.5" />
                  Kunjungi Web
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
