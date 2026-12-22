'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import GiftQrisExperience from '@/components/GiftQrisExperience';

const PALETTES = {
  teak: { bg: 'bg-[#231A14]', textMain: 'text-[#F8EFE2]', textMuted: 'text-[#CBBBA6]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/40', card: 'bg-[#1D1510]', btn: 'bg-[#C89B54] text-[#1D1510] hover:bg-[#D9AC65]', outline: 'border-[#C89B54]/55 text-[#F8EFE2] hover:bg-[#C89B54]/15' },
  'ivory-gold': { bg: 'bg-white', textMain: 'text-[#2D2216]', textMuted: 'text-[#6D5B47]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/40', card: 'bg-[#F8F3EA]', btn: 'bg-[#2D2216] text-white hover:bg-[#463624]', outline: 'border-[#2D2216]/35 text-[#2D2216] hover:bg-[#2D2216]/10' },
  'indigo-batik': { bg: 'bg-[#151F34]', textMain: 'text-[#F3F4F8]', textMuted: 'text-[#B0BED4]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/40', card: 'bg-[#101829]', btn: 'bg-[#E1B66B] text-[#101829] hover:bg-[#ECC57F]', outline: 'border-[#E1B66B]/55 text-[#F3F4F8] hover:bg-[#E1B66B]/15' },
  maroon: { bg: 'bg-[#331419]', textMain: 'text-[#FAF2EB]', textMuted: 'text-[#D8BFC2]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/40', card: 'bg-[#2A1014]', btn: 'bg-[#E3B56C] text-[#2A1014] hover:bg-[#F0C682]', outline: 'border-[#E3B56C]/55 text-[#FAF2EB] hover:bg-[#E3B56C]/15' },
  'emerald-keraton': { bg: 'bg-[#172E25]', textMain: 'text-[#F3F2EA]', textMuted: 'text-[#BCC9C1]', accent: 'text-[#DFBD78]', border: 'border-[#D8B268]/40', card: 'bg-[#10201A]', btn: 'bg-[#DFBD78] text-[#10201A] hover:bg-[#ECD094]', outline: 'border-[#DFBD78]/55 text-[#F3F2EA] hover:bg-[#DFBD78]/15' },
};

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

export default function HeritageGift({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState('bank');

  if (!data) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const c = PALETTES[colorVariant] || PALETTES.teak;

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

  return (
    <section id="gift" className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal direction="down">
          <span className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} block mb-3`}>
            Tanda Kasih
          </span>
          <h2 className={`text-4xl md:text-5xl font-serif ${c.textMain} mb-4`}>Wedding Gift</h2>
          <p className={`text-sm ${c.textMuted} max-w-lg mx-auto mb-9 leading-relaxed`}>
            Kehadiran dan doa restu Anda adalah anugerah terindah bagi kami.
          </p>
        </Reveal>

        {methods.length > 1 && (
          <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1.5 border ${c.border} ${c.card} mb-8`}>
            {methods.map((m) => {
              const active = currentTab === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(m.id)}
                  className={`px-4 sm:px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${
                    active ? c.btn : c.textMuted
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
            {validBanks.map((bank, idx) => (
              <div
                key={idx}
                className={`p-6 border ${c.border} ${c.card} flex flex-col justify-between gap-4 text-center sm:text-left`}
              >
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest ${c.accent} mb-1`}>
                    {bank.bank_name}
                  </p>
                  <p className={`text-xl font-mono font-bold ${c.textMain} tracking-wider break-all tabular-nums`}>
                    {bank.account_number}
                  </p>
                  <p className={`text-xs ${c.textMuted} mt-1`}>A.N. {bank.account_name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bank.account_number, `bank-${idx}`)}
                  className={`w-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap ${c.btn}`}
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
            theme="heritage"
            containerClass={`p-7 border ${c.border} ${c.card} max-w-md mx-auto`}
            accentClass={c.accent}
            mutedClass={c.textMuted}
            btnClass={c.btn}
            btnOutlineClass={c.outline}
          />
        )}

        {currentTab === 'physical' && hasPhysicalAddress && (
          <div className={`p-7 border ${c.border} ${c.card} text-center space-y-5 max-w-md mx-auto`}>
            <p className={`text-xs font-bold uppercase tracking-widest ${c.accent}`}>
              Alamat Kirim Kado Fisik
            </p>
            <p className={`text-sm ${c.textMain} leading-relaxed`}>{data.alamat_kado_fisik}</p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                className={`flex-1 px-5 py-3 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap ${c.btn}`}
              >
                {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
              </button>
              {hasPhysicalMap && (
                <a
                  href={data.map_link_kado_fisik}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 px-5 py-3 border text-[10px] font-bold uppercase tracking-widest transition-colors text-center whitespace-nowrap ${c.outline}`}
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
