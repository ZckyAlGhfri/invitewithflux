'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCelestialPalette } from './palette';
import { CelestialPearlDivider } from '@/components/ThemeOrnaments';
import GiftQrisExperience from '@/components/GiftQrisExperience';
import GiftBankCarousel from '@/components/GiftBankCarousel';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function CelestialGift({ data, colorVariant }) {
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

  const c = getCelestialPalette(colorVariant);

  return (
    <section id="gift" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16 text-center`}>
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
            Tanda Kasih
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif italic">Wedding Gift</h2>
          <CelestialPearlDivider colorVariant={colorVariant} className="my-4" />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-8 ${c.muted}`}>
            Tanpa mengurangi rasa hormat, bagi Anda yang ingin mengirimkan tanda kasih dapat memilih metode berikut.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full border mb-8 ${c.inner}`}>
            {methods.map((m) => {
              const active = currentTab === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(m.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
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
          <GiftBankCarousel
            banks={validBanks}
            copiedId={copiedId}
            onCopy={handleCopy}
            cardClass={c.inner}
            accentClass={c.accent}
            numberClass="text-current"
            mutedClass={c.muted}
            btnClass={c.btn}
            arrowClass={c.btnOutline}
            dotActiveClass="bg-current opacity-85"
            dotInactiveClass="bg-current opacity-20"
            roundedCard="rounded-2xl"
            roundedBtn="rounded-full"
          />
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="celestial"
            containerClass={`rounded-2xl border p-6 max-w-md mx-auto ${c.inner}`}
            accentClass={c.accent}
            mutedClass={c.muted}
            btnClass={`rounded-full ${c.btn}`}
            btnOutlineClass={`rounded-full ${c.btnOutline}`}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`rounded-2xl border p-6 text-center space-y-4 max-w-md mx-auto ${c.inner}`}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.26em] ${c.accent}`}>Kirim Kado Fisik</p>
            <p className={`text-xs sm:text-sm leading-relaxed ${c.muted}`}>
              {data.alamat_kado_fisik}
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${c.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-5 py-2.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors text-center ${c.btnOutline}`}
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
