'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getCoastalPalette } from './palette';

function CoastalProfile({ person, gender, c }) {
  return (
    <div className={`border rounded-t-[8rem] rounded-b-3xl p-6 sm:p-8 text-center ${c.card}`}>
      <div className={`w-36 h-48 mx-auto mb-5 p-1.5 rounded-t-full rounded-b-2xl border ${c.soft}`}>
        <img
          src={person.foto}
          alt={person.namaPanggilan}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-t-full rounded-b-xl"
          draggable="false"
        />
      </div>
      <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-1.5 ${c.accent}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl font-serif italic mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium mb-3">{person.namaLengkap}</p>
      <div className={`w-8 h-px mx-auto mb-3 ${c.line}`} />
      <p className={`text-xs leading-relaxed ${c.muted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function CoastalCouple({ data, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);

  const svgFallback = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect width="100" height="120" fill="%23e5edf1"/><circle cx="50" cy="46" r="16" fill="%238aa3b4"/><path d="M18 120 c0-26 16-42 32-42 s32 16 32 42 z" fill="%238aa3b4"/></svg>`;

  const wanita = {
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    foto: data.foto_wanita || svgFallback,
  };
  const pria = {
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    foto: data.foto_pria || svgFallback,
  };

  return (
    <section id="couple" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
            Mempelai
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic">{preset.greeting}</h2>
          <svg viewBox="0 0 120 14" className="w-28 h-3.5 mx-auto my-5" fill="none" aria-hidden="true">
            <path d="M2 7c12-6 24-6 36 0s24 6 36 0 24-6 44 0" stroke={c.wave} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            <circle cx="60" cy="7" r="2" fill={c.wave} opacity="0.85" />
          </svg>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-12 ${c.muted}`}>
            Dengan penuh syukur dan kebahagiaan, kami mengundang Anda merayakan langkah baru kehidupan kami bersama.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-6">
          <Reveal direction="up" delay={0.1}>
            <CoastalProfile person={wanita} gender="wanita" c={c} />
          </Reveal>
          <Reveal direction="fade" delay={0.15}>
            <span className={`block text-5xl font-serif italic ${c.accent}`}>&amp;</span>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <CoastalProfile person={pria} gender="pria" c={c} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
