'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import FluxMonogram from '@/components/BrandMark';
import { TIER_CONFIG, TIER_ORDER, formatRupiah } from '@/lib/tierConfig';

const LUXE_EASE = [0.22, 1, 0.36, 1];

const SAMPLE_GUESTS = [
  { name: 'Rina & Keluarga', status: 'Hadir', time: '2 mnt lalu', note: 'Selamat menempuh hidup baru!' },
  { name: 'Dimas Pratama', status: 'Hadir', time: '18 mnt lalu', note: 'InsyaAllah hadir pas akad.' },
  { name: 'Nadia Kusuma', status: 'Masih Ragu', time: '1 jam lalu', note: 'Menunggu jadwal dinas luar.' },
  { name: 'Hendra Wijaya', status: 'Tidak Hadir', time: '3 jam lalu', note: 'Doa terbaik dari Bandung.' },
  { name: 'Tika Amelia', status: 'Hadir', time: '5 jam lalu', note: 'Lancar sampai hari H ya!' },
];

const COMPARISON_GROUPS = [
  {
    title: 'Tampilan & Pilihan Desain',
    rows: [
      { label: 'Jumlah Tema Undangan', basic: '2 Tema', premium: '5 Tema', exclusive: '7 Tema' },
      { label: 'Warna Dasar Setiap Tema', basic: true, premium: true, exclusive: true },
      { label: 'Warna Signature Terkunci (Premium)', basic: false, premium: true, exclusive: true },
      { label: 'Warna Signature Terkunci (Exclusive)', basic: false, premium: false, exclusive: true },
      { label: 'Musik Latar, Countdown & Google Maps', basic: true, premium: true, exclusive: true },
    ],
  },
  {
    title: 'Foto, Video & Cerita',
    rows: [
      { label: 'Kuota Foto Galeri Pre-Wedding', basic: '2 Foto', premium: '6 Foto', exclusive: '12 Foto' },
      { label: 'Kisah Cinta (Love Story)', basic: false, premium: 'Maks. 3', exclusive: 'Tanpa Batas' },
      { label: 'Tata Tertib Acara (House Rules)', basic: false, premium: 'Maks. 4', exclusive: 'Tanpa Batas' },
      { label: 'Video (YouTube, Shorts, TikTok, Reels)', basic: false, premium: false, exclusive: true },
    ],
  },
  {
    title: 'Kado Digital & Alamat',
    rows: [
      { label: 'Rekening Bank / E-Wallet', basic: '1 Rekening', premium: '5 Rekening', exclusive: '10 Rekening' },
      { label: 'Tab QRIS + Unduh Kartu & Bagikan', basic: false, premium: true, exclusive: true },
      { label: 'Alamat Kado Fisik + Link Maps Opsional', basic: false, premium: false, exclusive: true },
    ],
  },
  {
    title: 'Tamu, RSVP & Laporan',
    rows: [
      { label: 'Sapa Nama Tamu Personal di Sampul', basic: true, premium: true, exclusive: true },
      { label: 'Nama Tamu di Kartu Preview WhatsApp', basic: false, premium: true, exclusive: true },
      { label: 'Save to Calendar (Simpan Jadwal)', basic: false, premium: true, exclusive: true },
      { label: 'Dashboard RSVP & Hapus Ucapan', basic: false, premium: true, exclusive: true },
      { label: 'Ekspor Daftar Tamu ke CSV (Excel)', basic: false, premium: true, exclusive: true },
      { label: 'Ekspor Daftar Hadir Resmi ke PDF', basic: false, premium: false, exclusive: true },
    ],
  },
  {
    title: 'Pengelolaan & Masa Aktif',
    rows: [
      { label: 'Magic Edit 24/7 (Link Rahasia)', basic: false, premium: true, exclusive: true },
      { label: 'Slug Kustom (Pilih Nama Link Sendiri)', basic: false, premium: false, exclusive: true },
      { label: 'Bantuan Input Data oleh Admin', basic: false, premium: false, exclusive: true },
      { label: 'Masa Aktif Undangan', basic: '3 Bulan', premium: '6 Bulan', exclusive: '1 Tahun' },
    ],
  },
];

