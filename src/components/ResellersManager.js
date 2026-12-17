'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createReseller, toggleResellerStatus } from '@/lib/actions';
import { formatRupiah } from '@/lib/tierConfig';

export default function ResellersManager({ initialResellers = [] }) {
  const router = useRouter();
  const [resellers, setResellers] = useState(initialResellers);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [formState, setFormState] = useState({
    name: '',
    code: '',
    commission_rate: '25000',
    whatsapp: '',
  });

  const activeCount = resellers.filter((r) => r.status === 'Active').length;
  const totalSales = resellers.reduce((sum, r) => sum + (Number(r.sales) || 0), 0);
  const totalPending = resellers.reduce((sum, r) => sum + (Number(r.pending_sales) || 0), 0);
  const totalCommission = resellers.reduce((sum, r) => sum + (Number(r.total_commission) || 0), 0);

  const filteredResellers = resellers.filter((mitra) => {
    const matchesStatus = statusFilter === 'all' || mitra.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      mitra.name?.toLowerCase().includes(q) ||
      mitra.code?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleCopyCode = async (id, code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setFeedback({ type: 'error', text: `Salin kode manual: ${code}` });
    }
  };

  const handleToggleStatus = async (mitra) => {
    setTogglingId(mitra.id);
    setFeedback(null);
    try {
      const nextStatus = await toggleResellerStatus(mitra.id, mitra.status);
      setResellers((prev) =>
        prev.map((item) => (item.id === mitra.id ? { ...item, status: nextStatus } : item))
      );
      setFeedback({
        type: 'success',
        text: `Status mitra ${mitra.name} diubah menjadi ${nextStatus}.`,
      });
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal mengubah status mitra.' });
    } finally {
      setTogglingId(null);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.set('name', formState.name);
      fd.set('code', formState.code.toUpperCase());
      fd.set('commission_rate', formState.commission_rate || '25000');
      fd.set('whatsapp', formState.whatsapp);
      await createReseller(fd);

      const newMitra = {
        id: `temp-${Date.now()}`,
        name: formState.name.trim(),
        code: formState.code.trim().toUpperCase(),
        commission_rate: Number(formState.commission_rate) || 25000,
        whatsapp: formState.whatsapp.trim(),
        status: 'Active',
        sales: 0,
        pending_sales: 0,
        total_commission: 0,
        created_at: new Date().toISOString(),
      };
      setResellers((prev) => [newMitra, ...prev]);
      setFormState({ name: '', code: '', commission_rate: '25000', whatsapp: '' });
      setShowModal(false);
      setFeedback({ type: 'success', text: `Mitra ${newMitra.name} (${newMitra.code}) berhasil ditambahkan.` });
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menambah mitra.' });
    } finally {
      setCreating(false);
    }
  };

  const formatWaHref = (wa) => {
    if (!wa) return null;
    let digits = String(wa).replace(/\D/g, '');
    if (digits.startsWith('0')) digits = '62' + digits.slice(1);
    return `https://wa.me/${digits}`;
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
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Reseller &amp; Afiliasi</h1>
            </div>
            <p className="text-slate-500 text-sm ml-11">
              Pantau performa kode referral mitra penjualan yang terhubung langsung dengan pesanan klien.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-amber-600 transition-colors shadow-lg active:scale-95 flex items-center gap-2 whitespace-nowrap"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5.5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            Rekrut Mitra Baru
          </button>
        </div>

        {/* FEEDBACK */}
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

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              Total Penjualan Mitra
            </p>
            <p className="text-4xl font-bold tracking-tight tabular-nums">
              {totalSales}{' '}
              <span className="text-sm font-medium text-slate-300">Undangan Aktif</span>
            </p>
            <p className="text-xs text-amber-300 mt-3 tabular-nums">
              {totalPending > 0 ? `${totalPending} pesanan menunggu aktivasi` : 'Semua referral terkonfirmasi'}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              Total Estimasi Komisi
            </p>
            <p className="text-3xl font-bold text-emerald-700 tracking-tight tabular-nums">
              {formatRupiah(totalCommission)}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Dihitung otomatis dari pesanan berstatus onboarding/aktif
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              Mitra Aktif
            </p>
            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                {activeCount}
              </p>
              <span className="text-xs text-slate-500 tabular-nums">
                dari {resellers.length} mitra terdaftar
              </span>
            </div>
          </div>
        </div>

        {/* TABLE CARD */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
            <div className="flex items-center gap-2">
              {['all', 'Active', 'Inactive'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                    statusFilter === st
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {st === 'all' ? 'Semua' : st === 'Active' ? 'Aktif' : 'Nonaktif'}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <svg
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama mitra atau kode..."
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-slate-900"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <th className="p-5 pl-6">Profil Mitra</th>
                  <th className="p-5">Kode Referral</th>
                  <th className="p-5 text-center">Penjualan</th>
                  <th className="p-5 text-right">Komisi / Order</th>
                  <th className="p-5 text-right">Total Komisi</th>
                  <th className="p-5 pr-6 text-right">Status &amp; Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredResellers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-sm text-slate-400">
                      Belum ada data mitra yang sesuai filter.
                    </td>
                  </tr>
                ) : (
                  filteredResellers.map((mitra) => {
                    const waHref = formatWaHref(mitra.whatsapp);
                    const isActive = mitra.status === 'Active';
                    const isToggling = togglingId === mitra.id;

                    return (
                      <tr key={mitra.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-5 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0">
                              {mitra.name?.charAt(0)?.toUpperCase() || 'M'}
                            </div>
                            <div>
                              <p className="font-bold text-sm text-slate-900">{mitra.name}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span
                                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                    isActive
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {isActive ? 'Aktif' : 'Nonaktif'}
                                </span>
                                {waHref && (
                                  <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] text-slate-500 hover:text-emerald-700 underline"
                                  >
                                    {mitra.whatsapp}
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="p-5">
                          <button
                            type="button"
                            onClick={() => handleCopyCode(mitra.id, mitra.code)}
                            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors text-xs font-mono font-bold text-slate-800 tracking-wider"
                          >
                            <span>{mitra.code}</span>
                            <span className="text-[10px] font-sans font-semibold text-slate-500">
                              {copiedId === mitra.id ? 'Disalin' : 'Salin'}
                            </span>
                          </button>
                        </td>

                        <td className="p-5 text-center">
                          <span className="text-lg font-bold text-slate-900 tabular-nums">
                            {mitra.sales || 0}
                          </span>
                          {mitra.pending_sales > 0 && (
                            <p className="text-[11px] text-amber-600 font-medium tabular-nums">
                              +{mitra.pending_sales} pending
                            </p>
                          )}
                        </td>

                        <td className="p-5 text-right text-xs font-semibold text-slate-600 tabular-nums">
                          {formatRupiah(mitra.commission_rate || 20000)}
                        </td>

                        <td className="p-5 text-right">
                          <span className="text-sm font-bold text-emerald-700 tabular-nums">
                            {formatRupiah(mitra.total_commission || 0)}
                          </span>
                        </td>

                        <td className="p-5 pr-6 text-right">
                          <button
                            type="button"
                            disabled={isToggling}
                            onClick={() => handleToggleStatus(mitra)}
                            className={`px-3.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest border transition-colors whitespace-nowrap disabled:opacity-50 ${
                              isActive
                                ? 'bg-white border-red-200 text-red-600 hover:bg-red-50'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            {isToggling ? '...' : isActive ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL REKRUT MITRA */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Rekrut Mitra Baru</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Kode referral dapat langsung dimasukkan klien di formulir order.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg"
                aria-label="Tutup modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Nama Mitra / Wedding Organizer
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Contoh: WO Harmoni"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Kode Kupon / Referral
                </label>
                <input
                  type="text"
                  required
                  value={formState.code}
                  onChange={(e) =>
                    setFormState({ ...formState, code: e.target.value.toUpperCase().replace(/\s+/g, '') })
                  }
                  placeholder="Contoh: HARMONI10"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono uppercase outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Komisi / Order (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    required
                    value={formState.commission_rate}
                    onChange={(e) => setFormState({ ...formState, commission_rate: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm tabular-nums outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    No. WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formState.whatsapp}
                    onChange={(e) => setFormState({ ...formState, whatsapp: e.target.value })}
                    placeholder="08123456789"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2.5 bg-slate-900 text-white hover:bg-amber-600 disabled:opacity-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                >
                  {creating ? 'Menyimpan...' : 'Simpan Mitra'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
