'use client';
import { useState, useEffect } from 'react';
import FluxMonogram from '@/components/BrandMark';
import {
  TIER_ORDER,
  TIER_CONFIG,
  mergeThemeSettings,
  getTierConfig,
  canUseTheme,
  canUseColor,
  getColorMinTier,
  getDefaultColorForTheme,
  getDefaultColorForTier,
  getThemeById,
  formatRupiah,
} from '@/lib/tierConfig';

export default function OrderModal({
  isOpen,
  onClose,
  initialTier = 'premium',
  initialTheme = 'luxury',
  templateSettings = [],
}) {
  const activeThemes = mergeThemeSettings(templateSettings).filter((t) => t.isActive);
  const safeInitialTier = initialTier || 'premium';
  const fallbackTheme = activeThemes[0]?.id || 'luxury';
  const safeInitialTheme = canUseTheme(safeInitialTier, initialTheme, templateSettings)
    ? initialTheme
    : activeThemes.find((t) => canUseTheme(safeInitialTier, t.id, templateSettings))?.id || fallbackTheme;

  const [tier, setTier] = useState(safeInitialTier);
  const [theme, setTheme] = useState(safeInitialTheme);
  const [themeColor, setThemeColor] = useState(getDefaultColorForTheme(safeInitialTheme));
  const [namaWanita, setNamaWanita] = useState('');
  const [namaPria, setNamaPria] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [tanggalAcara, setTanggalAcara] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tierCfg = getTierConfig(tier);
  const themeMeta = getThemeById(theme);
  const waAdminNumber = (process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392').replace(/\D/g, '');

  const handleTierSelect = (nextTier) => {
    setTier(nextTier);
    if (!canUseTheme(nextTier, theme, templateSettings)) {
      const allowed = activeThemes.find((t) => canUseTheme(nextTier, t.id, templateSettings));
      const nextThemeId = allowed?.id || fallbackTheme;
      setTheme(nextThemeId);
      setThemeColor(getDefaultColorForTier(nextTier, nextThemeId, templateSettings));
    } else if (!canUseColor(nextTier, theme, themeColor, templateSettings)) {
      setThemeColor(getDefaultColorForTier(nextTier, theme, templateSettings));
    }
  };

  const handleThemeSelect = (nextTheme) => {
    if (!canUseTheme(tier, nextTheme.id, templateSettings)) {
      setTier(nextTheme.minTier);
    }
    setTheme(nextTheme.id);
    setThemeColor(getDefaultColorForTheme(nextTheme.id));
  };

  const selectedColorLabel =
    themeMeta.colors.find((c) => c.id === themeColor)?.name || themeColor;

  const buildWaMessage = () => {
    return [
      'Halo Admin InviteWithFlux, saya tertarik memesan undangan digital:',
      `- Paket: ${tierCfg.name} (${formatRupiah(tierCfg.price)})`,
      `- Tema: ${themeMeta.name} (${selectedColorLabel})`,
      customerName.trim() ? `- Nama Pemesan: ${customerName.trim()}` : null,
      namaWanita.trim() || namaPria.trim()
        ? `- Mempelai: ${namaWanita.trim() || '-'} & ${namaPria.trim() || '-'}`
        : null,
      tanggalAcara ? `- Perkiraan Tanggal Acara: ${tanggalAcara}` : null,
      '',
      'Mohon info pembayaran dan langkah pengisian data undangannya. Terima kasih!',
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const waUrl = `https://wa.me/${waAdminNumber}?text=${encodeURIComponent(buildWaMessage())}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWaMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0B0A08]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Konsultasi dan Pemesanan InviteWithFlux"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FCFBF9] rounded-t-[1.75rem] sm:rounded-3xl shadow-2xl border border-[#D4AF37]/25 max-w-2xl w-full max-h-[92vh] sm:max-h-[88vh] flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 sm:py-5 border-b border-slate-200 bg-[#0E0D0B] text-[#FAF6EE] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <FluxMonogram size={34} dark />
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF37]">
                Konsultasi &amp; Pemesanan
              </p>
              <h2 className="text-base sm:text-lg font-serif truncate">
                Pilih Paket &amp; Hubungi Admin
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-white/20 text-[#CFC7B9] hover:text-white hover:border-[#D4AF37]/60 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            aria-label="Tutup modal pemesanan"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6 overflow-y-auto flex-1">
          {/* 1. PILIH PAKET */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-2.5">
              1. Pilih Paket Layanan
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {TIER_ORDER.map((tId) => {
                const cfg = TIER_CONFIG[tId];
                const active = tier === tId;
                return (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => handleTierSelect(tId)}
                    className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0E0D0B] bg-[#0E0D0B] text-[#FAF6EE]'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <p className={`text-xs font-semibold ${active ? 'text-[#F2D58A]' : 'text-slate-900'}`}>
                      {cfg.name}
                    </p>
                    <p className={`text-sm font-bold tabular-nums mt-1 ${active ? 'text-white' : 'text-[#8A6619]'}`}>
                      {formatRupiah(cfg.price)}
                    </p>
                    <p className={`text-[10px] mt-0.5 ${active ? 'text-[#C8C0B2]' : 'text-slate-500'}`}>
                      {cfg.durationLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. PILIH TEMA & WARNA */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-2.5">
              2. Pilih Desain &amp; Warna
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
              {activeThemes.map((item) => {
                const allowed = canUseTheme(tier, item.id, templateSettings);
                const selected = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleThemeSelect(item)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#B5892E] bg-[#FAF4E6] text-[#0E0D0B]'
                        : allowed
                        ? 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    <p className="text-xs font-semibold truncate">{item.name}</p>
                    <p className={`text-[10px] mt-0.5 ${selected ? 'text-[#8A6619]' : 'text-slate-400'}`}>
                      {allowed ? 'Termasuk paket' : `Min. ${item.minTier}`}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {themeMeta.colors.map((c) => {
                const allowedColor = canUseColor(tier, theme, c.id, templateSettings);
                const reqTier = getColorMinTier(theme, c.id, templateSettings);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      if (!allowedColor) {
                        setTier(reqTier);
                      }
                      setThemeColor(c.id);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      themeColor === c.id
                        ? 'border-[#0E0D0B] bg-[#0E0D0B] text-[#FAF6EE]'
                        : allowedColor
                        ? 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                        : 'border-amber-200/80 bg-amber-50/60 text-amber-900 hover:border-amber-400'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full border border-white/60 ${c.swatch}`} />
                    <span>{c.name}</span>
                    {!allowedColor && (
                      <span className="text-[9px] font-bold uppercase tracking-wider text-amber-700">
                        · {reqTier === 'exclusive' ? 'Exclusive' : 'Premium'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. INFO SINGKAT OPSIONAL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Nama Anda (Opsional)
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama pemesan"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-[#B5892E]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Perkiraan Tanggal Acara (Opsional)
              </label>
              <input
                type="date"
                value={tanggalAcara}
                onChange={(e) => setTanggalAcara(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-[#B5892E]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Panggilan Mempelai Wanita
              </label>
              <input
                type="text"
                value={namaWanita}
                onChange={(e) => setNamaWanita(e.target.value)}
                placeholder="Contoh: Nadia"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-[#B5892E]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Panggilan Mempelai Pria
              </label>
              <input
                type="text"
                value={namaPria}
                onChange={(e) => setNamaPria(e.target.value)}
                placeholder="Contoh: Arga"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-[#B5892E]"
              />
            </div>
          </div>

          <p className="rounded-xl bg-[#FAF4E6] border border-[#D4AF37]/35 px-4 py-3 text-xs text-[#5E471A] leading-relaxed">
            Setelah konfirmasi pesanan dan pembayaran via WhatsApp, admin mengirimkan tautan khusus agar Anda dapat melengkapi foto dan data undangan.
          </p>
        </div>

        <div className="px-5 sm:px-7 py-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-baseline justify-between sm:block">
            <p className="text-[11px] text-slate-500">Paket {tierCfg.name}</p>
            <p className="text-xl font-serif font-semibold text-[#0E0D0B] tabular-nums">
              {formatRupiah(tierCfg.price)}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex gap-2.5">
            <button
              type="button"
              onClick={handleCopyMessage}
              className="px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? 'Disalin' : 'Salin Pesan'}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 sm:px-6 py-3 rounded-xl bg-[#0E0D0B] text-[#F2D58A] text-xs font-semibold hover:bg-[#B5892E] hover:text-white transition-colors text-center whitespace-nowrap"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
