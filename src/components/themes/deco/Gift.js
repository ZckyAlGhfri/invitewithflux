'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getDecoPalette } from './palette';
import GiftQrisExperience from '@/components/GiftQrisExperience';
import GiftBankCarousel from '@/components/GiftBankCarousel';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function DecoGift({ data, colorVariant }) {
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

  const d = getDecoPalette(colorVariant);

  return (
    <section id="gift" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.4em] mb-2 ${d.brass}`}>
            Tanda Kasih
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">Wedding Gift</h2>
          <svg viewBox="0 0 140 24" className="w-32 h-6 mx-auto my-5" fill="none" aria-hidden="true">
            <path d="M4 12h44M92 12h44" stroke={d.stroke} strokeWidth="1" opacity="0.55" />
            <path d="M56 12L70 2l14 10-14 10-14-10z" stroke={d.stroke} strokeWidth="1.2" />
            <path d="M63 12L70 7l7 5-7 5-7-5z" fill={d.stroke} opacity="0.85" />
          </svg>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-8 ${d.muted}`}>
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin mengirimkan tanda kasih dapat memilih metode berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1.5 border mb-8 ${d.card}`}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`px-4 sm:px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${
                  currentTab === m.id ? d.btn : d.muted
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        {currentTab === 'bank' && validBanks.length > 0 && (
          <GiftBankCarousel
            banks={validBanks}
            copiedId={copiedId}
            onCopy={handleCopy}
            cardClass={`border ${d.card}`}
            accentClass={d.brass}
            numberClass="text-current"
            mutedClass={d.muted}
            btnClass={d.btn}
            arrowClass={d.btnOutline}
            dotActiveClass="bg-current opacity-90"
            dotInactiveClass="bg-current opacity-20"
            roundedCard="rounded-none"
            roundedBtn="rounded-none"
          />
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="deco"
            containerClass={`border p-7 max-w-md mx-auto ${d.card}`}
            accentClass={d.brass}
            mutedClass={d.muted}
            btnClass={d.btn}
            btnOutlineClass={d.btnOutline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`border p-7 text-center space-y-4 max-w-md mx-auto ${d.card}`}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${d.brass}`}>Kirim Kado Fisik</p>
            <p className={`text-xs sm:text-sm leading-relaxed ${d.muted}`}>{data.alamat_kado_fisik}</p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${d.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-6 py-3 border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors text-center ${d.btnOutline}`}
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
