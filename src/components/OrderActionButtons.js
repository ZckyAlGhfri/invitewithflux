'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { activateOrderToOnboarding, extendInvitationExpiry } from '@/lib/actions';

export default function OrderActionButtons({ invitation, baseUrl }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const isPendingOrder = invitation.status === 'pending_order';
  const isPublished = invitation.status === 'published';
  const isOnboarding = invitation.status === 'onboarding';

  const handleActivate = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const updated = await activateOrderToOnboarding(invitation.id);
      const onboardUrl = `${baseUrl}/onboarding/${updated.onboard_token}`;
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(onboardUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      }
      router.refresh();
    } catch (err) {
      setFeedback(err.message);
    }
    setLoading(false);
  };

  const handleExtend = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      await extendInvitationExpiry(invitation.id, 90);
      setFeedback('+90 hari');
      setTimeout(() => setFeedback(null), 2500);
      router.refresh();
    } catch (err) {
      setFeedback(err.message);
    }
    setLoading(false);
  };

  const onboardUrl = invitation.onboard_token
    ? `${baseUrl}/onboarding/${invitation.onboard_token}`
    : null;

  const waUrl =
    invitation.customer_whatsapp && onboardUrl
      ? `https://wa.me/${invitation.customer_whatsapp.replace(/^0/, '62')}?text=${encodeURIComponent(
          `Halo ${invitation.customer_name || 'Kak'}, pesanan ${
            invitation.order_code || ''
          } sudah kami aktifkan! Silakan isi data undangan Anda melalui tautan berikut:\n\n${onboardUrl}`
        )}`
      : null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {isPendingOrder && (
        <button
          type="button"
          onClick={handleActivate}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold uppercase tracking-wider transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {loading ? 'Mengaktifkan...' : copied ? 'Tersalin!' : 'Aktifkan Order'}
        </button>
      )}

      {isOnboarding && waUrl && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
        >
          Kirim WA
        </a>
      )}

      {isPublished && (
        <button
          type="button"
          onClick={handleExtend}
          disabled={loading}
          title="Perpanjang masa aktif 90 hari"
          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold uppercase tracking-wider transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {feedback || '+90 Hari'}
        </button>
      )}
    </div>
  );
}
