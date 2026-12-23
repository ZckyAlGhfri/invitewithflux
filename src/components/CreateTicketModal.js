'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTicket } from '@/lib/actions';
import { THEME_CATALOG, canUseTheme, TIER_CONFIG } from '@/lib/tierConfig';

export default function CreateTicketModal({ baseUrl = '', resellerOptions = [] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [tier, setTier] = useState('premium');
  const [theme, setTheme] = useState('luxury');
  const [customerName, setCustomerName] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [createdTicket, setCreatedTicket] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleTierChange = (e) => {
    const nextTier = e.target.value;
    setTier(nextTier);
    if (!canUseTheme(nextTier, theme)) {
      setTheme('luxury');
    }
  };

  const resetAndClose = () => {
    setIsOpen(false);
    setErrorMsg('');
    setCopied(false);
    if (createdTicket) {
      setCreatedTicket(null);
      setCustomerName('');
      setCustomerWhatsapp('');
      setReferralCode('');
      router.refresh();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.set('tier', tier);
      formData.set('theme', theme);
      formData.set('customer_name', customerName);
      formData.set('customer_whatsapp', customerWhatsapp);
      if (referralCode.trim()) {
        formData.set('referral_code', referralCode.trim().toUpperCase());
      }

      const ticket = await createTicket(formData);
      if (!ticket?.onboard_token) {
        throw new Error('Token onboarding gagal dibuat.');
      }
      setCreatedTicket(ticket);
      router.refresh();
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal membuat tiket klien.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resolvedOrigin =
    baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  const onboardingUrl = createdTicket?.onboard_token
    ? `${resolvedOrigin.replace(/\/$/, '')}/onboarding/${createdTicket.onboard_token}`
    : '';

  const buildWaUrl = () => {
    if (!createdTicket || !onboardingUrl) return '#';
    const rawWa = String(createdTicket.customer_whatsapp || '').replace(/[^0-9]/g, '');
    const waTarget = rawWa
      ? rawWa.startsWith('0')
        ? '62' + rawWa.slice(1)
        : rawWa
      : '';
    const nameGreeting = createdTicket.customer_name ? ` ${createdTicket.customer_name}` : '';
    const tierName = TIER_CONFIG[createdTicket.tier]?.name || createdTicket.tier;
    const text = [
      `Halo${nameGreeting}, terima kasih sudah memesan undangan digital di InviteWithFlux.`,
      ``,
      `Paket: ${tierName}`,
      `Kode Order: ${createdTicket.order_code || '-'}`,
      ``,
      `Silakan lengkapi data undangan dan unggah foto melalui link berikut:`,
      onboardingUrl,
      ``,
      `Link ini hanya berlaku satu kali sampai data dikirim. Kabari admin jika ada kendala ya.`,
    ].join('\n');

    return waTarget
      ? `https://wa.me/${waTarget}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const handleCopyLink = async () => {
    if (!onboardingUrl) return;
    try {
      await navigator.clipboard.writeText(onboardingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-slate-800 transition-all shadow-md active:scale-95 whitespace-nowrap flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Buat Link Klien
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white p-7 sm:p-8 rounded-3xl shadow-2xl max-w-md w-full border border-slate-200">
            {!createdTicket ? (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Buat Link Onboarding</h2>
                <p className="text-sm text-slate-500 mb-6">
                  Gunakan setelah deal &amp; pembayaran terkonfirmasi via WhatsApp.
                </p>

                {errorMsg && (
                  <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                      Nama Klien / Pasangan
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Dinda & Raka"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white font-medium text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                      Nomor WhatsApp Klien (Opsional)
                    </label>
                    <input
                      type="tel"
                      value={customerWhatsapp}
                      onChange={(e) => setCustomerWhatsapp(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white font-medium text-sm tabular-nums"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                        Paket Layanan
                      </label>
                      <select
                        name="tier"
                        value={tier}
                        onChange={handleTierChange}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 px-3.5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 font-medium text-sm"
                      >
                        <option value="basic">Basic ({TIER_CONFIG.basic.durationLabel})</option>
                        <option value="premium">Premium ({TIER_CONFIG.premium.durationLabel})</option>
                        <option value="exclusive">Exclusive ({TIER_CONFIG.exclusive.durationLabel})</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                        Tema Awal
                      </label>
                      <select
                        name="theme"
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 px-3.5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 font-medium text-sm"
                      >
                        {THEME_CATALOG.map((t) => (
                          <option key={t.id} value={t.id} disabled={!canUseTheme(tier, t.id)}>
                            {t.name} {!canUseTheme(tier, t.id) ? `(Min. ${t.minTier})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                      Kode Referral Mitra (Opsional)
                    </label>
                    {resellerOptions.length > 0 ? (
                      <select
                        name="referral_code"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 px-3.5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 font-medium text-sm"
                      >
                        <option value="">Tanpa Mitra (Order Langsung)</option>
                        {resellerOptions.map((r) => (
                          <option key={r.id || r.code} value={r.code}>
                            {r.name} ({r.code})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        name="referral_code"
                        value={referralCode}
                        onChange={(e) =>
                          setReferralCode(e.target.value.toUpperCase().replace(/\s+/g, ''))
                        }
                        placeholder="Contoh: HARMONI10"
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white font-mono uppercase text-sm"
                      />
                    )}
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-5 py-3 rounded-xl text-slate-500 font-bold bg-slate-100 hover:bg-slate-200 w-full transition-colors text-sm"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-5 py-3 rounded-xl text-white font-bold bg-slate-900 hover:bg-slate-800 disabled:opacity-50 w-full transition-colors text-sm whitespace-nowrap"
                    >
                      {isSubmitting ? 'Memproses...' : 'Buat Link'}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Link Siap Dikirim</h2>
                <p className="text-sm text-slate-500 mb-5">
                  Kode order <strong className="text-slate-800 font-mono">{createdTicket.order_code}</strong> berhasil dibuat. Kirim link di bawah ke klien untuk pengisian data &amp; unggah foto.
                </p>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                    Link Onboarding (Sekali Pakai)
                  </p>
                  <p className="text-xs font-mono text-slate-800 break-all select-all">
                    {onboardingUrl}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors ${
                      copied
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {copied ? 'Link Tersalin' : 'Salin Link Onboarding'}
                  </button>

                  <a
                    href={buildWaUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    Kirim via WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}