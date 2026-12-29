'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { HeritageFrameCorners } from '@/components/ThemeOrnaments';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

const PALETTES = {
  teak: { bg: 'bg-[#231A14]', textMain: 'text-[#F8EFE2]', textMuted: 'text-[#CBBBA6]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/35' },
  'ivory-gold': { bg: 'bg-white', textMain: 'text-[#2D2216]', textMuted: 'text-[#6D5B47]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/40' },
  'indigo-batik': { bg: 'bg-[#151F34]', textMain: 'text-[#F3F4F8]', textMuted: 'text-[#B0BED4]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/35' },
  maroon: { bg: 'bg-[#331419]', textMain: 'text-[#FAF2EB]', textMuted: 'text-[#D8BFC2]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/35' },
  'emerald-keraton': { bg: 'bg-[#172E25]', textMain: 'text-[#F3F2EA]', textMuted: 'text-[#BCC9C1]', accent: 'text-[#DFBD78]', border: 'border-[#D8B268]/35' },
};

export default function HeritageCouple({ data, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.teak;
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const coupleList = [
    {
      role: 'Mempelai Putri',
      gender: 'wanita',
      relation: 'Putri terkasih dari',
      namaPanggilan: data.nama_wanita || 'Wanita',
      namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
      ayah: data.nama_ayah_wanita || 'Bapak',
      ibu: data.nama_ibu_wanita || 'Ibu',
      rawFoto: data.foto_wanita || '',
    },
    {
      role: 'Mempelai Putra',
      gender: 'pria',
      relation: 'Putra terkasih dari',
      namaPanggilan: data.nama_pria || 'Pria',
      namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
      ayah: data.nama_ayah_pria || 'Bapak',
      ibu: data.nama_ibu_pria || 'Ibu',
      rawFoto: data.foto_pria || '',
    },
  ];

  return (
    <section id="couple" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-transparent overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Reveal direction="down">
          <span className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} block mb-3`}>
            Sang Mempelai
          </span>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif ${c.textMain} mb-12 sm:mb-16`}>
            {preset.greeting}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {coupleList.map((person, idx) => (
            <Reveal key={person.role} direction={idx === 0 ? 'left' : 'right'} delay={0.1 * idx}>
              <div className={`relative p-7 sm:p-8 border ${c.border} ${c.bg} flex flex-col items-center`}>
                <HeritageFrameCorners colorVariant={colorVariant} />
                <div className={`w-48 h-60 p-1.5 border ${c.border} mb-6 overflow-hidden`}>
                  {noPhoto || !person.rawFoto ? (
                    <CoupleAvatarVisual
                      gender={person.gender}
                      avatarStyle={avatarStyle}
                      coupleMode={photoPolicy.couple}
                      personName={person.namaPanggilan}
                      theme="heritage"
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
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${c.accent} mb-2`}>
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
