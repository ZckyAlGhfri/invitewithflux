'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_ITEMS = [
  {
    q: 'Berapa lama proses pembuatan undangan hingga siap disebar?',
    a: 'Setelah pesanan dikonfirmasi via WhatsApp, Anda langsung menerima tautan formulir pengisian data. Begitu data dan foto selesai diisi, undangan langsung aktif saat itu juga tanpa menunggu berhari-hari.',
  },
  {
    q: 'Apakah data seperti tanggal, foto, atau rekening bisa diubah nanti?',
    a: 'Bisa. Untuk paket Premium dan Exclusive, Anda mendapat akses Magic Edit 24/7 untuk memperbarui foto, jadwal acara, rekening, QRIS, hingga lokasi kapan saja. Pada paket Basic, revisi bisa dibantu admin.',
  },
  {
    q: 'Bagaimana cara tamu mengirim tanda kasih melalui QRIS?',
    a: 'Pada paket Premium dan Exclusive, bagian Wedding Gift menyediakan tab khusus QRIS lengkap dengan tombol Unduh Kartu QRIS (berdesain rapi sesuai tema), Bagikan QRIS, dan Perbesar — jadi tamu tidak perlu repot screenshot.',
  },
  {
    q: 'Apakah nama tamu yang diundang bisa tampil otomatis di undangan?',
    a: 'Ya, semua paket sudah mendukung sapaan nama tamu personal via parameter link (?to=Nama+Tamu). Khusus Premium dan Exclusive, nama tamu juga ikut tampil pada pratinjau kartu WhatsApp saat link dikirim.',
  },
  {
    q: 'Apakah masa aktif undangan bisa diperpanjang jika acara mundur?',
    a: 'Tentu bisa. Masa aktif mulai dari 3 bulan (Basic), 6 bulan (Premium), hingga 1 tahun (Exclusive), dan dapat diperpanjang kapan saja cukup dengan menghubungi admin melalui WhatsApp.',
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
