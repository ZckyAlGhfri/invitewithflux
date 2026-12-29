'use client';

import {
  WATERCOLOR_AVATAR_OPTIONS,
  CoupleAvatarVisual,
  resolvePhotoPolicy,
  serializePhotoPolicy,
} from '@/components/NoPhotoVisuals';

export default function PhotoModeSelector({
  photoMode = 'photo',
  avatarStyle = 'islamic',
  theme = 'luxury',
  colorVariant = 'default',
  initials = 'S & R',
  onChange,
  compact = false,
}) {
  const policy = resolvePhotoPolicy({ photo_mode: photoMode, avatar_style: avatarStyle });

  const emitPolicy = (nextCover, nextCouple, nextGallery, nextWcStyle = policy.watercolorStyle) => {
    const serialized = serializePhotoPolicy({
      cover: nextCover,
      couple: nextCouple,
      gallery: nextGallery,
    });
    const nextAvatarStyle = nextCouple === 'monogram' ? 'monogram' : nextWcStyle;
    if (onChange) {
      onChange({ photoMode: serialized, avatarStyle: nextAvatarStyle });
    }
  };

  const applyPreset = (preset) => {
    if (preset === 'all-photo') {
      emitPolicy('photo', 'photo', 'show', policy.watercolorStyle);
    } else {
      emitPolicy(
        'ornament',
        policy.couple === 'monogram' ? 'monogram' : 'watercolor',
        'hide',
        policy.watercolorStyle
      );
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
      {/* Header + Quick Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Pengaturan Tampilan Foto Undangan
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
            Atur Sampul, Profil Mempelai, dan Galeri secara terpisah atau gunakan preset cepat untuk mode Islami, adat, maupun universal.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => applyPreset('all-photo')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              policy.isFullPhoto
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua Foto
          </button>
          <button
            type="button"
            onClick={() => applyPreset('no-photo')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              policy.isFullNoPhoto
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tanpa Foto Penuh
          </button>
        </div>
      </div>

      {/* Independent Per-Section Controls */}
      <div className="border-t border-slate-200 divide-y divide-slate-200">
        {/* 1. Sampul & Hero */}
        <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <p className="text-xs font-semibold text-slate-800">1. Sampul &amp; Hero</p>
            <p className="text-[11px] text-slate-500">
              {policy.cover === 'photo'
                ? 'Menampilkan foto sampul unggahan Anda.'
                : 'Menampilkan ornamen cincin & inisial tema tanpa foto.'}
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => emitPolicy('photo', policy.couple, policy.gallery)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.cover === 'photo'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Foto Sampul
            </button>
            <button
              type="button"
              onClick={() => emitPolicy('ornament', policy.couple, policy.gallery)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.cover === 'ornament'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ornamen Monogram
            </button>
          </div>
        </div>

        {/* 2. Profil Mempelai */}
        <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <p className="text-xs font-semibold text-slate-800">2. Profil Mempelai</p>
            <p className="text-[11px] text-slate-500">
              {policy.couple === 'photo'
                ? 'Menampilkan foto potret kedua mempelai.'
                : policy.couple === 'monogram'
                ? 'Monogram inisial & flora tanpa figur manusia.'
                : 'Ilustrasi cat air lembut tanpa detail wajah.'}
            </p>
          </div>
          <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1 self-start sm:self-auto shrink-0 gap-1">
            <button
              type="button"
              onClick={() => emitPolicy(policy.cover, 'photo', policy.gallery)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.couple === 'photo'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Foto Pasangan
            </button>
            <button
              type="button"
              onClick={() => emitPolicy(policy.cover, 'watercolor', policy.gallery)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.couple === 'watercolor'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ilustrasi Cat Air
            </button>
            <button
              type="button"
              onClick={() => emitPolicy(policy.cover, 'monogram', policy.gallery)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.couple === 'monogram'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monogram Murni
            </button>
          </div>
        </div>

        {/* 3. Galeri Foto */}
        <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <p className="text-xs font-semibold text-slate-800">3. Galeri Foto</p>
            <p className="text-[11px] text-slate-500">
              {policy.gallery === 'show'
                ? 'Menampilkan bagian galeri foto sesuai kuota paket.'
                : 'Menyembunyikan foto galeri (video prewedding tetap tampil bila diisi).'}
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => emitPolicy(policy.cover, policy.couple, 'show')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.gallery === 'show'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tampilkan Foto
            </button>
            <button
              type="button"
              onClick={() => emitPolicy(policy.cover, policy.couple, 'hide')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                policy.gallery === 'hide'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sembunyikan Galeri
            </button>
          </div>
        </div>
      </div>

      {/* Watercolor Avatar Selection or Pure Monogram Live Preview */}
      {policy.couple !== 'photo' && (
        <div className="pt-3 border-t border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch">
            {policy.couple === 'watercolor' ? (
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {WATERCOLOR_AVATAR_OPTIONS.map((opt) => {
                  const selected = policy.watercolorStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => emitPolicy(policy.cover, 'watercolor', policy.gallery, opt.id)}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-100'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{opt.label}</p>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex-1 bg-white border border-slate-200 rounded-xl p-3.5 flex items-center">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-900">Mode Monogram Murni aktif:</strong> Profil kedua mempelai menampilkan lambang inisial kaligrafi &amp; cincin tanpa ilustrasi figur manusia sama sekali — cocok untuk semua konsep syar’i maupun universal minimalis.
                </p>
              </div>
            )}

            {!compact && (
              <div className="flex items-center justify-center gap-2.5 bg-white border border-slate-200 rounded-xl p-3 shrink-0">
                <div className="w-20 h-24 rounded-t-full rounded-b-lg overflow-hidden border border-slate-200">
                  <CoupleAvatarVisual
                    gender="wanita"
                    avatarStyle={policy.avatarStyle}
                    coupleMode={policy.couple}
                    theme={theme}
                    colorVariant={colorVariant}
                    initials={initials}
                  />
                </div>
                <div className="w-20 h-24 rounded-t-full rounded-b-lg overflow-hidden border border-slate-200">
                  <CoupleAvatarVisual
                    gender="pria"
                    avatarStyle={policy.avatarStyle}
                    coupleMode={policy.couple}
                    theme={theme}
                    colorVariant={colorVariant}
                    initials={initials}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
