'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  THEME_CATALOG,
  TIER_ORDER,
  getTierConfig,
  getThemeById,
  getTierRank,
  getColorMinTier,
  formatRupiah,
} from '@/lib/tierConfig';
import {
  AVATAR_STYLE_OPTIONS,
  resolvePhotoPolicy,
  serializePhotoPolicy,
} from '@/components/NoPhotoVisuals';

const TIER_SUMMARY = {
  basic: '2 foto · 1 rek · Tanpa Love Story/QRIS',
  premium: '6 foto · 5 rek · QRIS · 3 Story · 4 Rules',
  exclusive: '12 foto · 10 rek · Video · Kado Fisik',
};

const TIER_LABEL_CLASS = {
  basic: 'text-stone-600 bg-stone-100',
  premium: 'text-amber-800 bg-amber-100',
  exclusive: 'text-emerald-800 bg-emerald-100',
};

export default function DemoSwitcher({
  currentTheme,
  currentColor,
  currentTier,
  currentPhotoMode = 'photo',
  currentAvatarStyle = 'islamic',
  onColorChange,
  onTierChange,
  onPhotoModeChange,
  onAvatarStyleChange,
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const activeTheme = getThemeById(currentTheme);
  const activeTierCfg = getTierConfig(currentTier);
  const themeNeedsHigherTier = getTierRank(currentTier) < getTierRank(activeTheme.minTier);

  const policy = resolvePhotoPolicy({
    photo_mode: currentPhotoMode,
    avatar_style: currentAvatarStyle,
  });
  const isNoPhotoQuickActive = !policy.isFullPhoto;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const syncQuery = (overrides = {}) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('color', overrides.color ?? currentColor);
    url.searchParams.set('tier', overrides.tier ?? currentTier);
    url.searchParams.set('photoMode', overrides.photoMode ?? currentPhotoMode);
    url.searchParams.set('avatar', overrides.avatar ?? currentAvatarStyle);
    window.history.replaceState({}, '', url.toString());
  };

  const handleSelectTheme = (theme) => {
    if (theme.id === currentTheme) return;
    setOpen(false);
    router.push(
      `${theme.demoSlug}?color=${theme.colors[0].id}&tier=${currentTier}&photoMode=${encodeURIComponent(
        currentPhotoMode
      )}&avatar=${encodeURIComponent(currentAvatarStyle)}`
    );
  };

  const handleSelectColor = (colorId) => {
    onColorChange(colorId);
    syncQuery({ color: colorId });
  };

  const handleSelectTier = (tierId) => {
    onTierChange(tierId);
    syncQuery({ tier: tierId });
  };

  const updateGranular = (nextCover, nextCouple, nextGallery, nextWcStyle = policy.watercolorStyle) => {
    const serialized = serializePhotoPolicy({
      cover: nextCover,
      couple: nextCouple,
      gallery: nextGallery,
    });
    const nextAvatar = nextCouple === 'monogram' ? 'monogram' : nextWcStyle;
    if (onPhotoModeChange) onPhotoModeChange(serialized);
    if (onAvatarStyleChange) onAvatarStyleChange(nextAvatar);
    syncQuery({ photoMode: serialized, avatar: nextAvatar });
  };

  const handleQuickPreset = (preset) => {
    if (preset === 'photo') {
      updateGranular('photo', 'photo', 'show', policy.watercolorStyle);
    } else {
      updateGranular(
        'ornament',
        policy.couple === 'monogram' ? 'monogram' : 'watercolor',
        'hide',
        policy.watercolorStyle
      );
    }
  };

  const handleSelectStyleOption = (styleId) => {
    if (styleId === 'monogram') {
      updateGranular(policy.cover, 'monogram', policy.gallery, policy.watercolorStyle);
    } else {
      updateGranular(policy.cover, 'watercolor', policy.gallery, styleId);
    }
  };

  return (
    <>
      <div className="fixed top-4 left-3 sm:left-4 z-[120] flex items-center gap-1.5 max-w-[calc(100vw-78px)]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka Pengaturan Demo"
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-full bg-[#12110F]/88 text-[#F5EFE4] border border-white/20 backdrop-blur-md shadow-xl hover:bg-[#1E1C18] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <svg className="w-3.5 h-3.5 text-[#E5C687] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
          </svg>
          <span className="text-[10px] font-bold uppercase tracking-[0.16em]">Demo</span>
          <span className="text-[10px] text-white/40 hidden sm:inline-block" aria-hidden="true">·</span>
          <span className="text-[10px] font-medium text-white/75 capitalize hidden sm:inline-block">
            {currentTier}
          </span>
        </button>

        {/* Quick Foto / Tanpa Foto toggle matching real client use case */}
        <div
          className="flex items-center p-0.5 rounded-full bg-[#12110F]/88 border border-white/20 backdrop-blur-md shadow-xl shrink-0"
          role="group"
          aria-label="Mode Tampilan Foto"
        >
          <button
            type="button"
            onClick={() => handleQuickPreset('photo')}
            className={`px-2.5 py-1.5 rounded-full text-[9px] sm:text-[10px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
              !isNoPhotoQuickActive ? 'bg-[#E5C687] text-[#12110F]' : 'text-white/75 hover:text-white'
            }`}
          >
            Foto
          </button>
          <button
            type="button"
            onClick={() => handleQuickPreset('no-photo')}
            className={`px-2.5 py-1.5 rounded-full text-[9px] sm:text-[10px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
              isNoPhotoQuickActive ? 'bg-[#E5C687] text-[#12110F]' : 'text-white/75 hover:text-white'
            }`}
          >
            {policy.isCustom ? 'Kustom' : 'Tanpa Foto'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[160] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Pengaturan Preview Demo"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-md bg-[#FCFBF9] text-stone-900 rounded-t-[1.75rem] sm:rounded-[1.75rem] shadow-2xl border border-stone-200 overflow-hidden max-h-[88vh] flex flex-col"
            >
              <div className="px-5 pt-5 pb-4 border-b border-stone-200 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-amber-700">
                    Pratinjau Interaktif
                  </p>
                  <h3 className="text-lg font-serif font-semibold text-stone-900">
                    Tema, Warna, Mode &amp; Tier
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup panel demo"
                  className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="overflow-y-auto px-5 py-5 space-y-6">
                {/* 0. Granular Photo / No-Photo Controls */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500">
                      Kontrol Foto Per Bagian
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleQuickPreset('photo')}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-semibold border cursor-pointer ${
                          policy.isFullPhoto
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-white text-stone-600 border-stone-200'
                        }`}
                      >
                        Semua Foto
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickPreset('no-photo')}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-semibold border cursor-pointer ${
                          policy.isFullNoPhoto
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-white text-stone-600 border-stone-200'
                        }`}
                      >
                        Tanpa Foto
                      </button>
                    </div>
                  </div>

                  {/* Cover / Sampul */}
                  <div className="flex items-center justify-between gap-2 py-2 border-b border-stone-100">
                    <span className="text-xs font-medium text-stone-700">Sampul</span>
                    <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => updateGranular('photo', policy.couple, policy.gallery)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.cover === 'photo' ? 'bg-stone-900 text-white' : 'text-stone-600'
                        }`}
                      >
                        Foto
                      </button>
                      <button
                        type="button"
                        onClick={() => updateGranular('ornament', policy.couple, policy.gallery)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.cover === 'ornament' ? 'bg-amber-600 text-white' : 'text-stone-600'
                        }`}
                      >
                        Ornamen
                      </button>
                    </div>
                  </div>

                  {/* Couple / Profil Mempelai */}
                  <div className="flex items-center justify-between gap-2 py-2 border-b border-stone-100">
                    <span className="text-xs font-medium text-stone-700">Mempelai</span>
                    <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => updateGranular(policy.cover, 'photo', policy.gallery)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.couple === 'photo' ? 'bg-stone-900 text-white' : 'text-stone-600'
                        }`}
                      >
                        Foto
                      </button>
                      <button
                        type="button"
                        onClick={() => updateGranular(policy.cover, 'watercolor', policy.gallery)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.couple === 'watercolor' ? 'bg-amber-600 text-white' : 'text-stone-600'
                        }`}
                      >
                        Cat Air
                      </button>
                      <button
                        type="button"
                        onClick={() => updateGranular(policy.cover, 'monogram', policy.gallery)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.couple === 'monogram' ? 'bg-amber-600 text-white' : 'text-stone-600'
                        }`}
                      >
                        Monogram
                      </button>
                    </div>
                  </div>

                  {/* Gallery */}
                  <div className="flex items-center justify-between gap-2 py-2 border-b border-stone-100">
                    <span className="text-xs font-medium text-stone-700">Galeri Foto</span>
                    <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => updateGranular(policy.cover, policy.couple, 'show')}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.gallery === 'show' ? 'bg-stone-900 text-white' : 'text-stone-600'
                        }`}
                      >
                        Tampil
                      </button>
                      <button
                        type="button"
                        onClick={() => updateGranular(policy.cover, policy.couple, 'hide')}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          policy.gallery === 'hide' ? 'bg-amber-600 text-white' : 'text-stone-600'
                        }`}
                      >
                        Sembunyikan
                      </button>
                    </div>
                  </div>

                  {policy.couple !== 'photo' && (
                    <div className="pt-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400 mb-1.5">
                        Gaya Visual Mempelai
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {AVATAR_STYLE_OPTIONS.map((opt) => {
                          const activeStyle =
                            policy.couple === 'monogram'
                              ? opt.id === 'monogram'
                              : policy.watercolorStyle === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectStyleOption(opt.id)}
                              className={`min-h-[40px] py-2 px-2.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                activeStyle
                                  ? 'border-amber-600 bg-amber-50 text-amber-900 font-semibold'
                                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                              }`}
                            >
                              {opt.shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 1. Tier Simulator */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500">
                      Simulasi Tier
                    </p>
                    <span className="text-xs font-semibold text-stone-800">
                      {formatRupiah(activeTierCfg.price)}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {TIER_ORDER.map((tierId) => {
                      const cfg = getTierConfig(tierId);
                      const active = currentTier === tierId;
                      return (
                        <button
                          key={tierId}
                          type="button"
                          onClick={() => handleSelectTier(tierId)}
                          className={`min-h-[42px] py-2.5 px-2 rounded-xl border text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-stone-900 text-white border-stone-900'
                              : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                          }`}
                        >
                          <span className="block text-[11px] font-bold uppercase tracking-wider">
                            {cfg.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-stone-500 mt-2 leading-relaxed">
                    {TIER_SUMMARY[currentTier] || TIER_SUMMARY.basic}
                  </p>
                  {themeNeedsHigherTier && (
                    <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-2 leading-snug">
                      Tema <strong>{activeTheme.name}</strong> termasuk paket{' '}
                      <strong className="capitalize">{activeTheme.minTier}</strong>. Tampilan fitur tetap mengikuti simulasi{' '}
                      <strong className="capitalize">{currentTier}</strong>.
                    </p>
                  )}
                </div>

                {/* 2. Color Swatches */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500 mb-2.5">
                    Warna · {activeTheme.name}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {activeTheme.colors.map((col) => {
                      const selected = currentColor === col.id;
                      const reqTier = getColorMinTier(currentTheme, col.id);
                      const locked = getTierRank(currentTier) < getTierRank(reqTier);
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => handleSelectColor(col.id)}
                          className={`min-h-[42px] flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            selected
                              ? 'border-stone-900 bg-stone-100'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className={`w-4 h-4 rounded-full shrink-0 border border-black/15 ${col.swatch}`} />
                            <span className="text-xs font-medium text-stone-800 truncate">
                              {col.name}
                            </span>
                          </span>
                          {locked && (
                            <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-amber-800">
                              {reqTier === 'exclusive' ? 'Excl' : 'Prem'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Theme Selector (grouped strictly by tier) */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500 mb-3">
                    Pilih Tema ({THEME_CATALOG.length})
                  </p>
                  <div className="space-y-4">
                    {TIER_ORDER.map((tierId) => {
                      const groupThemes = THEME_CATALOG.filter((t) => t.minTier === tierId);
                      if (groupThemes.length === 0) return null;
                      return (
                        <div key={tierId}>
                          <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-[0.2em] mb-1.5 px-1">
                            {getTierConfig(tierId).name} · {groupThemes.length} Tema
                          </p>
                          <div className="space-y-1.5">
                            {groupThemes.map((theme) => {
                              const selected = theme.id === currentTheme;
                              return (
                                <button
                                  key={theme.id}
                                  type="button"
                                  onClick={() => handleSelectTheme(theme)}
                                  className={`min-h-[42px] w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                                    selected
                                      ? 'border-stone-900 bg-stone-900 text-white'
                                      : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                                  }`}
                                >
                                  <span className="flex items-center gap-2 min-w-0">
                                    <span className="text-xs font-semibold truncate">{theme.name}</span>
                                    {theme.category && (
                                      <span
                                        className={`text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0 ${
                                          selected ? 'bg-emerald-400/20 text-emerald-200' : 'bg-[#E2EFE7] text-[#1D5B40]'
                                        }`}
                                      >
                                        {theme.category}
                                      </span>
                                    )}
                                  </span>
                                  <span
                                    className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                      selected ? 'bg-white/15 text-white' : TIER_LABEL_CLASS[theme.minTier]
                                    }`}
                                  >
                                    {theme.minTier}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-stone-200 bg-stone-50 flex items-center justify-between gap-3">
                <Link
                  href="/"
                  className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-600 hover:text-stone-900"
                >
                  ← Beranda
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="min-h-[40px] px-5 py-2 rounded-full bg-stone-900 text-white text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer"
                >
                  Terapkan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
