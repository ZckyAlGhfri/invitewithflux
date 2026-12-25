'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { THEME_CATALOG, TIER_CONFIG, TIER_ORDER } from '@/lib/tierConfig';
import { updateTemplateSetting, ensureMasterDemoInvitation } from '@/lib/actions';

export default function TemplatesManager({ initialSettings = [], masterDemo = null }) {
  const router = useRouter();
  const [openingMaster, setOpeningMaster] = useState(false);
  const [settingsMap, setSettingsMap] = useState(() => {
    const map = {};
    THEME_CATALOG.forEach((tpl) => {
      const found = initialSettings.find((s) => s.theme_id === tpl.id);
      map[tpl.id] = {
        min_tier: found?.min_tier || tpl.minTier,
        is_active: found?.is_active !== undefined ? Boolean(found.is_active) : true,
        custom_description: found?.custom_description || tpl.desc,
      };
    });
    return map;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [sheetThemeId, setSheetThemeId] = useState(null);
  const [draft, setDraft] = useState({ min_tier: 'basic', custom_description: '', is_active: true });
  const [savingId, setSavingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!sheetThemeId) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSheetThemeId(null);
        setEditingId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [sheetThemeId]);

  const tierStyles = {
    basic: 'bg-slate-100 text-slate-700 border-slate-200',
    premium: 'bg-blue-50 text-blue-700 border-blue-200',
    exclusive: 'bg-amber-50 text-amber-800 border-amber-200',
  };

  const mergedTemplates = useMemo(
    () =>
      THEME_CATALOG.map((tpl) => {
        const cfg = settingsMap[tpl.id] || {
          min_tier: tpl.minTier,
          is_active: true,
          custom_description: tpl.desc,
        };
        return { ...tpl, ...cfg };
      }),
    [settingsMap]
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedTemplates.filter((tpl) => {
      const matchTier = tierFilter === 'all' || tpl.min_tier === tierFilter;
      const matchQuery =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.id.toLowerCase().includes(q) ||
        tpl.custom_description.toLowerCase().includes(q);
      return matchTier && matchQuery;
    });
  }, [mergedTemplates, searchQuery, tierFilter]);

  const activeCount = mergedTemplates.filter((t) => t.is_active).length;
  const activeSheetTheme = sheetThemeId
    ? mergedTemplates.find((t) => t.id === sheetThemeId) || null
    : null;

  const openEditor = (tpl) => {
    setEditingId(tpl.id);
    setDraft({
      min_tier: tpl.min_tier,
      custom_description: tpl.custom_description,
      is_active: tpl.is_active,
    });
    setFeedback(null);
  };

  const handleToggleActive = async (tpl) => {
    const nextActive = !tpl.is_active;
    setSavingId(tpl.id);
    setFeedback(null);
    try {
      await updateTemplateSetting(tpl.id, {
        min_tier: tpl.min_tier,
        is_active: nextActive,
        custom_description: tpl.custom_description,
      });
      setSettingsMap((prev) => ({
        ...prev,
        [tpl.id]: { ...prev[tpl.id], is_active: nextActive },
      }));
      setFeedback({
        type: 'success',
        text: `Tema ${tpl.name} ${nextActive ? 'diaktifkan' : 'dinonaktifkan'}.`,
      });
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal memperbarui status tema.' });
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveEditor = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    setSavingId(editingId);
    setFeedback(null);
    try {
      await updateTemplateSetting(editingId, draft);
      setSettingsMap((prev) => ({
        ...prev,
        [editingId]: { ...draft },
      }));
      const editedName = THEME_CATALOG.find((t) => t.id === editingId)?.name || editingId;
      setFeedback({
        type: 'success',
        text: `Pengaturan tema ${editedName} tersimpan dan langsung aktif di landing page.`,
      });
      setEditingId(null);
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan pengaturan tema.' });
    } finally {
      setSavingId(null);
    }
  };

  const handleOpenMasterDemo = async () => {
    setFeedback(null);
    if (masterDemo?.id) {
      router.push(`/dashboard/edit/${masterDemo.id}`);
      return;
    }
    setOpeningMaster(true);
    try {
      const masterId = await ensureMasterDemoInvitation();
      router.push(`/dashboard/edit/${masterId}`);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal membuka editor Data Demo Utama.' });
      setOpeningMaster(false);
    }
  };

  return (
    <main className="p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-6 sm:mb-8 gap-5">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <Link
                href="/dashboard"
                className="p-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-600 transition-colors shrink-0"
                aria-label="Kembali ke Dashboard"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </Link>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Galeri Template
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm sm:ml-11 max-w-2xl leading-relaxed">
              Perubahan tier minimum, deskripsi, dan status aktif otomatis disinkronkan ke Landing Page, modal order, dan form klien.
            </p>
          </div>

          <div className="flex flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-2.5 shadow-sm flex-1 sm:flex-initial">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tema Aktif</p>
                <p className="text-lg font-bold text-slate-900 tabular-nums leading-tight">
                  {activeCount}{' '}
                  <span className="text-xs font-normal text-slate-500">/ {mergedTemplates.length}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={openingMaster}
              onClick={handleOpenMasterDemo}
              className="flex-1 sm:flex-initial px-5 py-3 bg-[#0E0D0B] text-[#FAF6EE] hover:bg-[#B5892E] border border-[#D4AF37]/30 rounded-2xl text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4 text-[#D4AF37] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              <span>{openingMaster ? 'Membuka...' : 'Data Demo Utama'}</span>
            </button>
          </div>
        </div>

        {/* MASTER DEMO INFO STRIP */}
        <div className="mb-6 px-4 py-3.5 rounded-2xl bg-[#FAF4E6] border border-[#D4AF37]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5A4414]">
          <p className="leading-relaxed">
            <strong className="text-[#0E0D0B]">Satu Sumber Demo:</strong> Seluruh {mergedTemplates.length} tema demo mengambil data dari{' '}
            <strong>Data Demo Utama</strong> (mode Exclusive penuh + QRIS demo tertanam) sehingga hemat kuota Cloudinary dan selalu selaras.
          </p>
          {masterDemo?.nama_wanita && masterDemo?.nama_pria && (
            <span className="font-semibold text-[#0E0D0B] whitespace-nowrap shrink-0">
              {masterDemo.nama_wanita} &amp; {masterDemo.nama_pria}
            </span>
          )}
        </div>

        {/* SEARCH & TIER FILTER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="relative w-full sm:max-w-xs">
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau kode tema..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 outline-none focus:border-slate-900"
            />
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'Semua' },
              ...TIER_ORDER.map((tId) => ({ id: tId, label: TIER_CONFIG[tId].name })),
            ].map((tab) => {
              const active = tierFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTierFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* INLINE FEEDBACK */}
        {feedback && (
          <div
            className={`mb-5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 ${
              feedback.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-bold uppercase tracking-wider opacity-70 hover:opacity-100 shrink-0 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* MOBILE COMPACT LIST (< md) */}
        <div className="md:hidden bg-white rounded-3xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
          {filteredTemplates.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              Tidak ada tema yang cocok dengan filter.
            </div>
          ) : (
            filteredTemplates.map((tpl) => {
              const tierLabel = TIER_CONFIG[tpl.min_tier]?.name || tpl.min_tier;
              const isSaving = savingId === tpl.id;
              return (
                <div key={tpl.id} className="p-3.5 flex items-center gap-3">
                  <div className="w-20 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <img
                      src={tpl.preview}
                      alt={tpl.name}
                      className={`w-full h-full object-cover ${!tpl.is_active ? 'grayscale opacity-65' : ''}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-slate-900 truncate">{tpl.name}</h2>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                      Min. {tierLabel} ·{' '}
                      <span className={tpl.is_active ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                        {tpl.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleToggleActive(tpl)}
                      aria-label={`Ubah status aktif tema ${tpl.name}`}
                      className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer disabled:opacity-50 ${
                        tpl.is_active ? 'bg-emerald-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          tpl.is_active ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSheetThemeId(tpl.id);
                        setEditingId(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Kelola
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* DESKTOP GRID (>= md) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.length === 0 ? (
            <div className="col-span-full bg-white rounded-3xl border border-slate-200 p-12 text-center text-sm text-slate-400">
              Tidak ada tema yang cocok dengan filter.
            </div>
          ) : (
            filteredTemplates.map((tpl) => {
              const tierLabel = TIER_CONFIG[tpl.min_tier]?.name || tpl.min_tier;
              const isSaving = savingId === tpl.id;
              const isEditing = editingId === tpl.id && !sheetThemeId;

              return (
                <div
                  key={tpl.id}
                  className={`bg-white rounded-3xl border shadow-sm overflow-hidden flex flex-col transition-all duration-300 ${
                    tpl.is_active ? 'border-slate-200 hover:shadow-lg hover:border-slate-300' : 'border-slate-200 opacity-80'
                  }`}
                >
                  <div className="aspect-[16/10] w-full relative overflow-hidden bg-slate-100">
                    <img
                      src={tpl.preview}
                      alt={tpl.name}
                      className={`w-full h-full object-cover transition-transform duration-700 hover:scale-105 ${
                        !tpl.is_active ? 'grayscale' : ''
                      }`}
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm border ${
                          tpl.is_active
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : 'bg-slate-800 text-slate-200 border-slate-700'
                        }`}
                      >
                        {tpl.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </div>
                    <div className="absolute top-3.5 right-3.5">
                      <span
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm border ${
                          tierStyles[tpl.min_tier] || tierStyles.basic
                        }`}
                      >
                        Min: {tierLabel}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h2 className="text-lg font-bold text-slate-900">{tpl.name}</h2>
                      <span className="text-[11px] font-mono text-slate-400 uppercase">{tpl.id}</span>
                    </div>

                    {isEditing ? (
                      <form onSubmit={handleSaveEditor} className="space-y-3.5 mt-2 flex-1 flex flex-col">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Minimum Tier Jualan
                          </label>
                          <select
                            value={draft.min_tier}
                            onChange={(e) => setDraft({ ...draft, min_tier: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-slate-900"
                          >
                            {TIER_ORDER.map((tId) => (
                              <option key={tId} value={tId}>
                                {TIER_CONFIG[tId].name} ({TIER_CONFIG[tId].durationLabel})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Deskripsi Tema
                          </label>
                          <textarea
                            rows={3}
                            value={draft.custom_description}
                            onChange={(e) => setDraft({ ...draft, custom_description: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed outline-none focus:border-slate-900 resize-none"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-2 mt-auto">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="py-2.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            Batal
                          </button>
                          <button
                            type="submit"
                            disabled={isSaving}
                            className="py-2.5 bg-slate-900 text-white hover:bg-[#B5892E] disabled:opacity-50 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            {isSaving ? 'Menyimpan...' : 'Simpan'}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-1">
                          {tpl.custom_description}
                        </p>

                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-0.5">
                            Pratinjau Warna:
                          </span>
                          {tpl.colors.map((c) => (
                            <span
                              key={c.id}
                              title={c.name}
                              className={`w-3.5 h-3.5 rounded-full border border-slate-200 ${c.swatch}`}
                            />
                          ))}
                        </div>

                        <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                          <Link
                            href={`${tpl.demoSlug}?color=${tpl.colors[0]?.id || ''}&tier=exclusive`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full py-2.5 px-3 bg-[#0E0D0B] text-[#FAF6EE] hover:bg-[#B5892E] rounded-xl text-[10px] font-bold uppercase tracking-wider text-center transition-colors whitespace-nowrap"
                          >
                            Lihat Demo Interaktif
                          </Link>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => openEditor(tpl)}
                              className="py-2 px-2 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Atur Tier
                            </button>
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => handleToggleActive(tpl)}
                              className={`py-2 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer ${
                                tpl.is_active
                                  ? 'bg-white text-red-600 hover:bg-red-50 border-red-200'
                                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200'
                              }`}
                            >
                              {isSaving ? '...' : tpl.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* MOBILE BOTTOM-SHEET MANAGER */}
      {activeSheetTheme && (
        <div
          onClick={() => {
            setSheetThemeId(null);
            setEditingId(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Kelola tema ${activeSheetTheme.name}`}
          className="md:hidden fixed inset-0 z-[160] bg-black/60 backdrop-blur-xs flex items-end justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-[1.75rem] max-h-[88vh] overflow-y-auto shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
              <img
                src={activeSheetTheme.preview}
                alt={activeSheetTheme.name}
                className={`w-full h-full object-cover ${!activeSheetTheme.is_active ? 'grayscale' : ''}`}
              />
              <button
                type="button"
                onClick={() => {
                  setSheetThemeId(null);
                  setEditingId(null);
                }}
                aria-label="Tutup panel tema"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{activeSheetTheme.name}</h3>
                  <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg border ${tierStyles[activeSheetTheme.min_tier]}`}>
                    Min: {TIER_CONFIG[activeSheetTheme.min_tier]?.name}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {activeSheetTheme.custom_description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Pratinjau Warna:
                </span>
                {activeSheetTheme.colors.map((c) => (
                  <span
                    key={c.id}
                    title={c.name}
                    className={`w-4 h-4 rounded-full border border-slate-200 ${c.swatch}`}
                  />
                ))}
              </div>

              {editingId === activeSheetTheme.id ? (
                <form onSubmit={handleSaveEditor} className="space-y-3.5 pt-2 border-t border-slate-100">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Minimum Tier Jualan
                    </label>
                    <select
                      value={draft.min_tier}
                      onChange={(e) => setDraft({ ...draft, min_tier: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:border-slate-900"
                    >
                      {TIER_ORDER.map((tId) => (
                        <option key={tId} value={tId}>
                          {TIER_CONFIG[tId].name} ({TIER_CONFIG[tId].durationLabel})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Deskripsi Tema
                    </label>
                    <textarea
                      rows={3}
                      value={draft.custom_description}
                      onChange={(e) => setDraft({ ...draft, custom_description: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed outline-none focus:border-slate-900 resize-none"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="py-3 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={savingId === activeSheetTheme.id}
                      className="py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                    >
                      {savingId === activeSheetTheme.id ? 'Menyimpan...' : 'Simpan'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <Link
                    href={`${activeSheetTheme.demoSlug}?color=${activeSheetTheme.colors[0]?.id || ''}&tier=exclusive`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 bg-[#0E0D0B] text-[#FAF6EE] rounded-xl text-xs font-bold uppercase tracking-wider text-center"
                  >
                    Lihat Demo Interaktif
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => openEditor(activeSheetTheme)}
                      className="py-3 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Atur Tier
                    </button>
                    <button
                      type="button"
                      disabled={savingId === activeSheetTheme.id}
                      onClick={() => handleToggleActive(activeSheetTheme)}
                      className={`py-3 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer disabled:opacity-50 ${
                        activeSheetTheme.is_active
                          ? 'bg-white text-red-600 border-red-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {activeSheetTheme.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
