'use client';

import { useState } from 'react';

export const AVATAR_STYLE_OPTIONS = [
  {
    id: 'islamic',
    label: 'Islami (Syar’i)',
    shortLabel: 'Islami',
    desc: 'Ilustrasi cat air pengantin berhijab & jas berpeci tanpa detail wajah.',
  },
  {
    id: 'adat',
    label: 'Adat Nusantara',
    shortLabel: 'Nusantara',
    desc: 'Ilustrasi cat air kebaya melati & beskap keraton beraksen emas.',
  },
  {
    id: 'universal',
    label: 'Universal Modern',
    shortLabel: 'Universal',
    desc: 'Ilustrasi cat air gaun & tuksedo klasik bergaya stationery editorial.',
  },
  {
    id: 'monogram',
    label: 'Monogram Murni',
    shortLabel: 'Monogram',
    desc: 'Hanya inisial mempelai berbingkai cincin & flora, tanpa figur manusia.',
  },
];

export const WATERCOLOR_AVATAR_OPTIONS = AVATAR_STYLE_OPTIONS.filter(
  (o) => o.id !== 'monogram'
);

const AVATAR_IMAGE_MAP = {
  islamic: {
    wanita: '/assets/avatars/islamic-bride.webp',
    pria: '/assets/avatars/islamic-groom.webp',
  },
  adat: {
    wanita: '/assets/avatars/adat-bride.webp',
    pria: '/assets/avatars/adat-groom.webp',
  },
  universal: {
    wanita: '/assets/avatars/universal-bride.webp',
    pria: '/assets/avatars/universal-groom.webp',
  },
};

export function normalizeAvatarStyle(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'adat') return 'adat';
  if (s === 'universal' || s === 'formal') return 'universal';
  if (s === 'monogram') return 'monogram';
  return 'islamic';
}

export function resolveAvatarStyle(data) {
  return normalizeAvatarStyle(data?.avatar_style ?? data?.avatarStyle);
}

/**
 * Resolves independent per-section photo settings while remaining 100%
 * backward-compatible with legacy `photo_mode` ('photo' | 'no-photo').
 * Encoded format when mixed: `custom:c=photo|ornament,p=photo|watercolor|monogram,g=show|hide`
 */
export function resolvePhotoPolicy(data) {
  const style = resolveAvatarStyle(data);
  const watercolorStyle = style === 'monogram' ? 'islamic' : style;
  const rawMode = String(data?.photo_mode ?? data?.photoMode ?? '').trim().toLowerCase();

  let cover = 'photo';
  let couple = 'photo';
  let gallery = 'show';

  if (rawMode === 'no-photo' || data?.no_photo_mode === true) {
    cover = 'ornament';
    couple = style === 'monogram' ? 'monogram' : 'watercolor';
    gallery = 'hide';
  } else if (rawMode.startsWith('custom:')) {
    const body = rawMode.slice('custom:'.length);
    const pairs = body.split(',');
    for (const part of pairs) {
      const [k, v] = part.split('=').map((s) => (s || '').trim());
      if (k === 'c' && (v === 'photo' || v === 'ornament')) cover = v;
      if (k === 'p' && (v === 'photo' || v === 'watercolor' || v === 'monogram')) couple = v;
      if (k === 'g' && (v === 'show' || v === 'hide')) gallery = v;
    }
  }

  // Allow explicit overrides if supplied in client UI state
  if (data?.coverMode === 'photo' || data?.coverMode === 'ornament') cover = data.coverMode;
  if (data?.coupleMode === 'photo' || data?.coupleMode === 'watercolor' || data?.coupleMode === 'monogram') {
    couple = data.coupleMode;
  }
  if (data?.galleryMode === 'show' || data?.galleryMode === 'hide') gallery = data.galleryMode;

  if (style === 'monogram' && couple === 'watercolor') {
    couple = 'monogram';
  }

  const isFullPhoto = cover === 'photo' && couple === 'photo' && gallery === 'show';
  const isFullNoPhoto = cover === 'ornament' && couple !== 'photo' && gallery === 'hide';

  return {
    cover,
    couple,
    gallery,
    avatarStyle: couple === 'monogram' ? 'monogram' : watercolorStyle,
    watercolorStyle,
    isFullPhoto,
    isFullNoPhoto,
    isCustom: !isFullPhoto && !isFullNoPhoto,
  };
}

