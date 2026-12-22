'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest } from '@/components/ThemeOrnaments';

export default function VelvetGift({ data, colorVariant }) {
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

  const v = getVelvetPalette(colorVariant);

  return (
    <section id="gift" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-2 ${v.brass}`}>
            Tanda Kasih
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic">Wedding Gift</h2>
          <VelvetArchCrest colorVariant={colorVariant} className="my-5" />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-10 ${v.muted}`}>
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin mengirimkan tanda kasih dapat melalui informasi berikut.
          </p>
        </Reveal>

        <div className="space-y-4">
          {validBanks.map((bank, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 0.06}>
              <div className={`border rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left stationery-card-dark ${v.card}`}>
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.28em] mb-1.5 ${v.brass}`}>
                    {bank.bank_name}
                  </p>
                  <p className="text-xl sm:text-2xl font-mono font-semibold tracking-wider break-all">
                    {bank.account_number}
                  </p>
                  <p className={`text-xs mt-1 ${v.muted}`}>A.N. {bank.account_name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${idx}`)}
                  className={`w-full sm:w-auto px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] whitespace-nowrap transition-colors cursor-pointer ${v.btn}`}
                >
                  {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            </Reveal>
          ))}

          {hasQris && (
            <div className={`border rounded-2xl p-7 text-center space-y-3 stationery-card-dark ${v.card}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${v.brass}`}>QRIS Digital</p>
              <div className="max-w-[210px] aspect-square mx-auto bg-white p-3 rounded-2xl">
                <img
                  src={data.qris_url}
                  alt="QRIS Tanda Kasih"
                  className="w-full h-full object-contain rounded-lg"
                  draggable="false"
                />
              </div>
              <p className={`text-xs ${v.muted}`}>Pindai melalui aplikasi bank atau e-wallet Anda.</p>
            </div>
          )}

          {hasPhysicalAddress && (
            <div className={`border rounded-2xl p-7 text-center space-y-3 stationery-card-dark ${v.card}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${v.brass}`}>Kirim Kado Fisik</p>
              <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto ${v.muted}`}>
                {data.alamat_kado_fisik}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-7 py-2.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${v.btnOutline}`}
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
