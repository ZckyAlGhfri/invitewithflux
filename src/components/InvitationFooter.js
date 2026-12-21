'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const IconClose = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
);
const IconCode = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
);
const IconPalette = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
);
const IconSparkles = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
);
const IconChat = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
);
const IconExternal = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
);

function getFooterThemeStyles(theme, colorVariant) {
  if (theme === 'botanical') {
    const map = {
      sage: {
        wrap: 'text-[#253629]',
        muted: 'text-[#546B57]',
        link: 'text-[#2E4632] hover:text-[#1D2F20]',
        divider: 'bg-[#B9CBB2]',
        modal: 'bg-[#FCFDFB] text-[#253629] border-[#CEDBC6]',
        modalRow: 'bg-[#F2F6EF] border-[#D8E3D2]',
        icon: 'text-[#4B6B4F]',
        btn: 'bg-[#2E4632] text-white hover:bg-[#3F5E44]',
        btnGhost: 'border-[#CEDBC6] text-[#2E4632] hover:bg-[#EFF4EC]',
      },
      terracotta: {
        wrap: 'text-[#4A261A]',
        muted: 'text-[#7E5445]',
        link: 'text-[#8F4026] hover:text-[#662B18]',
        divider: 'bg-[#DEC0AE]',
        modal: 'bg-[#FFFCFA] text-[#4A261A] border-[#E6C7B5]',
        modalRow: 'bg-[#FAF1EB] border-[#EAD0C0]',
        icon: 'text-[#A85032]',
        btn: 'bg-[#8F4026] text-white hover:bg-[#A64E31]',
        btnGhost: 'border-[#E6C7B5] text-[#8F4026] hover:bg-[#F7ECE4]',
      },
      blush: {
        wrap: 'text-[#4A2934]',
        muted: 'text-[#825966]',
        link: 'text-[#7E3F53] hover:text-[#5B2C3B]',
        divider: 'bg-[#E2C2CC]',
        modal: 'bg-[#FFFCFD] text-[#4A2934] border-[#E8CCD4]',
        modalRow: 'bg-[#FBF1F4] border-[#ECD5DC]',
        icon: 'text-[#A05069]',
        btn: 'bg-[#7E3F53] text-white hover:bg-[#944D64]',
        btnGhost: 'border-[#E8CCD4] text-[#7E3F53] hover:bg-[#F9EDF1]',
      },
      olive: {
        wrap: 'text-[#31361F]',
        muted: 'text-[#666C4D]',
        link: 'text-[#4B5326] hover:text-[#333919]',
        divider: 'bg-[#C7CCA8]',
        modal: 'bg-[#FDFDF9] text-[#31361F] border-[#D1D5BA]',
        modalRow: 'bg-[#F3F4EB] border-[#D9DCC5]',
        icon: 'text-[#5C6631]',
        btn: 'bg-[#4B5326] text-white hover:bg-[#5E6831]',
        btnGhost: 'border-[#D1D5BA] text-[#4B5326] hover:bg-[#F0F1E7]',
      },
    };
    return map[colorVariant] || map.sage;
  }

  if (theme === 'classic') {
    const map = {
      emerald: {
        wrap: 'text-[#1B2E25]',
        muted: 'text-[#53685D]',
        link: 'text-[#1D3E31] hover:text-[#11261E]',
        divider: 'bg-[#C2CFC7]',
        modal: 'bg-[#FCFBF7] text-[#1B2E25] border-[#B8C6BD]',
        modalRow: 'bg-[#F2F5F2] border-[#CED9D2]',
        icon: 'text-[#2D5142]',
        btn: 'bg-[#1D3E31] text-[#FCFBF7] hover:bg-[#275140]',
        btnGhost: 'border-[#B8C6BD] text-[#1D3E31] hover:bg-[#EDF2EE]',
      },
      sapphire: {
        wrap: 'text-[#1A2639]',
        muted: 'text-[#515F73]',
        link: 'text-[#1D3252] hover:text-[#122036]',
        divider: 'bg-[#C1CCD9]',
        modal: 'bg-[#FCFBF7] text-[#1A2639] border-[#B9C5D4]',
        modalRow: 'bg-[#F1F4F8] border-[#CFD8E4]',
        icon: 'text-[#2F4A73]',
        btn: 'bg-[#1D3252] text-[#FCFBF7] hover:bg-[#28436D]',
        btnGhost: 'border-[#B9C5D4] text-[#1D3252] hover:bg-[#ECF0F6]',
      },
      ruby: {
        wrap: 'text-[#3A1E24]',
        muted: 'text-[#745158]',
        link: 'text-[#5E2531] hover:text-[#401820]',
        divider: 'bg-[#D7C0C4]',
        modal: 'bg-[#FCFBF7] text-[#3A1E24] border-[#CEB6BA]',
        modalRow: 'bg-[#F8F2F3] border-[#E0CFD2]',
        icon: 'text-[#7E3443]',
        btn: 'bg-[#5E2531] text-[#FCFBF7] hover:bg-[#74303E]',
        btnGhost: 'border-[#CEB6BA] text-[#5E2531] hover:bg-[#F3EAEC]',
      },
      gold: {
        wrap: 'text-[#332717]',
        muted: 'text-[#6E5C42]',
        link: 'text-[#6A4E1E] hover:text-[#473413]',
        divider: 'bg-[#D6C6AA]',
        modal: 'bg-[#FCFBF7] text-[#332717] border-[#CEBC9B]',
        modalRow: 'bg-[#F7F3EA] border-[#E0D4BE]',
        icon: 'text-[#8C6A2E]',
        btn: 'bg-[#543E1A] text-[#FCFBF7] hover:bg-[#6A4E22]',
        btnGhost: 'border-[#CEBC9B] text-[#543E1A] hover:bg-[#F3EDE0]',
      },
      monochrome: {
        wrap: 'text-[#242321]',
        muted: 'text-[#64615C]',
        link: 'text-[#2C2A27] hover:text-black',
        divider: 'bg-[#CBC8C2]',
        modal: 'bg-[#FCFBF7] text-[#242321] border-[#C7C4BE]',
        modalRow: 'bg-[#F3F2EE] border-[#DAD7D1]',
        icon: 'text-[#4E4C47]',
        btn: 'bg-[#242321] text-[#FCFBF7] hover:bg-[#3A3834]',
        btnGhost: 'border-[#C7C4BE] text-[#242321] hover:bg-[#EFEDE8]',
      },
    };
    return map[colorVariant] || map.emerald;
  }

  if (theme === 'heritage') {
    const isLight = colorVariant === 'ivory-gold';
    if (isLight) {
      return {
        wrap: 'text-[#2D2216]',
        muted: 'text-[#6D5B47]',
        link: 'text-[#8D641C] hover:text-[#634411]',
        divider: 'bg-[#C59B43]/50',
        modal: 'bg-[#FBF7F0] text-[#2D2216] border-[#C59B43]/55',
        modalRow: 'bg-[#F4ECDD] border-[#C59B43]/30',
        icon: 'text-[#9A7024]',
        btn: 'bg-[#2D2216] text-[#F8F3EA] hover:bg-[#433322]',
        btnGhost: 'border-[#C59B43]/55 text-[#2D2216] hover:bg-[#F1E8D7]',
      };
    }
    const baseBg =
      colorVariant === 'indigo-batik'
        ? 'bg-[#131D31] border-[#D3A85E]/40'
        : colorVariant === 'maroon'
        ? 'bg-[#311318] border-[#D4A359]/40'
        : 'bg-[#231A14] border-[#C89B54]/40';
    return {
      wrap: 'text-[#F8EFE2]',
      muted: 'text-[#CBBBA6]/80',
      link: 'text-[#E1B66B] hover:text-[#F0CB85]',
      divider: 'bg-[#C89B54]/40',
      modal: `${baseBg} text-[#F8EFE2]`,
      modalRow: 'bg-white/[0.04] border-[#C89B54]/25',
      icon: 'text-[#E1B66B]',
      btn: 'bg-[#D6A65A] text-[#1D1510] hover:bg-[#E4B86F]',
      btnGhost: 'border-[#C89B54]/45 text-[#F8EFE2] hover:bg-white/[0.06]',
    };
  }

  if (theme === 'modern') {
    return {
      wrap: 'text-[#F6F2EA]',
      muted: 'text-[#F6F2EA]/55',
      link: 'text-[#E8C587] hover:text-white',
      divider: 'bg-white/20',
      modal: 'bg-[#141311] text-[#F6F2EA] border-white/15',
      modalRow: 'bg-white/[0.03] border-white/10',
      icon: 'text-[#E8C587]',
      btn: 'bg-[#F6F2EA] text-[#11100E] hover:bg-white',
      btnGhost: 'border-white/25 text-[#F6F2EA] hover:bg-white/[0.06]',
    };
  }

  // luxury (unified dark obsidian)
  const luxAccents = {
    gold: { link: 'text-amber-300 hover:text-amber-200', icon: 'text-amber-300', btn: 'bg-amber-300 text-[#0B0D14] hover:bg-amber-200', border: 'border-amber-300/25' },
    silver: { link: 'text-slate-200 hover:text-white', icon: 'text-slate-200', btn: 'bg-slate-200 text-[#0B0D14] hover:bg-white', border: 'border-slate-300/25' },
    'rose-gold': { link: 'text-rose-300 hover:text-rose-200', icon: 'text-rose-300', btn: 'bg-rose-300 text-[#0B0D14] hover:bg-rose-200', border: 'border-rose-300/25' },
  };
  const la = luxAccents[colorVariant] || luxAccents.gold;
  return {
    wrap: 'text-[#F4EFE6]',
    muted: 'text-[#C8C2B8]/70',
    link: la.link,
    divider: 'bg-white/15',
    modal: `bg-[#10131C] text-[#F4EFE6] ${la.border}`,
    modalRow: 'bg-white/[0.03] border-white/10',
    icon: la.icon,
    btn: la.btn,
    btnGhost: `${la.border} text-[#F4EFE6] hover:bg-white/[0.06]`,
  };
}

