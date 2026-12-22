'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getModernPalette } from './palette';
import GiftQrisExperience from '@/components/GiftQrisExperience';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function Gift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState('bank');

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
  const hasPhysicalMap = hasPhysicalAddress && isValidMapUrl(data.map_link_kado_fisik);

  if (validBanks.length === 0 && !hasQris && !hasPhysicalAddress) return null;

  const methods = [
    ...(validBanks.length > 0 ? [{ id: 'bank', label: `Transfer (${validBanks.length})` }] : []),
    ...(hasQris ? [{ id: 'qris', label: 'QRIS' }] : []),
    ...(hasPhysicalAddress ? [{ id: 'physical', label: 'Kado Fisik' }] : []),
  ];
  const currentTab = methods.some((m) => m.id === activeTab) ? activeTab : methods[0].id;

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
          <p className="text-xs sm:text-sm text-[#F5F0E6]/65 max-w-md mx-auto mb-9 leading-relaxed">
            Doa restu Anda adalah hadiah terindah bagi kami. Apabila berkenan memberikan tanda kasih, dapat memilih metode berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 border border-white/15 bg-white/[0.025] mb-8">
            {methods.map((m) => {
              const active = currentTab === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(m.id)}
                  className={`px-4 sm:px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${
                    active ? c.btn : 'text-[#F5F0E6]/65 hover:text-[#F5F0E6]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        )}

        {currentTab === 'bank' && validBanks.length > 0 && (
          <div className={`grid gap-4 ${validBanks.length > 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'}`}>
            {validBanks.map((bank, i) => (
              <div key={i} className="p-6 border border-white/15 bg-white/[0.025] text-center flex flex-col justify-between gap-3">
                <div>
                  <p className={`text-[10px] uppercase tracking-[0.3em] ${c.accent} mb-1.5`}>
                    {bank.bank_name}
                  </p>
                  <p className="text-xl sm:text-2xl font-serif text-[#F5F0E6] tracking-widest break-all tabular-nums">
                    {bank.account_number}
                  </p>
                  <p className="text-[11px] text-[#F5F0E6]/60 uppercase tracking-[0.18em] mt-1">
                    A.N. {bank.account_name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${i}`)}
                  className={`mt-2 w-full px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors cursor-pointer ${c.btn}`}
                >
                  {copiedId === `bank-${i}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            ))}
          </div>
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="modern"
            containerClass="p-7 sm:p-9 border border-white/15 bg-white/[0.025] max-w-md mx-auto"
            accentClass={c.accent}
            mutedClass="text-[#F5F0E6]/65"
            btnClass={c.btn}
            btnOutlineClass="border-white/25 text-[#F5F0E6] hover:bg-white/10"
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className="p-7 sm:p-9 border border-white/15 bg-white/[0.025] text-center max-w-md mx-auto space-y-5">
            <p className={`text-[10px] uppercase tracking-[0.34em] ${c.accent}`}>
              Alamat Pengiriman Kado
            </p>
            <p className="text-xs sm:text-sm text-[#F5F0E6]/75 leading-relaxed">
              {data.alamat_kado_fisik}
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors cursor-pointer ${c.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3 border border-white/25 text-[#F5F0E6] hover:bg-white/10 text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors text-center"
                >
                  Buka Maps
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}