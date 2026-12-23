'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import FluxMonogram from '@/components/BrandMark';
import { getThemeById, getTierConfig } from '@/lib/tierConfig';

const LUXE_EASE = [0.22, 1, 0.36, 1];

export default function PortfolioSection({ items = [], shouldReduceMotion = false }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section
      id="portofolio"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-[#FAF8F4] border-t border-slate-200/75"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUXE_EASE }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A7422] mb-3">
            Portofolio &amp; Ulasan Terkurasi
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#0E0D0B] leading-tight mb-4">
            Kisah Nyata, Momen yang Dikenang
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Contoh undangan dan cerita jujur dari pasangan yang telah mengizinkan karyanya ditampilkan oleh InviteWithFlux.
          </p>
        </motion.div>

        <div className={`grid gap-6 sm:gap-7 ${items.length === 1 ? 'max-w-md mx-auto' : items.length === 2 ? 'sm:grid-cols-2 max-w-3xl mx-auto' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {items.map((item, idx) => {
            const themeMeta = getThemeById(item.theme);
            const tierMeta = getTierConfig(item.tier);
            const coupleLabel = [item.nama_wanita, item.nama_pria].filter(Boolean).join(' & ') || 'Pasangan Bahagia';
            const canLink = item.portfolio_consent === 'with_link' && item.slug;
            const rating = Number(item.testimonial_rating) || 0;

            return (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: LUXE_EASE }}
                className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-stone-900/5 transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#16130F] overflow-hidden">
                  {item.foto_sampul ? (
                    <img
                      src={item.foto_sampul}
                      alt={`Undangan ${coupleLabel}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                      <FluxMonogram size={42} dark />
                    </div>
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(14,13,11,0.78) 6%, rgba(14,13,11,0.12) 55%, transparent 100%)',
                    }}
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-[#FAF6EE]">
                    <div className="min-w-0">
                      <p className="font-serif italic text-lg leading-tight truncate">{coupleLabel}</p>
                      <p className="text-[11px] text-[#E5CFA8]/90 mt-0.5 truncate">
                        {themeMeta.name} · Paket {tierMeta.name}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {rating > 0 && (
                    <div className="flex items-center gap-0.5 mb-3" aria-label={`Rating ${rating} dari 5`}>
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <svg
                          key={sIdx}
                          className={`w-3.5 h-3.5 ${sIdx < rating ? 'text-[#C89B2D]' : 'text-slate-200'}`}
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                  )}

                  {item.testimonial_text ? (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic mb-4">
                      &ldquo;{item.testimonial_text}&rdquo;
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 italic mb-4">
                      Undangan telah tayang menggunakan tema {themeMeta.name}.
                    </p>
                  )}

                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-400">
                      {canLink ? 'Tautan diizinkan pasangan' : 'Pratinjau kartu terkurasi'}
                    </span>
                    {canLink ? (
                      <Link
                        href={`/${item.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#8A6619] hover:text-[#0E0D0B] transition-colors whitespace-nowrap"
                      >
                        Lihat Undangan →
                      </Link>
                    ) : (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Privasi Terjaga
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
