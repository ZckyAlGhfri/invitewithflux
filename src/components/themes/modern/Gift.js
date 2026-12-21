'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getModernPalette } from './palette';

export default function Gift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const c = getModernPalette(colorVariant);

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
    <section id="gift" className="py-20 sm:py-28 px-5 sm:px-6 bg-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="down">
          <p className={`text-[10px] uppercase tracking-[0.42em] ${c.accent} mb-3`}>
            Wedding Gift
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6] mb-4">Tanda Kasih</h2>
          <p className="text-xs sm:text-sm text-[#F5F0E6]/65 max-w-md mx-auto mb-12 leading-relaxed">
            Doa restu Anda adalah hadiah terindah bagi kami. Apabila berkenan memberikan tanda kasih, dapat melalui tautan berikut.
          </p>
        </Reveal>

        <div className="space-y-5">
          {validBanks.map((bank, i) => (
            <div key={i} className="p-7 sm:p-9 border border-white/15 bg-white/[0.025] text-center">
              <p className={`text-[10px] uppercase tracking-[0.34em] ${c.accent} mb-2`}>
                {bank.bank_name}
              </p>
              <p className="text-2xl sm:text-3xl font-serif text-[#F5F0E6] tracking-widest mb-1.5 break-all">
                {bank.account_number}
              </p>
              <p className="text-xs text-[#F5F0E6]/60 uppercase tracking-[0.2em] mb-6">
                A.N. {bank.account_name}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(bank.account_number, `bank-${i}`)}
                className={`px-8 py-3 text-[10px] font-semibold uppercase tracking-[0.28em] transition-colors ${c.btn}`}
              >
                {copiedId === `bank-${i}` ? 'Tersalin!' : 'Salin Rekening'}
              </button>
            </div>
          ))}

          {hasQris && (
            <div className="p-7 sm:p-9 border border-white/15 bg-white/[0.025] text-center">
              <p className={`text-[10px] uppercase tracking-[0.34em] ${c.accent} mb-5`}>
                QRIS Digital
              </p>
              <div className="w-full max-w-[220px] aspect-square mx-auto bg-white p-3">
                <img
                  src={data.qris_url}
                  alt="QRIS Digital Gift"
                  className="w-full h-full object-contain"
                  draggable="false"
                />
              </div>
              <p className="text-xs text-[#F5F0E6]/60 mt-4">
                Pindai melalui aplikasi bank atau e-wallet Anda.
              </p>
            </div>
          )}

          {hasPhysicalAddress && (
            <div className="p-7 sm:p-9 border border-white/15 bg-white/[0.025] text-center">
              <p className={`text-[10px] uppercase tracking-[0.34em] ${c.accent} mb-4`}>
                Alamat Pengiriman Kado
              </p>
              <p className="text-xs sm:text-sm text-[#F5F0E6]/75 leading-relaxed max-w-lg mx-auto mb-6">
                {data.alamat_kado_fisik}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-8 py-3 text-[10px] font-semibold uppercase tracking-[0.28em] transition-colors ${c.btn}`}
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