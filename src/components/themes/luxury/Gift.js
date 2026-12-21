'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getLuxuryPalette } from './palette';
import { LuxuryGoldHairline } from '@/components/ThemeOrnaments';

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

  const c = getLuxuryPalette(colorVariant);

  return (
    <section id="gift" className="py-20 sm:py-28 px-5 sm:px-6 bg-transparent relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <Reveal direction="down">
          <span className={`text-[10px] font-bold tracking-[0.4em] uppercase ${c.accent} mb-3 block`}>
            Tanda Kasih
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">Wedding Gift</h2>
          <LuxuryGoldHairline colorClass={c.via} />
          <p className="text-[#C8C2B8]/75 mb-12 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin memberikan tanda kasih dapat melalui rekening atau QRIS berikut.
          </p>
        </Reveal>

        <div className="space-y-5">
          {validBanks.map((bank, index) => (
            <Reveal key={index} direction="up" delay={0.08 * index}>
              <div className={`bg-white/[0.03] backdrop-blur-sm p-7 sm:p-9 rounded-[2rem] border ${c.border} stationery-card-dark flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left`}>
                <div>
                  <p className={`text-[10px] uppercase tracking-[0.28em] ${c.accent} font-bold mb-1.5`}>
                    {bank.bank_name}
                  </p>
                  <p className="text-2xl sm:text-3xl font-mono font-semibold text-[#F5F0E6] tracking-wider break-all">
                    {bank.account_number}
                  </p>
                  <p className="text-xs text-[#C8C2B8]/70 mt-1.5">A.N. {bank.account_name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${index}`)}
                  className={`w-full sm:w-auto px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${c.btn}`}
                >
                  {copiedId === `bank-${index}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            </Reveal>
          ))}

          {hasQris && (
            <div className={`bg-white/[0.03] backdrop-blur-sm p-7 sm:p-9 rounded-[2rem] border ${c.border} stationery-card-dark text-center space-y-4`}>
              <p className={`text-[10px] uppercase tracking-[0.28em] ${c.accent} font-bold`}>
                QRIS Digital
              </p>
              <div className="max-w-[220px] aspect-square mx-auto bg-white p-3 rounded-2xl">
                <img
                  src={data.qris_url}
                  alt="QRIS Tanda Kasih"
                  className="w-full h-full object-contain rounded-lg"
                  draggable="false"
                />
              </div>
              <p className="text-xs text-[#C8C2B8]/70">
                Pindai melalui aplikasi bank atau e-wallet Anda.
              </p>
            </div>
          )}

          {hasPhysicalAddress && (
            <div className={`bg-white/[0.03] backdrop-blur-sm p-7 sm:p-9 rounded-[2rem] border ${c.border} stationery-card-dark text-center space-y-4`}>
              <p className={`text-[10px] uppercase tracking-[0.28em] ${c.accent} font-bold`}>
                Kirim Kado Fisik
              </p>
              <p className="text-xs sm:text-sm text-[#F5F0E6]/85 leading-relaxed max-w-md mx-auto">
                {data.alamat_kado_fisik}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-7 py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${c.btnOutline}`}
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