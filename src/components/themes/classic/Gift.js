'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider } from '@/components/ThemeOrnaments';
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
            <p className={`${c.muted} mb-8 text-xs sm:text-sm max-w-md mx-auto leading-relaxed`}>
              Tanpa mengurangi rasa hormat, bagi Anda yang ingin memberikan tanda kasih dapat memilih metode berikut.
            </p>
          </Reveal>

          {methods.length > 1 && (
            <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1 border ${c.frame} mb-8`}>
              {methods.map((m) => {
                const active = currentTab === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveTab(m.id)}
                    className={`px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                      active ? c.btn : c.muted
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          )}

          {currentTab === 'bank' && validBanks.length > 0 && (
            <div className={`grid gap-3.5 ${validBanks.length > 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'}`}>
              {validBanks.map((bank, index) => (
                <div
                  key={index}
                  className={`p-5 border ${c.inner} flex flex-col items-center justify-between gap-2`}
                >
                  <p className={`text-[10px] uppercase tracking-[0.26em] ${c.accent} font-bold`}>
                    {bank.bank_name}
                  </p>
                  <p className={`text-xl font-serif ${c.main} tracking-widest break-all tabular-nums`}>
                    {bank.account_number}
                  </p>
                  <p className={`text-[11px] ${c.muted} uppercase tracking-[0.16em]`}>
                    A.N. {bank.account_name}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(bank.account_number, `bank-${index}`)}
                    className={`mt-2 w-full px-5 py-2.5 border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${c.btnOutline}`}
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
              theme="classic"
              containerClass={`p-6 border ${c.inner} max-w-md mx-auto`}
              accentClass={c.accent}
              mutedClass={c.muted}
              btnClass={c.btn}
              btnOutlineClass={c.btnOutline}
            />
          )}

          {currentTab === 'physical' && hasPhysicalAddress && (
            <div className={`p-6 border ${c.inner} flex flex-col items-center gap-4 max-w-md mx-auto`}>
              <p className={`text-[10px] uppercase tracking-[0.26em] ${c.accent} font-bold`}>
                Kirim Kado Fisik
              </p>
              <p className={`text-xs sm:text-sm ${c.main} font-serif leading-relaxed italic`}>
                {data.alamat_kado_fisik}
              </p>
              <div className="flex flex-col sm:flex-row w-full gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                  className={`flex-1 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${c.btn}`}
                >
                  {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
                </button>
                {hasPhysicalMap && (
                  <a
                    href={data.map_link_kado_fisik}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 px-5 py-2.5 border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors text-center ${c.btnOutline}`}
                  >
                    Buka Maps
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}