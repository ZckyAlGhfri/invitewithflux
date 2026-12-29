'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getLuxuryPalette } from './palette';
import { LuxuryGoldHairline } from '@/components/ThemeOrnaments';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function LuxuryProfileCard({ person, gender, c, avatarStyle, coupleMode, colorVariant, noPhoto }) {
  const showAvatar = noPhoto || !person.rawFoto;
  return (
    <div className={`flex flex-col items-center px-6 py-10 bg-white/[0.03] backdrop-blur-sm rounded-[2rem] border ${c.border} stationery-card-dark text-center`}>
      <div className={`relative w-40 h-40 sm:w-48 sm:h-48 mb-6 p-1.5 rounded-full border ${c.borderStrong}`}>
        <div className="w-full h-full rounded-full overflow-hidden">
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={person.namaPanggilan}
              theme="luxury"
              colorVariant={colorVariant}
            />
          ) : (
            <img
              src={person.rawFoto}
              alt={person.namaPanggilan}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="rounded-full w-full h-full object-cover"
            />
          )}
        </div>
      </div>
      <p className={`text-[10px] uppercase tracking-[0.32em] ${c.accent} mb-2`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl sm:text-4xl font-serif italic text-[#F5F0E6] mb-1.5">
        {person.namaPanggilan}
      </h3>
      <p className="text-xs sm:text-sm text-[#F5F0E6]/85 font-medium tracking-wide mb-4">
        {person.namaLengkap}
      </p>
      <div className={`w-10 h-px ${c.line} mb-4`} />
      <p className="text-xs text-[#C8C2B8]/75 leading-relaxed">
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function Mempelai({ data, trigger, colorVariant }) {
  if (!data) return null;
  const c = getLuxuryPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const mempelaiWanita = {
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    rawFoto: data.foto_wanita || '',
  };

  const mempelaiPria = {
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    rawFoto: data.foto_pria || '',
  };

  return (
    <section id="couple" className="relative py-20 sm:py-24 px-5 sm:px-6 bg-transparent overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <Reveal trigger={trigger} direction="up">
          <div className="text-center mb-14 sm:mb-16">
            <p className={`text-[10px] font-bold uppercase tracking-[0.4em] ${c.accent} mb-3`}>
              Mempelai
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">
              {preset.greeting}
            </h2>
            <LuxuryGoldHairline colorClass={c.via} />
            {preset.intro && (
              <p className="text-xs sm:text-sm text-[#C8C2B8]/75 max-w-md mx-auto leading-relaxed">
                {preset.intro}
              </p>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-8 md:gap-8">
          <Reveal trigger={trigger} direction="up" delay={0.1}>
            <LuxuryProfileCard person={mempelaiWanita} gender="wanita" c={c} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
          <Reveal trigger={trigger} direction="fade" delay={0.2}>
            <div className={`text-5xl sm:text-6xl ${c.accentSoft} font-serif italic text-center`}>
              &amp;
            </div>
          </Reveal>
          <Reveal trigger={trigger} direction="up" delay={0.18}>
            <LuxuryProfileCard person={mempelaiPria} gender="pria" c={c} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}