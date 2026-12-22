'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';

const PALETTES = {
  teak: { bg: 'bg-[#231A14]', textMain: 'text-[#F8EFE2]', textMuted: 'text-[#CBBBA6]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/40', card: 'bg-[#1D1510]', btn: 'bg-[#C89B54] text-[#1D1510] hover:bg-[#D9AC65]' },
  'ivory-gold': { bg: 'bg-white', textMain: 'text-[#2D2216]', textMuted: 'text-[#6D5B47]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/40', card: 'bg-[#F8F3EA]', btn: 'bg-[#2D2216] text-white hover:bg-[#463624]' },
  'indigo-batik': { bg: 'bg-[#151F34]', textMain: 'text-[#F3F4F8]', textMuted: 'text-[#B0BED4]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/40', card: 'bg-[#101829]', btn: 'bg-[#E1B66B] text-[#101829] hover:bg-[#ECC57F]' },
  maroon: { bg: 'bg-[#331419]', textMain: 'text-[#FAF2EB]', textMuted: 'text-[#D8BFC2]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/40', card: 'bg-[#2A1014]', btn: 'bg-[#E3B56C] text-[#2A1014] hover:bg-[#F0C682]' },
  'emerald-keraton': { bg: 'bg-[#172E25]', textMain: 'text-[#F3F2EA]', textMuted: 'text-[#BCC9C1]', accent: 'text-[#DFBD78]', border: 'border-[#D8B268]/40', card: 'bg-[#10201A]', btn: 'bg-[#DFBD78] text-[#10201A] hover:bg-[#ECD094]' },
};

export default function HeritageGift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const c = PALETTES[colorVariant] || PALETTES.teak;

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
    <section id="gift" className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="down">
          <span className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} block mb-3`}>
            Tanda Kasih
          </span>
          <h2 className={`text-4xl md:text-5xl font-serif ${c.textMain} mb-4`}>Wedding Gift</h2>
          <p className={`text-sm ${c.textMuted} max-w-lg mx-auto mb-12 leading-relaxed`}>
            Kehadiran dan doa restu Anda adalah anugerah terindah bagi kami.
          </p>
        </Reveal>

        <div className="space-y-6">
          {validBanks.map((bank, idx) => (
            <div
              key={idx}
              className={`p-7 md:p-8 border ${c.border} ${c.card} flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left`}
            >
              <div>
                <p className={`text-xs font-bold uppercase tracking-widest ${c.accent} mb-1`}>
                  {bank.bank_name}
                </p>
                <p className={`text-2xl font-mono font-bold ${c.textMain} tracking-wider break-all`}>
                  {bank.account_number}
                </p>
                <p className={`text-xs ${c.textMuted} mt-1`}>A.N. {bank.account_name}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(bank.account_number, `bank-${idx}`)}
                className={`w-full sm:w-auto px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
              >
                {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
              </button>
            </div>
          ))}

          {hasQris && (
            <div className={`p-7 md:p-8 border ${c.border} ${c.card} text-center space-y-4`}>
              <p className={`text-xs font-bold uppercase tracking-widest ${c.accent}`}>
                QRIS Digital
              </p>
              <div className="w-full max-w-[240px] aspect-square mx-auto bg-white p-3">
                <img
                  src={data.qris_url}
                  alt="QRIS Tanda Kasih"
                  className="w-full h-full object-contain"
                  draggable="false"
                />
              </div>
              <p className={`text-xs ${c.textMuted}`}>Pindai melalui aplikasi bank atau e-wallet Anda.</p>
            </div>
          )}

          {hasPhysicalAddress && (
            <div className={`p-7 md:p-8 border ${c.border} ${c.card} text-center space-y-4`}>
              <p className={`text-xs font-bold uppercase tracking-widest ${c.accent}`}>
                Alamat Kirim Kado Fisik
              </p>
              <p className={`text-sm ${c.textMain} leading-relaxed`}>{data.alamat_kado_fisik}</p>
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
