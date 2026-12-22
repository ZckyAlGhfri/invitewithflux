'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_ITEMS = [
  {
    q: 'Apa yang dimaksud dengan Slug / Link Undangan?',
    a: 'Slug adalah bagian akhir alamat tautan undangan Anda — misalnya nama-pasangan pada alamat website. Di paket Basic dan Premium link dibuat otomatis agar rapi, sedangkan di paket Exclusive Anda bebas menentukan nama link pilihan sendiri (Custom Slug).',
  },
  {
    q: 'Apa itu Magic Edit? Apakah saya harus login atau bikin akun?',
    a: 'Tidak perlu membuat akun atau mengingat password. Magic Edit adalah satu tautan rahasia khusus milik Anda untuk mengubah foto, jam acara, lokasi, rekening, hingga warna tema kapan saja selama masa aktif undangan berlangsung (tersedia di paket Premium & Exclusive).',
  },
  {
    q: 'Apa gunanya Dashboard RSVP & Ekspor PDF untuk acara saya?',
    a: 'Setiap kali tamu mengisi konfirmasi kehadiran dan doa di undangan, datanya otomatis terkumpul rapi di satu halaman. Anda bisa langsung melihat berapa tamu yang pasti hadir atau berhalangan, lalu mengunduhnya menjadi daftar resmi PDF (paket Exclusive) atau CSV untuk panitia penerima tamu.',
  },
  {
    q: 'Bagaimana cara mengirim undangan dengan nama tamu yang berbeda-beda?',
    a: 'Di dalam panel pengiriman Anda cukup mengetik nama tamu (misalnya “Budi & Keluarga”), lalu sistem otomatis menyiapkan link personal beserta pesan WhatsApp yang siap dikirim. Nama tamu akan langsung muncul di sampul undangan saat mereka membukanya.',
  },
  {
    q: 'Bagaimana alur pemesanan sampai undangan siap disebarkan?',
    a: 'Pilih paket dan tema favorit lalu hubungi admin via WhatsApp untuk konfirmasi. Setelah itu Anda menerima link formulir pengisian data yang mudah diisi dari HP. Begitu data dan foto selesai disimpan, undangan langsung aktif saat itu juga.',
  },
  {
    q: 'Apakah masa aktif undangan bisa diperpanjang jika acara mundur?',
    a: 'Tentu bisa. Masa aktif mulai dari 3 bulan (Basic), 6 bulan (Premium), hingga 1 tahun (Exclusive). Jika acara berubah jadwal atau Anda ingin menyimpan undangan lebih lama, cukup hubungi admin WhatsApp kapan saja.',
  },
];

export default function LandingFaq({ shouldReduceMotion = false }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 px-5 sm:px-6 bg-[#FAF8F4] border-t border-slate-200/70"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#9A7422] mb-3">
            Pertanyaan Umum
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#0E0D0B] tracking-tight mb-3">
            Hal yang Sering Ditanyakan
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Ringkasan singkat seputar proses pemesanan, fitur unggulan, dan masa aktif undangan digital Anda.
          </p>
        </div>

        <div className="divide-y divide-slate-200/90 border-y border-slate-200/90">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0E0D0B] group-hover:text-[#9A7422] transition-colors leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-45 border-[#B5892E] text-[#9A7422] bg-[#FAF4E6]' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
