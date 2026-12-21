'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';

function ModernProfileCard({ person, gender, accentClass }) {
  const alignClass =
    gender === 'wanita'
      ? 'items-start text-left'
      : 'items-start text-left md:items-end md:text-right';

  return (
    <div className={`flex flex-col ${alignClass} w-full`}>
      <div className="relative w-full aspect-[4/5] mb-6 sm:mb-8 overflow-hidden bg-stone-900 border border-white/10">
        <img
          src={
            person.foto ||
            'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800'
          }
          alt={person.namaPanggilan || 'Mempelai'}
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>
      <p className={`${accentClass} font-black uppercase tracking-[0.3em] text-[10px] mb-3`}>
        {gender === 'wanita' ? 'The Bride' : 'The Groom'}
      </p>
      <h3 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-3 text-white">
        {person.namaPanggilan}
      </h3>
      <div className="space-y-1 text-white/60 text-xs font-medium leading-relaxed">
        <p className="text-white/80 font-semibold">{person.namaLengkap}</p>
        <p>
          {gender === 'wanita' ? 'Putri' : 'Putra'} dari Bapak {person.ayah} &amp; Ibu {person.ibu}
        </p>
      </div>
    </div>
  );
}

export default function Couple({ data, colorVariant }) {
  if (!data) return null;

  const themeStyles = {
    slate: { accent: 'text-slate-400' },
    indigo: { accent: 'text-indigo-400' },
    rose: { accent: 'text-rose-400' },
    teal: { accent: 'text-teal-400' },
    amber: { accent: 'text-amber-400' },
  };
  const c = themeStyles[colorVariant] || themeStyles.slate;
  const preset = getGreetingPreset(data.salam_pembuka);

  return (
    <section
      id="couple"
      className="py-20 sm:py-28 px-5 sm:px-6 bg-black texture-editorial-grid text-white overflow-hidden border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal direction="down">
          <div className="mb-12 sm:mb-20">
            <p className={`${c.accent} font-bold uppercase tracking-[0.3em] text-[10px] mb-3`}>
              The Couple
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {preset.greeting}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-24 items-start">
          <Reveal direction="left">
            <ModernProfileCard
              gender="wanita"
              accentClass={c.accent}
              person={{
                namaPanggilan: data.nama_wanita,
                namaLengkap: data.nama_lengkap_wanita,
                ayah: data.nama_ayah_wanita,
                ibu: data.nama_ibu_wanita,
                foto: data.foto_wanita,
              }}
            />
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="md:mt-28">
              <ModernProfileCard
                gender="pria"
                accentClass={c.accent}
                person={{
                  namaPanggilan: data.nama_pria,
                  namaLengkap: data.nama_lengkap_pria,
                  ayah: data.nama_ayah_pria,
                  ibu: data.nama_ibu_pria,
                  foto: data.foto_pria,
                }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}