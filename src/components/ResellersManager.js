'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  createReseller,
  updateReseller,
  deleteReseller,
  toggleResellerStatus,
} from '@/lib/actions';
import { formatRupiah, TIER_CONFIG } from '@/lib/tierConfig';

const OUTREACH_SCRIPTS = [
  {
    id: 'formal',
    label: 'Formal (WO / MUA)',
    text: `Halo Kak [Nama WO/MUA],\n\nPerkenalkan saya dari InviteWithFlux (layanan undangan pernikahan digital dengan 16 tema pilihan, Mode Tanpa Foto, RSVP & ekspor PDF resmi, serta Magic Edit 24 jam).\n\nKami membuka program kemitraan khusus untuk vendor pernikahan:\n• Klien Kakak cukup menyebutkan kode referral khusus saat pesan.\n• Komisi flat *Rp25.000–Rp35.000 per undangan lunas* (tanpa batas jumlah).\n• Rekap dan pencairan komisi rapi setiap akhir minggu/bulan.\n\nKalau Kakak berkenan, saya bisa buatkan kode khusus dan kirimkan link katalog demo supaya mudah ditunjukkan ke calon pengantin. Terima kasih banyak sebelumnya.`,
  },
  {
    id: 'casual',
    label: 'Santai (Teman / Relasi)',
    text: `Halo Kak [Nama],\n\nMau info nih, sekarang aku lagi buka kerja sama referral untuk undangan pernikahan digital *InviteWithFlux*. Kalau ada klien WO/MUA Kakak yang lagi butuh undangan digital, tinggal arahkan ke aku pakai kode khusus atas nama Kakak.\n\nSetiap 1 undangan yang deal & lunas, ada komisi *Rp25.000–Rp35.000* langsung masuk ke rekening Kakak. Klien juga dapat pelayanan penuh + demo 16 tema.\n\nBoleh aku bikinin kode referralnya buat jaga-jaga kalau ada klien tanya?`,
  },
];

