'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';

const PALETTES = {
  sage: { textMain: 'text-[#253629]', textMuted: 'text-[#5A6E5E]', accent: 'text-[#5B7B5E]', border: 'border-[#CEDBC6]', card: 'bg-[#F4F6F1]', btn: 'bg-[#2E4632] text-white hover:bg-[#3F5E44]' },
  terracotta: { textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#B55939]', border: 'border-[#E6C7B5]', card: 'bg-[#FAF3EE]', btn: 'bg-[#8F4026] text-white hover:bg-[#A64E31]' },
  blush: { textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#B35D76]', border: 'border-[#E8CCD4]', card: 'bg-[#FAF4F5]', btn: 'bg-[#7E3F53] text-white hover:bg-[#944D64]' },
  olive: { textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#6F7B38]', border: 'border-[#D1D5BA]', card: 'bg-[#F5F5EE]', btn: 'bg-[#4B5326] text-white hover:bg-[#5E6831]' },
};

export default function BotanicalGift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!data || data.tier === 'basic') return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;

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
    <section id="gift" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="down">
          <span className={`text-[11px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-3`}>
            Tanda Kasih
          </span>
          <h2 className={`text-4xl md:text-5xl font-serif ${c.textMain} mb-4`}>Wedding Gift</h2>
          <p className={`text-sm ${c.textMuted} max-w-lg mx-auto mb-12 leading-relaxed`}>
            Doa restu Anda adalah hadiah terindah. Namun apabila berkenan memberikan tanda kasih, dapat melalui tautan berikut.
          </p>
        </Reveal>

        <div className="space-y-6">
          {validBanks.map((bank, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl border ${c.border} ${c.card} flex flex-col sm:flex-row items-center justify-between gap-6 text-left`}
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
                className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
              >
                {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
              </button>
            </div>
          ))}

          {hasPhysicalAddress && (
            <div className={`p-8 rounded-3xl border ${c.border} ${c.card} text-center space-y-4`}>
              <p className={`text-xs font-bold uppercase tracking-widest ${c.accent}`}>
                Alamat Pengiriman Kado
              </p>
              <p className={`text-sm ${c.textMain} leading-relaxed`}>{data.alamat_kado_fisik}</p>
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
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
