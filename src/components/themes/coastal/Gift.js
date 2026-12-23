'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCoastalPalette } from './palette';
import GiftQrisExperience from '@/components/GiftQrisExperience';
import GiftBankCarousel from '@/components/GiftBankCarousel';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function CoastalGift({ data, colorVariant }) {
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

  const c = getCoastalPalette(colorVariant);

  return (
    <section id="gift" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
            Tanda Kasih
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic">Wedding Gift</h2>
          <svg viewBox="0 0 120 14" className="w-28 h-3.5 mx-auto my-5" fill="none" aria-hidden="true">
            <path d="M2 7c12-6 24-6 36 0s24 6 36 0 24-6 44 0" stroke={c.wave} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            <circle cx="60" cy="7" r="2" fill={c.wave} opacity="0.85" />
          </svg>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-8 ${c.muted}`}>
            Kehadiran dan doa restu Anda adalah karunia terindah. Bagi yang berkenan mengirimkan tanda kasih, dapat memilih metode berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full border mb-8 ${c.card}`}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                  currentTab === m.id ? c.btn : c.muted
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
            cardClass={`border ${c.card}`}
            accentClass={c.accent}
            numberClass={c.ink}
            mutedClass={c.muted}
            btnClass={c.btn}
            arrowClass={c.btnOutline}
            dotActiveClass="bg-current opacity-90"
            dotInactiveClass="bg-current opacity-20"
            roundedCard="rounded-3xl"
            roundedBtn="rounded-full"
          />
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="coastal"
            containerClass={`border rounded-3xl p-7 max-w-md mx-auto ${c.card}`}
            accentClass={c.accent}
            mutedClass={c.muted}
            btnClass={`rounded-full ${c.btn}`}
            btnOutlineClass={`rounded-full ${c.btnOutline}`}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`border rounded-3xl p-7 text-center space-y-4 max-w-md mx-auto ${c.card}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${c.accent}`}>Kirim Kado Fisik</p>
            <p className={`text-xs sm:text-sm leading-relaxed ${c.muted}`}>{data.alamat_kado_fisik}</p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer ${c.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-6 py-3 rounded-full border text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors text-center ${c.btnOutline}`}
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
