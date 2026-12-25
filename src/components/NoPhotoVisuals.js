'use client';

export const AVATAR_STYLE_OPTIONS = [
  {
    id: 'islamic',
    label: 'Islami (Hijab & Jas/Peci)',
    shortLabel: 'Islami',
    desc: 'Siluet elegan berhijab & jas dengan peci tanpa wajah, cocok untuk konsep syar’i.',
  },
  {
    id: 'adat',
    label: 'Adat Nusantara (Kebaya & Beskap)',
    shortLabel: 'Nusantara',
    desc: 'Siluet kebaya berhias bros & beskap klasik bernuansa keraton Nusantara.',
  },
  {
    id: 'formal',
    label: 'Modern Formal (Gaun & Tuksedo)',
    shortLabel: 'Formal',
    desc: 'Siluet gaun pengantin & tuksedo dasi kupu-kupu bergaya editorial.',
  },
];

export function isNoPhotoMode(data) {
  return data?.photo_mode === 'no-photo' || data?.no_photo_mode === true;
}

export function resolveAvatarStyle(data) {
  const s = data?.avatar_style;
  if (s === 'islamic' || s === 'adat' || s === 'formal') return s;
  return 'islamic';
}

function getThemeVisualTokens(theme = 'luxury', colorVariant = 'default') {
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

  // Classic (default light ivory linen)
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
 * Refined faceless architectural SVG portrait for Bride or Groom.
 * Adapts palette & attire style seamlessly across every theme.
 */
export function CoupleAvatarVisual({
  gender = 'wanita',
  avatarStyle = 'islamic',
  theme = 'luxury',
  colorVariant = 'default',
  className = '',
}) {
  const tok = getThemeVisualTokens(theme, colorVariant);
  const style = avatarStyle === 'adat' || avatarStyle === 'formal' ? avatarStyle : 'islamic';
  const isWoman = gender === 'wanita' || gender === 'woman' || gender === 'bride';

  const skinFill = tok.isDark ? '#E9D6C3' : '#EDD8C5';
  const gownLight = tok.isDark ? '#F3ECE0' : '#FFFFFF';
  const veilFill = tok.isDark ? 'rgba(250, 246, 238, 0.22)' : 'rgba(255, 255, 255, 0.65)';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 34%, ${tok.soft}33 0%, ${tok.bg} 78%)`,
      }}
      aria-label={isWoman ? 'Ilustrasi Mempelai Wanita' : 'Ilustrasi Mempelai Pria'}
    >
      <svg
        viewBox="0 0 240 300"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Subtle arched halo frame */}
        <path
          d="M36 286 V126 C36 66 74 28 120 28 C166 28 204 66 204 126 V286"
          fill="none"
          stroke={tok.accent}
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <circle cx="120" cy="112" r="58" fill={tok.accent} fillOpacity="0.09" />

        {/* Delicate botanical sprigs flanking behind */}
        <g stroke={tok.accent} strokeOpacity="0.42" fill="none" strokeWidth="1.2" strokeLinecap="round">
          <path d="M50 232 C42 198 48 166 64 140" />
          <path d="M52 198 C38 192 34 182 36 174 C44 178 50 186 52 198 Z" fill={tok.accent} fillOpacity="0.18" />
          <path d="M58 172 C46 164 43 154 47 146 C55 152 59 161 58 172 Z" fill={tok.accent} fillOpacity="0.18" />
          <path d="M190 232 C198 198 192 166 176 140" />
          <path d="M188 198 C202 192 206 182 204 174 C196 178 190 186 188 198 Z" fill={tok.accent} fillOpacity="0.18" />
          <path d="M182 172 C194 164 197 154 193 146 C185 152 181 161 182 172 Z" fill={tok.accent} fillOpacity="0.18" />
        </g>

        {isWoman ? (
          <g>
            {/* Veil / outer drape */}
            {style === 'islamic' && (
              <path
                d="M120 56 C158 56 182 90 186 148 L194 282 H46 L54 148 C58 90 82 56 120 56 Z"
                fill={tok.attire2}
                opacity="0.32"
              />
            )}
            {style === 'formal' && (
              <path
                d="M120 68 C154 74 178 106 184 162 L196 292 H44 L56 162 C62 106 86 74 120 68 Z"
                fill={veilFill}
              />
            )}

            {/* Neck & head */}
            <rect x="110" y="132" width="20" height="28" rx="8" fill={skinFill} />

            {/* Dress / Kebaya torso */}
            {style === 'islamic' ? (
              <>
                <path
                  d="M44 300 C46 226 68 182 96 168 L120 180 L144 168 C172 182 194 226 196 300 Z"
                  fill={gownLight}
                />
                {/* Hijab wrap cleanly covering hair, neck & chest */}
                <path
                  d="M120 66 C92 66 74 88 72 122 C70 158 76 194 120 202 C164 194 170 158 168 122 C166 88 148 66 120 66 Z"
                  fill={tok.isDark ? '#E9E0D1' : tok.attire2}
                  opacity={tok.isDark ? '0.94' : '0.92'}
                />
                <ellipse cx="120" cy="112" rx="26" ry="30" fill={skinFill} />
                <path
                  d="M90 112 C90 82 104 72 120 72 C136 72 150 82 150 112 C144 92 134 86 120 86 C106 86 96 92 90 112 Z"
                  fill={tok.isDark ? '#F5EFE3' : tok.attire}
                />
                {/* Diagonal satin shawl fold */}
                <path
                  d="M78 156 C96 184 126 194 156 178 C154 206 138 220 114 220 C90 220 76 194 78 156 Z"
                  fill={tok.accent}
                  opacity="0.72"
                />
                {/* Delicate tiara crest */}
                <path
                  d="M104 71 L112 63 L120 68 L128 63 L136 71"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : style === 'adat' ? (
              <>
                {/* Sanggul hair bun */}
                <circle cx="120" cy="84" r="24" fill={tok.attire} />
                <circle cx="120" cy="110" r="26" fill={skinFill} />
                <path
                  d="M94 106 C96 84 108 78 120 78 C132 78 144 84 146 106 C138 92 128 89 120 89 C112 89 102 92 94 106 Z"
                  fill={tok.attire}
                />
                {/* Siger / Cunduk Mentul gold ornament */}
                <path
                  d="M95 82 L106 62 L120 72 L134 62 L145 82"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="120" cy="58" r="3" fill={tok.accent} />
                <circle cx="106" cy="60" r="2.2" fill={tok.accent} />
                <circle cx="134" cy="60" r="2.2" fill={tok.accent} />
                {/* Kebaya silhouette & kutubaru */}
                <path
                  d="M46 300 C50 222 72 178 104 162 L120 198 L136 162 C168 178 190 222 194 300 Z"
                  fill={tok.attire}
                />
                <rect x="109" y="176" width="22" height="86" rx="4" fill={tok.attire2} />
                {/* Gold triple brooch */}
                <circle cx="120" cy="196" r="4.2" fill={tok.accent} />
                <circle cx="120" cy="215" r="3.6" fill={tok.accent} />
                <circle cx="120" cy="233" r="3.2" fill={tok.accent} />
              </>
            ) : (
              <>
                {/* Modern formal bridal silhouette */}
                <circle cx="120" cy="108" r="26" fill={skinFill} />
                <path
                  d="M93 108 C92 78 106 68 120 68 C134 68 148 78 147 108 C142 90 132 84 120 84 C108 84 98 90 93 108 Z"
                  fill={tok.attire}
                />
                <circle cx="120" cy="67" r="10" fill={tok.attire} />
                <path
                  d="M107 74 L120 66 L133 74"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Gown bodice */}
                <path
                  d="M48 300 C52 228 74 184 98 172 C108 184 132 184 142 172 C166 184 188 228 192 300 Z"
                  fill={gownLight}
                />
                <path
                  d="M98 172 C108 188 132 188 142 172"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="1.8"
                />
              </>
            )}
          </g>
        ) : (
          <g>
            {/* Neck & head */}
            <rect x="108" y="130" width="24" height="32" rx="9" fill={skinFill} />
            <ellipse cx="120" cy="106" rx="26" ry="30" fill={skinFill} />

            {/* Hair / Peci / Blangkon */}
            {style === 'islamic' ? (
              <>
                <path d="M94 98 C96 86 144 86 146 98" fill={tok.attire} />
                <path
                  d="M92 92 L95 66 C96 61 144 61 145 66 L148 92 Z"
                  fill={tok.attire}
                />
                <rect x="92" y="88" width="56" height="4" fill={tok.accent} opacity="0.85" />
              </>
            ) : style === 'adat' ? (
              <>
                <path
                  d="M92 98 C90 74 104 66 120 66 C136 66 150 74 148 98 Z"
                  fill={tok.attire}
                />
                <path
                  d="M94 90 Q120 82 146 90"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="2.5"
                />
              </>
            ) : (
              <path
                d="M93 102 C92 74 106 64 122 64 C138 64 149 76 147 102 C142 86 130 82 118 82 C106 82 97 88 93 102 Z"
                fill={tok.attire}
              />
            )}

            {/* Groom suit / beskap torso */}
            <path
              d="M40 300 C42 222 68 176 102 162 L120 176 L138 162 C172 176 198 222 200 300 Z"
              fill={tok.attire}
            />

            {style === 'adat' ? (
              <>
                {/* Beskap diagonal trim & gold chain */}
                <path
                  d="M104 162 L134 222 L134 300"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="2.4"
                />
                <circle cx="118" cy="184" r="3" fill={tok.accent} />
                <circle cx="127" cy="202" r="3" fill={tok.accent} />
                <path
                  d="M134 206 C148 214 156 226 164 218"
                  fill="none"
                  stroke={tok.accent}
                  strokeWidth="1.8"
                />
              </>
            ) : (
              <>
                {/* Crisp white shirt V + lapel */}
                <polygon points="104,162 120,236 136,162" fill={gownLight} />
                <polygon points="104,162 90,192 106,222 120,236" fill={tok.attire2} />
                <polygon points="136,162 150,192 134,222 120,236" fill={tok.attire2} />
                {style === 'formal' ? (
                  <>
                    {/* Bowtie */}
                    <polygon points="120,174 108,168 108,180" fill={tok.accent} />
                    <polygon points="120,174 132,168 132,180" fill={tok.accent} />
                    <circle cx="120" cy="174" r="3" fill={tok.accent} />
                  </>
                ) : (
                  /* Crisp straight tie */
                  <polygon points="116,174 124,174 126,224 120,234 114,224" fill={tok.accent} opacity="0.9" />
                )}
                {/* Pocket square */}
                <polygon points="148,214 166,214 162,202 152,206" fill={tok.accent} opacity="0.85" />
              </>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Refined monogram/rings emblem replacing prewedding cover photo in No-Photo Mode.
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

        {/* Architectural double arch crest */}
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
