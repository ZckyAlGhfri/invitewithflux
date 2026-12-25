'use client';

import { AVATAR_STYLE_OPTIONS, CoupleAvatarVisual } from '@/components/NoPhotoVisuals';

export default function PhotoModeSelector({
  photoMode = 'photo',
  avatarStyle = 'islamic',
  theme = 'luxury',
  colorVariant = 'default',
  onChange,
  compact = false,
}) {
  const isNoPhoto = photoMode === 'no-photo';
  const activeStyle =
    avatarStyle === 'adat' || avatarStyle === 'formal' ? avatarStyle : 'islamic';

  const setMode = (nextMode) => {
    if (onChange) onChange({ photoMode: nextMode, avatarStyle: activeStyle });
  };

  const setStyle = (nextStyle) => {
    if (onChange) onChange({ photoMode: 'no-photo', avatarStyle: nextStyle });
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Mode Tampilan Foto Undangan
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
            Pilih memakai foto prewedding/potret asli atau Mode Tanpa Foto dengan ilustrasi siluet &amp; monogram.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('photo')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !isNoPhoto
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dengan Foto
          </button>
          <button
            type="button"
            onClick={() => setMode('no-photo')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isNoPhoto
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tanpa Foto (Avatar)
          </button>
        </div>
      </div>

      {isNoPhoto && (
        <div className="pt-3 border-t border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {AVATAR_STYLE_OPTIONS.map((opt) => {
                const selected = activeStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStyle(opt.id)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-100'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">{opt.shortLabel}</p>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {!compact && (
              <div className="flex items-center justify-center gap-2.5 bg-white border border-slate-200 rounded-xl p-3 shrink-0">
                <div className="w-16 h-20 rounded-t-full rounded-b-lg overflow-hidden border border-slate-200">
                  <CoupleAvatarVisual
                    gender="wanita"
                    avatarStyle={activeStyle}
                    theme={theme}
                    colorVariant={colorVariant}
                  />
                </div>
                <div className="w-16 h-20 rounded-t-full rounded-b-lg overflow-hidden border border-slate-200">
                  <CoupleAvatarVisual
                    gender="pria"
                    avatarStyle={activeStyle}
                    theme={theme}
                    colorVariant={colorVariant}
                  />
                </div>
              </div>
            )}
          </div>

          <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 leading-relaxed">
            Mode Tanpa Foto aktif: Foto sampul, foto profil mempelai, dan galeri foto otomatis diganti dengan ilustrasi siluet &amp; monogram sesuai tema. Video prewedding (jika diisi pada paket Exclusive) tetap dapat ditampilkan.
          </p>
        </div>
      )}
    </div>
  );
}