export default function InvitationFooter({
  data,
  theme = 'luxury',
  colorVariant = 'gold',
}) {
  const [open, setOpen] = useState(false);
  const s = getFooterThemeStyles(theme, colorVariant);
  const waNumber = (process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392').replace(/\D/g, '');
  const coupleLabel = `${data?.nama_wanita || ''} & ${data?.nama_pria || ''}`.trim();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const visualCredit =
    theme === 'botanical'
      ? 'Ilustrasi botani cat air orisinal oleh FluxWedding Studio'
      : theme === 'heritage'
      ? 'Ornamen geometris Kawung & bingkai klasik oleh FluxWedding Studio'
      : 'Tipografi editorial & tata letak oleh FluxWedding Studio';

  const roundedModal =
    theme === 'botanical'
      ? 'rounded-[2rem]'
      : theme === 'luxury'
      ? 'rounded-3xl'
      : theme === 'modern'
      ? 'rounded-none'
      : 'rounded-xl';

  const roundedBtn =
    theme === 'botanical'
      ? 'rounded-full'
      : theme === 'luxury'
      ? 'rounded-full'
      : theme === 'modern'
      ? 'rounded-none'
      : 'rounded-md';

  return (
    <>
      <footer className={`relative z-10 text-center pt-12 pb-36 px-6 ${s.wrap}`}>
        <div className="max-w-lg mx-auto">
          <div className={`w-12 h-px mx-auto mb-7 ${s.divider}`} />
          <p className="font-serif italic text-xl sm:text-2xl tracking-wide mb-1.5">
            {coupleLabel}
          </p>
          <p className={`text-[10px] uppercase tracking-[0.28em] mb-6 ${s.muted}`}>
            Undangan Pernikahan Digital
          </p>

          <p className={`text-[11px] tracking-wide mb-1.5 ${s.muted}`}>
            Dirancang dengan penuh kehangatan oleh
          </p>
          <div className="flex items-center justify-center gap-3 text-xs">
            <Link
              href="/"
              className={`font-semibold tracking-[0.16em] uppercase transition-colors underline-offset-4 hover:underline ${s.link}`}
            >
              FluxWedding
            </Link>
            <span className={`w-1 h-1 rounded-full opacity-50 bg-current`} aria-hidden="true" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`font-medium tracking-wide transition-colors underline-offset-4 hover:underline cursor-pointer ${s.link}`}
            >
              Kredit &amp; Dukungan
            </button>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="attribution-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md border p-6 sm:p-8 shadow-2xl relative ${s.modal} ${roundedModal}`}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup jendela kredit"
                className={`absolute top-5 right-5 w-9 h-9 border flex items-center justify-center transition-colors cursor-pointer ${s.btnGhost} ${roundedBtn}`}
              >
                <IconClose />
              </button>

              <div className="pr-10 mb-6">
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-1.5 ${s.muted}`}>
                  Atribusi &amp; Info
                </p>
                <h3 id="attribution-modal-title" className="text-2xl font-serif italic">
                  Kredit &amp; Dukungan
                </h3>
              </div>

              <div className="space-y-3 mb-7">
                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconCode className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.muted}`}>
                      Platform Undangan
                    </p>
                    <p className="text-sm font-semibold">FluxWedding</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${s.muted}`}>
                      Undangan pernikahan digital interaktif untuk {coupleLabel}.
                    </p>
                  </div>
                </div>

                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconPalette className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.muted}`}>
                      Desain &amp; Ornamen
                    </p>
                    <p className="text-sm font-medium leading-snug">{visualCredit}</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${s.muted}`}>
                      Tipografi Playfair Display &amp; Montserrat.
                    </p>
                  </div>
                </div>

                <div className={`p-4 border flex items-start gap-3.5 ${s.modalRow} ${roundedModal}`}>
                  <IconSparkles className={`w-4 h-4 mt-0.5 shrink-0 ${s.icon}`} />
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 ${s.muted}`}>
                      Bantuan &amp; Pemesanan
                    </p>
                    <p className={`text-xs leading-relaxed ${s.muted}`}>
                      Ingin membuat undangan serupa atau butuh bantuan teknis terkait tampilan ini? Hubungi tim FluxWedding.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `Halo FluxWedding, saya melihat undangan ${coupleLabel} dan ingin bertanya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 py-3 px-4 text-[11px] font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors ${s.btn} ${roundedBtn}`}
                >
                  <IconChat className="w-3.5 h-3.5" />
                  Hubungi Admin
                </a>
                <Link
                  href="/"
                  className={`flex-1 py-3 px-4 border text-[11px] font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors ${s.btnGhost} ${roundedBtn}`}
                >
                  <IconExternal className="w-3.5 h-3.5" />
                  Kunjungi Web
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
