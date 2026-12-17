'use client';
import { useState } from 'react';
import { createTicket } from '@/lib/actions';
import { THEME_CATALOG, canUseTheme, TIER_CONFIG } from '@/lib/tierConfig';

export default function CreateTicketModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [tier, setTier] = useState('premium');
  const [theme, setTheme] = useState('luxury');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTierChange = (e) => {
    const nextTier = e.target.value;
    setTier(nextTier);
    if (!canUseTheme(nextTier, theme)) {
      setTheme('luxury');
    }
  };

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    await createTicket(formData);
    setIsOpen(false);
    setIsSubmitting(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-slate-800 transition-all shadow-md active:scale-95 whitespace-nowrap flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Buat Klien Baru
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Buat Tiket Klien</h2>
            <p className="text-sm text-slate-500 mb-6">
              Tentukan paket dan tema awal untuk klien baru.
            </p>

            <form action={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Paket Layanan
                </label>
                <select
                  name="tier"
                  value={tier}
                  onChange={handleTierChange}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-700 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 font-medium text-sm"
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
                  className="w-full bg-slate-50 border border-slate-200 text-slate-700 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 font-medium text-sm"
                >
                  {THEME_CATALOG.map((t) => (
                    <option key={t.id} value={t.id} disabled={!canUseTheme(tier, t.id)}>
                      {t.name} {!canUseTheme(tier, t.id) ? `(Min. ${t.minTier})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-3 rounded-xl text-slate-500 font-bold bg-slate-100 hover:bg-slate-200 w-full transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-3 rounded-xl text-white font-bold bg-slate-900 hover:bg-slate-800 w-full transition-colors"
                >
                  {isSubmitting ? 'Memproses...' : 'Buat Tiket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}