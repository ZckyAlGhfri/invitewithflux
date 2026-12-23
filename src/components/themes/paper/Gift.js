'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getPaperPalette } from './palette';
import GiftQrisExperience from '@/components/GiftQrisExperience';
import GiftBankCarousel from '@/components/GiftBankCarousel';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function PaperGift({ data, colorVariant }) {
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

  const p = getPaperPalette(colorVariant);

  return (
    <section id="gift" className={`relative w-full ${p.band} py-16 sm:py-24`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className={`pb-8 border-b ${p.rule} mb-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-end`}>
            <div className="md:col-span-7">
              <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>
                05 · Tanda Kasih
              </p>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-[-0.02em]">
                Wedding Gift
              </h2>
            </div>
            <p className={`md:col-span-5 text-xs sm:text-sm leading-relaxed ${p.muted}`}>
              Doa restu Anda merupakan karunia terindah. Bagi yang berkenan mengirim tanda kasih, tersedia pilihan berikut.
            </p>
          </div>
        </Reveal>

        {methods.length > 1 && (
          <div className={`flex flex-wrap gap-6 border-b ${p.rule} mb-10`}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`pb-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap ${
                  currentTab === m.id ? `${p.accent} border-current` : `${p.muted} border-transparent`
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
            cardClass={`border-b border-t ${p.canvas} ${p.rule}`}
            accentClass={p.accent}
            numberClass={p.ink}
            mutedClass={p.muted}
            btnClass={p.btn}
            arrowClass={p.btnOutline}
            dotActiveClass="bg-current opacity-85"
            dotInactiveClass="bg-current opacity-20"
            roundedCard="rounded-none"
            roundedBtn="rounded-none"
          />
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="paper"
            containerClass={`border p-7 max-w-md ${p.canvas} ${p.rule}`}
            accentClass={p.accent}
            mutedClass={p.muted}
            btnClass={p.btn}
            btnOutlineClass={p.btnOutline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`border-t border-b py-8 max-w-xl ${p.rule} space-y-5`}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${p.accent}`}>
              Alamat Pengiriman Kado
            </p>
            <p className={`text-sm sm:text-base leading-relaxed ${p.ink}`}>{data.alamat_kado_fisik}</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`px-7 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer ${p.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-7 py-3 border text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors text-center ${p.btnOutline}`}
                >
                  Buka Maps →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
