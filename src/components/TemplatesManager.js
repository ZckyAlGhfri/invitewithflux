'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { THEME_CATALOG, TIER_CONFIG, TIER_ORDER } from '@/lib/tierConfig';
import { updateTemplateSetting, ensureDemoInvitation } from '@/lib/actions';

export default function TemplatesManager({ initialSettings = [], demoMap = {} }) {
  const router = useRouter();
  const [openingDemoId, setOpeningDemoId] = useState(null);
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

  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ min_tier: 'basic', custom_description: '', is_active: true });
  const [savingId, setSavingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const tierStyles = {
    basic: 'bg-slate-100 text-slate-700 border-slate-200',
    premium: 'bg-blue-50 text-blue-700 border-blue-200',
    exclusive: 'bg-amber-50 text-amber-800 border-amber-200',
  };

  const mergedTemplates = THEME_CATALOG.map((tpl) => {
    const cfg = settingsMap[tpl.id] || {
      min_tier: tpl.minTier,
      is_active: true,
      custom_description: tpl.desc,
    };
    return { ...tpl, ...cfg };
  });

  const activeCount = mergedTemplates.filter((t) => t.is_active).length;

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
        text: `Pengaturan tema ${editedName} berhasil disimpan.`,
      });
      setEditingId(null);
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan pengaturan tema.' });
    } finally {
      setSavingId(null);
    }
  };

  const handleEditDemoContent = async (tpl) => {
    setFeedback(null);
    const existing = demoMap[tpl.id];
    if (existing?.id) {
      router.push(`/dashboard/edit/${existing.id}`);
      return;
    }
    setOpeningDemoId(tpl.id);
    try {
      const demoId = await ensureDemoInvitation(tpl.id);
      router.push(`/dashboard/edit/${demoId}`);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal membuka editor konten demo.' });
      setOpeningDemoId(null);
    }
  };

  return (
    <main className="p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/dashboard"
                className="p-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-600 transition-colors"
                aria-label="Kembali ke Dashboard"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </Link>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Galeri Template</h1>
            </div>
            <p className="text-slate-500 text-sm ml-11">
              Kelola ketersediaan tema, batas tier minimum, deskripsi katalog, serta konten halaman demo secara terpisah dari data klien.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-5 py-3 shadow-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tema Aktif</p>
              <p className="text-lg font-bold text-slate-900 tabular-nums">
                {activeCount} <span className="text-xs font-normal text-slate-500">/ {mergedTemplates.length} Tema</span>
              </p>
            </div>
          </div>
        </div>

        {/* INLINE FEEDBACK */}
        {feedback && (
          <div
            className={`mb-6 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between ${
              feedback.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-bold uppercase tracking-wider opacity-70 hover:opacity-100 ml-4"
            >
              Tutup
            </button>
          </div>
        )}

        {/* GRID TEMPLATE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {mergedTemplates.map((tpl) => {
            const tierLabel = TIER_CONFIG[tpl.min_tier]?.name || tpl.min_tier;
            const isSaving = savingId === tpl.id;
            const isEditing = editingId === tpl.id;

            return (
              <div
                key={tpl.id}
                className={`bg-white rounded-3xl border shadow-sm overflow-hidden flex flex-col transition-all duration-300 ${
                  tpl.is_active ? 'border-slate-200 hover:shadow-lg hover:border-slate-300' : 'border-slate-200 opacity-80'
                }`}
              >
                {/* PREVIEW */}
                <div className="aspect-[4/3] w-full relative overflow-hidden bg-slate-100">
                  <img
                    src={tpl.preview}
                    alt={tpl.name}
                    className={`w-full h-full object-cover transition-transform duration-700 hover:scale-105 ${
                      !tpl.is_active ? 'grayscale' : ''
                    }`}
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm border ${
                        tpl.is_active
                          ? 'bg-emerald-600 text-white border-emerald-500'
                          : 'bg-slate-800 text-slate-200 border-slate-700'
                      }`}
                    >
                      {tpl.is_active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm border ${
                        tierStyles[tpl.min_tier] || tierStyles.basic
                      }`}
                    >
                      Min: {tierLabel}
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="text-xl font-bold text-slate-900">{tpl.name}</h2>
                    <span className="text-[11px] font-mono text-slate-400 uppercase">{tpl.id}</span>
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleSaveEditor} className="space-y-4 mt-2 flex-1 flex flex-col">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Minimum Tier
                        </label>
                        <select
                          value={draft.min_tier}
                          onChange={(e) => setDraft({ ...draft, min_tier: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:border-slate-900"
                        >
                          {TIER_ORDER.map((tId) => (
                            <option key={tId} value={tId}>
                              {TIER_CONFIG[tId].name} ({TIER_CONFIG[tId].durationLabel})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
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

                      <div className="grid grid-cols-2 gap-2.5 pt-2 mt-auto">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="py-2.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          disabled={isSaving}
                          className="py-2.5 bg-slate-900 text-white hover:bg-amber-600 disabled:opacity-50 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                        >
                          {isSaving ? 'Menyimpan...' : 'Simpan'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <p className="text-xs text-slate-500 leading-relaxed mb-5 flex-1">
                        {tpl.custom_description}
                      </p>

                      {/* COLOR SWATCHES */}
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                          Warna:
                        </span>
                        {tpl.colors.map((c) => (
                          <span
                            key={c.id}
                            title={c.name}
                            className={`w-4 h-4 rounded-full border border-slate-200 ${c.swatch}`}
                          />
                        ))}
                      </div>

                      {/* FEATURES */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {tpl.features.map((feat) => (
                          <span
                            key={feat}
                            className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-semibold rounded-lg"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>

                      {/* ACTIONS */}
                      <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            href={`${tpl.demoSlug}?color=${tpl.colors[0]?.id || ''}&tier=exclusive`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2.5 px-2 bg-[#0E0D0B] text-[#FAF6EE] hover:bg-[#B5892E] rounded-xl text-[10px] font-bold uppercase tracking-wider text-center transition-colors whitespace-nowrap"
                          >
                            Lihat Demo
                          </Link>
                          <button
                            type="button"
                            disabled={openingDemoId === tpl.id}
                            onClick={() => handleEditDemoContent(tpl)}
                            className="py-2.5 px-2 bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap disabled:opacity-50"
                          >
                            {openingDemoId === tpl.id ? 'Membuka...' : 'Edit Konten'}
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => openEditor(tpl)}
                            className="py-2 px-2 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                          >
                            Atur Tier
                          </button>
                          <button
                            type="button"
                            disabled={isSaving}
                            onClick={() => handleToggleActive(tpl)}
                            className={`py-2 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-colors whitespace-nowrap disabled:opacity-50 ${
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
          })}
        </div>
      </div>
    </main>
  );
}
