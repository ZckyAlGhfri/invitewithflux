'use client';
import { useState } from 'react';
import { updatePortfolioSettings } from '@/lib/actions';
import { getThemeById, getTierConfig } from '@/lib/tierConfig';

const CONSENT_LABELS = {
  none: { label: 'Belum Diizinkan (Privat)', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
  card_only: { label: 'Izin Kartu & Ulasan', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  with_link: { label: 'Izin Kartu + Link', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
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
  const [savingId, setSavingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [filter, setFilter] = useState('all');

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    window.setTimeout(() => setToast((prev) => (prev?.msg === msg ? null : prev)), 2800);
  };

  const patchItem = (id, patch) => {
    setItems((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const handleSave = async (item) => {
    setSavingId(item.id);
    const res = await updatePortfolioSettings(item.id, {
      portfolioConsent: item.portfolio_consent,
      showInPortfolio: item.show_in_portfolio,
      testimonialText: item.testimonial_text,
      testimonialRating: item.testimonial_rating,
    });
    setSavingId(null);

    if (!res?.success) {
      notify(res?.error || 'Gagal menyimpan perubahan.', 'error');
      return;
    }

    if (item.portfolio_consent === 'none' && item.show_in_portfolio) {
      patchItem(item.id, { show_in_portfolio: false });
    }
    notify('Pengaturan portofolio tersimpan & landing page diperbarui.');
  };

  const filteredItems = items.filter((item) => {
    if (filter === 'live') return item.show_in_portfolio && item.portfolio_consent !== 'none';
    if (filter === 'consented') return item.portfolio_consent !== 'none';
    return true;
  });

  const liveCount = items.filter((i) => i.show_in_portfolio && i.portfolio_consent !== 'none').length;
  const consentedCount = items.filter((i) => i.portfolio_consent !== 'none').length;

  return (
    <main className="p-4 sm:p-6 md:p-10 max-w-6xl mx-auto">
      {toast && (
        <div
          className={`fixed top-5 right-5 z-[120] px-5 py-3.5 rounded-2xl shadow-xl border text-xs font-bold tracking-wide ${
            toast.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {toast.msg}
        </div>
      )}

      <div className="mb-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A7422] mb-1.5">
          Kurasi Publik &amp; Privasi Klien
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900">
          Portofolio &amp; Ulasan
        </h1>
        <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">
          Tidak ada undangan atau ulasan yang tampil otomatis. Hanya item dengan izin klien dan status <strong>Tayang</strong> yang muncul di halaman depan.
        </p>
      </div>

      {missingColumns && (
        <div className="mb-8 p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-2">
          <p className="font-bold">Kolom portofolio belum ditambahkan ke Supabase.</p>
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

      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-2xl font-serif font-semibold text-slate-900 tabular-nums">{items.length}</p>
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
            Undangan Aktif
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-2xl font-serif font-semibold text-blue-700 tabular-nums">{consentedCount}</p>
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
            Ada Izin Klien
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-2xl font-serif font-semibold text-emerald-700 tabular-nums">{liveCount}</p>
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
            Tayang di Landing
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'all', label: `Semua (${items.length})` },
          { id: 'consented', label: `Diizinkan (${consentedCount})` },
          { id: 'live', label: `Tayang (${liveCount})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer tabular-nums ${
              filter === tab.id
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 border-dashed p-12 text-center">
          <p className="font-serif text-xl text-slate-700 mb-2">Belum ada data pada filter ini</p>
          <p className="text-xs text-slate-500">
            Saat undangan klien sudah terbit dan diberi izin, Anda dapat mengurasi dan menayangkannya dari halaman ini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const themeMeta = getThemeById(item.theme);
            const tierMeta = getTierConfig(item.tier);
            const coupleLabel = [item.nama_wanita, item.nama_pria].filter(Boolean).join(' & ') || 'Tanpa Nama';
            const consentMeta = CONSENT_LABELS[item.portfolio_consent] || CONSENT_LABELS.none;
            const canPublish = item.portfolio_consent !== 'none';

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.foto_sampul ? (
                      <img
                        src={item.foto_sampul}
                        alt={coupleLabel}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-slate-900 text-amber-300 flex items-center justify-center font-serif italic text-sm shrink-0">
                        {coupleLabel.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-serif text-lg font-semibold text-slate-900 truncate">{coupleLabel}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {themeMeta.name} · {tierMeta.name} · /{item.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${consentMeta.cls}`}>
                      {consentMeta.label}
                    </span>
                    {item.show_in_portfolio && canPublish && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                        Tayang
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5 space-y-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                        Status Izin Klien
                      </label>
                      <select
                        value={item.portfolio_consent}
                        onChange={(e) => {
                          const next = e.target.value;
                          patchItem(item.id, {
                            portfolio_consent: next,
                            show_in_portfolio: next === 'none' ? false : item.show_in_portfolio,
                          });
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:border-amber-400"
                      >
                        <option value="none">Belum Diizinkan (Privat)</option>
                        <option value="card_only">Kartu &amp; Ulasan Saja (Tanpa Link)</option>
                        <option value="with_link">Kartu, Ulasan &amp; Link Undangan</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                        Rating Bintang
                      </label>
                      <select
                        value={item.testimonial_rating}
                        onChange={(e) => patchItem(item.id, { testimonial_rating: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:border-amber-400"
                      >
                        <option value="">Tanpa bintang</option>
                        <option value="5">5 Bintang</option>
                        <option value="4">4 Bintang</option>
                        <option value="3">3 Bintang</option>
                        <option value="2">2 Bintang</option>
                        <option value="1">1 Bintang</option>
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-7 flex flex-col">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Ulasan Pasangan (Bisa rapikan typo / masukkan dari chat WA atas izin klien)
                    </label>
                    <textarea
                      value={item.testimonial_text}
                      onChange={(e) => patchItem(item.id, { testimonial_text: e.target.value.slice(0, 280) })}
                      rows="3"
                      placeholder="Kosongkan jika hanya menampilkan kartu portofolio tanpa kutipan ulasan..."
                      className="w-full flex-1 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <label className={`inline-flex items-center gap-2.5 text-xs font-semibold ${canPublish ? 'text-slate-800 cursor-pointer' : 'text-slate-400 cursor-not-allowed'}`}>
                    <input
                      type="checkbox"
                      checked={item.show_in_portfolio && canPublish}
                      disabled={!canPublish}
                      onChange={(e) => patchItem(item.id, { show_in_portfolio: e.target.checked })}
                      className="w-4 h-4 accent-emerald-600 rounded"
                    />
                    <span>Tampilkan di Landing Page (&ldquo;Kisah Nyata, Momen yang Dikenang&rdquo;)</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleSave(item)}
                    disabled={savingId === item.id}
                    className="px-5 py-2.5 rounded-xl bg-[#0E0D0B] text-[#F2D58A] hover:bg-[#231F19] text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {savingId === item.id ? 'Menyimpan...' : 'Simpan Kurasi'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