function RevealBlock({ children, delay = 0, y = 24, className = '', reduced = false }) {
  return (
    <motion.div
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: LUXE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StatusCell({ value, highlight = false }) {
  if (typeof value === 'string') {
    return (
      <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${highlight ? 'text-[#8A6619]' : 'text-slate-800'}`}>
        {value}
      </span>
    );
  }
  if (value) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-700" aria-label="Tersedia">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-6 h-6 text-slate-300" aria-label="Tidak tersedia">
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M6 12h12" />
      </svg>
    </span>
  );
}

export default function FiturClient() {
  const reduced = useReducedMotion();
  const [rsvpFilter, setRsvpFilter] = useState('Semua');
  const [exportMode, setExportMode] = useState('pdf');
  const [editTab, setEditTab] = useState('jadwal');
  const [guestNameInput, setGuestNameInput] = useState('Budi & Keluarga');
  const [giftTab, setGiftTab] = useState('qris');
  const [galleryTier, setGalleryTier] = useState('exclusive');

  const waNumber = (process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392').replace(/\D/g, '');
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    'Halo Admin FluxWedding, saya sudah melihat halaman Detail Fitur dan ingin konsultasi memilih paket.'
  )}`;

  const filteredGuests =
    rsvpFilter === 'Semua'
      ? SAMPLE_GUESTS
      : SAMPLE_GUESTS.filter((g) => g.status === rsvpFilter);

  const safeGuestName = guestNameInput.trim() || 'Nama Tamu';
  const slotCount = galleryTier === 'basic' ? 2 : galleryTier === 'premium' ? 6 : 12;

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0E0D0B] font-sans selection:bg-[#D4AF37]/30 overflow-x-clip">
      {/* HEADER */}
      <header className="sticky top-0 z-50 h-16 px-5 sm:px-8 bg-[#0E0D0B]/92 backdrop-blur-md border-b border-white/10 text-[#FAF6EE]">
        <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-serif text-lg font-semibold whitespace-nowrap">
            <FluxMonogram size={28} dark />
            <span>
              Flux<span className="italic text-[#D4AF37]">Wedding</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#C8C0B2]">
            <a href="#sorotan" className="hover:text-[#F2D58A] transition-colors">
              Sorotan Fitur
            </a>
            <a href="#perbandingan" className="hover:text-[#F2D58A] transition-colors">
              Tabel Perbandingan
            </a>
            <Link href="/#tema" className="hover:text-[#F2D58A] transition-colors">
              Koleksi Tema
            </Link>
          </nav>

          <Link
            href="/#harga"
            className="px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0E0D0B] text-xs font-bold hover:bg-[#E5C66B] transition-colors whitespace-nowrap"
          >
            Pilih Paket
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-[#0E0D0B] text-[#FAF6EE] pt-16 pb-20 sm:pt-24 sm:pb-28 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(212,175,55,0.16), transparent 45%), radial-gradient(circle at 82% 70%, rgba(212,175,55,0.09), transparent 50%)',
          }}
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: LUXE_EASE }}
            className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#D4AF37] mb-4"
          >
            Panduan Visual Lengkap
          </motion.p>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: LUXE_EASE }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-serif leading-[1.12] tracking-tight mb-5"
          >
            Lihat Langsung Cara Kerja
            <br />
            <span className="italic text-[#E5C675]">Setiap Fitur di FluxWedding</span>
          </motion.h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: LUXE_EASE }}
            className="text-sm sm:text-base text-[#C8C0B2] max-w-2xl mx-auto leading-relaxed mb-9"
          >
            Dirancang agar mudah dipahami tanpa istilah teknis. Coba simulasi mini di bawah untuk melihat bagaimana fitur seperti Dashboard RSVP, Ekspor PDF Resmi, dan Magic Edit membantu hari bahagia Anda jauh lebih tenang.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: LUXE_EASE }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#sorotan"
              className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#0E0D0B] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#E6C76E] transition-colors"
            >
              Coba Simulasi Fitur
            </a>
            <a
              href="#perbandingan"
              className="px-6 py-3 rounded-xl border border-white/20 text-[#FAF6EE] text-xs font-semibold hover:border-[#D4AF37]/60 hover:text-[#F2D58A] transition-colors"
            >
              Langsung ke Tabel Paket
            </a>
          </motion.div>
        </div>
      </section>

      {/* ================= INTERACTIVE VISUAL SHOWCASES ================= */}
      <section id="sorotan" className="py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto space-y-24 sm:space-y-32">
        {/* 01. DASHBOARD RSVP (STAR HIGHLIGHT) */}
        <RevealBlock reduced={reduced} className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9A7422] mb-2">
              01 · Tersedia Mulai Premium
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#0E0D0B] leading-tight mb-4">
              Dashboard RSVP &amp; Konfirmasi Kehadiran
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              Bayangkan tidak perlu lagi menanyakan satu per satu lewat chat siapa saja yang datang. Setiap kali tamu mengisi konfirmasi di undangan, datanya langsung masuk otomatis ke satu layar rapi lengkap dengan jumlah pasti <strong>Hadir</strong>, <strong>Masih Ragu</strong>, dan <strong>Tidak Hadir</strong>.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="mt-1 w-4 h-4 rounded-full bg-[#FAF2DD] text-[#9A7422] flex items-center justify-center shrink-0 text-[10px] font-bold">✓</span>
                <span>Bantu perkiraan porsi katering dan jumlah kursi lebih akurat.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 w-4 h-4 rounded-full bg-[#FAF2DD] text-[#9A7422] flex items-center justify-center shrink-0 text-[10px] font-bold">✓</span>
                <span>Doa dan ucapan tamu tersimpan rapi — Anda juga bisa menghapus pesan spam.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-stone-900/5 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400 font-semibold">
                    Simulasi Interaktif · Coba Klik Filter
                  </p>
                  <p className="font-serif text-lg text-[#0E0D0B]">Buku Tamu Dinda &amp; Raka</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Semua', 'Hadir', 'Masih Ragu', 'Tidak Hadir'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRsvpFilter(tab)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                        rsvpFilter === tab
                          ? 'bg-[#0E0D0B] text-[#FAF6EE]'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-3.5 text-center">
                  <p className="text-2xl font-serif font-semibold text-emerald-800 tabular-nums">94</p>
                  <p className="text-[10px] uppercase tracking-wider text-emerald-700 font-semibold mt-0.5">Hadir</p>
                </div>
                <div className="rounded-2xl bg-amber-50 border border-amber-100 p-3.5 text-center">
                  <p className="text-2xl font-serif font-semibold text-amber-800 tabular-nums">19</p>
                  <p className="text-[10px] uppercase tracking-wider text-amber-700 font-semibold mt-0.5">Ragu</p>
                </div>
                <div className="rounded-2xl bg-slate-100 border border-slate-200 p-3.5 text-center">
                  <p className="text-2xl font-serif font-semibold text-slate-700 tabular-nums">15</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Berhalangan</p>
                </div>
              </div>

              <div className="space-y-2.5 min-h-[210px]">
                <AnimatePresence mode="popLayout">
                  {filteredGuests.map((guest) => (
                    <motion.div
                      key={guest.name}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className="rounded-xl border border-slate-100 bg-[#FAF9F6] px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-[#0E0D0B]">{guest.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{guest.note}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span
                          className={`text-[11px] font-semibold ${
                            guest.status === 'Hadir'
                              ? 'text-emerald-700'
                              : guest.status === 'Masih Ragu'
                              ? 'text-amber-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {guest.status}
                        </span>
                        <p className="text-[10px] text-slate-400">{guest.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* 02. EKSPOR PDF RESMI & CSV (STAR HIGHLIGHT) */}
        <RevealBlock reduced={reduced} className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-3xl bg-[#0E0D0B] text-[#FAF6EE] p-5 sm:p-7 shadow-2xl border border-white/10">
              <div className="flex items-center justify-between gap-3 mb-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                  Pratinjau Dokumen Siap Cetak
                </p>
                <div className="inline-flex bg-white/10 p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setExportMode('pdf')}
                    className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      exportMode === 'pdf' ? 'bg-[#D4AF37] text-[#0E0D0B]' : 'text-[#CFC7B9] hover:text-white'
                    }`}
                  >
                    PDF Resmi
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportMode('csv')}
                    className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      exportMode === 'csv' ? 'bg-[#D4AF37] text-[#0E0D0B]' : 'text-[#CFC7B9] hover:text-white'
                    }`}
                  >
                    CSV / Excel
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {exportMode === 'pdf' ? (
                  <motion.div
                    key="pdf"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="rounded-xl bg-white text-[#0E0D0B] p-5 sm:p-6 shadow-lg"
                  >
                    <div className="flex items-start justify-between border-b border-slate-200 pb-3 mb-4">
                      <div>
                        <p className="font-serif text-base sm:text-lg font-semibold">Daftar Hadir Tamu Undangan</p>
                        <p className="text-[11px] text-slate-500">Dinda &amp; Raka · Sabtu, 18 Oktober 2026</p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
                        Exclusive
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-[#D97706] text-white">
                            <th className="py-2 px-2.5 font-semibold">No</th>
                            <th className="py-2 px-2.5 font-semibold">Nama Tamu</th>
                            <th className="py-2 px-2.5 font-semibold">Status</th>
                            <th className="py-2 px-2.5 font-semibold">Doa / Pesan</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-700">
                          <tr><td className="py-2 px-2.5">1</td><td className="py-2 px-2.5 font-medium">Rina &amp; Keluarga</td><td className="py-2 px-2.5 text-emerald-700 font-semibold">Hadir</td><td className="py-2 px-2.5">Selamat menempuh hidup baru!</td></tr>
                          <tr><td className="py-2 px-2.5">2</td><td className="py-2 px-2.5 font-medium">Dimas Pratama</td><td className="py-2 px-2.5 text-emerald-700 font-semibold">Hadir</td><td className="py-2 px-2.5">InsyaAllah hadir pas akad.</td></tr>
                          <tr><td className="py-2 px-2.5">3</td><td className="py-2 px-2.5 font-medium">Hendra Wijaya</td><td className="py-2 px-2.5 text-slate-500">Tidak Hadir</td><td className="py-2 px-2.5">Doa terbaik dari Bandung.</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-3 text-right">
                      1 klik langsung terunduh siap dicetak untuk meja penerima tamu
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="csv"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="rounded-xl bg-[#1A1815] border border-white/10 p-5 font-mono text-[11px] sm:text-xs text-[#E5DFD3] overflow-x-auto leading-relaxed"
                  >
                    <p className="text-[#D4AF37] mb-2">Nama Tamu,Status,Tanggal Isi,Ucapan</p>
                    <p>Rina &amp; Keluarga,Hadir,18 Okt,Selamat menempuh hidup baru!</p>
                    <p>Dimas Pratama,Hadir,18 Okt,InsyaAllah hadir pas akad.</p>
                    <p>Nadia Kusuma,Masih Ragu,18 Okt,Menunggu jadwal dinas luar.</p>
                    <p>Hendra Wijaya,Tidak Hadir,17 Okt,Doa terbaik dari Bandung.</p>
                    <p className="font-sans text-[10px] text-[#9E9689] mt-4">
                      Bisa langsung dibuka di Microsoft Excel atau Google Sheets (tersedia mulai Premium).
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9A7422] mb-2">
              02 · CSV (Premium) · PDF Resmi (Exclusive)
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#0E0D0B] leading-tight mb-4">
              Unduh Laporan Daftar Hadir Siap Cetak
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              Menjelang hari acara, Anda tidak perlu menyalin nama tamu satu per satu ke buku manual. Cukup tekan satu tombol untuk mengunduh <strong>file PDF rapi berdesain tabel resmi</strong> (khusus Exclusive) untuk dicetak dan diserahkan ke panitia atau keluarga, maupun <strong>CSV / Excel</strong> (mulai Premium) untuk diolah bersama vendor.
            </p>
            <p className="text-xs text-slate-500 border-l-2 border-[#D4AF37] pl-3.5 leading-relaxed">
              Sangat membantu saat orang tua atau Wedding Organizer meminta rekap tamu tertulis sebelum hari H.
            </p>
          </div>
        </RevealBlock>

        {/* 03. MAGIC EDIT 24/7 + 04. WHATSAPP PERSONAL */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
          {/* Magic Edit */}
          <RevealBlock reduced={reduced} className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A7422] mb-2">
              03 · Mulai Paket Premium
            </p>
            <h3 className="text-2xl font-serif text-[#0E0D0B] mb-3">
              Magic Edit 24/7 Tanpa Login
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Cukup simpan satu tautan rahasia dari kami. Anda bebas mengubah jadwal, foto, rekening, atau warna tema langsung dari HP kapan pun ada revisi mendadak — tanpa daftar akun.
            </p>

            <div className="mt-auto rounded-2xl bg-[#FAF8F4] border border-stone-200 p-4">
              <div className="flex gap-1.5 mb-4">
                {[
                  { id: 'jadwal', label: 'Jam Acara' },
                  { id: 'foto', label: 'Foto' },
                  { id: 'warna', label: 'Warna' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setEditTab(t.id)}
                    className={`flex-1 py-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      editTab === t.id ? 'bg-[#0E0D0B] text-white' : 'bg-white border border-stone-200 text-stone-600'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={editTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="bg-white rounded-xl border border-stone-200 p-3.5 text-xs text-slate-700"
                >
                  {editTab === 'jadwal' && 'Akad berubah dari 08.00 menjadi 09.00 WIB → Klik Simpan → Undangan langsung berubah saat itu juga.'}
                  {editTab === 'foto' && 'Ganti foto sampul atau tambah foto pre-wedding terbaru langsung dari galeri HP dengan fitur potong otomatis.'}
                  {editTab === 'warna' && 'Bosan warna awal? Pindah antar variasi warna yang termasuk paket Anda tanpa perlu menghubungi admin.'}
                </motion.div>
              </AnimatePresence>
            </div>
          </RevealBlock>

          {/* Preview WA Personal */}
          <RevealBlock reduced={reduced} delay={0.08} className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A7422] mb-2">
              04 · Preview WA Mulai Premium
            </p>
            <h3 className="text-2xl font-serif text-[#0E0D0B] mb-3">
              Sapa Nama Tamu di Kartu WhatsApp
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Coba ketik nama tamu di bawah ini. Saat tautan dikirim via WhatsApp, nama penerima langsung muncul rapi pada pratinjau kartu tautan dan sampul undangan.
            </p>

            <div className="mt-auto space-y-3">
              <input
                type="text"
                value={guestNameInput}
                onChange={(e) => setGuestNameInput(e.target.value)}
                placeholder="Ketik nama tamu..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-sm outline-none focus:border-[#B5892E]"
              />
              <div className="rounded-2xl bg-[#E7F6E9] border border-[#C6E5CA] p-3.5 text-xs text-slate-800">
                <div className="rounded-xl bg-white border border-black/5 overflow-hidden mb-2">
                  <div className="h-14 bg-gradient-to-r from-[#1A1612] via-[#2C241A] to-[#1A1612] px-4 flex flex-col justify-center">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">The Wedding Of</p>
                    <p className="font-serif italic text-sm text-[#FAF6EE]">Dinda &amp; Raka</p>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <p className="font-semibold text-[12px] text-[#0E0D0B]">
                      Khusus Untuk Yth. {safeGuestName}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Klik untuk membuka undangan digital &amp; konfirmasi kehadiran.
                    </p>
                  </div>
                </div>
                <p className="text-[10px] text-emerald-800/80">
                  Basic menampilkan sapaan nama di sampul saat dibuka. Premium &amp; Exclusive menampilkannya langsung di kartu preview WhatsApp.
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* 05. WEDDING GIFT & 06. GALERI + VIDEO */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
          {/* Wedding Gift */}
          <RevealBlock reduced={reduced} className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A7422] mb-2">
              05 · Kado Digital &amp; QRIS
            </p>
            <h3 className="text-2xl font-serif text-[#0E0D0B] mb-3">
              Tab Rapi: Transfer, QRIS &amp; Kado Fisik
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Tamu bebas memilih cara terbaik mengirim tanda kasih tanpa menumpuk ke bawah. Pada QRIS, tamu bisa langsung <strong>Unduh Kartu QRIS</strong> berdesain rapi sesuai tema undangan Anda.
            </p>

            <div className="mt-auto rounded-2xl bg-[#FAF8F4] border border-stone-200 p-4">
              <div className="grid grid-cols-3 gap-1.5 mb-4">
                {[
                  { id: 'bank', label: 'Transfer' },
                  { id: 'qris', label: 'QRIS' },
                  { id: 'fisik', label: 'Kado Fisik' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setGiftTab(t.id)}
                    className={`py-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      giftTab === t.id ? 'bg-[#0E0D0B] text-white' : 'bg-white border border-stone-200 text-stone-600'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-white border border-stone-200 p-4 text-center text-xs text-slate-600 min-h-[104px] flex flex-col items-center justify-center">
                {giftTab === 'bank' && (
                  <>
                    <p className="font-semibold text-[#0E0D0B]">1 (Basic) · 5 (Premium) · 10 Rekening (Exclusive)</p>
                    <p className="text-[11px] text-slate-500 mt-1">Dilengkapi tombol salin nomor rekening sekali tekan.</p>
                  </>
                )}
                {giftTab === 'qris' && (
                  <>
                    <p className="font-semibold text-[#0E0D0B]">Kartu QRIS Siap Unduh &amp; Bagikan (Premium+)</p>
                    <p className="text-[11px] text-slate-500 mt-1">Tamu tidak perlu screenshot — tampil rapi sesuai warna tema.</p>
                  </>
                )}
                {giftTab === 'fisik' && (
                  <>
                    <p className="font-semibold text-[#0E0D0B]">Alamat Rumah + Tombol Google Maps Opsional (Exclusive)</p>
                    <p className="text-[11px] text-slate-500 mt-1">Memudahkan tamu atau kurir mengirim kado langsung ke lokasi.</p>
                  </>
                )}
              </div>
            </div>
          </RevealBlock>

          {/* Galeri & Video */}
          <RevealBlock reduced={reduced} delay={0.08} className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A7422] mb-2">
              06 · Kuota Foto &amp; Video
            </p>
            <h3 className="text-2xl font-serif text-[#0E0D0B] mb-3">
              Slot Galeri Visual per Paket
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Bandingkan langsung berapa banyak momen pre-wedding yang bisa Anda pajang. Khusus <strong>Exclusive</strong>, tersedia juga dukungan link video <strong>YouTube, Shorts, TikTok, dan Instagram Reels</strong>.
            </p>

            <div className="mt-auto rounded-2xl bg-[#FAF8F4] border border-stone-200 p-4">
              <div className="grid grid-cols-3 gap-1.5 mb-4">
                {TIER_ORDER.map((tId) => (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => setGalleryTier(tId)}
                    className={`py-2 rounded-lg text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                      galleryTier === tId ? 'bg-[#0E0D0B] text-white' : 'bg-white border border-stone-200 text-stone-600'
                    }`}
                  >
                    {tId}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {Array.from({ length: 12 }).map((_, i) => {
                  const active = i < slotCount;
                  return (
                    <motion.div
                      key={i}
                      animate={{
                        opacity: active ? 1 : 0.25,
                        scale: active ? 1 : 0.94,
                      }}
                      transition={{ duration: 0.2, delay: i * 0.015 }}
                      className={`h-8 rounded-lg border flex items-center justify-center text-[10px] font-semibold ${
                        active
                          ? 'bg-[#D4AF37]/20 border-[#B5892E]/50 text-[#7A5912]'
                          : 'bg-slate-200/60 border-slate-200 text-slate-400'
                      }`}
                    >
                      {i + 1}
                    </motion.div>
                  );
                })}
              </div>
              <p className="text-[11px] text-center text-slate-600">
                Paket <strong className="capitalize">{galleryTier}</strong> menampilkan{' '}
                <strong>{slotCount} foto galeri</strong>
                {galleryTier === 'exclusive' ? ' + Video Pre-Wedding' : ''}.
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ================= FULL COMPARISON MATRIX ================= */}
      <section id="perbandingan" className="py-20 sm:py-24 px-5 sm:px-8 bg-white border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto">
          <RevealBlock reduced={reduced} className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A7422] mb-2">
              Perbandingan Lengkap
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#0E0D0B] mb-3">
              Bandingkan Semua Fitur Tiap Paket
            </h2>
            <p className="text-sm text-slate-500 max-w-lg mx-auto">
              Sekali bayar tanpa biaya bulanan. Pilih yang paling pas dengan kebutuhan acara Anda.
            </p>
          </RevealBlock>

          <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#0E0D0B] text-[#FAF6EE]">
                    <th className="py-5 px-5 text-xs font-semibold uppercase tracking-[0.16em] w-[44%]">
                      Fitur Utama
                    </th>
                    {TIER_ORDER.map((tId) => {
                      const cfg = TIER_CONFIG[tId];
                      return (
                        <th
                          key={tId}
                          className={`py-5 px-4 text-center ${
                            tId === 'premium' ? 'bg-[#1D1912] border-x border-[#D4AF37]/30' : ''
                          }`}
                        >
                          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${tId === 'premium' ? 'text-[#E5C675]' : 'text-white'}`}>
                            {cfg.name}
                          </p>
                          <p className="text-sm font-serif mt-0.5 text-[#FAF6EE] tabular-nums">
                            {formatRupiah(cfg.price)}
                          </p>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_GROUPS.map((group) => (
                    <GroupRows key={group.title} group={group} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 text-center mt-3 sm:hidden">
            Geser tabel ke samping untuk melihat semua kolom paket.
          </p>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="bg-[#0E0D0B] text-[#FAF6EE] py-20 px-5 sm:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-serif mb-4">
            Sudah Yakin dengan Paket Pilihan Anda?
          </h2>
          <p className="text-sm text-[#C8C0B2] leading-relaxed mb-8">
            Kembali ke katalog untuk mencoba demo live seluruh tema &amp; warna, atau langsung konsultasi singkat bersama admin kami via WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/#harga"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#0E0D0B] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#E5C66B] transition-colors"
            >
              Pilih Paket Sekarang
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-white/20 text-[#FAF6EE] text-xs font-semibold hover:border-[#D4AF37]/60 hover:text-[#F2D58A] transition-colors"
            >
              Tanya Admin via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-white py-8 px-6 text-center border-t border-slate-200/75 text-xs text-slate-400">
        © {new Date().getFullYear()} FluxWedding.id ·{' '}
        <Link href="/" className="hover:text-[#0E0D0B] underline underline-offset-4">
          Kembali ke Beranda
        </Link>
      </footer>
    </div>
  );
}

function GroupRows({ group }) {
  return (
    <>
      <tr className="bg-[#FAF8F4] border-y border-slate-200">
        <td colSpan={4} className="py-2.5 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6619]">
          {group.title}
        </td>
      </tr>
      {group.rows.map((row) => (
        <tr key={row.label} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
          <td className="py-3.5 px-5 text-xs sm:text-sm text-slate-700 font-medium">
            {row.label}
          </td>
          <td className="py-3.5 px-4 text-center">
            <StatusCell value={row.basic} />
          </td>
          <td className="py-3.5 px-4 text-center bg-[#FAF6EC]/45">
            <StatusCell value={row.premium} highlight />
          </td>
          <td className="py-3.5 px-4 text-center">
            <StatusCell value={row.exclusive} />
          </td>
        </tr>
      ))}
    </>
  );
}
