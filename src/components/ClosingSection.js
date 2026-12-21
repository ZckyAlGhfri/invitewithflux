'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';

const THEME_STYLES = {
  luxury: {
    gold: {
      section: 'bg-slate-950 text-white border-t border-white/10',
      label: 'text-amber-400',
      body: 'text-slate-300',
      divider: 'bg-amber-400/50',
      couple: 'text-amber-200',
      muted: 'text-white/50',
    },
    silver: {
      section: 'bg-slate-950 text-white border-t border-white/10',
      label: 'text-slate-300',
      body: 'text-slate-300',
      divider: 'bg-slate-300/50',
      couple: 'text-slate-100',
      muted: 'text-white/50',
    },
    'rose-gold': {
      section: 'bg-slate-950 text-white border-t border-white/10',
      label: 'text-rose-400',
      body: 'text-slate-300',
      divider: 'bg-rose-400/50',
      couple: 'text-rose-200',
      muted: 'text-white/50',
    },
  },
  classic: {
    emerald: {
      section: 'bg-[#FCFBF7] text-emerald-950 border-t border-emerald-200',
      label: 'text-emerald-600',
      body: 'text-emerald-800/80',
      divider: 'bg-emerald-300',
      couple: 'text-emerald-900',
      muted: 'text-emerald-600/80',
    },
    sapphire: {
      section: 'bg-[#FCFBF7] text-blue-950 border-t border-blue-200',
      label: 'text-blue-600',
      body: 'text-blue-800/80',
      divider: 'bg-blue-300',
      couple: 'text-blue-900',
      muted: 'text-blue-600/80',
    },
    ruby: {
      section: 'bg-[#FCFBF7] text-rose-950 border-t border-rose-200',
      label: 'text-rose-600',
      body: 'text-rose-800/80',
      divider: 'bg-rose-300',
      couple: 'text-rose-900',
      muted: 'text-rose-600/80',
    },
    gold: {
      section: 'bg-[#FCFBF7] text-amber-950 border-t border-amber-200',
      label: 'text-amber-600',
      body: 'text-amber-800/80',
      divider: 'bg-amber-300',
      couple: 'text-amber-900',
      muted: 'text-amber-600/80',
    },
    monochrome: {
      section: 'bg-[#FCFBF7] text-stone-900 border-t border-stone-200',
      label: 'text-stone-500',
      body: 'text-stone-600',
      divider: 'bg-stone-300',
      couple: 'text-stone-900',
      muted: 'text-stone-500',
    },
  },
  botanical: {
    sage: {
      section: 'bg-[#F4F6F1] text-[#253629] border-t border-[#CEDBC6]',
      label: 'text-[#5B7B5E]',
      body: 'text-[#5A6E5E]',
      divider: 'bg-[#CEDBC6]',
      couple: 'text-[#253629]',
      muted: 'text-[#5A6E5E]',
    },
    terracotta: {
      section: 'bg-[#FAF3EE] text-[#4A261A] border-t border-[#E6C7B5]',
      label: 'text-[#B55939]',
      body: 'text-[#7E5445]',
      divider: 'bg-[#E6C7B5]',
      couple: 'text-[#4A261A]',
      muted: 'text-[#7E5445]',
    },
    blush: {
      section: 'bg-[#FAF4F5] text-[#4A2934] border-t border-[#E8CCD4]',
      label: 'text-[#B35D76]',
      body: 'text-[#825966]',
      divider: 'bg-[#E8CCD4]',
      couple: 'text-[#4A2934]',
      muted: 'text-[#825966]',
    },
    olive: {
      section: 'bg-[#F5F5EE] text-[#31361F] border-t border-[#D1D5BA]',
      label: 'text-[#6F7B38]',
      body: 'text-[#666C4D]',
      divider: 'bg-[#D1D5BA]',
      couple: 'text-[#31361F]',
      muted: 'text-[#666C4D]',
    },
  },
  modern: {
    slate: {
      section: 'bg-black text-white border-t border-white/10',
      label: 'text-slate-400',
      body: 'text-white/70',
      divider: 'bg-slate-500',
      couple: 'text-white',
      muted: 'text-white/40',
    },
    indigo: {
      section: 'bg-black text-white border-t border-white/10',
      label: 'text-indigo-400',
      body: 'text-white/70',
      divider: 'bg-indigo-500',
      couple: 'text-white',
      muted: 'text-white/40',
    },
    rose: {
      section: 'bg-black text-white border-t border-white/10',
      label: 'text-rose-400',
      body: 'text-white/70',
      divider: 'bg-rose-500',
      couple: 'text-white',
      muted: 'text-white/40',
    },
    teal: {
      section: 'bg-black text-white border-t border-white/10',
      label: 'text-teal-400',
      body: 'text-white/70',
      divider: 'bg-teal-400',
      couple: 'text-white',
      muted: 'text-white/40',
    },
    amber: {
      section: 'bg-black text-white border-t border-white/10',
      label: 'text-amber-400',
      body: 'text-white/70',
      divider: 'bg-amber-500',
      couple: 'text-white',
      muted: 'text-white/40',
    },
  },
  heritage: {
    teak: {
      section: 'bg-[#231A14] text-[#F8EFE2] border-t border-[#C89B54]/30',
      label: 'text-[#D6A65A]',
      body: 'text-[#CBBBA6]',
      divider: 'bg-[#C89B54]/60',
      couple: 'text-[#F8EFE2]',
      muted: 'text-[#CBBBA6]/80',
    },
    'ivory-gold': {
      section: 'bg-[#F8F3EA] text-[#2D2216] border-t border-[#C59B43]/35',
      label: 'text-[#B2832A]',
      body: 'text-[#6D5B47]',
      divider: 'bg-[#C59B43]/60',
      couple: 'text-[#2D2216]',
      muted: 'text-[#6D5B47]/80',
    },
    'indigo-batik': {
      section: 'bg-[#151F34] text-[#F3F4F8] border-t border-[#D3A85E]/30',
      label: 'text-[#E1B66B]',
      body: 'text-[#B0BED4]',
      divider: 'bg-[#D3A85E]/60',
      couple: 'text-[#F3F4F8]',
      muted: 'text-[#B0BED4]/80',
    },
    maroon: {
      section: 'bg-[#331419] text-[#FAF2EB] border-t border-[#D4A359]/30',
      label: 'text-[#E3B56C]',
      body: 'text-[#D8BFC2]',
      divider: 'bg-[#D4A359]/60',
      couple: 'text-[#FAF2EB]',
      muted: 'text-[#D8BFC2]/80',
    },
  },
};

