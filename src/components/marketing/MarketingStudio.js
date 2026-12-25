'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import AdVideoStudio from './AdVideoStudio';
import KitGenerator from './KitGenerator';
import { TIER_CONFIG } from '@/lib/tierConfig';
import { triggerDownloadUrl } from './canvasBrand';

const COPY_TEMPLATES = [
  {
    id: 'bio-ig',
    title: 'Bio Instagram (@invitewithflux)',
    meta: 'Profil Bisnis',
    text: `InviteWithFlux · Undangan Pernikahan Digital ✨\nKoleksi 16 tema · Pembuka Diorama Parallax & Mode Tanpa Foto\nMulai Rp 49.000 · Siap sebar hitungan jam\nLihat semua demo & pesan lewat link di bio atau DM 👇`,
  },
  {
    id: 'wa-bio',
    title: 'Info / Deskripsi WhatsApp Business',
    meta: 'Profil WA',
    text: `InviteWithFlux (by Flux Collective)\nLayanan undangan pernikahan digital dengan 16 pilihan tema (termasuk Mode Tanpa Foto Syar'i/Adat & pembuka diorama parallax), RSVP & buku tamu real-time, kado digital/QRIS, serta Magic Edit 24 jam.`,
  },
  {
    id: 'caption-reels',
    title: 'Caption Video Iklan (Reels / TikTok)',
    meta: 'Siap Posting',
    text: `Masih bingung pilih undangan pernikahan digital yang nggak pasaran? 💍\n\nDi InviteWithFlux, ada koleksi 16 tema dengan 4–7 pilihan warna di tiap temanya—mulai dari Luxury Dark, Serambi Courtyard, Sakinah Nabawi, Botanica Pavilion, sampai Mahligai Nusantara & Imperial Chateau.\n\nLengkap dengan:\n• Mode Foto & Mode Tanpa Foto (Siluet Islami/Adat/Formal)\n• Pembuka Gerbang 3-Layer & Diorama 4-Layer Parallax\n• Sapa nama tamu otomatis + RSVP & ekspor CSV/PDF\n• Amplop digital, QRIS & Magic Edit 24 jam\n\nMulai dari Rp 49.000 sekali bayar. Cek link di bio atau DM kami untuk lihat semua demonya!\n\n#undangandigital #undanganpernikahandigital #weddinginvitation #undangantanpafoto #invitewithflux`,
  },
  {
    id: 'status-wa',
    title: 'Teks Promosi WhatsApp Status',
    meta: 'Soft Selling',
    text: `Lagi siapin pernikahan atau ada kerabat yang mau menikah? Cek koleksi 16 tema undangan digital InviteWithFlux — desain rapi, pembuka gerbang parallax mewah, tersedia Mode Tanpa Foto (Syar'i/Adat), RSVP real-time & QRIS, bisa edit sendiri 24 jam. Mulai Rp 49.000 aja. Balas chat ini kalau mau lihat demonya ya!`,
  },
];

const LAUNCH_CHECKLIST = [
  { id: 'secret', label: 'Ganti SESSION_SECRET baru di Vercel dan redeploy' },
  { id: 'avatar', label: 'Pasang foto profil resmi @invitewithflux (dari Pengaturan Sistem)' },
  { id: 'highlights', label: 'Unggah 5 cover highlight Instagram sesuai tema warna pilihan' },
  { id: 'bio', label: 'Tempel bio Instagram & deskripsi WhatsApp Business' },
  { id: 'video', label: 'Ekspor video iklan MP4 (36 detik, 16 tema) dan unggah ke Reels / TikTok' },
  { id: 'mitra-flyer', label: 'Unduh flyer penawaran mitra & poster Mode Tanpa Foto lalu bagikan ke WO/MUA' },
  { id: 'music', label: 'Siapkan file lagu bebas hak cipta tambahan (.mp3) jika ingin katalog musik diperluas' },
];

const CHECKLIST_STORAGE_KEY = 'invitewithflux_non_tech_checklist_v1';
const CHECKLIST_EVENT = 'invitewithflux-checklist-change';

function subscribeChecklist(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHECKLIST_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHECKLIST_EVENT, callback);
  };
}

