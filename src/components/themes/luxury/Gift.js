'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getLuxuryPalette } from './palette';
import { LuxuryGoldHairline } from '@/components/ThemeOrnaments';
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
          <p className="text-[#C8C2B8]/75 mb-9 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin memberikan tanda kasih dapat memilih metode berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-full bg-white/[0.04] border border-white/12 mb-8">
            {methods.map((m) => {
              const active = currentTab === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(m.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                    active ? c.btn : 'text-[#C8C2B8] hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        )}

        {currentTab === 'bank' && validBanks.length > 0 && (
          <div className={`grid gap-4 ${validBanks.length > 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
            {validBanks.map((bank, index) => (
              <div
                key={index}
                className={`bg-white/[0.03] backdrop-blur-sm p-6 rounded-[1.5rem] border ${c.border} stationery-card-dark flex flex-col justify-between gap-4 text-center sm:text-left`}
              >
                <div>
                  <p className={`text-[10px] uppercase tracking-[0.26em] ${c.accent} font-bold mb-1.5`}>
                    {bank.bank_name}
                  </p>
                  <p className="text-xl sm:text-2xl font-mono font-semibold text-[#F5F0E6] tracking-wider break-all tabular-nums">
                    {bank.account_number}
                  </p>
                  <p className="text-xs text-[#C8C2B8]/70 mt-1">A.N. {bank.account_name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${index}`)}
                  className={`w-full px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${c.btn}`}
                >
                  {copiedId === `bank-${index}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            ))}
          </div>
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="luxury"
            containerClass={`bg-white/[0.03] backdrop-blur-sm p-7 sm:p-9 rounded-[2rem] border ${c.border} stationery-card-dark`}
            accentClass={c.accent}
            mutedClass="text-[#C8C2B8]/75"
            btnClass={`rounded-full ${c.btn}`}
            btnOutlineClass={`rounded-full ${c.btnOutline}`}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`bg-white/[0.03] backdrop-blur-sm p-7 sm:p-9 rounded-[2rem] border ${c.border} stationery-card-dark text-center space-y-5`}>
            <p className={`text-[10px] uppercase tracking-[0.28em] ${c.accent} font-bold`}>
              Kirim Kado Fisik
            </p>
            <p className="text-xs sm:text-sm text-[#F5F0E6]/85 leading-relaxed max-w-md mx-auto">
              {data.alamat_kado_fisik}
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${c.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-6 py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors text-center ${c.btnOutline}`}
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