export function serializePhotoPolicy({ cover = 'photo', couple = 'photo', gallery = 'show' }) {
  const c = cover === 'ornament' ? 'ornament' : 'photo';
  const p = couple === 'watercolor' || couple === 'monogram' ? couple : 'photo';
  const g = gallery === 'hide' ? 'hide' : 'show';

  if (c === 'photo' && p === 'photo' && g === 'show') return 'photo';
  if (c === 'ornament' && p !== 'photo' && g === 'hide') return 'no-photo';
  return `custom:c=${c},p=${p},g=${g}`;
}

export function isCoverNoPhoto(data) {
  return resolvePhotoPolicy(data).cover === 'ornament';
}

export function isCoupleNoPhoto(data) {
  return resolvePhotoPolicy(data).couple !== 'photo';
}

export function isGalleryHidden(data) {
  return resolvePhotoPolicy(data).gallery === 'hide';
}

export function isNoPhotoMode(data) {
  const p = resolvePhotoPolicy(data);
  return p.isFullNoPhoto || (p.cover === 'ornament' && p.couple !== 'photo');
}

export function getThemeVisualTokens(theme = 'luxury', colorVariant = 'default') {
  const t = String(theme || 'luxury').toLowerCase();
  const c = String(colorVariant || 'default').toLowerCase();

  if (t === 'luxury') {
    const accents = {
      silver: { accent: '#CBD5E1', soft: '#94A3B8', attire: '#1E293B', attire2: '#334155', bg: '#0F1522' },
      'rose-gold': { accent: '#FDA4AF', soft: '#E11D48', attire: '#2A1820', attire2: '#4A2633', bg: '#160D12' },
      champagne: { accent: '#E5CFA8', soft: '#B89763', attire: '#25211A', attire2: '#3E3628', bg: '#12100C' },
      'emerald-noir': { accent: '#6EE7B7', soft: '#10B981', attire: '#102620', attire2: '#1B4034', bg: '#091512' },
    };
    const pick = accents[c] || { accent: '#F0C76E', soft: '#B5892E', attire: '#1A202E', attire2: '#2D3548', bg: '#0E121B' };
    return { ...pick, isDark: true, ink: '#FAF6EE', muted: '#B8B0A2' };
  }

  if (t === 'velvet') {
    const map = {
      emerald: { bg: '#0E241C', accent: '#E2C37E', soft: '#4D8B74', attire: '#143328', attire2: '#214E3E' },
      burgundy: { bg: '#2C1018', accent: '#E6C282', soft: '#9C4256', attire: '#421622', attire2: '#5E2031' },
      plum: { bg: '#1F1327', accent: '#DFBE7E', soft: '#8459A1', attire: '#2F1C3B', attire2: '#462A57' },
    };
    const pick = map[c] || { bg: '#121116', accent: '#DFBE7E', soft: '#8D7342', attire: '#1E1B24', attire2: '#312C39' };
    return { ...pick, isDark: true, ink: '#FAF4E8', muted: '#C7BCB0' };
  }

  if (t === 'heritage') {
    if (c === 'ivory-gold') {
      return {
        isDark: false,
        bg: '#F7EFE2',
        accent: '#A97C2A',
        soft: '#D9BC84',
        attire: '#4A3621',
        attire2: '#755736',
        ink: '#2D2216',
        muted: '#7B6752',
      };
    }
    const map = {
      'indigo-batik': { bg: '#121B2E', accent: '#E1B66B', soft: '#4B6390', attire: '#1B2844', attire2: '#2B3E66' },
      maroon: { bg: '#2D1115', accent: '#E3B56C', soft: '#8E3E48', attire: '#451920', attire2: '#63242D' },
      'emerald-keraton': { bg: '#11241D', accent: '#DFBD78', soft: '#3A6B58', attire: '#1A362B', attire2: '#285242' },
    };
    const pick = map[c] || { bg: '#1F1611', accent: '#D6A65A', soft: '#7B5835', attire: '#31231A', attire2: '#4A3527' };
    return { ...pick, isDark: true, ink: '#F8EFE2', muted: '#CBBBA6' };
  }

  if (t === 'modern') {
    const map = {
      slate: { accent: '#CBD5E1', soft: '#64748B', attire: '#1F242D', attire2: '#323A47' },
      indigo: { accent: '#B5C0F0', soft: '#6366F1', attire: '#1B1F30', attire2: '#2C334D' },
      rose: { accent: '#E5B5C0', soft: '#BE6B7E', attire: '#2B1D21', attire2: '#452E35' },
      teal: { accent: '#A6D3CB', soft: '#3A7D74', attire: '#162826', attire2: '#233E3B' },
      burgundy: { accent: '#D28A96', soft: '#883444', attire: '#2A161A', attire2: '#44232A' },
    };
    const pick = map[c] || { accent: '#E2C289', soft: '#8C744A', attire: '#1E1C18', attire2: '#332E26' };
    return { ...pick, isDark: true, bg: '#141310', ink: '#F5F0E6', muted: '#B8B0A0' };
  }

  if (t === 'deco') {
    const map = {
      claret: { bg: '#4E1825', accent: '#E6C67D', soft: '#9C485B', attire: '#340F18', attire2: '#632030' },
      bronze: { bg: '#422516', accent: '#E4C17B', soft: '#936243', attire: '#2B170D', attire2: '#573320' },
      tuxedo: { bg: '#161618', accent: '#E5C67E', soft: '#5B5B64', attire: '#0E0E10', attire2: '#2A2A2F' },
    };
    const pick = map[c] || { bg: '#0D3B40', accent: '#E2C177', soft: '#3F7D83', attire: '#08272B', attire2: '#154F55' };
    return { ...pick, isDark: true, ink: '#FAF6ED', muted: '#C6D4D3' };
  }

  if (t === 'botanical') {
    const map = {
      terracotta: { bg: '#F4EAE2', accent: '#A85032', soft: '#D7A38E', attire: '#6E3521', attire2: '#944B33' },
      blush: { bg: '#F5E9ED', accent: '#9E4D67', soft: '#D7A3B3', attire: '#662E41', attire2: '#8B455C' },
      olive: { bg: '#EFF1E6', accent: '#5E6831', soft: '#B7BE97', attire: '#3F471F', attire2: '#5D6830' },
      eucalyptus: { bg: '#EBF2F1', accent: '#3D6666', soft: '#9DBCB9', attire: '#254444', attire2: '#3B6363' },
      cinnamon: { bg: '#F3EAE2', accent: '#7A4B33', soft: '#C5A28F', attire: '#533120', attire2: '#754730' },
    };
    const pick = map[c] || { bg: '#ECF1E8', accent: '#4F6E52', soft: '#A8BEA4', attire: '#2E4632', attire2: '#4B6B50' };
    return { ...pick, isDark: false, ink: '#243628', muted: '#5F7462' };
  }

  if (t === 'celestial') {
    const map = {
      moonlight: { bg: '#EDF1F6', accent: '#5D748B', soft: '#B8C6D6', attire: '#2F4357', attire2: '#4F6882' },
      blossom: { bg: '#F7EEF0', accent: '#A66F7B', soft: '#DBBAC1', attire: '#663B45', attire2: '#8E5864' },
      lavender: { bg: '#F1EFF6', accent: '#756992', soft: '#C1B9D6', attire: '#42385B', attire2: '#635682' },
    };
    const pick = map[c] || { bg: '#F6F1E9', accent: '#A68B56', soft: '#DDD0B7', attire: '#52442E', attire2: '#7A6646' };
    return { ...pick, isDark: false, ink: '#2E2821', muted: '#7A7063' };
  }

  if (t === 'coastal') {
    const map = {
      seaglass: { bg: '#E8F0EE', accent: '#29635C', soft: '#9AC0BA', attire: '#18443F', attire2: '#2A635C' },
      sandstone: { bg: '#F2ECE3', accent: '#735837', soft: '#C7B49A', attire: '#4B3922', attire2: '#6F5434' },
      driftwood: { bg: '#E9EEF2', accent: '#3C4E5D', soft: '#A5B4C0', attire: '#273440', attire2: '#3E5263' },
      coral: { bg: '#F5ECEA', accent: '#8D463E', soft: '#CFA19B', attire: '#5E2B25', attire2: '#854038' },
    };
    const pick = map[c] || { bg: '#E8F0F5', accent: '#245675', soft: '#9AB8CB', attire: '#173B52', attire2: '#285A7A' };
    return { ...pick, isDark: false, ink: '#182C3A', muted: '#577082' };
  }

  if (t === 'paper') {
    const map = {
      inkblue: { bg: '#F3F4F2', accent: '#1E4B85', soft: '#B2C3D8', attire: '#15345E', attire2: '#25508A' },
      graphite: { bg: '#F4F3F0', accent: '#3A3E44', soft: '#BDBFC2', attire: '#25282C', attire2: '#464B52' },
      vermilion: { bg: '#F6F2EE', accent: '#A63A2E', soft: '#D4A8A2', attire: '#6E241C', attire2: '#99362B' },
      pine: { bg: '#F1F4F1', accent: '#214C3D', soft: '#A8BDB5', attire: '#16342A', attire2: '#265445' },
    };
    const pick = map[c] || { bg: '#F4F3EF', accent: '#1C1C1C', soft: '#C2C1BC', attire: '#181818', attire2: '#3D3D3D' };
    return { ...pick, isDark: false, ink: '#141414', muted: '#646460' };
  }

  if (t === 'serambi') {
    if (c === 'indigo-dusk') return { isDark: true, bg: '#161F33', accent: '#E3BE7A', soft: '#4D5E82', attire: '#1D2944', attire2: '#2F4066', ink: '#F5F1E8', muted: '#B5C0D4' };
    if (c === 'emerald-courtyard') return { isDark: true, bg: '#11251E', accent: '#DFBD76', soft: '#3A6B58', attire: '#163228', attire2: '#264D3E', ink: '#F5EFE6', muted: '#B2C9C0' };
    const map = {
      sandstone: { bg: '#F4EFE4', accent: '#8F682B', soft: '#D6C29F', attire: '#5E441A', attire2: '#876229' },
      'sage-plaza': { bg: '#EFF2EB', accent: '#3C5941', soft: '#B0C2AF', attire: '#273D2B', attire2: '#3D5D43' },
    };
    const pick = map[c] || { bg: '#F7EFE5', accent: '#9E492D', soft: '#DFAA8B', attire: '#6E311D', attire2: '#96472C' };
    return { ...pick, isDark: false, ink: '#3B251B', muted: '#735141' };
  }

  if (t === 'nabawi') {
    if (c === 'emerald-marble') return { isDark: true, bg: '#0F261C', accent: '#E3C179', soft: '#366852', attire: '#143527', attire2: '#21523D', ink: '#F7F2E8', muted: '#BBD0C6' };
    if (c === 'layl-indigo') return { isDark: true, bg: '#131B2E', accent: '#E5C17A', soft: '#425582', attire: '#1A2540', attire2: '#2A3B63', ink: '#F5EFE6', muted: '#B4C0D6' };
    const map = {
      'desert-ivory': { bg: '#F6EFE1', accent: '#8A6326', soft: '#D6BE93', attire: '#593F17', attire2: '#7F5922' },
      'qibla-teal': { bg: '#EBF4F3', accent: '#125C61', soft: '#9CC7C8', attire: '#0C4044', attire2: '#185F64' },
    };
    const pick = map[c] || { bg: '#F2F5F0', accent: '#1D5B40', soft: '#9FC2AE', attire: '#133F2B', attire2: '#1F6044' };
    return { ...pick, isDark: false, ink: '#1D2B22', muted: '#54665A' };
  }

  if (t === 'pavilion') {
    if (c === 'ivory-orchid') return { isDark: true, bg: '#15221B', accent: '#DFC180', soft: '#426652', attire: '#1B2D23', attire2: '#2C4738', ink: '#F5EFE6', muted: '#B9CCC0' };
    const map = {
      'sakura-mist': { bg: '#F9EEF1', accent: '#8F4259', soft: '#D9AEBB', attire: '#5E2939', attire2: '#873F55' },
      'twilight-garden': { bg: '#EFEEF5', accent: '#54477C', soft: '#BAB2D6', attire: '#382E57', attire2: '#564980' },
      'amber-autumn': { bg: '#F6EDE3', accent: '#944D23', soft: '#D8AE90', attire: '#623115', attire2: '#8A4820' },
    };
    const pick = map[c] || { bg: '#EEF3EC', accent: '#355A3D', soft: '#A8C4A9', attire: '#233E28', attire2: '#375E3F' };
    return { ...pick, isDark: false, ink: '#223326', muted: '#556B59' };
  }

  if (t === 'mahligai') {
    if (c === 'gading-pelaminan') return { isDark: false, bg: '#F6EFE2', accent: '#82581E', soft: '#D8BA85', attire: '#543812', attire2: '#7D541D', ink: '#2F2216', muted: '#6E5942' };
    const map = {
      'merah-delima': { bg: '#2A0F14', accent: '#E8C078', soft: '#873946', attire: '#3D151D', attire2: '#5C222D' },
      'zamrud-minang': { bg: '#0E231A', accent: '#E5C175', soft: '#3A6B56', attire: '#143326', attire2: '#224F3C' },
    };
    const pick = map[c] || { bg: '#1D150D', accent: '#E7BF71', soft: '#7C5D33', attire: '#2B1F13', attire2: '#45321E' };
    return { ...pick, isDark: true, ink: '#FAF2E4', muted: '#D4C2A8' };
  }

  if (t === 'dewata') {
    if (c === 'teratai-puri') return { isDark: false, bg: '#F6EAE7', accent: '#943E3B', soft: '#D9A7A4', attire: '#612725', attire2: '#8A3B38', ink: '#3A2221', muted: '#755150' };
    if (c === 'tirta-laut') return { isDark: false, bg: '#EBF2F4', accent: '#195A6B', soft: '#9CC1CB', attire: '#103D4A', attire2: '#1C5B6C', ink: '#143038', muted: '#4B6B74' };
    if (c === 'cemara-bali') return { isDark: true, bg: '#132219', accent: '#DFBE7B', soft: '#3D634B', attire: '#1B3023', attire2: '#2B4A37', ink: '#F5EFE6', muted: '#B9CCC0' };
    return { isDark: true, bg: '#141926', accent: '#E7BC78', soft: '#4D5C7D', attire: '#1D2538', attire2: '#2F3B57', ink: '#F6F1E8', muted: '#C2C7D6' };
  }

  if (t === 'chateau') {
    if (c === 'soir-paris') return { isDark: true, bg: '#141926', accent: '#E3C179', soft: '#49587A', attire: '#1D2436', attire2: '#2E3852', ink: '#F5F0E6', muted: '#BCC4D6' };
    if (c === 'bordeaux-grand') return { isDark: true, bg: '#261016', accent: '#E5C180', soft: '#7C3A4A', attire: '#3A1821', attire2: '#572532', ink: '#FAF2EC', muted: '#DEC5C8' };
    if (c === 'versailles-sage') return { isDark: false, bg: '#EDF1E8', accent: '#3A563E', soft: '#AEBEA9', attire: '#253928', attire2: '#3B5940', ink: '#233025', muted: '#556657' };
    return { isDark: false, bg: '#F4EFE5', accent: '#7A5E2B', soft: '#D2BE95', attire: '#4F3D1B', attire2: '#755B2B', ink: '#282420', muted: '#635C54' };
  }

  const classicMap = {
    sapphire: { bg: '#F7F5F0', accent: '#1D3252', soft: '#B2BED1', attire: '#162742', attire2: '#2B4570' },
    gold: { bg: '#F8F4EC', accent: '#8C6A2E', soft: '#D4C29F', attire: '#543E1A', attire2: '#7D5E29' },
    monochrome: { bg: '#F5F4F1', accent: '#262421', soft: '#BDBBB6', attire: '#1F1E1B', attire2: '#3E3C37' },
    sage: { bg: '#F3F5F1', accent: '#4C5E4E', soft: '#BAC7BB', attire: '#2E3B30', attire2: '#485A4B' },
    mocha: { bg: '#F7F3EF', accent: '#5C4332', soft: '#CBB9AD', attire: '#3F2D21', attire2: '#614634' },
    ruby: { bg: '#F7F1F3', accent: '#562430', soft: '#C9A8B0', attire: '#3E1721', attire2: '#612735' },
  };
  const pick = classicMap[c] || { bg: '#F5F6F2', accent: '#1D3B2E', soft: '#B4C4BC', attire: '#152B21', attire2: '#264A3A' };
  return { ...pick, isDark: false, ink: '#222823', muted: '#666E67' };
}

