'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getModernPalette } from './palette';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function EditorialProfile({ role, gender, namaPanggilan, namaLengkap, relation, ayah, ibu, rawFoto, noPhoto, avatarStyle, coupleMode, colorVariant, accentClass }) {
  const showAvatar = noPhoto || !rawFoto;
  return (
    <div className="text-center flex flex-col items-center">
      <div className="w-56 sm:w-64 aspect-[3/4] overflow-hidden mb-6 bg-white/5">
        {showAvatar ? (
          <CoupleAvatarVisual
            gender={gender}
            avatarStyle={avatarStyle}
            coupleMode={coupleMode}
            personName={namaPanggilan}
            theme="modern"
            colorVariant={colorVariant}
          />
        ) : (
          <img
            src={rawFoto}
            alt={namaPanggilan}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        )}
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
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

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
              gender="wanita"
              relation="Putri dari"
              namaPanggilan={data.nama_wanita || 'Wanita'}
              namaLengkap={data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita'}
              ayah={data.nama_ayah_wanita || 'Bapak'}
              ibu={data.nama_ibu_wanita || 'Ibu'}
              rawFoto={data.foto_wanita || ''}
              noPhoto={noPhoto}
              avatarStyle={avatarStyle}
              coupleMode={photoPolicy.couple}
              colorVariant={colorVariant}
              accentClass={c.accent}
            />
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <EditorialProfile
              role="The Groom"
              gender="pria"
              relation="Putra dari"
              namaPanggilan={data.nama_pria || 'Pria'}
              namaLengkap={data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria'}
              ayah={data.nama_ayah_pria || 'Bapak'}
              ibu={data.nama_ibu_pria || 'Ibu'}
              rawFoto={data.foto_pria || ''}
              noPhoto={noPhoto}
              avatarStyle={avatarStyle}
              coupleMode={photoPolicy.couple}
              colorVariant={colorVariant}
              accentClass={c.accent}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}