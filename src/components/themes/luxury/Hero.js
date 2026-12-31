'use client';
import Reveal from '@/components/Reveal';
import { getHeroCoupleTypography, resolveQuoteHeading } from '@/lib/tierConfig';
import { NoPhotoCoverVisual, isCoverNoPhoto } from '@/components/NoPhotoVisuals';

export default function Hero({ data, imgSampul, colorVariant }) {
  if (!data) return null;
  const noPhoto = isCoverNoPhoto(data) || !imgSampul;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const themeStyles = {
    gold: {
      primary: "text-amber-400",
      secondary: "text-amber-300",
      quote: "text-amber-500/30"
    },
    silver: {
      primary: "text-slate-400",
      secondary: "text-slate-300",
      quote: "text-slate-500/30"
    },
    'rose-gold': {
      primary: "text-rose-400",
      secondary: "text-rose-300",
      quote: "text-rose-500/30"
    },
    champagne: {
      primary: "text-[#DFC597]",
      secondary: "text-[#E5CFA8]",
      quote: "text-[#E5CFA8]/30"
    },
    'emerald-noir': {
      primary: "text-emerald-400",
      secondary: "text-emerald-300",
      quote: "text-emerald-500/30"
    }
  };
  const currentStyle = themeStyles[colorVariant] || themeStyles.gold;

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0A0D14]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D14]/75 via-[#0A0D14]/45 to-[#0A0D14] z-10 pointer-events-none"></div>
      <div className="absolute inset-x-0 top-1/3 h-64 bg-amber-300/10 rounded-full z-10 pointer-events-none animate-ambient-breath" />

      {noPhoto ? (
        <NoPhotoCoverVisual theme="luxury" colorVariant={colorVariant} className="absolute inset-0 opacity-35 pointer-events-none" />
      ) : (
        <img
          src={imgSampul}
          alt="Hero Background"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-70"
        />
      )}

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-5 w-full min-h-screen pt-16 pb-20">
        {noPhoto && (
          <Reveal direction="down" delay={0.1}>
            <div className="w-36 h-44 sm:w-44 sm:h-52 rounded-t-full rounded-b-2xl overflow-hidden border border-white/15 mb-6 shadow-2xl">
              <NoPhotoCoverVisual theme="luxury" colorVariant={colorVariant} initials={initials} />
            </div>
          </Reveal>
        )}
        <Reveal direction="down" delay={0.25}>
          <p className={`text-[10px] md:text-xs uppercase tracking-[0.45em] sm:tracking-[0.6em] mb-5 ${currentStyle.secondary} font-bold drop-shadow-lg`}>Menyambut Hari Bahagia</p>
        </Reveal>

        <Reveal delay={0.4}>
          <h2
            className={`max-w-3xl mx-auto font-serif text-white mb-6 break-words drop-shadow-[0_4px_40px_rgba(0,0,0,0.8)] ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).nameClass}`}
          >
            <span className="block">{data.nama_wanita}</span>
            <span
              className={`block font-light italic ${getHeroCoupleTypography(data.nama_wanita, data.nama_pria).ampClass} ${currentStyle.primary}`}
            >
              &amp;
            </span>
            <span className="block">{data.nama_pria}</span>
          </h2>
        </Reveal>
        
        <Reveal direction="up" delay={0.9}>
          <p className="text-lg md:text-2xl font-light tracking-widest text-white/90 drop-shadow-md bg-slate-900/30 px-8 py-3 rounded-full backdrop-blur-sm border border-white/10 mb-12">
            {formatDate(data.tanggal_akad)}
          </p>
        </Reveal>

        {data.quotes && (
          <Reveal delay={1.1} direction="up">
            <div className="max-w-xl mx-auto mt-4 mb-8 relative">
              <span className={`absolute -top-6 left-1/2 -translate-x-1/2 text-5xl ${currentStyle.quote} font-serif opacity-50`}>&ldquo;</span>
              <p className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] mb-2 ${currentStyle.secondary}`}>
                {resolveQuoteHeading(data)}
              </p>
              <p className="text-sm md:text-base text-slate-300 italic font-serif leading-relaxed text-center drop-shadow-md px-6 whitespace-pre-line">
                {data.quotes}
              </p>
            </div>
          </Reveal>
        )}
        
        <Reveal delay={1.4}>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-70 flex flex-col items-center">
            <p className="text-[10px] uppercase tracking-widest text-white/60 mb-2 font-bold">Geser ke Bawah</p>
            <svg className={`w-5 h-5 ${currentStyle.primary}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}