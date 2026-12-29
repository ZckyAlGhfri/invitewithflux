'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getDecoPalette, OCTAGON_CLIP } from './palette';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function DecoOctagonProfile({ person, gender, d, avatarStyle, coupleMode, colorVariant, noPhoto }) {
  const showAvatar = noPhoto || !person.rawFoto;
  return (
    <div className="text-center flex flex-col items-center">
      <div
        className="w-48 h-60 sm:w-56 sm:h-68 p-[2px] mb-7 shadow-xl"
        style={{ backgroundColor: d.strokeLight, clipPath: OCTAGON_CLIP }}
      >
        <div className="w-full h-full overflow-hidden" style={{ clipPath: OCTAGON_CLIP }}>
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={person.namaPanggilan}
              theme="deco"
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
              draggable="false"
            />
          )}
        </div>
      </div>

      <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-1.5 ${d.lacquerAccent}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl sm:text-4xl font-serif tracking-wide mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium tracking-wide mb-4 text-white/95">{person.namaLengkap}</p>
      <div className="w-12 h-px mx-auto mb-3 opacity-70" style={{ backgroundColor: d.strokeLight }} />
      <p className={`text-xs sm:text-sm leading-relaxed max-w-xs ${d.lacquerMuted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function DecoCouple({ data, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const wanita = {
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    rawFoto: data.foto_wanita || '',
  };
  const pria = {
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    rawFoto: data.foto_pria || '',
  };

  return (
    <section id="couple" className={`relative w-full ${d.lacquer} py-20 sm:py-28`}>
      <div className="pointer-events-none absolute inset-y-0 left-3 sm:left-6 w-px opacity-35" style={{ backgroundColor: d.strokeLight }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-3 sm:right-6 w-px opacity-35" style={{ backgroundColor: d.strokeLight }} aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-12 text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.42em] mb-2 ${d.lacquerAccent}`}>
            Mempelai
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-wide mb-4">{preset.greeting}</h2>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-16 ${d.lacquerMuted}`}>
            Dengan penuh kehormatan dan kebahagiaan, kami mengundang Anda merayakan hari pernikahan kami.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12 md:gap-8">
          <Reveal direction="up" delay={0.08}>
            <DecoOctagonProfile person={wanita} gender="wanita" d={d} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
          <Reveal direction="fade" delay={0.14} className="md:pt-24">
            <div className="flex flex-col items-center gap-3">
              <span className="w-px h-8 hidden md:block opacity-50" style={{ backgroundColor: d.strokeLight }} />
              <span className={`block text-5xl font-serif italic ${d.lacquerAccent}`}>&amp;</span>
              <span className="w-px h-8 hidden md:block opacity-50" style={{ backgroundColor: d.strokeLight }} />
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <DecoOctagonProfile person={pria} gender="pria" d={d} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
