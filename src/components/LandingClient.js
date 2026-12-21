'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import OrderModal from '@/components/OrderModal';
import {
  TIER_ORDER,
  TIER_CONFIG,
  mergeThemeSettings,
  formatRupiah,
} from '@/lib/tierConfig';

export default function LandingClient({ templateSettings = [] }) {
  const waNumber = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392';
  const waText = 'Halo FluxWedding, saya ingin berkonsultasi mengenai pembuatan undangan digital.';

  const themes = mergeThemeSettings(templateSettings).filter((t) => t.isActive);
  const firstActiveTheme = themes[0]?.id || 'luxury';

  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('premium');
  const [selectedTheme, setSelectedTheme] = useState(firstActiveTheme);

  const openOrderModal = (tier = 'premium', theme = firstActiveTheme) => {
    setSelectedTier(tier);
    setSelectedTheme(theme);
    setOrderOpen(true);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#FCFBFA] text-slate-800 font-sans selection:bg-amber-200 overflow-x-hidden">
      {orderOpen && (
        <OrderModal
          key={`${selectedTier}-${selectedTheme}`}
          isOpen={orderOpen}
          onClose={() => setOrderOpen(false)}
          initialTier={selectedTier}
          initialTheme={selectedTheme}
          templateSettings={templateSettings}
        />
      )}

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/90 border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
          <div className="flex items-center gap-2.5 text-xl md:text-2xl font-serif font-bold tracking-wide text-slate-900 whitespace-nowrap">
            <span className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-amber-400 text-sm">
              FW
            </span>
            Flux<span className="italic text-amber-600">Wedding</span>
          </div>

          <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#demo" className="hover:text-amber-600 transition whitespace-nowrap">
              Katalog Tema
            </a>
            <a href="#fitur" className="hover:text-amber-600 transition whitespace-nowrap">
              Keunggulan
            </a>
            <a href="#harga" className="hover:text-amber-600 transition whitespace-nowrap">
              Paket Harga
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openOrderModal('premium', firstActiveTheme)}
              className="px-5 py-2.5 md:px-6 md:py-3 rounded-xl bg-slate-900 text-white text-[11px] md:text-xs uppercase tracking-widest font-bold hover:bg-amber-600 transition shadow-sm whitespace-nowrap"
            >
              Pesan Sekarang
            </button>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative pt-36 md:pt-44 pb-24 md:pb-32 px-6 flex flex-col items-center text-center bg-slate-950 overflow-hidden z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] md:h-[620px] bg-gradient-to-b from-amber-500/15 to-transparent rounded-full blur-[110px] -z-10"></div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="relative text-[11px] uppercase tracking-[0.35em] font-bold text-amber-400 mb-6 z-20"
        >
          Digital Wedding Invitation Platform
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
          className="relative text-4xl sm:text-6xl md:text-7xl font-serif leading-[1.1] tracking-tight text-white mb-6 md:mb-8 max-w-5xl z-20"
        >
          Undangan Digital Berkelas <br className="hidden md:block" />
          <span className="text-amber-500 italic">untuk Momen Sakral Anda</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25 }}
          className="relative max-w-2xl text-base md:text-lg text-slate-300 mb-10 md:mb-12 leading-relaxed px-4 z-20"
        >
          Pilih dari {themes.length} desain tematik eksklusif, kelola daftar tamu dan ucapan secara real-time, serta ubah isi undangan kapan saja tanpa menunggu antrean admin.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.35 }}
          className="relative flex flex-col sm:flex-row gap-4 w-full sm:w-auto z-20"
        >
          <button
            type="button"
            onClick={() => openOrderModal('premium', firstActiveTheme)}
            className="px-8 md:px-10 py-4 bg-amber-500 text-slate-950 rounded-xl font-bold text-xs md:text-sm tracking-widest uppercase hover:bg-amber-400 transition shadow-lg flex items-center gap-3 justify-center whitespace-nowrap"
          >
            Buat Undangan Sekarang
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <a
            href="#demo"
            className="px-8 md:px-10 py-4 bg-slate-900 border border-slate-700 text-slate-200 rounded-xl font-bold text-xs md:text-sm tracking-widest uppercase hover:bg-slate-800 hover:text-white transition justify-center flex items-center whitespace-nowrap"
          >
            Jelajahi Tema
          </a>
        </motion.div>
      </section>

      {/* ================= SHOWCASE TEMA ================= */}
      <section id="demo" className="py-20 md:py-28 bg-white px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-18">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
              Live Preview
            </span>
            <h2 className="text-3xl md:text-5xl font-serif mt-3 mb-4 text-slate-900">
              {themes.length} Pilihan Desain Eksklusif
            </h2>
            <p className="text-base text-slate-500 max-w-2xl mx-auto">
              Setiap tema dilengkapi pilihan palet warna dan demo interaktif sesuai paket layanan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {themes.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden hover:border-amber-300 hover:shadow-xl transition-all flex flex-col group"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200 relative">
                  <img
                    src={item.preview}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 right-4 px-3 py-1 bg-slate-900/85 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg">
                    Min. {item.minTier}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold font-serif text-slate-900 mb-2">{item.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">{item.desc}</p>

                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-[11px] font-semibold text-slate-400 mr-1">Warna:</span>
                    {item.colors.map((c) => (
                      <span
                        key={c.id}
                        title={c.name}
                        className={`w-4 h-4 rounded-full border border-white shadow-sm ${c.swatch}`}
                      ></span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <Link
                      href={item.demoSlug}
                      className="py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-[11px] font-bold uppercase tracking-wider hover:bg-slate-100 transition text-center whitespace-nowrap"
                    >
                      Demo Live
                    </Link>
                    <button
                      type="button"
                      onClick={() => openOrderModal(item.minTier, item.id)}
                      className="py-3 px-4 bg-slate-900 text-white rounded-xl text-[11px] font-bold uppercase tracking-wider hover:bg-amber-600 transition text-center whitespace-nowrap"
                    >
                      Pesan Tema
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FITUR ================= */}
      <section id="fitur" className="py-20 md:py-28 bg-slate-50 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-18">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
              Fitur Unggulan
            </span>
            <h2 className="text-3xl md:text-5xl font-serif mt-3 mb-4 text-slate-900">
              Dirancang Praktis untuk Pengantin
            </h2>
            <p className="text-base text-slate-500 max-w-2xl mx-auto">
              Kelola seluruh informasi acara, RSVP tamu, hingga tautan sebar WhatsApp dalam satu sistem terpadu.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'Buku Tamu & RSVP Real-Time', desc: 'Tamu mengisi ucapan dan konfirmasi hadir langsung dari undangan, lengkap dengan statistik otomatis.' },
              { title: 'Sapa Nama Tamu Personal', desc: 'Hasilkan link khusus per tamu melalui WhatsApp Helper sehingga nama tamu tampil elegan di sampul & preview WA.' },
              { title: 'Magic Edit Mandiri 24/7', desc: 'Revisi jadwal, ganti foto galeri, QRIS, ubah lagu, atau moderasi ucapan kapan pun secara mandiri.' },
              { title: 'Navigasi Google Maps & Kalender', desc: 'Tautan peta presisi dan tombol Simpan ke Google Calendar untuk acara Akad maupun Resepsi.' },
              { title: 'Kado Digital, QRIS & Kado Fisik', desc: 'Sediakan nomor rekening, e-wallet, gambar QRIS opsional, serta alamat pengiriman kado.' },
              { title: 'Love Story & Video Pre-Wedding', desc: 'Tampilkan linimasa perjalanan cinta dan sematkan video pre-wedding YouTube berkualitas tinggi.' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-amber-200 hover:shadow-lg transition"
              >
                <div className="text-xs font-mono font-bold text-amber-600 mb-3">0{i + 1}</div>
                <h3 className="text-lg font-bold font-serif text-slate-900 mb-2.5">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LANGKAH ================= */}
      <section id="langkah" className="py-20 md:py-24 bg-white px-6 border-t border-slate-200">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 mb-4">3 Langkah Praktis</h2>
          <p className="text-base text-slate-500 mb-14">Proses cepat dari pemesanan hingga siap disebar ke tamu undangan.</p>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { step: '1', title: 'Konsultasi via WhatsApp', desc: 'Pilih paket dan tema favorit Anda lalu hubungi admin untuk konfirmasi jadwal dan pembayaran.' },
              { step: '2', title: 'Terima Link & Isi Data', desc: 'Setelah deal, admin mengirimkan tautan onboarding pribadi untuk melengkapi foto, acara, dan lagu.' },
              { step: '3', title: 'Aktif & Siap Disebar', desc: 'Undangan langsung terbit dan dapat dibagikan ke WhatsApp dengan sapaan nama tamu personal.' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-center text-2xl font-bold text-amber-700 mb-5">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm max-w-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING (SYNCED WITH TIER_CONFIG) ================= */}
      <section id="harga" className="py-20 md:py-28 bg-slate-950 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.35em] uppercase text-amber-400">
              Investasi Momen
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white mt-3 mb-4">
              Pilih Paket Terbaik
            </h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto">
              Fitur transparan dan konsisten antara penawaran, editor, dan halaman undangan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {TIER_ORDER.map((tId) => {
              const cfg = TIER_CONFIG[tId];
              const isRec = Boolean(cfg.recommended);

              return (
                <div
                  key={tId}
                  className={`p-8 md:p-9 rounded-3xl flex flex-col justify-between transition ${
                    isRec
                      ? 'bg-gradient-to-b from-amber-600 to-amber-800 text-white shadow-2xl border border-amber-400/50'
                      : 'bg-slate-900 border border-slate-800 text-white hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-serif">{cfg.name}</h3>
                      {isRec && (
                        <span className="bg-slate-950 text-amber-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg">
                          Populer
                        </span>
                      )}
                    </div>
                    <p className={`text-sm mb-6 ${isRec ? 'text-amber-100' : 'text-slate-400'}`}>
                      {cfg.tagline}
                    </p>

                    <div className="mb-8">
                      <span
                        className={`text-xs line-through block mb-1 tabular-nums ${
                          isRec ? 'text-amber-200/75' : 'text-slate-500'
                        }`}
                      >
                        {formatRupiah(cfg.originalPrice)}
                      </span>
                      <div className="text-4xl font-bold tabular-nums">{formatRupiah(cfg.price)}</div>
                    </div>

                    <ul className="space-y-3.5 mb-8 text-sm">
                      {cfg.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2.5 ${
                            feat.included ? '' : 'opacity-45'
                          }`}
                        >
                          <span className={isRec ? 'text-amber-200' : 'text-amber-400'}>
                            {feat.included ? '✓' : '✕'}
                          </span>
                          <span>{feat.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openOrderModal(tId, tId === 'basic' ? 'luxury' : tId === 'premium' ? 'botanical' : 'heritage')}
                    className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition whitespace-nowrap ${
                      isRec
                        ? 'bg-slate-950 text-white hover:bg-white hover:text-slate-950'
                        : 'bg-slate-800 text-white hover:bg-amber-500 hover:text-slate-950'
                    }`}
                  >
                    Pesan Paket {cfg.name}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-amber-400 transition"
            >
              Butuh konsultasi terlebih dahulu? Hubungi Admin via WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white py-14 border-t border-slate-100 text-center px-6">
        <div className="text-xl font-serif font-bold mb-3 text-slate-900">
          Flux<span className="italic text-amber-600">Wedding</span>
        </div>
        <p className="text-slate-500 text-xs md:text-sm max-w-md mx-auto mb-5 leading-relaxed">
          Membantu pasangan membagikan kabar bahagia dengan cara yang elegan, praktis, dan terukur.
        </p>
        <p className="text-[11px] text-slate-400 uppercase tracking-[0.25em]">
          © {new Date().getFullYear()} FluxWedding.id
        </p>
      </footer>
    </div>
  );
}
