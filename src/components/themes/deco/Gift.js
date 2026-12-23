'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getDecoPalette, OCTAGON_CLIP, OCTAGON_CLIP_SM } from './palette';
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
    ...(validBanks.length > 0 ? [{ id: 'bank', label: 'Transfer' }] : []),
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
    <section id="gift" className={`relative w-full ${d.lacquer} py-20 sm:py-28`}>
      <div className="pointer-events-none absolute inset-y-0 left-3 sm:left-6 w-px opacity-35" style={{ backgroundColor: d.strokeLight }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-3 sm:right-6 w-px opacity-35" style={{ backgroundColor: d.strokeLight }} aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-7 sm:px-14 text-center">
        <Reveal direction="up">
          <p className={`text-[10px] font-bold uppercase tracking-[0.42em] mb-2 ${d.lacquerAccent}`}>
            Tanda Kasih
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-wide mb-3">Wedding Gift</h2>
          <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-10 ${d.lacquerMuted}`}>
            Kehadiran dan doa restu Anda adalah hadiah terindah. Bagi yang berkenan memberikan tanda kasih, dapat melalui pilihan berikut.
          </p>
        </Reveal>

        {/* Single-row balanced Art Deco tabs */}
        {methods.length > 1 && (
          <div
            className={`max-w-md mx-auto grid border-y ${d.lacquerBorder} mb-10 ${
              methods.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
            }`}
          >
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`py-3 px-2 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-px ${
                  currentTab === m.id
                    ? `${d.lacquerAccent} border-current`
                    : `${d.lacquerMuted} border-transparent hover:text-white`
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
            cardClass={`${d.marble} border-2 ${d.border} shadow-lg`}
            accentClass={d.accent}
            numberClass={d.ink}
            mutedClass={d.muted}
            metaClass={d.lacquerMuted}
            btnClass={d.btn}
            arrowClass={d.lacquerBtnOutline}
            dotActiveClass="bg-white opacity-95"
            dotInactiveClass="bg-white opacity-30"
            roundedCard="rounded-none"
            roundedBtn="rounded-none"
          />
        )}

        {currentTab === 'qris' && hasQris && (
          <GiftQrisExperience
            data={data}
            theme="deco"
            containerClass={`${d.marble} border-2 ${d.border} p-7 max-w-md mx-auto shadow-lg`}
            accentClass={d.accent}
            mutedClass={d.muted}
            btnClass={d.btn}
            btnOutlineClass={d.btnOutline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div
            className="p-[2px] max-w-md mx-auto shadow-lg"
            style={{ backgroundColor: d.strokeLight, clipPath: OCTAGON_CLIP }}
          >
            <div className={`${d.marble} p-8 text-center space-y-4`} style={{ clipPath: OCTAGON_CLIP }}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${d.accent}`}>
                Kirim Kado Fisik
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed ${d.muted}`}>{data.alamat_kado_fisik}</p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                  className={`flex-1 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer ${d.btn}`}
                  style={{ clipPath: OCTAGON_CLIP_SM }}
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
          </div>
        )}
      </div>
    </section>
  );
}
