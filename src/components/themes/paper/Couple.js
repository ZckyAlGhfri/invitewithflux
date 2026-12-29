'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getPaperPalette } from './palette';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function BroadsheetRow({ person, gender, index, reverse, p, avatarStyle, coupleMode, colorVariant, noPhoto }) {
  const showAvatar = noPhoto || !person.rawFoto;
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center py-10 sm:py-14 border-b ${p.rule}`}
    >
      <div className={`md:col-span-5 ${reverse ? 'md:order-2' : 'md:order-1'}`}>
        <div className="aspect-[4/5] w-full max-w-sm overflow-hidden">
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={person.namaPanggilan}
              theme="paper"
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

      <div className={`md:col-span-7 text-left ${reverse ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'}`}>
        <div className="flex items-baseline gap-4 mb-4">
          <span className={`text-4xl sm:text-5xl font-serif font-normal tabular-nums leading-none ${p.numeral}`}>
            {index}
          </span>
          <span className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${p.accent}`}>
            {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
          </span>
        </div>

        <h3 className="text-4xl sm:text-5xl font-serif font-normal tracking-[-0.02em] leading-tight mb-2">
          {person.namaPanggilan}
        </h3>
        <p className={`text-sm sm:text-base font-medium mb-6 ${p.ink}`}>{person.namaLengkap}</p>

        <div className={`pt-4 border-t ${p.rule} max-w-md`}>
          <p className={`text-[10px] uppercase tracking-[0.24em] mb-1.5 ${p.muted}`}>
            {gender === 'wanita' ? 'Putri dari' : 'Putra dari'}
          </p>
          <p className={`text-sm leading-relaxed ${p.muted}`}>
            Bapak {person.ayah} &amp; Ibu {person.ibu}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PaperCouple({ data, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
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
    <section id="couple" className={`relative w-full ${p.band} py-16 sm:py-24`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className={`pb-8 border-b ${p.rule} flex flex-col md:flex-row md:items-end justify-between gap-4`}>
            <div>
              <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>
                01 · Mempelai
              </p>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-[-0.02em]">
                {preset.greeting}
              </h2>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed max-w-sm ${p.muted}`}>
              Dengan segala kerendahan hati dan kebahagiaan, kami mengundang Bapak/Ibu/Saudara/i menghadiri hari pernikahan kami.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.08}>
          <BroadsheetRow person={wanita} gender="wanita" index="01" reverse={false} p={p} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
        </Reveal>
        <Reveal direction="up" delay={0.14}>
          <BroadsheetRow person={pria} gender="pria" index="02" reverse={true} p={p} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
        </Reveal>
      </div>
    </section>
  );
}