/**
 * Pure typographic & botanical crest without human figures.
 */
export function PureMonogramPortrait({
  tok,
  initial = '',
  gender = 'wanita',
  className = '',
}) {
  const letter = (initial || (gender === 'wanita' ? 'W' : 'P')).trim().charAt(0).toUpperCase();

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 42%, ${tok.soft}44 0%, ${tok.bg} 82%)`,
      }}
      aria-label={gender === 'wanita' ? 'Monogram Mempelai Wanita' : 'Monogram Mempelai Pria'}
    >
      <svg
        viewBox="0 0 240 280"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <path
          d="M32 254 V116 C32 62 72 28 120 28 C168 28 208 62 208 116 V254 Z"
          fill="none"
          stroke={tok.accent}
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        <circle cx="120" cy="140" r="64" fill={tok.accent} fillOpacity="0.08" stroke={tok.accent} strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="120" cy="140" r="54" fill="none" stroke={tok.accent} strokeOpacity="0.28" strokeWidth="0.9" strokeDasharray="3 4" />

        {/* Delicate botanical leaves top & bottom */}
        <g stroke={tok.accent} strokeOpacity="0.72" fill="none" strokeWidth="1.3" strokeLinecap="round">
          <path d="M90 66 Q120 56 150 66" />
          <path d="M120 52 L124 58 L120 64 L116 58 Z" fill={tok.accent} fillOpacity="0.4" />
          <path d="M84 218 Q120 230 156 218" />
          <path d="M100 220 C94 211 88 210 85 213 C88 218 94 221 100 220 Z" fill={tok.accent} fillOpacity="0.25" />
          <path d="M140 220 C146 211 152 210 155 213 C152 218 146 221 140 220 Z" fill={tok.accent} fillOpacity="0.25" />
        </g>

        <text
          x="120"
          y="160"
          textAnchor="middle"
          fill={tok.accent}
          fontSize="68"
          fontStyle="italic"
          fontFamily="Georgia, 'Times New Roman', serif"
          letterSpacing="2"
        >
          {letter}
        </text>
      </svg>
    </div>
  );
}

/**
 * High-craft transparent watercolor portrait OR Pure Monogram crest.
 * Adapts backdrop halo & vignette cleanly on both dark and light themes.
 */
export function CoupleAvatarVisual({
  gender = 'wanita',
  avatarStyle = 'islamic',
  coupleMode,
  theme = 'luxury',
  colorVariant = 'default',
  initials = '',
  personName = '',
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const tok = getThemeVisualTokens(theme, colorVariant);
  const normalizedStyle = normalizeAvatarStyle(avatarStyle);
  const useMonogram = coupleMode === 'monogram' || normalizedStyle === 'monogram' || imgFailed;
  const isWoman = gender === 'wanita' || gender === 'woman' || gender === 'bride';

  if (useMonogram) {
    const cleanParts = String(initials || '')
      .split(/&|,|\//)
      .map((s) => s.trim())
      .filter(Boolean);
    const derivedInitial =
      personName ||
      (isWoman ? cleanParts[0] : cleanParts[1]) ||
      cleanParts[0] ||
      '';
    return (
      <PureMonogramPortrait
        tok={tok}
        initial={derivedInitial}
        gender={isWoman ? 'wanita' : 'pria'}
        className={className}
      />
    );
  }

  const wcStyle = normalizedStyle === 'adat' || normalizedStyle === 'universal' ? normalizedStyle : 'islamic';
  const roleKey = isWoman ? 'wanita' : 'pria';
  const src = AVATAR_IMAGE_MAP[wcStyle]?.[roleKey] || AVATAR_IMAGE_MAP.islamic[roleKey];

  return (
    <div
      className={`relative w-full h-full flex items-end justify-center overflow-hidden select-none ${className}`}
      style={{
        background: tok.isDark
          ? `radial-gradient(circle at 50% 44%, rgba(250, 244, 232, 0.28) 0%, ${tok.soft}45 48%, ${tok.bg} 92%)`
          : `radial-gradient(circle at 50% 42%, #FFFDF9 0%, ${tok.soft}35 55%, ${tok.bg} 92%)`,
      }}
      aria-label={isWoman ? 'Ilustrasi Mempelai Wanita' : 'Ilustrasi Mempelai Pria'}
    >
      {/* Subtle arched halo frame line */}
      <svg
        viewBox="0 0 240 300"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M28 286 V120 C28 58 70 22 120 22 C170 22 212 58 212 120 V286"
          fill="none"
          stroke={tok.accent}
          strokeOpacity={tok.isDark ? '0.32' : '0.26'}
          strokeWidth="1.2"
        />
        <circle
          cx="120"
          cy="118"
          r="76"
          fill={tok.isDark ? '#FAF4E8' : tok.accent}
          fillOpacity={tok.isDark ? '0.10' : '0.06'}
        />
      </svg>

      {/* Transparent WebP Watercolor Portrait with smooth bottom brush-edge mask dissolve */}
      <img
        src={src}
        alt={isWoman ? 'Ilustrasi Cat Air Mempelai Wanita' : 'Ilustrasi Cat Air Mempelai Pria'}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        draggable="false"
        onError={() => setImgFailed(true)}
        className="relative z-10 w-[86%] h-[92%] pt-2 object-contain object-bottom drop-shadow-[0_6px_14px_rgba(0,0,0,0.14)]"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.45) 89%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.45) 89%, transparent 100%)',
        }}
      />
    </div>
  );
}

