'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { ClassicOrnamentDivider } from '@/components/ThemeOrnaments';

function ClassicProfileCard({ person, gender, style }) {
  return (
    <div className="flex flex-col items-center px-4 py-8 bg-transparent text-center">
      <div className={`relative w-44 h-60 sm:w-48 sm:h-64 mb-7 p-1.5 border ${style.border} rounded-t-[10rem] bg-white shadow-sm`}>
        <img
          src={person.foto}
          alt={person.namaPanggilan}
          className="w-full h-full object-cover rounded-t-[10rem] grayscale-[15%]"
        />
      </div>
      <p className={`text-sm ${style.textMuted} font-serif italic mb-2`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'}
      </p>
      <p className={`text-xs ${style.textMuted} font-medium mb-1 uppercase tracking-widest`}>
        Bapak {person.ayah}
      </p>
      <p className={`text-xs ${style.textMuted} font-medium mb-5 uppercase tracking-widest`}>
        &amp; Ibu {person.ibu}
      </p>
      <h3 className={`text-3xl sm:text-4xl font-serif ${style.textMain} mb-2`}>
        {person.namaPanggilan}
      </h3>
      <p className={`text-xs ${style.textMuted} font-medium tracking-widest uppercase`}>
        {person.namaLengkap}
      </p>
    </div>
  );
}

export default function Couple({ data, colorVariant }) {
  if (!data) return null;

  const themeStyles = {
    emerald: { textMain: 'text-emerald-950', textMuted: 'text-emerald-700/75', textAccent: 'text-emerald-500', border: 'border-emerald-200' },
    sapphire: { textMain: 'text-blue-950', textMuted: 'text-blue-700/75', textAccent: 'text-blue-500', border: 'border-blue-200' },
    ruby: { textMain: 'text-rose-950', textMuted: 'text-rose-700/75', textAccent: 'text-rose-500', border: 'border-rose-200' },
    gold: { textMain: 'text-amber-950', textMuted: 'text-amber-700/75', textAccent: 'text-amber-500', border: 'border-amber-200' },
    monochrome: { textMain: 'text-stone-900', textMuted: 'text-stone-500', textAccent: 'text-stone-400', border: 'border-stone-200' },
  };
  const currentStyle = themeStyles[colorVariant] || themeStyles.monochrome;
  const preset = getGreetingPreset(data.salam_pembuka);

  const svgWanita = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23f5f5f4"><rect width="100" height="100" fill="%23e7e5e4"/><circle cx="50" cy="40" r="15" fill="%23a8a29e"/><path d="M20 100 c0-20 15-35 30-35 s30 15 30 35 z" fill="%23a8a29e"/></svg>`;
  const svgPria = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23f5f5f4"><rect width="100" height="100" fill="%23e7e5e4"/><circle cx="50" cy="40" r="15" fill="%23a8a29e"/><path d="M25 100 c0-15 10-30 25-30 s25 15 25 30 z" fill="%23a8a29e"/></svg>`;

  const mempelaiWanita = {
    namaPanggilan: data.nama_wanita || 'Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    foto: data.foto_wanita || svgWanita,
  };
  const mempelaiPria = {
    namaPanggilan: data.nama_pria || 'Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    foto: data.foto_pria || svgPria,
  };

  return (
    <section
      id="couple"
      className={`py-20 sm:py-24 px-5 sm:px-6 bg-[#FCFBF7] texture-paper overflow-hidden relative border-y ${currentStyle.border}`}
    >
      <div className={`absolute top-4 left-4 right-4 bottom-4 border ${currentStyle.border} pointer-events-none opacity-50`}></div>
      <div className="max-w-5xl mx-auto relative z-10">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.4em] ${currentStyle.textMuted} text-center mb-3`}>
            Mempelai
          </p>
          <h2 className={`text-2xl sm:text-3xl font-serif ${currentStyle.textMain} text-center mb-2`}>
            {preset.greeting}
          </h2>
          <div className="mb-10 sm:mb-14">
            <ClassicOrnamentDivider colorClass={currentStyle.textAccent} />
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-6 md:gap-8">
          <Reveal direction="left" delay={0.15}>
            <ClassicProfileCard person={mempelaiWanita} gender="wanita" style={currentStyle} />
          </Reveal>
          <Reveal direction="fade" delay={0.3}>
            <div className={`text-5xl ${currentStyle.textAccent} font-light text-center font-serif italic`}>
              &amp;
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <ClassicProfileCard person={mempelaiPria} gender="pria" style={currentStyle} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}