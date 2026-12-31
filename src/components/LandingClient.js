'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import OrderModal from '@/components/OrderModal';
import FluxMonogram from '@/components/BrandMark';
import LandingFaq from '@/components/LandingFaq';
import PortfolioSection from '@/components/PortfolioSection';
import {
  TIER_ORDER,
  TIER_CONFIG,
  mergeThemeSettings,
  formatRupiah,
} from '@/lib/tierConfig';

const LUXE_EASE = [0.22, 1, 0.36, 1];

const TIER_FILTER_OPTIONS = [
  { id: 'all', label: 'Semua' },
  { id: 'basic', label: 'Basic' },
  { id: 'premium', label: 'Premium' },
  { id: 'exclusive', label: 'Exclusive' },
];

const TIER_DISPLAY_LABEL = {
  basic: 'Basic',
  premium: 'Premium',
  exclusive: 'Exclusive',
};

function ResilientImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1C1915] via-[#2B251D] to-[#14120E] flex flex-col items-center justify-center p-4 text-center">
        <FluxMonogram size={40} dark />
        <span className="mt-3 font-serif text-sm text-[#E5CFA8]/90">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function SectionReveal({ children, className = '', delay = 0, y = 22, reduced = false }) {
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: LUXE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function LandingClient({ templateSettings = [], portfolioItems = [] }) {
  const shouldReduceMotion = useReducedMotion();
  const waNumber = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392';
  const waText = 'Halo InviteWithFlux, saya ingin berkonsultasi mengenai pembuatan undangan digital.';

  const themes = mergeThemeSettings(templateSettings).filter((t) => t.isActive);
  const firstActiveTheme = themes[0]?.id || 'luxury';

  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('premium');
  const [selectedTheme, setSelectedTheme] = useState(firstActiveTheme);

  const [activeFilter, setActiveFilter] = useState('all');
  const [previewTheme, setPreviewTheme] = useState(null);
  const [previewColorId, setPreviewColorId] = useState('');
  const [allThemesModalOpen, setAllThemesModalOpen] = useState(false);
  const [mobileSlideIndex, setMobileSlideIndex] = useState(0);
  const carouselRef = useRef(null);

  const filteredThemes =
    activeFilter === 'all' ? themes : themes.filter((t) => t.minTier === activeFilter);

  const openOrderModal = (tier = 'premium', theme = firstActiveTheme) => {
    setSelectedTier(tier);
    setSelectedTheme(theme);
    setOrderOpen(true);
  };

  const openThemePreview = (theme) => {
    setPreviewTheme(theme);
    setPreviewColorId(theme.colors[0]?.id || '');
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setMobileSlideIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || filteredThemes.length === 0) return;
    const cardWidth = el.firstChild?.offsetWidth || 280;
    const gap = 16;
    const idx = Math.round(el.scrollLeft / (cardWidth + gap));
    const clamped = Math.max(0, Math.min(filteredThemes.length - 1, idx));
    if (clamped !== mobileSlideIndex) {
      setMobileSlideIndex(clamped);
    }
  };

  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const target = el.children[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    setMobileSlideIndex(idx);
  };

  useEffect(() => {
    if (!previewTheme && !allThemesModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPreviewTheme(null);
        setAllThemesModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewTheme, allThemesModalOpen]);

  const heroMotion = (delay = 0, y = 20) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: LUXE_EASE },
        };

  const featureItems = [
    {
      num: '01.',
      title: 'Buku Tamu & RSVP Real-Time',
      desc: 'Tamu mengisi doa dan konfirmasi kehadiran langsung dari undangan, lengkap dengan rekap jumlah hadir otomatis di dashboard Anda.',
      span: 'lg:col-span-2',
    },
    {
      num: '02.',
      title: 'Sapa Nama Tamu Personal',
      desc: 'Hasilkan tautan khusus per tamu via WhatsApp Helper agar nama tamu tampil rapi di sampul undangan dan pratinjau pesan.',
      span: 'lg:col-span-1',
    },
    {
      num: '03.',
      title: 'Edit Mandiri 24 Jam',
      desc: 'Perbarui jadwal acara, foto galeri, gambar QRIS, pilihan lagu, atau moderasi ucapan kapan pun tanpa menunggu antrean admin.',
      span: 'lg:col-span-1',
    },
    {
      num: '04.',
      title: 'Navigasi Maps & Kalender',
      desc: 'Tautan Google Maps akurat dan tombol Simpan ke Google Calendar untuk acara Akad maupun Resepsi dalam satu ketukan.',
      span: 'lg:col-span-2',
    },
    {
      num: '05.',
      title: 'Kado Digital, QRIS & Kado Fisik',
      desc: 'Tampilkan nomor rekening bank, e-wallet, kode QRIS opsional, serta alamat pengiriman kado fisik dengan tombol salin cepat.',
      span: 'lg:col-span-2',
    },
    {
      num: '06.',
      title: 'Love Story & Video Pre-Wedding',
      desc: 'Susun linimasa perjalanan cinta Anda dan sematkan video pre-wedding YouTube beresolusi tinggi langsung di halaman undangan.',
      span: 'lg:col-span-1',
    },
  ];

  const previewActiveColor = previewTheme
    ? previewTheme.colors.find((c) => c.id === previewColorId) || previewTheme.colors[0]
    : null;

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

      {/* ================= NAVBAR (3-Zone Contract) ================= */}
      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/92 border-b border-slate-200/75 z-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3.5 flex justify-between items-center gap-8">
          <a
            href="#"
            className="flex items-center gap-2.5 font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#0E0D0B] whitespace-nowrap shrink-0"
          >
            <FluxMonogram size={32} dark />
            <span>
              Flux<span className="italic text-[#B5892E]">Wedding</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-600">
            <a
              href="#demo"
              className="hover:text-[#0E0D0B] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
            >
              Katalog Tema
            </a>
            <a
              href="#fitur"
              className="hover:text-[#0E0D0B] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
            >
              Keunggulan
            </a>
            <a
              href="#langkah"
              className="hover:text-[#0E0D0B] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
            >
              Cara Kerja
            </a>
            <a
              href="#harga"
              className="hover:text-[#0E0D0B] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
            >
              Paket Harga
            </a>
          </div>

          <button
            type="button"
            onClick={() => openOrderModal('premium', firstActiveTheme)}
            className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#0E0D0B] text-[#F5EFE4] text-xs font-semibold hover:bg-[#B5892E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pesan Sekarang
          </button>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative pt-32 sm:pt-40 md:pt-44 pb-20 sm:pb-28 md:pb-32 px-5 sm:px-6 flex flex-col items-center text-center bg-[#0B0A08] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] max-w-4xl h-[460px] md:h-[580px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.2)_0%,rgba(212,175,55,0.05)_45%,transparent_72%)] blur-3xl animate-ambient-breath pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 texture-obsidian opacity-70 pointer-events-none"
        />

        <motion.p
          {...heroMotion(0, 14)}
          className="relative text-xs font-medium tracking-[0.26em] text-[#D4AF37] mb-5 sm:mb-6 z-10"
        >
          Platform Undangan Digital
        </motion.p>

        <motion.h1
          {...heroMotion(0.12, 22)}
          className="relative text-[clamp(2.25rem,5.2vw,4.35rem)] font-serif leading-[1.08] tracking-tight text-[#FAF6EE] mb-6 sm:mb-7 max-w-4xl [text-wrap:balance] z-10"
        >
          Undangan Digital Berkelas{' '}
          <span className="text-[#D4AF37] italic font-normal">untuk Momen Sakral Anda</span>
        </motion.h1>

        <motion.p
          {...heroMotion(0.24, 18)}
          className="relative max-w-2xl text-[15px] sm:text-base md:text-lg text-[#C8C0B2] mb-9 sm:mb-11 leading-relaxed z-10"
        >
          Pilih dari {themes.length} tema siap pakai dengan ragam palet warna, kelola konfirmasi tamu secara langsung, dan perbarui detail acara kapan saja dari ponsel Anda.
        </motion.p>

        <motion.div
          {...heroMotion(0.36, 16)}
          className="relative flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto z-10"
        >
          <button
            type="button"
            onClick={() => openOrderModal('premium', firstActiveTheme)}
            className="px-7 sm:px-8 py-3.5 bg-[#D4AF37] text-[#0E0D0B] rounded-xl font-semibold text-sm hover:bg-[#E2C25E] transition-colors shadow-lg flex items-center gap-2.5 justify-center whitespace-nowrap cursor-pointer"
          >
            Buat Undangan Sekarang
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <a
            href="#demo"
            className="px-7 sm:px-8 py-3.5 bg-transparent border border-[#D4AF37]/35 text-[#F5EFE4] rounded-xl font-semibold text-sm hover:bg-white/[0.06] hover:border-[#D4AF37]/65 transition-colors justify-center flex items-center whitespace-nowrap"
          >
            Lihat Katalog Tema
          </a>
        </motion.div>

        <motion.div
          {...heroMotion(0.5, 12)}
          className="relative z-10 mt-14 sm:mt-16 pt-7 border-t border-white/10 w-full max-w-2xl flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#B5AD9E]"
        >
          <span>{themes.length} Tema Eksklusif</span>
          <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
          <span>Mulai Rp 49.000</span>
          <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
          <span>Edit Mandiri 24 Jam</span>
          <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
          <span>Aktif hingga 1 Tahun</span>
        </motion.div>
      </section>

      {/* ================= SHOWCASE TEMA (Mobile Carousel + Filter + Preview Modal) ================= */}
      <section id="demo" className="py-18 sm:py-24 md:py-28 bg-white px-5 sm:px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <SectionReveal reduced={shouldReduceMotion} className="text-center mb-8 sm:mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#A87F24] mb-2.5">
              Katalog Live Preview
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-[#0E0D0B] mb-3.5 [text-wrap:balance]">
              {themes.length} Pilihan Desain Eksklusif
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Setiap tema dilengkapi ragam palet warna dan simulasi paket interaktif di dalam halaman demo.
            </p>
          </SectionReveal>

          {/* Hairline expanding accent divider */}
          {shouldReduceMotion ? (
            <div className="w-16 h-px bg-[#D4AF37]/70 mx-auto mb-8" />
          ) : (
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: LUXE_EASE }}
              className="w-20 h-px bg-[#D4AF37]/80 mx-auto mb-8 origin-center"
            />
          )}

          {/* Filter tabs + Mobile "Lihat Semua" action */}
          <SectionReveal reduced={shouldReduceMotion} delay={0.08} className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-10">
            <div
              role="tablist"
              aria-label="Filter tema berdasarkan paket"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full no-scrollbar"
            >
              {TIER_FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.id;
                const count =
                  opt.id === 'all'
                    ? themes.length
                    : themes.filter((t) => t.minTier === opt.id).length;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(opt.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-[#0E0D0B]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="themeFilterActiveBg"
                        transition={{ duration: 0.28, ease: LUXE_EASE }}
                        className="absolute inset-0 bg-white rounded-lg shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 tabular-nums">
                      {opt.label} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAllThemesModalOpen(true)}
              className="md:hidden inline-flex items-center gap-2 text-xs font-semibold text-[#0E0D0B] border-b border-[#D4AF37] pb-0.5 whitespace-nowrap cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 text-[#B5892E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1.2" />
                <rect x="14" y="3" width="7" height="7" rx="1.2" />
                <rect x="3" y="14" width="7" height="7" rx="1.2" />
                <rect x="14" y="14" width="7" height="7" rx="1.2" />
              </svg>
              Lihat Semua ({filteredThemes.length})
            </button>
          </SectionReveal>

          {/* Theme Cards: Mobile Horizontal Snap Carousel / Desktop 3-Col Grid */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none -mx-5 px-5 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar"
          >
            {filteredThemes.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: Math.min(idx * 0.06, 0.3), ease: LUXE_EASE }}
                className="w-[82vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-center bg-[#FAF9F7] rounded-2xl border border-slate-200/90 overflow-hidden hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <button
                  type="button"
                  onClick={() => openThemePreview(item)}
                  className="aspect-[16/10] w-full overflow-hidden bg-[#191612] relative block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  aria-label={`Lihat detail dan warna tema ${item.name}`}
                >
                  <ResilientImage
                    src={item.preview}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <span className="absolute bottom-3 left-4 text-[11px] font-medium text-white/95 flex items-center gap-1.5">
                    Ketuk untuk detail &amp; warna
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 mb-1.5">
                    <span>Paket {TIER_DISPLAY_LABEL[item.minTier] || item.minTier}</span>
                    {item.category && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#1D5B40]">{item.category}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.colors.length} warna</span>
                  </div>

                  <h3 className="text-xl font-semibold font-serif text-[#0E0D0B] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-2 sm:line-clamp-none">
                    {item.desc}
                  </p>

                  <div className="flex items-center gap-2 mb-5">
                    {item.colors.slice(0, 6).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setPreviewTheme(item);
                          setPreviewColorId(c.id);
                        }}
                        title={c.name}
                        aria-label={`Pratinjau ${item.name} warna ${c.name}`}
                        className={`w-5 h-5 rounded-full border-2 border-white shadow-sm transition-transform hover:scale-110 cursor-pointer ${c.swatch}`}
                      />
                    ))}
                    {item.colors.length > 6 && (
                      <span className="text-[11px] text-slate-400 tabular-nums">
                        +{item.colors.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-auto">
                    <Link
                      href={`${item.demoSlug}?color=${item.colors[0]?.id || ''}&tier=exclusive`}
                      className="py-2.5 px-3 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-semibold hover:border-slate-400 hover:bg-slate-50 transition-colors text-center whitespace-nowrap"
                    >
                      Demo Live
                    </Link>
                    <button
                      type="button"
                      onClick={() => openThemePreview(item)}
                      className="py-2.5 px-3 bg-[#0E0D0B] text-white rounded-xl text-xs font-semibold hover:bg-[#B5892E] transition-colors text-center whitespace-nowrap cursor-pointer"
                    >
                      Pilih &amp; Warna
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Mobile Carousel Dots + Swipe Hint */}
          {filteredThemes.length > 1 && (
            <div className="flex md:hidden items-center justify-center gap-2 mt-5">
              {filteredThemes.map((item, idx) => {
                const active = idx === mobileSlideIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Lihat tema ${item.name}`}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-6 bg-[#B5892E]' : 'w-1.5 bg-slate-300'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================= FITUR (Editorial Asymmetric Bento) ================= */}
      <section id="fitur" className="py-18 sm:py-24 md:py-28 bg-[#F6F4F0] px-5 sm:px-6 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto">
          <SectionReveal reduced={shouldReduceMotion} className="text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#A87F24] mb-2.5">
              Fitur Unggulan
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-[#0E0D0B] mb-3.5 [text-wrap:balance]">
              Dirancang Praktis untuk Pengantin
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Kelola informasi acara, RSVP tamu, hingga tautan sebar WhatsApp dari satu halaman sederhana.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {featureItems.map((item, i) => (
              <motion.div
                key={item.num}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: i * 0.06, ease: LUXE_EASE }}
                className={`bg-white p-7 sm:p-8 rounded-2xl border border-slate-200/90 hover:border-[#D4AF37]/55 transition-colors flex flex-col justify-between ${item.span}`}
              >
                <div className="text-xs font-mono font-semibold text-[#A87F24] tabular-nums mb-4">
                  {item.num}
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-serif text-[#0E0D0B] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-[60ch]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LANGKAH PRAKTIS ================= */}
      <section id="langkah" className="py-18 sm:py-24 bg-white px-5 sm:px-6 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto text-center">
          <SectionReveal reduced={shouldReduceMotion} className="mb-12 sm:mb-16">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#A87F24] mb-2.5">
              Alur Pemesanan
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-[#0E0D0B] mb-3.5 [text-wrap:balance]">
              3 Langkah Praktis
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
              Dari pemesanan hingga undangan siap dibagikan ke seluruh tamu Anda.
            </p>
          </SectionReveal>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {/* Connecting gold hairline on desktop */}
            <div className="hidden md:block absolute top-8 left-[17%] right-[17%] h-px overflow-hidden" aria-hidden="true">
              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.9, delay: 0.15, ease: LUXE_EASE }}
                className="w-full h-full bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/80 to-[#D4AF37]/20 origin-left"
              />
            </div>

            {[
              { step: '1', title: 'Pilih Paket & Tema', desc: 'Tentukan paket dan tema favorit Anda, lalu konfirmasi jadwal acara melalui WhatsApp admin.' },
              { step: '2', title: 'Isi Data Undangan', desc: 'Terima tautan pengisian data pribadi untuk melengkapi foto, lokasi acara, rekening, dan musik.' },
              { step: '3', title: 'Aktif & Siap Disebar', desc: 'Undangan langsung terbit dan siap dikirimkan ke tamu dengan sapaan nama personal.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.68, delay: 0.1 + i * 0.12, ease: LUXE_EASE }}
                className="relative flex flex-col items-center"
              >
                <div className="relative z-10 w-16 h-16 bg-[#FAF6EE] rounded-2xl border border-[#D4AF37]/45 flex items-center justify-center text-2xl font-serif font-semibold text-[#8A6619] mb-5 tabular-nums shadow-sm">
                  {item.step}
                </div>
                <h3 className="font-semibold font-serif text-xl text-[#0E0D0B] mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING (Standout Luxury Motion) ================= */}
      <section id="harga" className="py-20 sm:py-28 bg-[#0B0A08] px-5 sm:px-6 relative overflow-hidden">
        {/* Ambient breathing radial glows */}
        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl h-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16)_0%,rgba(212,175,55,0.04)_50%,transparent_75%)] blur-3xl animate-ambient-breath pointer-events-none"
        />
        <div aria-hidden="true" className="absolute inset-0 texture-obsidian opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <SectionReveal reduced={shouldReduceMotion} className="text-center mb-14 sm:mb-18">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#D4AF37] mb-3">
              Investasi Momen
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-[#FAF6EE] mb-4 [text-wrap:balance]">
              Pilih Paket Terbaik
            </h2>
            <p className="text-[#B5AD9E] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Transparan dari awal hingga hari bahagia — seluruh fitur di setiap paket sesuai dengan demo yang Anda lihat.
            </p>
            {shouldReduceMotion ? (
              <div className="w-20 h-px bg-[#D4AF37]/70 mx-auto mt-7" />
            ) : (
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.85, delay: 0.15, ease: LUXE_EASE }}
                className="w-24 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-7 origin-center"
              />
            )}
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {TIER_ORDER.map((tId, cardIdx) => {
              const cfg = TIER_CONFIG[tId];
              const isRec = Boolean(cfg.recommended);
              const isExclusive = tId === 'exclusive';
              const entryDelay = shouldReduceMotion ? 0 : isRec ? 0.08 : cardIdx === 0 ? 0.16 : 0.24;

              return (
                <motion.div
                  key={tId}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: isRec ? 42 : 30,
                          scale: isRec ? 0.94 : 0.97,
                        }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6, transition: { duration: 0.28, ease: LUXE_EASE } }}
                  transition={{ duration: 0.82, delay: entryDelay, ease: LUXE_EASE }}
                  className={`relative rounded-3xl p-7 sm:p-9 flex flex-col justify-between overflow-hidden ${
                    isRec
                      ? 'bg-gradient-to-b from-[#6B4A14] via-[#4A320C] to-[#231808] text-[#FAF6EE] border border-[#E5C675]/65 shadow-[0_28px_70px_-24px_rgba(212,175,55,0.35)] lg:-mt-3 lg:mb-3'
                      : isExclusive
                      ? 'bg-gradient-to-b from-[#171410] to-[#0F0D0A] text-[#FAF6EE] border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]'
                      : 'bg-[#12110E] text-[#FAF6EE] border border-white/10 hover:border-white/25'
                  }`}
                >
                  {/* Top specular hairline for Premium & Exclusive */}
                  {(isRec || isExclusive) && (
                    <div
                      aria-hidden="true"
                      className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent ${
                        isRec ? 'via-[#F2DDA0]' : 'via-[#D4AF37]/60'
                      } to-transparent`}
                    />
                  )}

                  {/* GPU-only diagonal champagne light sweep on Premium */}
                  {isRec && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F6E4B5]/14 to-transparent animate-gold-sweep"
                    />
                  )}

                  {/* Subtle dark brass sheen on Exclusive */}
                  {isExclusive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#D4AF37]/8 to-transparent animate-sheen-dark"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3 mb-1.5">
                      <h3 className="text-2xl sm:text-3xl font-serif text-[#FAF6EE]">
                        {cfg.name}
                      </h3>
                      {isRec && (
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#F2D58A]">
                          Paling Diminati
                        </span>
                      )}
                      {isExclusive && (
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C8A656]">
                          Lengkap
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm mb-7 ${
                        isRec ? 'text-[#EDE0C4]' : 'text-[#A9A194]'
                      }`}
                    >
                      {cfg.tagline}
                    </p>

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.65, delay: entryDelay + 0.12, ease: LUXE_EASE }}
                      className="mb-8 pb-7 border-b border-white/12"
                    >
                      <span
                        className={`text-xs line-through block mb-1 tabular-nums ${
                          isRec ? 'text-[#E8D5A8]/70' : 'text-[#7F786C]'
                        }`}
                      >
                        {formatRupiah(cfg.originalPrice)}
                      </span>
                      <div className="text-4xl sm:text-[2.65rem] font-serif font-semibold tabular-nums tracking-tight text-[#FAF6EE]">
                        {formatRupiah(cfg.price)}
                      </div>
                    </motion.div>

                    <ul className="space-y-3.5 mb-9 text-sm">
                      {cfg.features.map((feat, idx) => (
                        <motion.li
                          key={idx}
                          initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                          whileInView={{ opacity: feat.included ? 1 : 0.45, x: 0 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{
                            duration: 0.45,
                            delay: entryDelay + 0.16 + idx * 0.045,
                            ease: LUXE_EASE,
                          }}
                          className={`flex items-start gap-2.5 leading-snug ${
                            feat.included ? 'text-[#F3EEE4]' : 'text-[#A9A194]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 shrink-0 ${
                              feat.included
                                ? isRec
                                  ? 'text-[#F2D58A]'
                                  : 'text-[#D4AF37]'
                                : 'text-[#7F786C]'
                            }`}
                            aria-hidden="true"
                          >
                            {feat.included ? (
                              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M6 6l12 12M18 6l-12 12" />
                              </svg>
                            )}
                          </span>
                          <span>{feat.label}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 space-y-2.5">
                    <motion.button
                      type="button"
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      onClick={() =>
                        openOrderModal(
                          tId,
                          tId === 'basic'
                            ? 'luxury'
                            : tId === 'premium'
                            ? 'botanical'
                            : 'heritage'
                        )
                      }
                      className={`w-full py-3.5 rounded-xl font-semibold text-xs tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                        isRec
                          ? 'bg-[#E5C675] text-[#0E0D0B] hover:bg-[#F3DC9E]'
                          : isExclusive
                          ? 'bg-[#D4AF37]/15 text-[#F2D58A] border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#0E0D0B]'
                          : 'bg-white/10 text-[#FAF6EE] hover:bg-white/20'
                      }`}
                    >
                      Pesan Paket {cfg.name}
                    </motion.button>

                    <Link
                      href={`/demo-${tId === 'basic' ? 'luxury' : tId === 'premium' ? 'botanical' : 'heritage'}?tier=${tId}`}
                      className="block text-center text-xs text-[#C8C0B2] hover:text-[#F2D58A] transition-colors py-1"
                    >
                      Coba demo paket {cfg.name} →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <SectionReveal reduced={shouldReduceMotion} delay={0.18} className="mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-xl mx-auto">
            <Link
              href="/fitur"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#F2D58A] hover:bg-[#D4AF37]/20 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              Detail Fitur &amp; Perbandingan Paket
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#E6DFD3] hover:border-[#D4AF37]/45 hover:text-[#F2D58A] hover:bg-white/[0.08] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              Konsultasi via WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </SectionReveal>
        </div>
      </section>

      {/* ================= PORTOFOLIO & ULASAN ================= */}
      <PortfolioSection items={portfolioItems} shouldReduceMotion={shouldReduceMotion} />

      {/* ================= FAQ ================= */}
      <LandingFaq shouldReduceMotion={shouldReduceMotion} />

      {/* ================= FOOTER ================= */}
      <footer className="bg-white py-14 border-t border-slate-200/75 text-center px-6">
        <SectionReveal reduced={shouldReduceMotion} y={14} className="flex flex-col items-center">
          <div className="flex items-center gap-2.5 text-xl font-serif font-semibold mb-3 text-[#0E0D0B]">
            <FluxMonogram size={30} dark />
            <span>
              Flux<span className="italic text-[#B5892E]">Wedding</span>
            </span>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto mb-5 leading-relaxed">
            Membantu pasangan membagikan kabar bahagia dengan cara yang elegan, praktis, dan rapi.
          </p>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} InviteWithFlux ·{' '}
            <Link href="/ketentuan" className="hover:text-[#0E0D0B] underline underline-offset-4 transition-colors">
              Syarat &amp; Ketentuan
            </Link>
          </p>
        </SectionReveal>
      </footer>

      {/* ================= THEME DETAIL & COLOR PREVIEW MODAL ================= */}
      <AnimatePresence>
        {previewTheme && previewActiveColor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreviewTheme(null)}
            className="fixed inset-0 z-[140] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label={`Detail tema ${previewTheme.name}`}
          >
            <motion.div
              initial={{ y: 44, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 32, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: LUXE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg bg-[#FCFBF9] rounded-t-[1.75rem] sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full bg-[#191612] shrink-0">
                <ResilientImage
                  src={previewTheme.preview}
                  alt={previewTheme.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setPreviewTheme(null)}
                  aria-label="Tutup detail tema"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm text-white border border-white/20 flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-xs text-[#F2D58A] font-medium mb-0.5">
                    Minimal paket {TIER_DISPLAY_LABEL[previewTheme.minTier] || previewTheme.minTier}
                    {previewTheme.category ? ` · ${previewTheme.category}` : ''}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-serif">{previewTheme.name}</h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
                <p className="text-sm text-slate-600 leading-relaxed">{previewTheme.desc}</p>

                {Array.isArray(previewTheme.features) && previewTheme.features.length > 0 && (
                  <p className="text-xs text-slate-500 border-y border-slate-200 py-3">
                    {previewTheme.features.join('  ·  ')}
                  </p>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-slate-700">
                      Pilih Palet Warna
                    </span>
                    <span className="text-xs text-[#8A6619] font-medium">
                      {previewActiveColor.name}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {previewTheme.colors.map((col) => {
                      const active = col.id === previewActiveColor.id;
                      const isSignatureLocked = Boolean(col.minTier && col.minTier !== previewTheme.minTier);
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => setPreviewColorId(col.id)}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0E0D0B] bg-[#0E0D0B]/5 text-[#0E0D0B]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className={`w-4 h-4 rounded-full border border-black/15 shrink-0 ${col.swatch}`} />
                            <span className="text-xs font-medium truncate">{col.name}</span>
                          </span>
                          {isSignatureLocked && (
                            <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-[#8A6619]">
                              {col.minTier === 'exclusive' ? 'Excl' : 'Prem'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2.5">
                    Di halaman demo Anda juga dapat mencoba simulasi fitur Basic, Premium, dan Exclusive.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 border-t border-slate-200 bg-white grid grid-cols-2 gap-3 shrink-0">
                <Link
                  href={`${previewTheme.demoSlug}?color=${previewActiveColor.id}&tier=${previewActiveColor.minTier || previewTheme.minTier}`}
                  onClick={() => setPreviewTheme(null)}
                  className="py-3 px-4 rounded-xl border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-colors text-center whitespace-nowrap"
                >
                  Demo Live
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const targetTier = previewActiveColor.minTier || previewTheme.minTier;
                    const targetTheme = previewTheme.id;
                    setPreviewTheme(null);
                    openOrderModal(targetTier, targetTheme);
                  }}
                  className="py-3 px-4 rounded-xl bg-[#0E0D0B] text-white text-xs font-semibold hover:bg-[#B5892E] transition-colors text-center whitespace-nowrap cursor-pointer"
                >
                  Pesan Tema Ini
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MOBILE "LIHAT SEMUA TEMA" GRID MODAL ================= */}
      <AnimatePresence>
        {allThemesModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setAllThemesModalOpen(false)}
            className="fixed inset-0 z-[135] bg-black/60 backdrop-blur-sm flex items-end justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Semua Pilihan Tema"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25, ease: LUXE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-[#FCFBF9] rounded-t-[1.75rem] shadow-2xl border-t border-slate-200 max-h-[86vh] flex flex-col"
            >
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif font-semibold text-[#0E0D0B]">
                    Daftar Tema ({filteredThemes.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Ketuk tema untuk memilih warna atau membuka demo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAllThemesModalOpen(false)}
                  aria-label="Tutup daftar tema"
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-4 overflow-y-auto grid grid-cols-2 gap-3">
                {filteredThemes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAllThemesModalOpen(false);
                      openThemePreview(item);
                    }}
                    className="text-left bg-white rounded-2xl border border-slate-200 overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <div className="aspect-[16/10] bg-[#191612]">
                      <ResilientImage
                        src={item.preview}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-[11px] text-[#A87F24] font-medium">
                        {TIER_DISPLAY_LABEL[item.minTier] || item.minTier} · {item.colors.length} warna
                      </p>
                      <p className="text-sm font-serif font-semibold text-[#0E0D0B] truncate mt-0.5">
                        {item.name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