/**
 * Refined monogram/rings emblem replacing prewedding cover photo in No-Photo Cover Mode.
 */
export function NoPhotoCoverVisual({
  theme = 'luxury',
  colorVariant = 'default',
  initials = '',
  className = '',
}) {
  const tok = getThemeVisualTokens(theme, colorVariant);

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 42%, ${tok.soft}40 0%, ${tok.bg} 82%)`,
      }}
      aria-label="Ornamen Monogram Pernikahan"
    >
      <svg
        viewBox="0 0 240 300"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="np-glow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor={tok.accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={tok.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="300" fill="url(#np-glow)" />

        <path
          d="M28 272 V118 C28 60 68 24 120 24 C172 24 212 60 212 118 V272 Z"
          fill="none"
          stroke={tok.accent}
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <path
          d="M40 260 V120 C40 70 74 36 120 36 C166 36 200 70 200 120 V260 Z"
          fill="none"
          stroke={tok.accent}
          strokeOpacity="0.2"
          strokeWidth="0.9"
        />

        {/* Intertwined rings */}
        <circle cx="107" cy="128" r="24" fill="none" stroke={tok.accent} strokeWidth="2.1" />
        <circle cx="133" cy="128" r="24" fill="none" stroke={tok.accent} strokeWidth="2.1" />
        <path d="M120 88 L125 95 L120 102 L115 95 Z" fill={tok.accent} />

        {/* Botanical branch below rings */}
        <g stroke={tok.accent} strokeOpacity="0.72" fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M72 192 Q120 206 168 192" />
          <path d="M96 196 C88 184 82 182 78 186 C82 192 88 196 96 196 Z" fill={tok.accent} fillOpacity="0.22" />
          <path d="M144 196 C152 184 158 182 162 186 C158 192 152 196 144 196 Z" fill={tok.accent} fillOpacity="0.22" />
        </g>

        {initials ? (
          <text
            x="120"
            y="242"
            textAnchor="middle"
            fill={tok.accent}
            fontSize="16"
            fontFamily="Georgia, serif"
            letterSpacing="4"
            opacity="0.88"
          >
            {initials}
          </text>
        ) : null}
      </svg>
    </div>
  );
}
