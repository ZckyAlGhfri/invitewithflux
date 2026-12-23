'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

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
      ivory: { wrap: 'text-[#23201C]', muted: 'text-[#666057]', link: 'text-[#23201C] hover:text-[#7D6B52]', divider: 'bg-[#CFC7B9]', modal: 'bg-[#FFFFFF] text-[#23201C] border-[#CFC7B9]', modalRow: 'bg-[#F3EFE8] border-[#E3DDD2]', icon: 'text-[#7D6B52]', btn: 'bg-[#23201C] text-[#FAF8F4] hover:bg-[#3A352E]', btnGhost: 'border-[#CFC7B9] text-[#23201C] hover:bg-[#F3EFE8]' },
      charcoal: { wrap: 'text-[#161514]', muted: 'text-[#57544F]', link: 'text-[#161514] hover:text-[#4A4742]', divider: 'bg-[#B8B5AE]', modal: 'bg-[#FCFCFA] text-[#161514] border-[#B8B5AE]', modalRow: 'bg-[#ECEBE7] border-[#D9D7D1]', icon: 'text-[#4A4742]', btn: 'bg-[#161514] text-[#FCFCFA] hover:bg-[#2E2C29]', btnGhost: 'border-[#B8B5AE] text-[#161514] hover:bg-[#ECEBE7]' },
      linen: { wrap: 'text-[#3A2F24]', muted: 'text-[#736251]', link: 'text-[#544434] hover:text-[#3A2F24]', divider: 'bg-[#C8B9A6]', modal: 'bg-[#FDFBF8] text-[#3A2F24] border-[#C8B9A6]', modalRow: 'bg-[#EFE7DC] border-[#E1D6C7]', icon: 'text-[#8C6E4D]', btn: 'bg-[#544434] text-[#FDFBF8] hover:bg-[#6A5743]', btnGhost: 'border-[#C8B9A6] text-[#3A2F24] hover:bg-[#EFE7DC]' },
      olive: { wrap: 'text-[#282E22]', muted: 'text-[#5B6352]', link: 'text-[#464F38] hover:text-[#282E22]', divider: 'bg-[#B6BCAA]', modal: 'bg-[#FCFCF9] text-[#282E22] border-[#B6BCAA]', modalRow: 'bg-[#E9ECE2] border-[#D8DCD0]', icon: 'text-[#67704E]', btn: 'bg-[#464F38] text-[#FCFCF9] hover:bg-[#586346]', btnGhost: 'border-[#B6BCAA] text-[#282E22] hover:bg-[#E9ECE2]' },
      espresso: { wrap: 'text-[#2E1E16]', muted: 'text-[#6B5042]', link: 'text-[#422B20] hover:text-[#2E1E16]', divider: 'bg-[#BFA897]', modal: 'bg-[#FDF9F5] text-[#2E1E16] border-[#BFA897]', modalRow: 'bg-[#EBE0D6] border-[#DFCFC2]', icon: 'text-[#8B5E3C]', btn: 'bg-[#422B20] text-[#FDF9F5] hover:bg-[#593A2B]', btnGhost: 'border-[#BFA897] text-[#2E1E16] hover:bg-[#EBE0D6]' },
    };
    return map[colorVariant] || map.ivory;
  }

  if (theme === 'coastal') {
    const map = {
      aegean: { wrap: 'text-[#1E3545]', muted: 'text-[#506878]', link: 'text-[#2B5670] hover:text-[#1E3545]', divider: 'bg-[#C6D6DF]', modal: 'bg-[#FFFFFF] text-[#1E3545] border-[#CFDCE3]', modalRow: 'bg-[#E9F0F4] border-[#D6E3EA]', icon: 'text-[#2B5670]', btn: 'bg-[#2B5670] text-[#F7FAFC] hover:bg-[#22455A]', btnGhost: 'border-[#CFDCE3] text-[#1E3545] hover:bg-[#E9F0F4]' },
      seaglass: { wrap: 'text-[#1F3A38]', muted: 'text-[#4E6D69]', link: 'text-[#31635E] hover:text-[#1F3A38]', divider: 'bg-[#BFD4D0]', modal: 'bg-[#FFFFFF] text-[#1F3A38] border-[#C9DBD8]', modalRow: 'bg-[#E7F0EE] border-[#D3E3E0]', icon: 'text-[#31635E]', btn: 'bg-[#31635E] text-[#F5FAF9] hover:bg-[#274F4B]', btnGhost: 'border-[#C9DBD8] text-[#1F3A38] hover:bg-[#E7F0EE]' },
      sandstone: { wrap: 'text-[#382E22]', muted: 'text-[#6F604D]', link: 'text-[#6E5639] hover:text-[#382E22]', divider: 'bg-[#D7C9B4]', modal: 'bg-[#FFFDF9] text-[#382E22] border-[#E0D5C5]', modalRow: 'bg-[#F1EBE0] border-[#E4D9C8]', icon: 'text-[#7C6241]', btn: 'bg-[#6E5639] text-[#FDFBF7] hover:bg-[#57432B]', btnGhost: 'border-[#E0D5C5] text-[#382E22] hover:bg-[#F1EBE0]' },
      driftwood: { wrap: 'text-[#28323B]', muted: 'text-[#596672]', link: 'text-[#445462] hover:text-[#28323B]', divider: 'bg-[#CBD2D9]', modal: 'bg-[#FFFFFF] text-[#28323B] border-[#D2D8DE]', modalRow: 'bg-[#E9EDF1] border-[#D9DFE5]', icon: 'text-[#445462]', btn: 'bg-[#445462] text-[#F7F9FA] hover:bg-[#35434F]', btnGhost: 'border-[#D2D8DE] text-[#28323B] hover:bg-[#E9EDF1]' },
      coral: { wrap: 'text-[#3F2623]', muted: 'text-[#785955]', link: 'text-[#8F4A42] hover:text-[#3F2623]', divider: 'bg-[#DFC6BE]', modal: 'bg-[#FFFCFB] text-[#3F2623] border-[#E5D0CA]', modalRow: 'bg-[#F4E9E6] border-[#E8D5CF]', icon: 'text-[#8F4A42]', btn: 'bg-[#8F4A42] text-[#FFF9F8] hover:bg-[#753A33]', btnGhost: 'border-[#E5D0CA] text-[#3F2623] hover:bg-[#F4E9E6]' },
    };
    return map[colorVariant] || map.aegean;
  }

  if (theme === 'deco') {
    const map = {
      gilded: { wrap: 'text-[#F4EFE4]', muted: 'text-[#CFC6B8]/75', link: 'text-[#DFBD78] hover:text-[#ECD094]', divider: 'bg-[#C9A45C]/40', modal: 'bg-[#151310] text-[#F4EFE4] border-[#C9A45C]/45', modalRow: 'bg-white/[0.03] border-[#C9A45C]/25', icon: 'text-[#DFBD78]', btn: 'bg-[#D4AF5A] text-[#0E0C0A] hover:bg-[#E5C67A]', btnGhost: 'border-[#C9A45C]/45 text-[#DFBD78] hover:bg-white/[0.05]' },
      emerald: { wrap: 'text-[#F2EEE4]', muted: 'text-[#CBD4CE]/75', link: 'text-[#E1C17E] hover:text-[#EED39B]', divider: 'bg-[#C9A863]/40', modal: 'bg-[#0F2620] text-[#F2EEE4] border-[#C9A863]/45', modalRow: 'bg-white/[0.03] border-[#C9A863]/25', icon: 'text-[#E1C17E]', btn: 'bg-[#D1B16E] text-[#091A15] hover:bg-[#E2C78B]', btnGhost: 'border-[#C9A863]/45 text-[#E1C17E] hover:bg-white/[0.05]' },
      sapphire: { wrap: 'text-[#F2EFE8]', muted: 'text-[#C7CFDC]/75', link: 'text-[#E0C994] hover:text-[#EDE0BE]', divider: 'bg-[#C8B07B]/40', modal: 'bg-[#121D33] text-[#F2EFE8] border-[#C8B07B]/45', modalRow: 'bg-white/[0.03] border-[#C8B07B]/25', icon: 'text-[#E0C994]', btn: 'bg-[#CEB57E] text-[#0C1424] hover:bg-[#DFCB9E]', btnGhost: 'border-[#C8B07B]/45 text-[#E0C994] hover:bg-white/[0.05]' },
      bordeaux: { wrap: 'text-[#F7F0EA]', muted: 'text-[#DECAC7]/75', link: 'text-[#E6C08F] hover:text-[#F0D4B0]', divider: 'bg-[#D4A770]/40', modal: 'bg-[#260F17] text-[#F7F0EA] border-[#D4A770]/45', modalRow: 'bg-white/[0.03] border-[#D4A770]/25', icon: 'text-[#E6C08F]', btn: 'bg-[#D4A770] text-[#1A0A0F] hover:bg-[#E5BE8E]', btnGhost: 'border-[#D4A770]/45 text-[#E6C08F] hover:bg-white/[0.05]' },
    };
    return map[colorVariant] || map.gilded;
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
      ? 'Ilustrasi botani cat air orisinal oleh FluxWedding Studio'
      : theme === 'celestial'
      ? 'Ilustrasi kabut cat air mutiara orisinal oleh FluxWedding Studio'
      : theme === 'velvet'
      ? 'Ornamen lengkung kuningan haute-couture oleh FluxWedding Studio'
      : theme === 'heritage'
      ? 'Ornamen geometris Kawung & bingkai klasik oleh FluxWedding Studio'
      : theme === 'paper'
      ? 'Tata letak fine-art letterpress oleh FluxWedding Studio'
      : theme === 'coastal'
      ? 'Ornamen lengkung & aksen ombak Mediterania oleh FluxWedding Studio'
      : theme === 'deco'
      ? 'Bingkai geometris Art Deco & ornamen kuningan oleh FluxWedding Studio'
      : 'Tipografi editorial & tata letak oleh FluxWedding Studio';

  const roundedModal =
    theme === 'botanical' || theme === 'celestial' || theme === 'coastal'
      ? 'rounded-[2rem]'
      : theme === 'luxury' || theme === 'velvet'
      ? 'rounded-3xl'
      : theme === 'modern' || theme === 'paper' || theme === 'deco'
      ? 'rounded-none'
      : 'rounded-xl';

  const roundedBtn =
    theme === 'botanical' || theme === 'celestial' || theme === 'luxury' || theme === 'velvet' || theme === 'coastal'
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
              FluxWedding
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
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-1.5 ${s.muted}`}>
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
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.muted}`}>
                      Platform Undangan
                    </p>
                    <p className="text-sm font-semibold">FluxWedding</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${s.muted}`}>
                      Undangan pernikahan digital interaktif untuk {coupleLabel}.
                    </p>
                    <a
                      href="https://instagram.com/invitewithflux"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold mt-2 underline-offset-4 hover:underline ${s.link}`}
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
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.muted}`}>
                      Desain &amp; Ornamen
                    </p>
                    <p className="text-sm font-medium leading-snug">{visualCredit}</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${s.muted}`}>
                      Tipografi Playfair Display &amp; Montserrat.
                    </p>
                  </div>
                </div>

                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconSparkles className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.muted}`}>
                      Pengembang
                    </p>
                    <p className="text-sm font-semibold">Zacky Alghifari</p>
                    <a
                      href="https://instagram.com/_alghifaarii_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium mt-1 underline-offset-4 hover:underline ${s.link}`}
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                      @_alghifaarii_
                    </a>
                    <p className={`text-xs mt-2 leading-relaxed ${s.muted}`}>
                      Ingin membuat undangan serupa atau butuh bantuan teknis terkait tampilan ini? Hubungi tim FluxWedding.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `Halo FluxWedding, saya melihat undangan ${coupleLabel} dan ingin bertanya.`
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
