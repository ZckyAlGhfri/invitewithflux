'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { BotanicalCornerFrame, BotanicalDivider } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { textMain: 'text-[#253629]', textMuted: 'text-[#5A6E5E]', accent: 'text-[#5B7B5E]', border: 'border-[#CEDBC6]' },
  terracotta: { textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#B55939]', border: 'border-[#E6C7B5]' },
  blush: { textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#B35D76]', border: 'border-[#E8CCD4]' },
  olive: { textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#6F7B38]', border: 'border-[#D1D5BA]' },
};

export default function BotanicalCouple({ data, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
  const preset = getGreetingPreset(data.salam_pembuka);

  const fallbackAvatar =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23e5e7eb"/><circle cx="50" cy="38" r="15" fill="%239ca3af"/><path d="M22 100c0-18 13-32 28-32s28 14 28 32z" fill="%239ca3af"/></svg>';

  const people = [
    {
      role: 'Mempelai Wanita',
      relation: 'Putri dari',
      namaPanggilan: data.nama_wanita || 'Wanita',
      namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
      ayah: data.nama_ayah_wanita || 'Bapak',
      ibu: data.nama_ibu_wanita || 'Ibu',
      foto: data.foto_wanita || fallbackAvatar,
    },
    {
      role: 'Mempelai Pria',
      relation: 'Putra dari',
      namaPanggilan: data.nama_pria || 'Pria',
      namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
      ayah: data.nama_ayah_pria || 'Bapak',
      ibu: data.nama_ibu_pria || 'Ibu',
      foto: data.foto_pria || fallbackAvatar,
    },
  ];

  return (
    <section id="couple" className={`relative py-20 sm:py-24 px-5 sm:px-6 bg-white texture-paper border-y ${c.border} overflow-hidden`}>
      <BotanicalCornerFrame colorVariant={colorVariant} variant="section" />
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Reveal direction="down">
          <span className={`text-[11px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-3`}>
            Mempelai Berbahagia
          </span>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif ${c.textMain} mb-3`}>
            {preset.greeting}
          </h2>
          <div className="mb-12 sm:mb-16">
            <BotanicalDivider colorVariant={colorVariant} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {people.map((person, idx) => (
            <Reveal key={person.role} direction={idx === 0 ? 'left' : 'right'} delay={0.1 * idx}>
              <div className={`p-7 sm:p-8 rounded-[2.25rem] sm:rounded-[2.5rem] border ${c.border} bg-[#FCFCFA] texture-paper flex flex-col items-center shadow-sm`}>
                <div className={`w-48 h-60 rounded-t-full overflow-hidden border-4 border-white shadow-md mb-6`}>
                  <img
                    src={person.foto}
                    alt={person.namaPanggilan}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.25em] ${c.accent} mb-2`}>
                  {person.role}
                </p>
                <h3 className={`text-3xl font-serif ${c.textMain} mb-2`}>{person.namaPanggilan}</h3>
                <p className={`text-sm font-semibold ${c.textMain} mb-4`}>{person.namaLengkap}</p>
                <p className={`text-xs ${c.textMuted} leading-relaxed`}>
                  {person.relation} Bapak {person.ayah} &amp; Ibu {person.ibu}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
