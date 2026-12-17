'use client';
import { useState } from 'react';
import { createPublicOrder } from '@/lib/actions';
import {
  TIER_ORDER,
  TIER_CONFIG,
  THEME_CATALOG,
  getTierConfig,
  canUseTheme,
  getDefaultColorForTheme,
  getThemeById,
  formatRupiah,
} from '@/lib/tierConfig';

export default function OrderModal({ isOpen, onClose, initialTier = 'premium', initialTheme = 'luxury' }) {
  const safeInitialTier = initialTier || 'premium';
  const safeInitialTheme = canUseTheme(safeInitialTier, initialTheme) ? initialTheme : 'luxury';

  const [tier, setTier] = useState(safeInitialTier);
  const [theme, setTheme] = useState(safeInitialTheme);
  const [themeColor, setThemeColor] = useState(getDefaultColorForTheme(safeInitialTheme));
  const [namaWanita, setNamaWanita] = useState('');
  const [namaPria, setNamaPria] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [tanggalAcara, setTanggalAcara] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [orderResult, setOrderResult] = useState(null);

  if (!isOpen) return null;

  const tierCfg = getTierConfig(tier);
  const themeMeta = getThemeById(theme);
  const waAdminNumber = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6287725266562';

  const handleTierSelect = (nextTier) => {
    setTier(nextTier);
    if (!canUseTheme(nextTier, theme)) {
      setTheme('luxury');
      setThemeColor(getDefaultColorForTheme('luxury'));
    }
  };

  const handleThemeSelect = (nextTheme) => {
    if (!canUseTheme(tier, nextTheme.id)) {
      // Automatically upgrade tier recommendation to match selected theme
      setTier(nextTheme.minTier);
    }
    setTheme(nextTheme.id);
    setThemeColor(getDefaultColorForTheme(nextTheme.id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await createPublicOrder({
        tier,
        theme,
        themeColor,
        namaWanita,
        namaPria,
        customerName,
        customerWhatsapp,
        tanggalAcara,
        referralCode,
      });
      setOrderResult(res);
    } catch (err) {
      setErrorMsg(err.message || 'Gagal mencatat pesanan. Coba periksa data Anda.');
    }
    setIsSubmitting(false);
  };

  const buildWaConfirmUrl = () => {
    if (!orderResult) return '#';
    const text = [
      `Halo Admin FluxWedding, saya baru saja membuat pesanan undangan digital:`,
      `- Kode Order: ${orderResult.orderCode}`,
      `- Paket: ${getTierConfig(orderResult.tier).name} (${formatRupiah(getTierConfig(orderResult.tier).price)})`,
      `- Tema: ${getThemeById(orderResult.theme).name} (${orderResult.themeColor})`,
      namaWanita || namaPria ? `- Mempelai: ${namaWanita || '-'} & ${namaPria || '-'}` : null,
      `- Pemesan: ${customerName}`,
      referralCode ? `- Kode Referral: ${referralCode.toUpperCase()}` : null,
      ``,
      `Mohon bantu kirimkan link pengisian data undangan (onboarding). Terima kasih!`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${waAdminNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-2xl w-full my-8 overflow-hidden">
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-slate-100 bg-slate-50/70">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600">
              Pemesanan Undangan
            </p>
            <h2 className="text-xl font-serif text-slate-900">
              {orderResult ? 'Pesanan Berhasil Dicatat' : 'Pilih Paket & Tema Anda'}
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

        {orderResult ? (
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                Kode Order Anda
              </p>
              <p className="text-3xl font-mono font-bold text-slate-900 tracking-wider">
                {orderResult.orderCode}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left text-sm space-y-2 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-500">Paket Pilihan</span>
                <span className="font-bold text-slate-900">{getTierConfig(orderResult.tier).name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tema & Warna</span>
                <span className="font-bold text-slate-900">
                  {getThemeById(orderResult.theme).name} ({orderResult.themeColor})
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 mt-2">
                <span className="text-slate-500">Total Investasi</span>
                <span className="font-bold text-amber-700 tabular-nums">
                  {formatRupiah(getTierConfig(orderResult.tier).price)}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Pesanan Anda sudah masuk ke antrean admin. Lanjutkan konfirmasi ke WhatsApp agar admin segera mengirimkan tautan pengisian data undangan.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href={buildWaConfirmUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-xl bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-emerald-700 transition-colors shadow-lg whitespace-nowrap"
              >
                Konfirmasi via WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-4 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors whitespace-nowrap"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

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
                {THEME_CATALOG.map((item) => {
                  const allowed = canUseTheme(tier, item.id);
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

            {/* 3. DATA PEMESAN & MEMPELAI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Nama Pemesan *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama lengkap Anda"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  type="tel"
                  required
                  value={customerWhatsapp}
                  onChange={(e) => setCustomerWhatsapp(e.target.value)}
                  placeholder="081234567890"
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
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Perkiraan Tanggal Acara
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
                  Kode Referral / Partner (Opsional)
                </label>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  placeholder="Contoh: ZCKY10"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm uppercase outline-none focus:border-amber-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-[11px] text-slate-500">Total paket {tierCfg.name}</p>
                <p className="text-xl font-bold text-slate-900 tabular-nums">{formatRupiah(tierCfg.price)}</p>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {isSubmitting ? 'Memproses Order...' : 'Buat Pesanan Sekarang'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
