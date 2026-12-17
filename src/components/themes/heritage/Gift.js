'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';

const PALETTES = {
  teak: { bg: 'bg-[#231A14]', textMain: 'text-[#F8EFE2]', textMuted: 'text-[#CBBBA6]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/40', card: 'bg-[#1D1510]', btn: 'bg-[#C89B54] text-[#1D1510] hover:bg-[#D9AC65]' },
  'ivory-gold': { bg: 'bg-white', textMain: 'text-[#2D2216]', textMuted: 'text-[#6D5B47]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/40', card: 'bg-[#F8F3EA]', btn: 'bg-[#2D2216] text-white hover:bg-[#463624]' },
  'indigo-batik': { bg: 'bg-[#151F34]', textMain: 'text-[#F3F4F8]', textMuted: 'text-[#B0BED4]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/40', card: 'bg-[#101829]', btn: 'bg-[#E1B66B] text-[#101829] hover:bg-[#ECC57F]' },
  maroon: { bg: 'bg-[#331419]', textMain: 'text-[#FAF2EB]', textMuted: 'text-[#D8BFC2]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/40', card: 'bg-[#2A1014]', btn: 'bg-[#E3B56C] text-[#2A1014] hover:bg-[#F0C682]' },
};

export default function HeritageGift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data || data.tier === 'basic') return null;
  const c = PALETTES[colorVariant] || PALETTES.teak;

  const validBanks =
    data.bank_accounts?.filter((b) => b.bank_name?.trim() && b.account_number?.trim()) || [];
  const hasPhysicalAddress = data.tier === 'exclusive' && data.alamat_kado_fisik?.trim();

  if (validBanks.length === 0 && !hasPhysicalAddress) return null;

  const handleCopy = (value, id) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section id="gift" className={`py-24 px-6 ${c.bg} border-t ${c.border}`}>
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
              className={`p-8 border ${c.border} ${c.card} flex flex-col sm:flex-row items-center justify-between gap-6 text-left`}
            >
              <div>
                <p className={`text-xs font-bold uppercase tracking-widest ${c.accent} mb-1`}>
                  {bank.bank_name}
                </p>
                <p className={`text-2xl font-mono font-bold ${c.textMain} tracking-wider`}>
                  {bank.account_number}
                </p>
                <p className={`text-xs ${c.textMuted} mt-1`}>A.N. {bank.account_name}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(bank.account_number, `bank-${idx}`)}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
              >
                {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
              </button>
            </div>
          ))}

          {hasPhysicalAddress && (
            <div className={`p-8 border ${c.border} ${c.card} text-center space-y-4`}>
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
