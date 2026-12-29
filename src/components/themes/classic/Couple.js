'use client';
import Reveal from '@/components/Reveal';
import { getGreetingPreset } from '@/lib/tierConfig';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider } from '@/components/ThemeOrnaments';
import { CoupleAvatarVisual, isCoupleNoPhoto, resolvePhotoPolicy } from '@/components/NoPhotoVisuals';

function ClassicProfileCard({ role, gender, namaPanggilan, namaLengkap, relation, ayah, ibu, rawFoto, noPhoto, avatarStyle, coupleMode, colorVariant, c }) {
  const showAvatar = noPhoto || !rawFoto;
  return (
    <div className={`p-6 sm:p-7 border ${c.inner} flex flex-col items-center text-center`}>
      <div className={`p-1.5 border ${c.frame} bg-white mb-5`}>
        <div className="w-40 h-52 sm:w-44 sm:h-56 overflow-hidden">
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={coupleMode}
              personName={namaPanggilan}
              theme="classic"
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
      </div>
      <p className={`text-[10px] font-bold uppercase tracking-[0.26em] ${c.accent} mb-1.5`}>
        {role}
      </p>
      <h3 className={`text-2xl sm:text-3xl font-serif ${c.main} mb-1.5`}>{namaPanggilan}</h3>
      <p className={`text-xs sm:text-sm font-semibold ${c.main} mb-3`}>{namaLengkap}</p>
      <div className={`w-8 h-px ${c.line} mb-3`} />
      <p className={`text-xs ${c.muted} leading-relaxed`}>
        {relation} Bapak {ayah} &amp; Ibu {ibu}
      </p>
    </div>
  );
}

export default function Couple({ data, colorVariant }) {
  if (!data) return null;
  const c = getClassicPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  return (
    <section id="couple" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
        <div className={`relative border ${c.frame} px-6 sm:px-10 py-12 sm:py-16 text-center`}>
          <ClassicCornerTicks borderClass={c.tick} />
          <Reveal direction="down">
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] ${c.accent} mb-2.5`}>
              Mempelai Berbahagia
            </p>
            <h2 className={`text-3xl sm:text-4xl font-serif ${c.main}`}>{preset.greeting}</h2>
            <ClassicOrnamentDivider colorClass={c.accent} />
            {preset.intro && (
              <p className={`text-xs sm:text-sm ${c.muted} max-w-md mx-auto leading-relaxed mb-10`}>
                {preset.intro}
              </p>
            )}
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6">
            <Reveal direction="up" delay={0.08}>
              <ClassicProfileCard
                role="Mempelai Wanita"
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
                c={c}
              />
            </Reveal>
            <Reveal direction="up" delay={0.16}>
              <ClassicProfileCard
                role="Mempelai Pria"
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
                c={c}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}