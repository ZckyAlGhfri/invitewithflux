/**
 * Full Dark Midnight Obsidian palettes for the Luxury theme.
 * One seamless dark surface from cover through footer (no jarring light/dark split).
 */
export const LUXURY_PALETTES = {
  gold: {
    accent: 'text-amber-300',
    accentSoft: 'text-amber-200/80',
    border: 'border-amber-300/20',
    borderStrong: 'border-amber-300/35',
    via: 'via-amber-300/60',
    dot: 'bg-amber-300',
    line: 'bg-amber-300/25',
    btn: 'bg-amber-300 text-[#0B0D14] hover:bg-amber-200',
    btnOutline: 'border-amber-300/40 text-amber-200 hover:bg-amber-300 hover:text-[#0B0D14]',
    selection: 'selection:bg-amber-300/30 selection:text-white',
    navHover: 'hover:text-amber-300',
    icon: 'text-amber-300',
    glow: 'bg-amber-400/10',
  },
  silver: {
    accent: 'text-slate-200',
    accentSoft: 'text-slate-300/80',
    border: 'border-slate-300/20',
    borderStrong: 'border-slate-300/35',
    via: 'via-slate-300/60',
    dot: 'bg-slate-200',
    line: 'bg-slate-300/25',
    btn: 'bg-slate-200 text-[#0B0D14] hover:bg-white',
    btnOutline: 'border-slate-300/40 text-slate-200 hover:bg-slate-200 hover:text-[#0B0D14]',
    selection: 'selection:bg-slate-300/30 selection:text-white',
    navHover: 'hover:text-white',
    icon: 'text-slate-200',
    glow: 'bg-slate-300/10',
  },
  'rose-gold': {
    accent: 'text-rose-300',
    accentSoft: 'text-rose-200/80',
    border: 'border-rose-300/20',
    borderStrong: 'border-rose-300/35',
    via: 'via-rose-300/60',
    dot: 'bg-rose-300',
    line: 'bg-rose-300/25',
    btn: 'bg-rose-300 text-[#0B0D14] hover:bg-rose-200',
    btnOutline: 'border-rose-300/40 text-rose-200 hover:bg-rose-300 hover:text-[#0B0D14]',
    selection: 'selection:bg-rose-300/30 selection:text-white',
    navHover: 'hover:text-rose-300',
    icon: 'text-rose-300',
    glow: 'bg-rose-400/10',
  },
};

export function getLuxuryPalette(colorVariant) {
  return LUXURY_PALETTES[colorVariant] || LUXURY_PALETTES.gold;
}
