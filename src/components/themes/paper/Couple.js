'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getPaperPalette } from './palette';

function PaperProfile({ person, gender, p }) {
  return (
    <div className={`border ${p.sheet} p-6 sm:p-8 text-center`}>
      <div className={`w-36 h-44 mx-auto mb-6 border p-1 ${p.rule}`}>
        <img
          src={person.foto}
          alt={person.namaPanggilan}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          draggable="false"
        />
      </div>
      <p className={`text-[10px] uppercase tracking-[0.3em] mb-2 ${p.accent}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl font-serif font-normal mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium mb-4">{person.namaLengkap}</p>
      <div className={`w-8 h-px mx-auto mb-4 ${p.line}`} />
      <p className={`text-xs leading-relaxed ${p.muted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function PaperCouple({ data, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);

  const svgFallback = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect width="100" height="120" fill="%23ede9e2"/><circle cx="50" cy="46" r="16" fill="%239e9588"/><path d="M18 120 c0-26 16-42 32-42 s32 16 32 42 z" fill="%239e9588"/></svg>`;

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
          <p className={`text-[10px] uppercase tracking-[0.34em] mb-2 ${p.accent}`}>Mempelai</p>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mb-4">{preset.greeting}</h2>
          <div className={`w-12 h-px mx-auto mb-5 ${p.line}`} />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-12 ${p.muted}`}>
            Dengan segala kerendahan hati dan kebahagiaan, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri hari pernikahan kami.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-6">
          <Reveal direction="up" delay={0.08}>
            <PaperProfile person={wanita} gender="wanita" p={p} />
          </Reveal>
          <Reveal direction="fade" delay={0.14}>
            <span className={`block text-4xl font-serif italic ${p.accent}`}>&amp;</span>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <PaperProfile person={pria} gender="pria" p={p} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
