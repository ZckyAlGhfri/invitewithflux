'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';

export default function Gift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const validBanks = tierCfg.allowDigitalGift
    ? (data.bank_accounts?.filter((b) => b.bank_name?.trim() && b.account_number?.trim()) || []).slice(
        0,
        tierCfg.maxBankAccounts || 1
      )
    : [];
  const hasQris = tierCfg.allowQris && Boolean(data.qris_url && String(data.qris_url).trim());
  const hasPhysicalAddress =
    tierCfg.allowPhysicalGift && Boolean(data.alamat_kado_fisik && data.alamat_kado_fisik.trim());

  if (validBanks.length === 0 && !hasQris && !hasPhysicalAddress) return null;

  const handleCopy = (value, id) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  // ================= KAMUS WARNA (LIGHT MODE) =================
  const themeStyles = {
    gold: {
      bgSection: 'bg-amber-50',
      blurFaint: 'bg-amber-200/40',
      textAccent: 'text-amber-700',
      borderCard: 'border-amber-100',
      lineAccent: 'bg-amber-400',
      badgeBg: 'bg-amber-50',
      badgeBorder: 'border-amber-200/50',
      btnMain: 'hover:bg-amber-600',
    },
    silver: {
      bgSection: 'bg-slate-50',
      blurFaint: 'bg-slate-200/40',
      textAccent: 'text-slate-600',
      borderCard: 'border-slate-200',
      lineAccent: 'bg-slate-400',
      badgeBg: 'bg-slate-100',
      badgeBorder: 'border-slate-300/50',
      btnMain: 'hover:bg-slate-600',
    },
    'rose-gold': {
      bgSection: 'bg-rose-50',
      blurFaint: 'bg-rose-200/40',
      textAccent: 'text-rose-700',
      borderCard: 'border-rose-100',
      lineAccent: 'bg-rose-400',
      badgeBg: 'bg-rose-50',
      badgeBorder: 'border-rose-200/50',
      btnMain: 'hover:bg-rose-600',
    },
  };
  const currentStyle = themeStyles[colorVariant] || themeStyles.gold;

  return (
    <section id="gift" className={`py-24 md:py-32 ${currentStyle.bgSection} px-6 relative overflow-hidden`}>
      <div className={`absolute -left-32 top-0 w-96 h-96 ${currentStyle.blurFaint} rounded-full blur-[100px] pointer-events-none`}></div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <Reveal direction="down">
          <span className={`text-xs font-bold tracking-[0.4em] uppercase ${currentStyle.textAccent} mb-4 block`}>
            Tanda Kasih
          </span>
          <h2 className="text-4xl md:text-6xl font-serif italic text-slate-900 mb-6 md:mb-8">Wedding Gift</h2>
          <p className="text-slate-600 mb-12 md:mb-16 font-light leading-relaxed text-base md:text-lg max-w-2xl mx-auto">
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin memberikan tanda kasih untuk kami, dapat melalui beberapa cara di bawah ini.
          </p>
        </Reveal>

        <div className="space-y-6 md:space-y-8">
          {validBanks.map((bank, index) => (
            <Reveal key={index} direction="up" delay={0.1 * index}>
              <div className={`bg-white p-7 md:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-[0_10px_50px_rgba(0,0,0,0.05)] border ${currentStyle.borderCard} flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 relative overflow-hidden group`}>
                <div className={`absolute left-0 top-0 w-2 h-full ${currentStyle.lineAccent}`}></div>
                <div className="text-center md:text-left flex-1">
                  <p className={`text-[10px] uppercase tracking-[0.3em] ${currentStyle.textAccent} font-bold mb-3 ${currentStyle.badgeBg} inline-block px-4 py-1.5 rounded-full border ${currentStyle.badgeBorder}`}>
                    Transfer {bank.bank_name}
                  </p>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 my-2 font-mono tracking-wider break-all">
                    {bank.account_number}
                  </p>
                  <p className="text-sm md:text-base text-slate-500 mt-2">
                    Atas Nama: <strong className="text-slate-800">{bank.account_name}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${index}`)}
                  className={`w-full md:w-auto px-8 py-4 md:py-5 bg-slate-900 text-white font-bold text-xs rounded-full uppercase tracking-widest ${currentStyle.btnMain} transition-colors active:scale-95 shadow-xl whitespace-nowrap`}
                >
                  {copiedId === `bank-${index}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            </Reveal>
          ))}

          {hasQris && (
            <Reveal direction="up" delay={0.2}>
              <div className={`bg-white p-7 md:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-[0_10px_50px_rgba(0,0,0,0.05)] border ${currentStyle.borderCard} text-center relative overflow-hidden`}>
                <div className={`absolute left-0 top-0 w-2 h-full ${currentStyle.lineAccent}`}></div>
                <p className={`text-[10px] uppercase tracking-[0.3em] ${currentStyle.textAccent} font-bold mb-5 ${currentStyle.badgeBg} inline-block px-4 py-1.5 rounded-full border ${currentStyle.badgeBorder}`}>
                  QRIS Digital
                </p>
                <div className="max-w-[240px] sm:max-w-[260px] aspect-square mx-auto bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                  <img
                    src={data.qris_url}
                    alt="QRIS Tanda Kasih"
                    className="w-full h-full object-contain rounded-lg"
                    draggable="false"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-4">Pindai kode QRIS melalui aplikasi bank atau e-wallet Anda.</p>
              </div>
            </Reveal>
          )}

          {hasPhysicalAddress && (
            <Reveal direction="up" delay={0.3}>
              <div className={`bg-white p-7 md:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-[0_10px_50px_rgba(0,0,0,0.05)] border ${currentStyle.borderCard} text-left relative overflow-hidden`}>
                <div className={`absolute left-0 top-0 w-2 h-full ${currentStyle.lineAccent}`}></div>
                <p className={`text-[10px] uppercase tracking-[0.3em] ${currentStyle.textAccent} font-bold mb-5 ${currentStyle.badgeBg} inline-block px-4 py-1.5 rounded-full border ${currentStyle.badgeBorder}`}>
                  Kirim Kado Fisik
                </p>
                <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100 mb-6">
                  <p className="text-slate-700 leading-relaxed font-medium text-sm md:text-base">{data.alamat_kado_fisik}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                  className="w-full px-8 py-4 md:py-5 bg-slate-100 text-slate-800 font-bold text-xs rounded-full uppercase tracking-widest hover:bg-slate-200 transition-colors active:scale-95 text-center shadow-sm"
                >
                  {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat Lengkap'}
                </button>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}