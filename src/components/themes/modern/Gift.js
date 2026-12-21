'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';

export default function Gift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const themeStyles = {
    slate: { accent: 'text-slate-400', bgHover: 'hover:bg-slate-500', borderHover: 'group-hover:border-slate-500' },
    indigo: { accent: 'text-indigo-500', bgHover: 'hover:bg-indigo-500', borderHover: 'group-hover:border-indigo-500' },
    rose: { accent: 'text-rose-500', bgHover: 'hover:bg-rose-500', borderHover: 'group-hover:border-rose-500' },
    teal: { accent: 'text-teal-400', bgHover: 'hover:bg-teal-500', borderHover: 'group-hover:border-teal-500' },
    amber: { accent: 'text-amber-500', bgHover: 'hover:bg-amber-500', borderHover: 'group-hover:border-amber-500' },
  };
  const c = themeStyles[colorVariant] || themeStyles.slate;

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

  return (
    <section id="gift" className="py-24 md:py-32 bg-black px-6 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="down">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-14 md:mb-20 text-center">
            Digital Gift
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {validBanks.map((bank, i) => (
            <Reveal key={i} direction="up" delay={i * 0.1}>
              <div className={`bg-stone-900 p-8 md:p-10 border border-white/5 relative group transition-colors ${c.borderHover}`}>
                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-white/40 mb-6 block">
                  {bank.bank_name}
                </span>
                <p className="text-2xl font-bold text-white tracking-tighter mb-2 break-all">
                  {bank.account_number}
                </p>
                <p className={`text-[10px] font-bold ${c.accent} uppercase tracking-widest mb-8`}>
                  A.N. {bank.account_name}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${i}`)}
                  className={`w-full py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] ${c.bgHover} hover:text-white transition-colors`}
                >
                  {copiedId === `bank-${i}` ? 'Copied!' : 'Copy Details'}
                </button>
              </div>
            </Reveal>
          ))}

          {hasQris && (
            <Reveal direction="up" className="md:col-span-2">
              <div className={`bg-stone-900 p-8 md:p-10 border border-white/5 relative group transition-colors ${c.borderHover} text-center`}>
                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-white/40 mb-6 block">
                  QRIS Digital
                </span>
                <div className="w-full max-w-[240px] aspect-square mx-auto bg-white p-3">
                  <img
                    src={data.qris_url}
                    alt="QRIS Digital Gift"
                    className="w-full h-full object-contain"
                    draggable="false"
                  />
                </div>
                <p className="text-[11px] text-white/50 mt-4 uppercase tracking-widest">
                  Scan via Mobile Banking / E-Wallet
                </p>
              </div>
            </Reveal>
          )}

          {hasPhysicalAddress && (
            <Reveal direction="up" className="md:col-span-2">
              <div className={`bg-stone-900 p-8 md:p-10 border border-white/5 relative group transition-colors ${c.borderHover} text-center`}>
                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-white/40 mb-6 block">
                  Physical Gift Address
                </span>
                <p className="text-sm font-medium text-white/80 uppercase tracking-widest leading-relaxed max-w-2xl mx-auto mb-8">
                  {data.alamat_kado_fisik}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                  className={`px-12 py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] ${c.bgHover} hover:text-white transition-colors`}
                >
                  {copiedId === 'addr' ? 'Address Copied!' : 'Copy Address'}
                </button>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}