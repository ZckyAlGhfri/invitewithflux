'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getModernPalette } from './palette';

function EditorialProfile({ role, namaPanggilan, namaLengkap, relation, ayah, ibu, foto, accentClass }) {
  return (
    <div className="text-center flex flex-col items-center">
      <div className="w-56 sm:w-64 aspect-[3/4] overflow-hidden mb-6 bg-white/5">
        <img
          src={foto}
          alt={namaPanggilan}
          className="w-full h-full object-cover"
        />
      </div>
      <p className={`text-[10px] uppercase tracking-[0.35em] ${accentClass} mb-2`}>{role}</p>
      <h3 className="text-3xl sm:text-4xl font-serif text-[#F5F0E6] mb-1.5">{namaPanggilan}</h3>
      <p className="text-xs sm:text-sm text-[#F5F0E6]/85 font-medium mb-3">{namaLengkap}</p>
      <div className="w-8 h-px bg-white/20 mb-3" />
      <p className="text-xs text-[#F5F0E6]/60 leading-relaxed max-w-xs">
        {relation} Bapak {ayah} &amp; Ibu {ibu}
      </p>
    </div>
  );
}

export default function Couple({ data, colorVariant }) {
  if (!data) return null;
  const c = getModernPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);

  const fallbackAvatar =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23262626"/><circle cx="50" cy="38" r="15" fill="%23525252"/><path d="M22 100c0-18 13-32 28-32s28 14 28 32z" fill="%23525252"/></svg>';

  return (
    <section id="couple" className="relative py-20 sm:py-28 px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="down">
          <div className="text-center mb-14 sm:mb-20">
            <p className={`text-[10px] uppercase tracking-[0.42em] ${c.accent} mb-3`}>
              The Couple
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6] mb-4">
              {preset.greeting}
            </h2>
            {preset.intro && (
              <p className="text-xs sm:text-sm text-[#F5F0E6]/65 max-w-md mx-auto leading-relaxed">
                {preset.intro}
              </p>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-12 items-start">
          <Reveal direction="up" delay={0.08}>
            <EditorialProfile
              role="The Bride"
              relation="Putri dari"
              namaPanggilan={data.nama_wanita || 'Wanita'}
              namaLengkap={data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita'}
              ayah={data.nama_ayah_wanita || 'Bapak'}
              ibu={data.nama_ibu_wanita || 'Ibu'}
              foto={data.foto_wanita || fallbackAvatar}
              accentClass={c.accent}
            />
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <EditorialProfile
              role="The Groom"
              relation="Putra dari"
              namaPanggilan={data.nama_pria || 'Pria'}
              namaLengkap={data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria'}
              ayah={data.nama_ayah_pria || 'Bapak'}
              ibu={data.nama_ibu_pria || 'Ibu'}
              foto={data.foto_pria || fallbackAvatar}
              accentClass={c.accent}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}