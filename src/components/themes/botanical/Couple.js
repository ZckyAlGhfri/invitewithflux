'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { BotanicalWatercolorCrest } from '@/components/ThemeOrnaments';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

const PALETTES = {
  sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', inner: 'bg-[#F5F8F2] border-[#DDE7D8]', textMain: 'text-[#243628]', textMuted: 'text-[#556B59]', accent: 'text-[#4F6E52]', divider: 'bg-[#CEDBC6]' },
  terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', inner: 'bg-[#FAF3EE] border-[#EBD4C6]', textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#A85032]', divider: 'bg-[#E6C7B5]' },
  blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', inner: 'bg-[#FAF3F5] border-[#EDD5DC]', textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#A05069]', divider: 'bg-[#E8CCD4]' },
  olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', inner: 'bg-[#F5F6EE] border-[#DCE0C7]', textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#5E6831]', divider: 'bg-[#D1D5BA]' },
  eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', inner: 'bg-[#F1F6F6] border-[#CFE0DF]', textMain: 'text-[#213636]', textMuted: 'text-[#4F6B6B]', accent: 'text-[#3D6666]', divider: 'bg-[#C4D7D6]' },
  cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', inner: 'bg-[#F7F1EC] border-[#E0CEBF]', textMain: 'text-[#40281B]', textMuted: 'text-[#755340]', accent: 'text-[#7A4B33]', divider: 'bg-[#D7C0AD]' },
};

export default function BotanicalCouple({ data, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const people = [
    {
      role: 'Mempelai Wanita',
      gender: 'wanita',
      relation: 'Putri dari',
      namaPanggilan: data.nama_wanita || 'Wanita',
      namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
      ayah: data.nama_ayah_wanita || 'Bapak',
      ibu: data.nama_ibu_wanita || 'Ibu',
      rawFoto: data.foto_wanita || '',
    },
    {
      role: 'Mempelai Pria',
      gender: 'pria',
      relation: 'Putra dari',
      namaPanggilan: data.nama_pria || 'Pria',
      namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
      ayah: data.nama_ayah_pria || 'Bapak',
      ibu: data.nama_ibu_pria || 'Ibu',
      rawFoto: data.foto_pria || '',
    },
  ];

  return (
    <section id="couple" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 md:px-12 py-12 sm:py-16 text-center overflow-hidden`}>
        <Reveal direction="down">
          <BotanicalWatercolorCrest colorVariant={colorVariant} className="mb-3 -mt-2" />
          <span className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-2.5`}>
            Mempelai Berbahagia
          </span>
          <h2 className={`text-3xl sm:text-4xl font-serif ${c.textMain} mb-3`}>
            {preset.greeting}
          </h2>
          {preset.intro && (
            <p className={`text-xs sm:text-sm ${c.textMuted} max-w-md mx-auto leading-relaxed mb-10 sm:mb-12`}>
              {preset.intro}
            </p>
          )}
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
          {people.map((person, idx) => (
            <Reveal key={person.role} direction="up" delay={0.1 * idx}>
              <div className={`p-6 sm:p-7 rounded-[1.75rem] border ${c.inner} flex flex-col items-center`}>
                <div className="w-40 h-52 sm:w-44 sm:h-56 rounded-t-full overflow-hidden border-[3px] border-white shadow-sm mb-5">
                  {noPhoto || !person.rawFoto ? (
                    <CoupleAvatarVisual
                      gender={person.gender}
                      avatarStyle={avatarStyle}
                      coupleMode={photoPolicy.couple}
                      personName={person.namaPanggilan}
                      theme="botanical"
                      colorVariant={colorVariant}
                    />
                  ) : (
                    <img
                      src={person.rawFoto}
                      alt={person.namaPanggilan}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.25em] ${c.accent} mb-1.5`}>
                  {person.role}
                </p>
                <h3 className={`text-2xl sm:text-3xl font-serif ${c.textMain} mb-1.5`}>{person.namaPanggilan}</h3>
                <p className={`text-xs sm:text-sm font-semibold ${c.textMain} mb-3`}>{person.namaLengkap}</p>
                <div className={`w-8 h-px ${c.divider} mb-3`} />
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