const STATUS_BADGE = {
  pending_order: { label: 'Menunggu', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  onboarding: { label: 'Isi Form', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  published: { label: 'Aktif', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
};

function formatWaNumber(wa) {
  if (!wa) return '';
  let digits = String(wa).replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  return digits;
}

export default function ResellersManager({ initialResellers = [] }) {
  const router = useRouter();
  const [resellers, setResellers] = useState(initialResellers);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedKey, setCopiedKey] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Create / Edit Modal
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingMitra, setEditingMitra] = useState(null);
  const [savingForm, setSavingForm] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    code: '',
    commission_rate: '25000',
    whatsapp: '',
  });

  // Partner Detail Bottom Sheet / Modal
  const [selectedId, setSelectedId] = useState(null);

  // Built-in Partnership Playbook
  const [showGuide, setShowGuide] = useState(false);
  const [guideTab, setGuideTab] = useState('model');

  const selectedMitra = selectedId
    ? resellers.find((r) => String(r.id) === String(selectedId)) || null
    : null;

  useEffect(() => {
    if (!selectedId && !showFormModal) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedId(null);
        setShowFormModal(false);
        setConfirmDeleteId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedId, showFormModal]);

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

  const handleCopy = async (key, text, successLabel = 'Tersalin') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (successLabel) {
        setFeedback({ type: 'success', text: successLabel });
      }
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      setFeedback({ type: 'error', text: `Salin manual: ${text}` });
    }
  };

  const openCreateModal = () => {
    setEditingMitra(null);
    setFormState({ name: '', code: '', commission_rate: '25000', whatsapp: '' });
    setShowFormModal(true);
    setFeedback(null);
  };

  const openEditModal = (mitra) => {
    setEditingMitra(mitra);
    setFormState({
      name: mitra.name || '',
      code: mitra.code || '',
      commission_rate: String(mitra.commission_rate ?? 25000),
      whatsapp: mitra.whatsapp || '',
    });
    setSelectedId(null);
    setConfirmDeleteId(null);
    setShowFormModal(true);
    setFeedback(null);
  };

  const handleSaveForm = async (e) => {
    e.preventDefault();
    setSavingForm(true);
    setFeedback(null);
    try {
      const cleanCode = formState.code.trim().toUpperCase().replace(/\s+/g, '');
      const fd = new FormData();
      fd.set('name', formState.name.trim());
      fd.set('code', cleanCode);
      fd.set('commission_rate', formState.commission_rate || '25000');
      fd.set('whatsapp', formState.whatsapp.trim());

      if (editingMitra) {
        const updated = await updateReseller(editingMitra.id, fd);
        setResellers((prev) =>
          prev.map((item) => {
            if (String(item.id) !== String(editingMitra.id)) return item;
            const nextRate = Number(updated?.commission_rate ?? formState.commission_rate) || 0;
            return {
              ...item,
              name: updated?.name || formState.name.trim(),
              code: updated?.code || cleanCode,
              commission_rate: nextRate,
              whatsapp: updated?.whatsapp ?? formState.whatsapp.trim(),
              total_commission: (Number(item.sales) || 0) * nextRate,
            };
          })
        );
        setFeedback({
          type: 'success',
          text: `Data mitra ${formState.name.trim()} berhasil diperbarui.`,
        });
      } else {
        const created = await createReseller(fd);
        const newMitra = {
          id: created?.id || `temp-${Date.now()}`,
          name: created?.name || formState.name.trim(),
          code: created?.code || cleanCode,
          commission_rate: Number(created?.commission_rate ?? formState.commission_rate) || 0,
          whatsapp: created?.whatsapp ?? formState.whatsapp.trim(),
          status: 'Active',
          sales: 0,
          pending_sales: 0,
          total_commission: 0,
          referrals: [],
          created_at: created?.created_at || new Date().toISOString(),
        };
        setResellers((prev) => [newMitra, ...prev]);
        setFeedback({
          type: 'success',
          text: `Mitra ${newMitra.name} (${newMitra.code}) berhasil ditambahkan.`,
        });
      }

      setShowFormModal(false);
      setEditingMitra(null);
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan data mitra.' });
    } finally {
      setSavingForm(false);
    }
  };

  const handleToggleStatus = async (mitra) => {
    setTogglingId(mitra.id);
    setFeedback(null);
    try {
      const nextStatus = await toggleResellerStatus(mitra.id, mitra.status);
      setResellers((prev) =>
        prev.map((item) => (String(item.id) === String(mitra.id) ? { ...item, status: nextStatus } : item))
      );
      setFeedback({
        type: 'success',
        text: `Status mitra ${mitra.name} diubah menjadi ${nextStatus === 'Active' ? 'Aktif' : 'Nonaktif'}.`,
      });
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal mengubah status mitra.' });
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (mitra) => {
    setDeletingId(mitra.id);
    setFeedback(null);
    try {
      await deleteReseller(mitra.id);
      setResellers((prev) => prev.filter((item) => String(item.id) !== String(mitra.id)));
      setSelectedId(null);
      setConfirmDeleteId(null);
      setFeedback({
        type: 'success',
        text: `Mitra ${mitra.name} dihapus. Riwayat undangan klien tetap aman.`,
      });
      router.refresh();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menghapus mitra.' });
    } finally {
      setDeletingId(null);
    }
  };

  const buildRecapWaHref = (mitra) => {
    const waDigits = formatWaNumber(mitra.whatsapp);
    const lines = [
      `Halo Kak ${mitra.name},`,
      ``,
      `Berikut rekap sementara program referral *InviteWithFlux*:`,
      `• Kode Referral: *${mitra.code}*`,
      `• Total Klien Deal: *${mitra.sales || 0} undangan*`,
      `• Komisi / Order: *${formatRupiah(mitra.commission_rate || 0)}*`,
      `• Estimasi Total Komisi: *${formatRupiah(mitra.total_commission || 0)}*`,
    ];
    if (Array.isArray(mitra.referrals) && mitra.referrals.length > 0) {
      lines.push(``, `Daftar klien:`);
      mitra.referrals.slice(0, 10).forEach((ref, idx) => {
        const tierName = TIER_CONFIG[ref.tier]?.name || ref.tier;
        lines.push(`${idx + 1}. ${ref.label} (${tierName})`);
      });
      if (mitra.referrals.length > 10) {
        lines.push(`...dan ${mitra.referrals.length - 10} klien lainnya.`);
      }
    }
    lines.push(``, `Terima kasih atas kerja samanya ya Kak.`);
    const msg = encodeURIComponent(lines.join('\n'));
    return waDigits ? `https://wa.me/${waDigits}?text=${msg}` : `https://wa.me/?text=${msg}`;
  };

  return (
    <main className="p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 sm:mb-8 gap-4">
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
                Reseller &amp; Mitra
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm sm:ml-11 leading-relaxed max-w-2xl">
              Catat mitra WO/MUA, pantau klien yang datang lewat kode referral saat deal WhatsApp, dan kirim rekap komisi rapi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              className={`flex-1 md:flex-initial px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl border transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 ${
                showGuide
                  ? 'bg-[#FAF4E6] text-[#6E5015] border-[#D4AF37]/60'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              <span>Panduan Mitra</span>
            </button>

            <button
              type="button"
              onClick={openCreateModal}
              className="flex-1 md:flex-initial px-5 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-[#B5892E] transition-colors shadow-sm active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5.5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              <span>Tambah Mitra</span>
            </button>
          </div>
        </div>

        {/* COLLAPSIBLE PANDUAN KEMITRAAN */}
        {showGuide && (
          <section className="mb-6 bg-[#FAF6EE] border border-[#D4AF37]/45 rounded-3xl p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-[#D4AF37]/25">
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#0E0D0B]">
                  Panduan Kerja Sama WO &amp; MUA (Dasar → Lanjut)
                </h2>
                <p className="text-xs text-[#6B572D] mt-0.5">
                  Ringkasan praktis sebelum mulai negosiasi dengan vendor pernikahan pertama Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="self-start sm:self-center text-[11px] font-bold uppercase tracking-wider text-[#6B572D] hover:text-[#0E0D0B] cursor-pointer"
              >
                Sembunyikan
              </button>
            </div>

            <div className="flex overflow-x-auto no-scrollbar gap-2 mb-4">
              {[
                { id: 'model', label: 'Model & Hitungan' },
                { id: 'rules', label: 'Wajib Dijaga & Dihindari' },
                { id: 'scripts', label: 'Contoh Pesan WA' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setGuideTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    guideTab === t.id
                      ? 'bg-[#0E0D0B] text-[#FAF6EE]'
                      : 'bg-white border border-[#D4AF37]/30 text-[#5A4414] hover:bg-white/80'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {guideTab === 'model' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-700">
                <div className="bg-white rounded-2xl border border-[#E5D7B7] p-4 space-y-2">
                  <p className="font-bold text-[#0E0D0B] text-sm">1. Model Komisi Flat (Paling Aman untuk Awal)</p>
                  <p>
                    Harga jual ke klien tetap normal. Setiap ada klien yang deal dan lunas membawa kode referral mitra, mitra mendapat nominal tetap.
                  </p>
                  <ul className="space-y-1 text-slate-600 list-disc pl-4">
                    <li><strong>Basic:</strong> Rp15.000 – Rp20.000 / order</li>
                    <li><strong>Premium:</strong> Rp25.000 – Rp35.000 / order</li>
                    <li><strong>Exclusive:</strong> Rp35.000 – Rp50.000 / order</li>
                  </ul>
                  <p className="text-[11px] text-[#7A5D1F] pt-1">
                    Mulai dari 1 angka rata dulu (misal Rp25.000) agar mudah dijelaskan ke WO/MUA.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#E5D7B7] p-4 space-y-2">
                  <p className="font-bold text-[#0E0D0B] text-sm">2. Model Bundling WO (Level Lanjutan)</p>
                  <p>
                    Cocok jika WO menjual paket pernikahan all-in dan ingin memasukkan undangan digital sebagai bonus ke kliennya.
                  </p>
                  <ul className="space-y-1 text-slate-600 list-disc pl-4">
                    <li>Beri harga khusus reseller (misal potongan 15–20%) khusus untuk pembelian rutin.</li>
                    <li>Pastikan tetap pakai alur deal &amp; lunas dulu sebelum link onboarding dibuat.</li>
                    <li>Syarat minimal 2–3 klien per bulan baru dapat harga bundling tetap.</li>
                  </ul>
                </div>
              </div>
            )}

            {guideTab === 'rules' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-700">
                <div className="bg-white rounded-2xl border border-emerald-200 p-4 space-y-2">
                  <p className="font-bold text-emerald-800 text-sm">Wajib Diperhatikan</p>
                  <ul className="space-y-1.5 list-disc pl-4 text-slate-700">
                    <li><strong>Komisi cair hanya setelah klien lunas</strong> dan link onboarding sudah dibuat di Dashboard.</li>
                    <li><strong>Selalu pilih Kode Referral</strong> saat klik <em>Buat Link Klien</em> di Dashboard (bisa juga diedit belakangan di halaman Edit Klien).</li>
                    <li><strong>Jadwal rekap jelas</strong> — misal setiap tanggal 1 &amp; 15 atau setiap Jumat sore lewat tombol <em>Kirim Rekap WA</em>.</li>
                    <li><strong>Beri materi siap pakai</strong> — cukup 1 link katalog demo + pesan singkat agar WO tidak repot menjelaskan.</li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl border border-red-200 p-4 space-y-2">
                  <p className="font-bold text-red-700 text-sm">Sebaiknya Dihindari</p>
                  <ul className="space-y-1.5 list-disc pl-4 text-slate-700">
                    <li><strong>Jangan potong margin terlalu besar</strong> di awal; sisakan ruang untuk biaya operasional &amp; waktu pengerjaan Anda.</li>
                    <li><strong>Jangan menjanjikan diskon liar</strong> ke klien akhir lewat mitra, karena bisa merusak harga resmi di website.</li>
                    <li><strong>Jangan pakai syarat yang rumit</strong> (banyak level komisi); WO/MUA lebih suka sistem 1 kalimat yang transparan.</li>
                    <li><strong>Jangan menunda rekap</strong> — kepercayaan mitra dibangun dari ketepatan waktu bayar komisi pertama.</li>
                  </ul>
                </div>
              </div>
            )}

            {guideTab === 'scripts' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {OUTREACH_SCRIPTS.map((script) => (
                  <div key={script.id} className="bg-white rounded-2xl border border-[#E5D7B7] p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0E0D0B]">
                        {script.label}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `script-${script.id}`,
                            script.text,
                            `Template "${script.label}" berhasil disalin.`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#0E0D0B] text-[#FAF6EE] hover:bg-[#B5892E] text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === `script-${script.id}` ? 'Disalin' : 'Salin Pesan'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {script.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* FEEDBACK */}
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

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-6">
          <div className="bg-slate-900 p-5 sm:p-6 rounded-3xl text-white shadow-sm">
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
              Total Klien dari Mitra
            </p>
            <p className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
              {totalSales}{' '}
              <span className="text-xs sm:text-sm font-medium text-slate-300">Undangan</span>
            </p>
            <p className="text-xs text-amber-300 mt-2 tabular-nums">
              {totalPending > 0 ? `${totalPending} menunggu aktivasi` : 'Tidak termasuk undangan demo'}
            </p>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
              Total Estimasi Komisi
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-emerald-700 tracking-tight tabular-nums">
              {formatRupiah(totalCommission)}
            </p>
            <p className="text-xs text-slate-500 mt-1.5">
              Otomatis dari klien berstatus onboarding / aktif
            </p>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
              Mitra Aktif
            </p>
            <div className="flex items-baseline gap-2.5">
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                {activeCount}
              </p>
              <span className="text-xs text-slate-500 tabular-nums">
                dari {resellers.length} terdaftar
              </span>
            </div>
          </div>
        </div>

        {/* FILTER BAR + LIST */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-slate-50/50">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {['all', 'Active', 'Inactive'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

          {/* MOBILE COMPACT LIST (< md) */}
          <div className="md:hidden divide-y divide-slate-100">
            {filteredResellers.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-400">
                Belum ada data mitra yang sesuai filter.
              </div>
            ) : (
              filteredResellers.map((mitra) => {
                const isActive = mitra.status === 'Active';
                return (
                  <div key={mitra.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0">
                        {mitra.name?.charAt(0)?.toUpperCase() || 'M'}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm text-slate-900 truncate">{mitra.name}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                          <span className="font-mono font-semibold text-slate-700">{mitra.code}</span>
                          <span className="text-slate-300">·</span>
                          <span className={isActive ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                            {isActive ? 'Aktif' : 'Nonaktif'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                          {mitra.sales || 0} deal ·{' '}
                          <strong className="text-emerald-700">
                            {formatRupiah(mitra.total_commission || 0)}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(mitra.id);
                        setConfirmDeleteId(null);
                      }}
                      className="px-3 py-2 rounded-lg bg-slate-900 text-white text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Kelola
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* DESKTOP TABLE (>= md) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <th className="p-5 pl-6">Profil Mitra</th>
                  <th className="p-5">Kode Referral</th>
                  <th className="p-5 text-center">Deal</th>
                  <th className="p-5 text-right">Komisi / Order</th>
                  <th className="p-5 text-right">Total Komisi</th>
                  <th className="p-5 pr-6 text-right">Aksi</th>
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
                    const waDigits = formatWaNumber(mitra.whatsapp);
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
                                {waDigits && (
                                  <a
                                    href={`https://wa.me/${waDigits}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] text-slate-500 hover:text-emerald-700 underline tabular-nums"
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
                            onClick={() => handleCopy(mitra.id, mitra.code, `Kode ${mitra.code} disalin.`)}
                            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors text-xs font-mono font-bold text-slate-800 tracking-wider cursor-pointer"
                          >
                            <span>{mitra.code}</span>
                            <span className="text-[10px] font-sans font-semibold text-slate-500">
                              {copiedKey === mitra.id ? 'Disalin' : 'Salin'}
                            </span>
                          </button>
                        </td>

                        <td className="p-5 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedId(mitra.id);
                              setConfirmDeleteId(null);
                            }}
                            className="text-lg font-bold text-slate-900 hover:text-amber-700 underline decoration-dotted underline-offset-4 tabular-nums cursor-pointer"
                            title="Lihat daftar klien dari mitra ini"
                          >
                            {mitra.sales || 0}
                          </button>
                          {mitra.pending_sales > 0 && (
                            <p className="text-[11px] text-amber-600 font-medium tabular-nums">
                              +{mitra.pending_sales} menunggu
                            </p>
                          )}
                        </td>

                        <td className="p-5 text-right text-xs font-semibold text-slate-600 tabular-nums">
                          {formatRupiah(mitra.commission_rate || 0)}
                        </td>

                        <td className="p-5 text-right">
                          <span className="text-sm font-bold text-emerald-700 tabular-nums">
                            {formatRupiah(mitra.total_commission || 0)}
                          </span>
                        </td>

                        <td className="p-5 pr-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedId(mitra.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Detail
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(mitra)}
                              className="px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              disabled={isToggling}
                              onClick={() => handleToggleStatus(mitra)}
                              className={`px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer ${
                                isActive
                                  ? 'bg-white border-red-200 text-red-600 hover:bg-red-50'
                                  : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                              }`}
                            >
                              {isToggling ? '...' : isActive ? 'Nonaktif' : 'Aktifkan'}
                            </button>
                          </div>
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

      {/* PARTNER DETAIL BOTTOM-SHEET (MOBILE) / MODAL (DESKTOP) */}
      {selectedMitra && (
        <div
          onClick={() => {
            setSelectedId(null);
            setConfirmDeleteId(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail mitra ${selectedMitra.name}`}
          className="fixed inset-0 z-[160] bg-slate-900/55 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full md:max-w-lg bg-white rounded-t-[1.75rem] md:rounded-3xl max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200"
          >
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900 truncate">{selectedMitra.name}</h2>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shrink-0 ${
                      selectedMitra.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {selectedMitra.status === 'Active' ? 'Aktif' : 'Nonaktif'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-mono">
                  Kode: <strong className="text-slate-800">{selectedMitra.code}</strong>
                  {selectedMitra.whatsapp ? ` · ${selectedMitra.whatsapp}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  setConfirmDeleteId(null);
                }}
                aria-label="Tutup detail mitra"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Summary row */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Deal</p>
                  <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {selectedMitra.sales || 0}
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Per Order</p>
                  <p className="text-sm font-bold text-slate-800 tabular-nums mt-1.5">
                    {formatRupiah(selectedMitra.commission_rate || 0)}
                  </p>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Total</p>
                  <p className="text-sm font-bold text-emerald-800 tabular-nums mt-1.5">
                    {formatRupiah(selectedMitra.total_commission || 0)}
                  </p>
                </div>
              </div>

              {/* Referral history list */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">
                  Klien dengan Kode {selectedMitra.code}
                </p>
                {Array.isArray(selectedMitra.referrals) && selectedMitra.referrals.length > 0 ? (
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-56 overflow-y-auto">
                    {selectedMitra.referrals.map((ref) => {
                      const st = STATUS_BADGE[ref.status] || {
                        label: ref.status || '-',
                        cls: 'bg-slate-100 text-slate-600 border-slate-200',
                      };
                      return (
                        <div
                          key={ref.id}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-white"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{ref.label}</p>
                            <p className="text-[10px] text-slate-500 mt-0.5">
                              {TIER_CONFIG[ref.tier]?.name || ref.tier}
                              {ref.order_code ? ` · ${ref.order_code}` : ''}
                            </p>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border shrink-0 ${st.cls}`}
                          >
                            {st.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center leading-relaxed">
                    Belum ada klien dengan kode ini. Pilih kode <strong>{selectedMitra.code}</strong> saat membuat link onboarding di Dashboard.
                  </div>
                )}
              </div>

              {/* Primary actions */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <a
                  href={buildRecapWaHref(selectedMitra)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  Kirim Rekap via WhatsApp
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(selectedMitra)}
                    className="py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Edit Data
                  </button>
                  <button
                    type="button"
                    disabled={togglingId === selectedMitra.id}
                    onClick={() => handleToggleStatus(selectedMitra)}
                    className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer disabled:opacity-50 ${
                      selectedMitra.status === 'Active'
                        ? 'bg-white border-red-200 text-red-600 hover:bg-red-50'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                    }`}
                  >
                    {selectedMitra.status === 'Active' ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                </div>

                {String(confirmDeleteId) === String(selectedMitra.id) ? (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-red-700">
                      Hapus mitra ini?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-600 cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === selectedMitra.id}
                        onClick={() => handleDelete(selectedMitra)}
                        className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-[10px] font-bold disabled:opacity-50 cursor-pointer"
                      >
                        {deletingId === selectedMitra.id ? 'Menghapus...' : 'Ya, Hapus'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selectedMitra.id)}
                    className="w-full py-2 text-[11px] font-semibold text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    Hapus Mitra
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT MITRA */}
      {showFormModal && (
        <div
          onClick={() => {
            setShowFormModal(false);
            setEditingMitra(null);
          }}
          className="fixed inset-0 z-[170] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingMitra ? 'Edit Data Mitra' : 'Tambah Mitra Baru'}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Kode referral dapat langsung dipilih saat membuat link onboarding klien.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowFormModal(false);
                  setEditingMitra(null);
                }}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                aria-label="Tutup modal"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4">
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
                  onClick={() => {
                    setShowFormModal(false);
                    setEditingMitra(null);
                  }}
                  className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingForm}
                  className="px-5 py-2.5 bg-slate-900 text-white hover:bg-[#B5892E] disabled:opacity-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                >
                  {savingForm ? 'Menyimpan...' : editingMitra ? 'Simpan Perubahan' : 'Simpan Mitra'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
