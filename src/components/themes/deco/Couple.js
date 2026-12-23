'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getDecoPalette } from './palette';

function DecoProfile({ person, gender, d }) {
  return (
    <div className={`relative border ${d.border} p-6 sm:p-8 text-center ${d.inner}`}>
      <span className={`absolute -top-px -left-px w-3 h-3 border-t border-l ${d.borderStrong}`} />
      <span className={`absolute -top-px -right-px w-3 h-3 border-t border-r ${d.borderStrong}`} />
      <span className={`absolute -bottom-px -left-px w-3 h-3 border-b border-l ${d.borderStrong}`} />
      <span className={`absolute -bottom-px -right-px w-3 h-3 border-b border-r ${d.borderStrong}`} />

      <div className={`w-36 h-48 mx-auto mb-5 p-1.5 border ${d.borderStrong}`}>
        <img
          src={person.foto}
          alt={person.namaPanggilan}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          draggable="false"
        />
      </div>
      <p className={`text-[10px] font-semibold uppercase tracking-[0.34em] mb-1.5 ${d.brass}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl font-serif tracking-wide mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium tracking-wide mb-3">{person.namaLengkap}</p>
      <div className={`w-10 h-px mx-auto mb-3 ${d.line}`} />
      <p className={`text-xs leading-relaxed ${d.muted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function DecoCouple({ data, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);

  const svgFallback = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect width="100" height="120" fill="%231d1a16"/><circle cx="50" cy="46" r="16" fill="%236a5c44"/><path d="M18 120 c0-26 16-42 32-42 s32 16 32 42 z" fill="%236a5c44"/></svg>`;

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
          <p className={`text-[10px] font-semibold uppercase tracking-[0.4em] mb-2 ${d.brass}`}>Mempelai</p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">{preset.greeting}</h2>
          <svg viewBox="0 0 140 24" className="w-32 h-6 mx-auto my-5" fill="none" aria-hidden="true">
            <path d="M4 12h44M92 12h44" stroke={d.stroke} strokeWidth="1" opacity="0.55" />
            <path d="M56 12L70 2l14 10-14 10-14-10z" stroke={d.stroke} strokeWidth="1.2" />
            <path d="M63 12L70 7l7 5-7 5-7-5z" fill={d.stroke} opacity="0.85" />
          </svg>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-12 ${d.muted}`}>
            Dengan penuh kehormatan dan kebahagiaan, kami mengundang Anda menghadiri malam perayaan pernikahan kami.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-6">
          <Reveal direction="up" delay={0.1}>
            <DecoProfile person={wanita} gender="wanita" d={d} />
          </Reveal>
          <Reveal direction="fade" delay={0.15}>
            <span className={`block text-5xl font-serif italic ${d.brassSoft}`}>&amp;</span>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <DecoProfile person={pria} gender="pria" d={d} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
