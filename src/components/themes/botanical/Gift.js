'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { BotanicalDivider } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', inner: 'bg-[#F5F8F2] border-[#DDE7D8]', textMain: 'text-[#243628]', textMuted: 'text-[#556B59]', accent: 'text-[#4F6E52]', btn: 'bg-[#2E4632] text-white hover:bg-[#3F5E44]' },
  terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', inner: 'bg-[#FAF3EE] border-[#EBD4C6]', textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#A85032]', btn: 'bg-[#8F4026] text-white hover:bg-[#A64E31]' },
  blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', inner: 'bg-[#FAF3F5] border-[#EDD5DC]', textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#A05069]', btn: 'bg-[#7E3F53] text-white hover:bg-[#944D64]' },
  olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', inner: 'bg-[#F5F6EE] border-[#DCE0C7]', textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#5E6831]', btn: 'bg-[#4B5326] text-white hover:bg-[#5E6831]' },
  eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', inner: 'bg-[#F1F6F6] border-[#CFE0DF]', textMain: 'text-[#213636]', textMuted: 'text-[#4F6B6B]', accent: 'text-[#3D6666]', btn: 'bg-[#2E5252] text-white hover:bg-[#3B6868]' },
  cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', inner: 'bg-[#F7F1EC] border-[#E0CEBF]', textMain: 'text-[#40281B]', textMuted: 'text-[#755340]', accent: 'text-[#7A4B33]', btn: 'bg-[#633B27] text-white hover:bg-[#7A4B33]' },
};

export default function BotanicalGift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const c = PALETTES[colorVariant] || PALETTES.sage;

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
    <section id="gift" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16 text-center`}>
        <Reveal direction="down">
          <span className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-2`}>
            Tanda Kasih
          </span>
          <h2 className={`text-3xl sm:text-4xl font-serif ${c.textMain}`}>Wedding Gift</h2>
          <BotanicalDivider colorVariant={colorVariant} />
          <p className={`text-xs sm:text-sm ${c.textMuted} max-w-md mx-auto mb-10 leading-relaxed`}>
            Doa restu Anda adalah hadiah terindah. Namun apabila berkenan memberikan tanda kasih, dapat melalui tautan berikut.
          </p>
        </Reveal>

        <div className="space-y-4 max-w-xl mx-auto">
          {validBanks.map((bank, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border ${c.inner} flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left`}
            >
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${c.accent} mb-1`}>
                  {bank.bank_name}
                </p>
                <p className={`text-xl sm:text-2xl font-mono font-bold ${c.textMain} tracking-wider break-all`}>
                  {bank.account_number}
                </p>
                <p className={`text-xs ${c.textMuted} mt-1`}>A.N. {bank.account_name}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(bank.account_number, `bank-${idx}`)}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${c.btn}`}
              >
                {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
              </button>
            </div>
          ))}

          {hasQris && (
            <div className={`p-6 rounded-2xl border ${c.inner} text-center space-y-3`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${c.accent}`}>
                QRIS Digital
              </p>
              <div className="w-full max-w-[220px] aspect-square mx-auto bg-white p-3 rounded-2xl border border-stone-200/80 shadow-sm">
                <img
                  src={data.qris_url}
                  alt="QRIS Tanda Kasih"
                  className="w-full h-full object-contain rounded-lg"
                  draggable="false"
                />
              </div>
              <p className={`text-xs ${c.textMuted}`}>Pindai melalui aplikasi bank atau e-wallet Anda.</p>
            </div>
          )}

          {hasPhysicalAddress && (
            <div className={`p-6 rounded-2xl border ${c.inner} text-center space-y-3`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${c.accent}`}>
                Alamat Pengiriman Kado
              </p>
              <p className={`text-xs sm:text-sm ${c.textMain} leading-relaxed`}>{data.alamat_kado_fisik}</p>
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${c.btn}`}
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
