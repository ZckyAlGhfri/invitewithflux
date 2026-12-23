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
    <section id="gift" className={`relative w-full ${c.seaBand} pt-16 sm:pt-24`}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 pb-16 sm:pb-24 text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-2 ${c.accent}`}>
            Tanda Kasih
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif italic mb-3">Wedding Gift</h2>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-10 ${c.muted}`}>
            Doa restu Anda merupakan karunia terindah. Bagi yang ingin memberikan tanda kasih, dapat melalui opsi berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1 p-1 rounded-full border mb-10 ${c.soft}`}>
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`px-5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${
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
            dotActiveClass="bg-current opacity-85"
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
            btnClass={c.btn}
            btnOutlineClass={c.btnOutline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`border rounded-3xl p-8 text-center space-y-4 max-w-md mx-auto ${c.card}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${c.accent}`}>
              Kirim Kado Fisik
            </p>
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

      {/* Wave seam rising cleanly into white RSVP band */}
      <div className="relative w-full h-14 sm:h-20 -mb-px leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,45 C320,108 660,12 1000,72 C1200,104 1340,38 1440,56 L1440,120 L0,120 Z" fill={c.waveFill} opacity="0.28" />
          <path d="M0,68 C380,14 740,112 1120,46 C1260,22 1360,64 1440,56 L1440,120 L0,120 Z" fill={c.canvasHex} />
        </svg>
      </div>
    </section>
  );
}
