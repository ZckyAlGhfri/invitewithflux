'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getCelestialPalette } from './palette';
import { CelestialPearlDivider } from '@/components/ThemeOrnaments';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function CelestialProfile({ person, gender, c, avatarStyle, coupleMode, colorVariant, noPhoto }) {
  const showAvatar = noPhoto || !person.rawFoto;
  return (
    <div className="flex flex-col items-center text-center">
      <div className={`w-40 h-52 sm:w-44 sm:h-56 p-1.5 rounded-t-full rounded-b-2xl border ${c.archBorder} mb-5 bg-white/75`}>
        <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={person.namaPanggilan}
              theme="celestial"
              colorVariant={colorVariant}
            />
          ) : (
            <img
              src={person.rawFoto}
              alt={person.namaPanggilan}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-t-full rounded-b-xl"
              draggable="false"
            />
          )}
        </div>
      </div>
      <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-1.5 ${c.accent}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl font-serif italic mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium tracking-wide mb-3">{person.namaLengkap}</p>
      <div className={`w-8 h-px ${c.divider} mb-3`} />
      <p className={`text-xs leading-relaxed max-w-xs ${c.muted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function CelestialCouple({ data, colorVariant }) {
  if (!data) return null;
  const c = getCelestialPalette(colorVariant);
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
    <section id="couple" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16 text-center`}>
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
            Mempelai Berbahagia
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif italic mb-1">{preset.greeting}</h2>
          <CelestialPearlDivider colorVariant={colorVariant} className="my-4" />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-10 ${c.muted}`}>
            Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk turut hadir merayakan ikatan suci pernikahan kami.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-8 md:gap-6">
          <Reveal direction="up" delay={0.1}>
            <CelestialProfile person={mempelaiWanita} gender="wanita" c={c} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
          <Reveal direction="fade" delay={0.15}>
            <span className={`block text-5xl font-serif italic ${c.accentSoft}`}>&amp;</span>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <CelestialProfile person={mempelaiPria} gender="pria" c={c} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
