'use client';
import Reveal from '@/components/Reveal';

export default function Hero({ data, imgSampul, colorVariant }) {
  if (!data) return null;

  const themeStyles = {
    slate: { accent: 'text-slate-400', line: 'bg-slate-400' },
    indigo: { accent: 'text-indigo-400', line: 'bg-indigo-500' },
    rose: { accent: 'text-rose-400', line: 'bg-rose-500' },
    teal: { accent: 'text-teal-400', line: 'bg-teal-400' },
    amber: { accent: 'text-amber-400', line: 'bg-amber-500' },
  };
  const c = themeStyles[colorVariant] || themeStyles.slate;

  const formatDate = (dateString) => {
    if (!dateString) return 'Segera';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-end bg-black texture-editorial-grid text-white overflow-hidden px-6 py-12 sm:p-12 md:p-16"
    >
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-[58%] md:h-full z-0">
        <img
          src={imgSampul}
          alt="Hero"
          className="w-full h-full object-cover opacity-60 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-black/45 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-4xl">
        <Reveal direction="left">
          <span className={`${c.accent} font-bold tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-4 block`}>
            Save the Date
          </span>
          <h2 className="text-5xl sm:text-7xl md:text-[8.5rem] font-black uppercase leading-[0.88] tracking-tighter mb-8 break-words">
            {data.nama_wanita} <br />
            <span className="text-white/25">AND</span> <br />
            {data.nama_pria}
          </h2>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 mt-8 sm:mt-12">
          <Reveal direction="up" delay={0.3}>
            <div className="space-y-1.5">
              <div className={`w-10 h-0.5 ${c.line} mb-3`}></div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tighter">
                {formatDate(data.tanggal_akad)}
              </p>
              <p className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest">
                Starting the journey
              </p>
            </div>
          </Reveal>

          {data.quotes && (
            <Reveal direction="up" delay={0.45}>
              <p className="max-w-xs text-xs text-white/55 leading-relaxed italic whitespace-pre-line">
                &ldquo;{data.quotes}&rdquo;
              </p>
            </Reveal>
          )}
        </div>
      </div>

      <div className="hidden sm:flex absolute bottom-8 right-8 items-center gap-4 rotate-90 origin-right translate-y-[-50%]">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/30">Scroll Down</p>
        <div className="w-20 h-px bg-white/20"></div>
      </div>
    </section>
  );
}