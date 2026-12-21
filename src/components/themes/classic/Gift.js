'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider } from '@/components/ThemeOrnaments';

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

  const c = getClassicPalette(colorVariant);

  return (
    <section id="gift" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
        <div className={`relative border ${c.frame} px-6 sm:px-10 py-12 sm:py-16 text-center`}>
          <ClassicCornerTicks borderClass={c.tick} />
          <Reveal direction="down">
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] ${c.accent} mb-2`}>
              Wedding Gift
            </p>
            <h2 className={`text-3xl sm:text-4xl font-serif ${c.main}`}>Tanda Kasih</h2>
            <ClassicOrnamentDivider colorClass={c.accent} />
            <p className={`${c.muted} mb-10 text-xs sm:text-sm max-w-md mx-auto leading-relaxed`}>
              Tanpa mengurangi rasa hormat, bagi Anda yang ingin memberikan tanda kasih dapat melalui rekening atau QRIS berikut.
            </p>
          </Reveal>

          <div className="space-y-4 max-w-xl mx-auto">
            {validBanks.map((bank, index) => (
              <div
                key={index}
                className={`p-6 border ${c.inner} flex flex-col items-center gap-2.5`}
              >
                <p className={`text-[10px] uppercase tracking-[0.26em] ${c.accent} font-bold`}>
                  {bank.bank_name}
                </p>
                <p className={`text-2xl font-serif ${c.main} tracking-widest break-all`}>
                  {bank.account_number}
                </p>
                <p className={`text-xs ${c.muted} uppercase tracking-[0.18em]`}>A.N. {bank.account_name}</p>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${index}`)}
                  className={`mt-2 px-6 py-2.5 border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btnOutline}`}
                >
                  {copiedId === `bank-${index}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            ))}

            {hasQris && (
              <div className={`p-6 border ${c.inner} flex flex-col items-center gap-3`}>
                <p className={`text-[10px] uppercase tracking-[0.26em] ${c.accent} font-bold`}>
                  QRIS Digital
                </p>
                <div className={`w-full max-w-[220px] aspect-square bg-white p-3 border ${c.frame}`}>
                  <img
                    src={data.qris_url}
                    alt="QRIS Tanda Kasih"
                    className="w-full h-full object-contain"
                    draggable="false"
                  />
                </div>
                <p className={`text-xs ${c.muted}`}>Pindai melalui aplikasi bank atau e-wallet Anda.</p>
              </div>
            )}

            {hasPhysicalAddress && (
              <div className={`p-6 border ${c.inner} flex flex-col items-center gap-3`}>
                <p className={`text-[10px] uppercase tracking-[0.26em] ${c.accent} font-bold`}>
                  Kirim Kado Fisik
                </p>
                <p className={`text-xs sm:text-sm ${c.main} font-serif leading-relaxed italic max-w-md`}>
                  {data.alamat_kado_fisik}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                  className={`px-6 py-2.5 border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btnOutline}`}
                >
                  {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}