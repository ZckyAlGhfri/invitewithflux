'use client';
import { useState } from 'react';
import {
  TIER_ORDER,
  TIER_CONFIG,
  mergeThemeSettings,
  getTierConfig,
  canUseTheme,
  getDefaultColorForTheme,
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
      setThemeColor(getDefaultColorForTheme(nextThemeId));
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
      `Halo Admin FluxWedding, saya tertarik memesan undangan digital:`,
      `- Paket: ${tierCfg.name} (${formatRupiah(tierCfg.price)})`,
      `- Tema: ${themeMeta.name} (${selectedColorLabel})`,
      customerName.trim() ? `- Nama Pemesan: ${customerName.trim()}` : null,
      namaWanita.trim() || namaPria.trim()
        ? `- Mempelai: ${namaWanita.trim() || '-'} & ${namaPria.trim() || '-'}`
        : null,
      tanggalAcara ? `- Perkiraan Tanggal Acara: ${tanggalAcara}` : null,
      ``,
      `Mohon info pembayaran dan langkah pengisian data undangannya. Terima kasih!`,
    ]
      .filter(Boolean)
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
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-2xl w-full my-8 overflow-hidden">
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-slate-100 bg-slate-50/70">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600">
              Konsultasi & Pemesanan
            </p>
            <h2 className="text-xl font-serif text-slate-900">
              Pilih Paket & Hubungi Admin via WhatsApp
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors"
            aria-label="Tutup modal"
          >
            ✕
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* 1. PILIH PAKET */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2.5">
              1. Pilih Paket Layanan
            </label>
            <div className="grid grid-cols-3 gap-3">
              {TIER_ORDER.map((tId) => {
                const cfg = TIER_CONFIG[tId];
                const active = tier === tId;
                return (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => handleTierSelect(tId)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-200'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-900">{cfg.name}</p>
                    <p className="text-sm font-bold text-amber-700 tabular-nums mt-1">
                      {formatRupiah(cfg.price)}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{cfg.durationLabel}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. PILIH TEMA & WARNA */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2.5">
              2. Pilih Desain & Warna
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-3">
              {activeThemes.map((item) => {
                const allowed = canUseTheme(tier, item.id, templateSettings);
                const selected = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleThemeSelect(item)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : allowed
                        ? 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-amber-300'
                    }`}
                  >
                    <p className="text-xs font-bold truncate">{item.name}</p>
                    <p className={`text-[10px] mt-0.5 ${selected ? 'text-amber-300' : 'text-slate-400'}`}>
                      {allowed ? 'Tersedia di paket ini' : `Upgrade ke ${item.minTier}`}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {themeMeta.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setThemeColor(c.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                    themeColor === c.id
                      ? 'border-slate-900 bg-slate-100 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${c.swatch}`}></span>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* 3. INFO SINGKAT OPSIONAL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                Nama Anda (Opsional)
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama pemesan"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                Perkiraan Tanggal Acara (Opsional)
              </label>
              <input
                type="date"
                value={tanggalAcara}
                onChange={(e) => setTanggalAcara(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                Panggilan Mempelai Wanita
              </label>
              <input
                type="text"
                value={namaWanita}
                onChange={(e) => setNamaWanita(e.target.value)}
                placeholder="Contoh: Nadia"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                Panggilan Mempelai Pria
              </label>
              <input
                type="text"
                value={namaPria}
                onChange={(e) => setNamaPria(e.target.value)}
                placeholder="Contoh: Arga"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 px-4 py-3 text-xs text-amber-900 leading-relaxed">
            Setelah Anda mengonfirmasi pesanan &amp; pembayaran melalui WhatsApp, admin akan mengirimkan tautan khusus untuk mengisi seluruh data dan foto undangan Anda.
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-[11px] text-slate-500">Estimasi paket {tierCfg.name}</p>
              <p className="text-xl font-bold text-slate-900 tabular-nums">{formatRupiah(tierCfg.price)}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="px-5 py-3.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-colors whitespace-nowrap"
              >
                {copied ? 'Pesan Disalin' : 'Salin Pesan'}
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-emerald-700 transition-colors shadow-sm text-center whitespace-nowrap"
              >
                Chat &amp; Pesan via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
