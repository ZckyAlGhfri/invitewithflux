'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';

function LuxuryProfileCard({ person, gender, accentClass, borderClass }) {
  return (
    <div className="flex flex-col items-center px-6 py-10 bg-white rounded-3xl shadow-lg border border-slate-100 text-center">
      <div className={`relative w-44 h-44 sm:w-48 sm:h-48 mb-7 p-1.5 rounded-full border ${borderClass}`}>
        <img
          src={person.foto}
          alt={person.namaPanggilan}
          className="rounded-full w-full h-full object-cover"
        />
      </div>
      <p className={`text-lg ${accentClass} font-serif italic mb-2`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'}
      </p>
      <p className="text-xs sm:text-sm text-slate-600 font-medium mb-1">Bapak {person.ayah}</p>
      <p className="text-xs sm:text-sm text-slate-600 font-medium mb-6">&amp; Ibu {person.ibu}</p>
      <h3 className="text-4xl sm:text-5xl font-serif text-slate-900 mb-2 italic">
        {person.namaPanggilan}
      </h3>
      <p className="text-sm sm:text-base text-slate-700 font-medium tracking-wide">
        {person.namaLengkap}
      </p>
    </div>
  );
}

export default function Mempelai({ data, trigger, colorVariant }) {
  if (!data) return null;

  const themeStyles = {
    gold: { textAccent: 'text-amber-600', bgLight: 'text-amber-200', border: 'border-amber-200' },
    silver: { textAccent: 'text-slate-500', bgLight: 'text-slate-300', border: 'border-slate-200' },
    'rose-gold': { textAccent: 'text-rose-600', bgLight: 'text-rose-200', border: 'border-rose-200' },
  };
  const currentStyle = themeStyles[colorVariant] || themeStyles.gold;
  const preset = getGreetingPreset(data.salam_pembuka);

  const svgWanita = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23f8fafc"><rect width="100" height="100" fill="%23e2e8f0"/><circle cx="50" cy="40" r="15" fill="%2394a3b8"/><path d="M20 100 c0-20 15-35 30-35 s30 15 30 35 z" fill="%2394a3b8"/></svg>`;
  const svgPria = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23f8fafc"><rect width="100" height="100" fill="%23f1f5f9"/><circle cx="50" cy="40" r="15" fill="%23cbd5e1"/><path d="M25 100 c0-15 10-30 25-30 s25 15 25 30 z" fill="%23cbd5e1"/></svg>`;

  const mempelaiWanita = {
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    foto: data.foto_wanita || svgWanita,
  };

  const mempelaiPria = {
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    foto: data.foto_pria || svgPria,
  };

  return (
    <section id="couple" className="py-20 sm:py-24 px-5 sm:px-6 bg-white texture-paper overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal trigger={trigger} direction="up">
          <p className={`text-[10px] sm:text-xs font-bold uppercase tracking-[0.35em] ${currentStyle.textAccent} text-center mb-3`}>
            Mempelai
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-slate-900 mb-14 sm:mb-20 text-center">
            {preset.greeting}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-8 md:gap-10">
          <Reveal trigger={trigger} direction="left" delay={0.15}>
            <LuxuryProfileCard
              person={mempelaiWanita}
              gender="wanita"
              accentClass={currentStyle.textAccent}
              borderClass={currentStyle.border}
            />
          </Reveal>
          <Reveal trigger={trigger} direction="fade" delay={0.3}>
            <div className={`text-6xl md:text-8xl ${currentStyle.bgLight} font-serif italic text-center`}>
              &amp;
            </div>
          </Reveal>
          <Reveal trigger={trigger} direction="right" delay={0.15}>
            <LuxuryProfileCard
              person={mempelaiPria}
              gender="pria"
              accentClass={currentStyle.textAccent}
              borderClass={currentStyle.border}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}