function getChecklistSnapshot() {
  try {
    return window.localStorage.getItem(CHECKLIST_STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

function escapeCsvCell(value) {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export default function MarketingStudio({ initialResellers = [], portfolioItems = [] }) {
  const [activeTab, setActiveTab] = useState('video');
  const [copiedId, setCopiedId] = useState(null);
  const rawChecklist = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    () => '[]'
  );
  let checkedIds = [];
  try {
    const parsed = JSON.parse(rawChecklist);
    checkedIds = Array.isArray(parsed) ? parsed : [];
  } catch {
    checkedIds = [];
  }

  const toggleCheck = (id) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHECKLIST_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const exportMitraCsv = (includeSampleWhenEmpty = true) => {
    const headers = [
      'Tanggal',
      'Kode Mitra',
      'Nama Mitra',
      'Nama Klien',
      'Paket',
      'Harga Jual (Rp)',
      'Komisi (Rp)',
      'Status Order',
      'Status Bayar Komisi',
      'Catatan',
    ];

    const rows = [];
    initialResellers.forEach((mitra) => {
      (mitra.referrals || []).forEach((ref) => {
        const tierPrice = TIER_CONFIG[ref.tier]?.price || TIER_CONFIG.basic.price;
        rows.push([
          ref.created_at ? new Date(ref.created_at).toLocaleDateString('id-ID') : '',
          mitra.code || '',
          mitra.name || '',
          ref.label || '',
          TIER_CONFIG[ref.tier]?.name || ref.tier || '',
          tierPrice,
          Number(mitra.commission_rate) || 0,
          ref.status === 'pending_order' ? 'Menunggu Bayar' : 'Terkonfirmasi',
          'Belum Dibayar',
          '',
        ]);
      });
    });

    if (rows.length === 0 && includeSampleWhenEmpty) {
      rows.push([
        new Date().toLocaleDateString('id-ID'),
        'CONTOH10',
        'Contoh WO / MUA',
        'Rania & Bagas (Contoh)',
        'Premium',
        84000,
        25000,
        'Terkonfirmasi',
        'Belum Dibayar',
        'Hapus baris contoh ini setelah ada data asli',
      ]);
    }

    const csv = [headers, ...rows]
      .map((line) => line.map(escapeCsvCell).join(','))
      .join('\r\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    triggerDownloadUrl(url, 'invitewithflux-pelacak-komisi-mitra.csv');
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const totalReferrals = initialResellers.reduce(
    (sum, r) => sum + (Array.isArray(r.referrals) ? r.referrals.length : 0),
    0
  );
  const doneCount = checkedIds.length;

  const tabs = [
    { id: 'video', label: 'Video Iklan' },
    { id: 'kit', label: 'Katalog PNG' },
    { id: 'templates', label: 'Template' },
  ];

  return (
    <main className="p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 sm:mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <Link
                href="/dashboard"
                aria-label="Kembali ke Dashboard"
                className="p-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700 transition-colors shrink-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </Link>
              <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0E0D0B] tracking-tight">
                Studio Promosi
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm sm:ml-11">
              Video iklan MP4, katalog &amp; highlight PNG multi-tema, serta template bisnis siap pakai.
            </p>
          </div>

          <div className="grid grid-cols-3 md:flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-full md:w-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap text-center cursor-pointer ${
                    isActive
                      ? 'bg-[#0E0D0B] text-[#FAF6EE]'
                      : 'text-slate-700 hover:text-[#0E0D0B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'video' && <AdVideoStudio />}
        {activeTab === 'kit' && <KitGenerator portfolioItems={portfolioItems} />}

        {activeTab === 'templates' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Copywriting & CSV Tracker */}
            <div className="lg:col-span-7 space-y-6">
              {/* CSV Komisi Mitra */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-serif font-semibold text-[#0E0D0B]">
                      Pelacak Komisi Mitra (Excel / Google Sheets)
                    </h2>
                    <p className="text-xs text-slate-500 mt-1 tabular-nums">
                      {totalReferrals > 0
                        ? `Ditemukan ${totalReferrals} data referral aktif yang siap diekspor ke CSV.`
                        : 'Belum ada data referral masuk — file CSV akan berisi baris contoh siap pakai.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => exportMitraCsv(true)}
                    className="px-5 py-2.5 rounded-xl bg-[#0E0D0B] text-[#F0D484] hover:bg-[#1E1A15] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Unduh CSV
                  </button>
                </div>
              </div>

              {/* Copyable Templates */}
              <div className="space-y-4">
                {COPY_TEMPLATES.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-sm font-serif font-semibold text-[#0E0D0B]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{item.meta}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.text)}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedId === item.id ? 'Tersalin' : 'Salin Teks'}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-4 border border-slate-100">
                      {item.text}
                    </pre>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Non-technical Launch Checklist */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <h2 className="text-lg font-serif font-semibold text-[#0E0D0B]">
                    Checklist Kesiapan
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-slate-600">
                    {doneCount}/{LAUNCH_CHECKLIST.length} selesai
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-5">
                  Centang bertahap sesuai progres Anda. Tersimpan otomatis di browser ini.
                </p>

                <div className="divide-y divide-slate-100">
                  {LAUNCH_CHECKLIST.map((item) => {
                    const checked = checkedIds.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className="flex items-start gap-3 py-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCheck(item.id)}
                          className="mt-0.5 w-4 h-4 accent-[#B5892E] shrink-0"
                        />
                        <span
                          className={`text-xs sm:text-sm leading-relaxed ${
                            checked ? 'line-through text-slate-400' : 'text-slate-700'
                          }`}
                        >
                          {item.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