export default function ClosingSection({ data, theme = 'luxury', colorVariant = 'gold' }) {
  if (!data) return null;

  const themeMap = THEME_STYLES[theme] || THEME_STYLES.luxury;
  const fallbackKey = Object.keys(themeMap)[0];
  const s = themeMap[colorVariant] || themeMap[fallbackKey];

  const preset = getGreetingPreset(data.salam_pembuka);
  const message =
    data.closing_text && String(data.closing_text).trim()
      ? String(data.closing_text).trim()
      : preset.closingDefault;

  return (
    <section className={`py-20 sm:py-24 px-6 text-center ${s.section}`}>
      <div className="max-w-xl mx-auto">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.35em] mb-4 ${s.label}`}>
            Terima Kasih
          </p>
          <p
            className={`text-sm sm:text-base leading-relaxed whitespace-pre-line font-light ${s.body}`}
          >
            {message}
          </p>
          <div className={`w-12 h-px mx-auto my-8 ${s.divider}`} />
          <p className={`text-[11px] uppercase tracking-[0.25em] mb-2 ${s.muted}`}>
            Kami yang berbahagia,
          </p>
          <p
            className={`text-3xl sm:text-4xl ${
              theme === 'modern' ? 'font-black uppercase tracking-tight' : 'font-serif italic'
            } ${s.couple}`}
          >
            {data.nama_wanita} &amp; {data.nama_pria}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
