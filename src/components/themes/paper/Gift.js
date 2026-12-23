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
    <section id="gift" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="up">
          <p className={`text-[10px] uppercase tracking-[0.34em] mb-2 ${p.accent}`}>Tanda Kasih</p>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal">Wedding Gift</h2>
          <div className={`w-12 h-px mx-auto my-5 ${p.line}`} />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-8 ${p.muted}`}>
            Doa restu Anda merupakan karunia terindah. Bagi yang ingin memberikan tanda kasih, dapat melalui opsi berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1 p-1 border mb-8 ${p.sheet} ${p.rule}`}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`px-4 sm:px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${
                  currentTab === m.id ? p.btn : p.muted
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
            cardClass={`border ${p.sheet} ${p.rule}`}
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
            containerClass={`border p-7 max-w-md mx-auto ${p.sheet} ${p.rule}`}
            accentClass={p.accent}
            mutedClass={p.muted}
            btnClass={p.btn}
            btnOutlineClass={p.btnOutline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`border p-7 text-center space-y-4 max-w-md mx-auto ${p.sheet} ${p.rule}`}>
            <p className={`text-[10px] uppercase tracking-[0.28em] ${p.accent}`}>Kirim Kado Fisik</p>
            <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{data.alamat_kado_fisik}</p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer ${p.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-6 py-3 border text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors text-center ${p.btnOutline}`}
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
