'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest } from '@/components/ThemeOrnaments';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function VelvetProfile({ person, gender, v, avatarStyle, coupleMode, colorVariant, noPhoto }) {
  const showAvatar = noPhoto || !person.rawFoto;
  return (
    <div className={`border ${v.border} rounded-t-[8rem] rounded-b-2xl p-6 sm:p-8 text-center ${v.inner}`}>
      <div className={`w-36 h-48 sm:w-40 sm:h-52 mx-auto mb-5 p-1.5 rounded-t-full rounded-b-xl border ${v.borderStrong}`}>
        <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={person.namaPanggilan}
              theme="velvet"
              colorVariant={colorVariant}
            />
          ) : (
            <img
              src={person.rawFoto}
              alt={person.namaPanggilan}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-t-full rounded-b-lg"
              draggable="false"
            />
          )}
        </div>
      </div>
      <p className={`text-[10px] font-bold uppercase tracking-[0.32em] mb-1.5 ${v.brass}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl font-serif italic mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium tracking-wide mb-3">{person.namaLengkap}</p>
      <div className={`w-9 h-px mx-auto mb-3 ${v.line}`} />
      <p className={`text-xs leading-relaxed ${v.muted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function VelvetCouple({ data, colorVariant }) {
  if (!data) return null;
  const v = getVelvetPalette(colorVariant);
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
    <section id="couple" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-2 ${v.brass}`}>
            Mempelai
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic">{preset.greeting}</h2>
          <VelvetArchCrest colorVariant={colorVariant} className="my-5" />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-12 ${v.muted}`}>
            Dengan penuh rasa hormat dan kebahagiaan, kami bermaksud menyelenggarakan perayaan pernikahan kami.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-7 md:gap-6">
          <Reveal direction="up" delay={0.1}>
            <VelvetProfile person={mempelaiWanita} gender="wanita" v={v} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
          <Reveal direction="fade" delay={0.15}>
            <span className={`block text-5xl font-serif italic ${v.brassSoft}`}>&amp;</span>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <VelvetProfile person={mempelaiPria} gender="pria" v={v} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
