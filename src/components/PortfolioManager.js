'use client';
import { useState, useMemo } from 'react';
import { updatePortfolioSettings } from '@/lib/actions';
import { getThemeById, getTierConfig } from '@/lib/tierConfig';

const CONSENT_TEXT = {
  none: { label: 'Privat', cls: 'text-slate-500' },
  card_only: { label: 'Izin Kartu & Ulasan', cls: 'text-blue-700' },
  with_link: { label: 'Izin Kartu + Link', cls: 'text-emerald-700' },
};

export default function PortfolioManager({ initialItems = [], missingColumns = false }) {
  const [items, setItems] = useState(
    initialItems.map((item) => ({
      ...item,
      portfolio_consent: item.portfolio_consent || 'none',
      show_in_portfolio: Boolean(item.show_in_portfolio),
      testimonial_text: item.testimonial_text || '',
      testimonial_rating: item.testimonial_rating ? String(item.testimonial_rating) : '',
    }))
  );
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    window.setTimeout(() => setToast((prev) => (prev?.msg === msg ? null : prev)), 3200);
  };

  const openEditor = (item) => {
    setEditingId(item.id);
    setDraft({
      id: item.id,
      portfolio_consent: item.portfolio_consent || 'none',
      show_in_portfolio: Boolean(item.show_in_portfolio),
      testimonial_text: item.testimonial_text || '',
      testimonial_rating: item.testimonial_rating ? String(item.testimonial_rating) : '',
    });
  };

  const closeEditor = () => {
    if (saving) return;
    setEditingId(null);
    setDraft(null);
  };

  const activeItem = useMemo(
    () => items.find((i) => i.id === editingId) || null,
    [items, editingId]
  );

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const nextShow = draft.portfolio_consent === 'none' ? false : Boolean(draft.show_in_portfolio);
      const res = await updatePortfolioSettings(draft.id, {
        portfolioConsent: draft.portfolio_consent,
        showInPortfolio: nextShow,
        testimonialText: draft.testimonial_text,
        testimonialRating: draft.testimonial_rating,
      });

      if (!res?.success) {
        notify(res?.error || 'Gagal menyimpan perubahan portofolio.', 'error');
        return;
      }

      setItems((prev) =>
        prev.map((row) =>
          row.id === draft.id
            ? {
                ...row,
                portfolio_consent: draft.portfolio_consent,
                show_in_portfolio: nextShow,
                testimonial_text: draft.testimonial_text,
                testimonial_rating: draft.testimonial_rating,
              }
            : row
        )
      );
      setEditingId(null);
      setDraft(null);
      notify('Kurasi portofolio tersimpan & landing page diperbarui.');
    } catch (err) {
      notify(err?.message || 'Terjadi kendala jaringan saat menyimpan.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const liveCount = items.filter((i) => i.show_in_portfolio && i.portfolio_consent !== 'none').length;
  const consentedCount = items.filter((i) => i.portfolio_consent !== 'none').length;

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === 'live' && !(item.show_in_portfolio && item.portfolio_consent !== 'none')) return false;
      if (filter === 'consented' && item.portfolio_consent === 'none') return false;
      if (!q) return true;
      const couple = [item.nama_wanita, item.nama_pria].filter(Boolean).join(' ').toLowerCase();
      return (
        couple.includes(q) ||
        String(item.slug || '').toLowerCase().includes(q) ||
        String(item.theme || '').toLowerCase().includes(q)
      );
    });
  }, [items, filter, search]);

  return (
    <main className="p-4 sm:p-6 md:p-10 max-w-5xl mx-auto">
      {toast && (
        <div
          className={`fixed top-5 right-5 z-[140] px-5 py-3.5 rounded-xl shadow-xl border text-xs font-semibold tracking-wide max-w-[calc(100vw-2.5rem)] ${
            toast.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {toast.msg}
        </div>
      )}

      <div className="mb-6 sm:mb-8">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9A7422] mb-1.5">
          Kurasi Publik &amp; Privasi Klien
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 text-balance">
          Portofolio &amp; Ulasan
        </h1>
        <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">
          Hanya menampilkan undangan klien aktif (halaman demo tidak dimasukkan). Tidak ada kartu yang tayang tanpa izin klien dan persetujuan Anda.
        </p>
      </div>

      {missingColumns && (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-2">
          <p className="font-semibold">Kolom portofolio belum ditambahkan ke Supabase.</p>
          <p className="text-xs leading-relaxed">
            Jalankan perintah SQL berikut sekali saja di Supabase SQL Editor agar fitur ini aktif penuh:
          </p>
          <pre className="p-3 rounded-xl bg-slate-900 text-amber-200 text-[11px] overflow-x-auto leading-relaxed">
{`ALTER TABLE invitations
  ADD COLUMN IF NOT EXISTS portfolio_consent TEXT DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS show_in_portfolio BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS testimonial_text TEXT,
  ADD COLUMN IF NOT EXISTS testimonial_rating INTEGER;`}
          </pre>
        </div>
      )}

      {/* Compact single-row stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5">
          <p className="text-xl sm:text-2xl font-serif font-semibold text-slate-900 tabular-nums">{items.length}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Klien Aktif</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5">
          <p className="text-xl sm:text-2xl font-serif font-semibold text-blue-700 tabular-nums">{consentedCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Ada Izin</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5">
          <p className="text-xl sm:text-2xl font-serif font-semibold text-emerald-700 tabular-nums">{liveCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Tayang</p>
        </div>
      </div>

      {/* Filter & search toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {[
            { id: 'all', label: `Semua (${items.length})` },
            { id: 'consented', label: `Diizinkan (${consentedCount})` },
            { id: 'live', label: `Tayang (${liveCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama pasangan atau slug..."
          className="w-full sm:w-64 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 outline-none focus:border-amber-400"
        />
      </div>

      {/* Compact single-list container */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="font-serif text-lg text-slate-700 mb-1">Belum ada undangan pada filter ini</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Saat undangan klien sudah terbit, data akan muncul di sini untuk Anda kurasi sebelum tampil di halaman utama.
            </p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const themeMeta = getThemeById(item.theme);
            const tierMeta = getTierConfig(item.tier);
            const coupleLabel = [item.nama_wanita, item.nama_pria].filter(Boolean).join(' & ') || 'Tanpa Nama';
            const consentMeta = CONSENT_TEXT[item.portfolio_consent] || CONSENT_TEXT.none;
            const isLive = item.show_in_portfolio && item.portfolio_consent !== 'none';

            return (
              <div
                key={item.id}
                className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.foto_sampul ? (
                    <img
                      src={item.foto_sampul}
                      alt={coupleLabel}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-slate-900 text-amber-300 flex items-center justify-center font-serif italic text-sm shrink-0">
                      {coupleLabel.slice(0, 1)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="font-serif text-[15px] sm:text-base font-semibold text-slate-900 truncate">
                      {coupleLabel}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                      {themeMeta.name} · {tierMeta.name} · <span className={`font-medium ${consentMeta.cls}`}>{consentMeta.label}</span>
                      {isLive && <span className="font-semibold text-emerald-700"> · Tayang</span>}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openEditor(item)}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-900 hover:text-[#F2D58A] hover:border-slate-900 text-xs font-semibold text-slate-700 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                >
                  Atur
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Responsive bottom-sheet / centered editor modal */}
      {activeItem && draft && (
        <div
          className="fixed inset-0 z-[130] bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={closeEditor}
        >
          <div
            className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 p-5 sm:p-6 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="min-w-0">
                <p className="font-serif text-xl font-semibold text-slate-900 truncate">
                  {[activeItem.nama_wanita, activeItem.nama_pria].filter(Boolean).join(' & ') || 'Tanpa Nama'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">
                  {getThemeById(activeItem.theme).name} · {getTierConfig(activeItem.tier).name} · /{activeItem.slug}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                aria-label="Tutup panel"
                className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1.5">
                  Status Izin Klien
                </label>
                <select
                  value={draft.portfolio_consent}
                  onChange={(e) => {
                    const next = e.target.value;
                    setDraft((prev) => ({
                      ...prev,
                      portfolio_consent: next,
                      show_in_portfolio: next === 'none' ? false : prev.show_in_portfolio,
                    }));
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:border-amber-400"
                >
                  <option value="none">Belum Diizinkan (Privat)</option>
                  <option value="card_only">Kartu &amp; Ulasan Saja (Tanpa Link)</option>
                  <option value="with_link">Kartu, Ulasan &amp; Link Undangan</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1.5">
                  Rating Bintang
                </label>
                <select
                  value={draft.testimonial_rating}
                  onChange={(e) => setDraft((prev) => ({ ...prev, testimonial_rating: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:border-amber-400"
                >
                  <option value="">Tanpa bintang</option>
                  <option value="5">5 Bintang</option>
                  <option value="4">4 Bintang</option>
                  <option value="3">3 Bintang</option>
                  <option value="2">2 Bintang</option>
                  <option value="1">1 Bintang</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-semibold text-slate-600">
                    Ulasan Pasangan
                  </label>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {draft.testimonial_text.length}/280
                  </span>
                </div>
                <textarea
                  value={draft.testimonial_text}
                  onChange={(e) => setDraft((prev) => ({ ...prev, testimonial_text: e.target.value.slice(0, 280) }))}
                  rows={4}
                  placeholder="Bisa rapikan typo atau masukkan kutipan dari WA atas izin klien..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 leading-relaxed outline-none focus:border-amber-400"
                />
              </div>

              <label
                className={`flex items-start gap-2.5 pt-1 text-xs leading-relaxed ${
                  draft.portfolio_consent !== 'none'
                    ? 'text-slate-800 font-medium cursor-pointer'
                    : 'text-slate-400 cursor-not-allowed'
                }`}
              >
                <input
                  type="checkbox"
                  checked={draft.show_in_portfolio && draft.portfolio_consent !== 'none'}
                  disabled={draft.portfolio_consent === 'none'}
                  onChange={(e) => setDraft((prev) => ({ ...prev, show_in_portfolio: e.target.checked }))}
                  className="w-4 h-4 mt-0.5 accent-emerald-600 rounded shrink-0"
                />
                <span>
                  Tampilkan di halaman utama (&ldquo;Kisah Nyata, Momen yang Dikenang&rdquo;)
                </span>
              </label>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={closeEditor}
                disabled={saving}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-[#0E0D0B] text-[#F2D58A] hover:bg-[#231F19] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
