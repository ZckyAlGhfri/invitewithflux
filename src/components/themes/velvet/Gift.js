'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest } from '@/components/ThemeOrnaments';
import GiftQrisExperience from '@/components/GiftQrisExperience';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function VelvetGift({ data, colorVariant }) {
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
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-8 ${v.muted}`}>
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin mengirimkan tanda kasih dapat memilih metode berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full border mb-8 ${v.card}`}>
            {methods.map((m) => {
              const active = currentTab === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(m.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                    active ? v.btn : v.muted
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
            {validBanks.map((bank, idx) => (
              <div
                key={idx}
                className={`border rounded-2xl p-6 flex flex-col justify-between gap-4 text-center sm:text-left stationery-card-dark ${v.card}`}
              >
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.26em] mb-1.5 ${v.brass}`}>
                    {bank.bank_name}
                  </p>
                  <p className="text-lg sm:text-xl font-mono font-semibold tracking-wider break-all tabular-nums">
                    {bank.account_number}
                  </p>
                  <p className={`text-xs mt-1 ${v.muted}`}>A.N. {bank.account_name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${idx}`)}
                  className={`w-full px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] whitespace-nowrap transition-colors cursor-pointer ${v.btn}`}
                >
                  {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
                </button>
              </div>
            ))}
          </div>
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="velvet"
            containerClass={`border rounded-2xl p-7 max-w-md mx-auto stationery-card-dark ${v.card}`}
            accentClass={v.brass}
            mutedClass={v.muted}
            btnClass={`rounded-full ${v.btn}`}
            btnOutlineClass={`rounded-full ${v.btnOutline}`}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`border rounded-2xl p-7 text-center space-y-4 max-w-md mx-auto stationery-card-dark ${v.card}`}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${v.brass}`}>Kirim Kado Fisik</p>
            <p className={`text-xs sm:text-sm leading-relaxed ${v.muted}`}>
              {data.alamat_kado_fisik}
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${v.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-6 py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors text-center ${v.btnOutline}`}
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
