'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getCoastalPalette } from './palette';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function CoastalArchPortrait({ person, gender, c, avatarStyle, coupleMode, colorVariant, noPhoto }) {
  const showAvatar = noPhoto || !person.rawFoto;
  return (
    <div className="text-center flex flex-col items-center">
      <div className="relative w-48 h-64 sm:w-56 sm:h-72 mb-7">
        <div className="w-full h-full rounded-t-full overflow-hidden">
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={person.namaPanggilan}
              theme="coastal"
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
        <div
          className="pointer-events-none absolute inset-0 rounded-t-full border scale-[1.06] opacity-40"
          style={{ borderColor: c.wave }}
          aria-hidden="true"
        />
      </div>

      <p className={`text-[10px] font-semibold uppercase tracking-[0.34em] mb-1.5 ${c.accent}`}>
        {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
      </p>
      <h3 className="text-3xl sm:text-4xl font-serif italic mb-1">{person.namaPanggilan}</h3>
      <p className="text-xs sm:text-sm font-medium mb-3">{person.namaLengkap}</p>
      <div className={`w-10 h-px mx-auto mb-3 ${c.line}`} />
      <p className={`text-xs sm:text-sm leading-relaxed max-w-xs ${c.muted}`}>
        {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
      </p>
    </div>
  );
}

export default function CoastalCouple({ data, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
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
    <section id="couple" className={`relative w-full ${c.seaBand} pt-12 sm:pt-16`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-14 sm:pb-20 text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-2 ${c.accent}`}>
            Mempelai
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic mb-3">{preset.greeting}</h2>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-14 ${c.muted}`}>
            Dengan penuh syukur dan kebahagiaan, kami mengundang Anda merayakan langkah baru kehidupan kami bersama.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12 md:gap-8">
          <Reveal direction="up" delay={0.08}>
            <CoastalArchPortrait person={wanita} gender="wanita" c={c} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
          <Reveal direction="fade" delay={0.14} className="md:pt-28">
            <span className={`block text-5xl sm:text-6xl font-serif italic opacity-75 ${c.accent}`}>&amp;</span>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <CoastalArchPortrait person={pria} gender="pria" c={c} avatarStyle={avatarStyle} coupleMode={photoPolicy.couple} colorVariant={colorVariant} noPhoto={noPhoto} />
          </Reveal>
        </div>
      </div>

      {/* Wave seam flowing into Warm Sand Dune band */}
      <div className="relative w-full h-16 sm:h-24 -mb-px leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,25 C380,108 780,10 1120,76 C1280,105 1380,52 1440,36 L1440,120 L0,120 Z" fill={c.waveFill} opacity="0.28" />
          <path d="M0,58 C340,14 700,112 1060,48 C1260,14 1360,64 1440,56 L1440,120 L0,120 Z" fill={c.sandHex} />
        </svg>
      </div>
    </section>
  );
}
