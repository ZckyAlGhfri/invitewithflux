'use client';
import { useState, useEffect } from 'react';
import {
  generateQrisCardBlob,
  buildQrisShareMessage,
  formatEventDateId,
} from '@/lib/qrisCard';

export default function GiftQrisExperience({
  data,
  theme = 'luxury',
  btnClass = '',
  btnOutlineClass = '',
  accentClass = '',
  mutedClass = '',
  containerClass = '',
}) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [busyAction, setBusyAction] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  if (!data?.qris_url) return null;

  const isDemo =
    data?.slug === 'master-demo' ||
    (typeof data?.slug === 'string' && data.slug.startsWith('demo-')) ||
    (typeof data?.qris_url === 'string' && data.qris_url.includes('CONTOH%20KODE%20DEMO'));

  const coupleName =
    data.nama_wanita && data.nama_pria
      ? `${data.nama_wanita} & ${data.nama_pria}`
      : data.nama_wanita || data.nama_pria || 'Mempelai';
  const eventDateLabel = formatEventDateId(data.tanggal_resepsi || data.tanggal_akad);
  const safeFileSlug = coupleName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'undangan';

  const triggerDownload = (blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `QRIS-${safeFileSlug}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownload = async () => {
    setBusyAction('download');
    setNotice(null);
    try {
      const blob = await generateQrisCardBlob({
        qrisUrl: data.qris_url,
        coupleName,
        theme,
        eventDateLabel,
        isDemo,
      });
      triggerDownload(blob);
      setNotice('Kartu QRIS tersimpan! Buka m-banking / e-wallet lalu pilih gambar dari galeri.');
    } catch (err) {
      setNotice(err?.message || 'Gagal mengunduh kartu QRIS. Coba perbesar lalu simpan manual.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleShare = async () => {
    setBusyAction('share');
    setNotice(null);
    try {
      const blob = await generateQrisCardBlob({
        qrisUrl: data.qris_url,
        coupleName,
        theme,
        eventDateLabel,
        isDemo,
      });
      const inviteUrl = typeof window !== 'undefined' ? window.location.href.split('?')[0] : '';
      const message = buildQrisShareMessage({
        coupleName,
        eventDateLabel,
        inviteUrl,
        isDemo,
      });
      const file = new File([blob], `QRIS-${safeFileSlug}.png`, { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: `QRIS ${coupleName}`,
          text: message,
          files: [file],
        });
        setNotice('Kartu & pesan QRIS siap dibagikan.');
      } else {
        triggerDownload(blob);
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          await navigator.clipboard.writeText(message).catch(() => {});
        }
        setNotice('Kartu QRIS diunduh & pesan otomatis disalin ke clipboard.');
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setNotice(err?.message || 'Tidak dapat membagikan kartu saat ini. Gunakan tombol Unduh Kartu.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <>
      <div className={`text-center space-y-4 ${containerClass}`}>
        <div className="space-y-1">
          <p className={`text-[10px] font-bold uppercase tracking-[0.26em] ${accentClass}`}>
            QRIS Digital
          </p>
          {isDemo && (
            <p className="text-[11px] font-semibold text-amber-600">
              Contoh QRIS Demo (bukan rekening sungguhan)
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Perbesar kode QRIS"
          className="group relative block w-full max-w-[230px] aspect-square mx-auto bg-white p-3 rounded-2xl border border-black/10 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <img
            src={data.qris_url}
            alt={`QRIS ${coupleName}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain rounded-lg"
            draggable="false"
          />
          <span className="absolute inset-x-3 bottom-3 py-1 rounded-lg bg-black/70 text-white text-[10px] font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
            Ketuk untuk perbesar
          </span>
        </button>

        <p className={`text-xs leading-relaxed max-w-sm mx-auto ${mutedClass}`}>
          Tidak perlu screenshot — unduh kartu QRIS lalu unggah dari galeri di aplikasi bank atau e-wallet Anda (BCA, Mandiri, BRI, GoPay, OVO, DANA, ShopeePay).
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-md mx-auto pt-1">
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleDownload}
            className={`flex-1 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:opacity-60 ${btnClass}`}
          >
            {busyAction === 'download' ? 'Memproses...' : 'Unduh Kartu'}
          </button>
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleShare}
            className={`flex-1 px-4 py-3 border text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:opacity-60 ${btnOutlineClass}`}
          >
            {busyAction === 'share' ? 'Menyiapkan...' : 'Bagikan QRIS'}
          </button>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className={`px-4 py-3 border text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer ${btnOutlineClass}`}
          >
            Perbesar
          </button>
        </div>

        {notice && (
          <p className={`text-[11px] font-medium pt-1 max-w-md mx-auto ${mutedClass}`}>
            {notice}
          </p>
        )}
      </div>

      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Tampilan penuh QRIS ${coupleName}`}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white rounded-3xl p-6 text-center shadow-2xl text-slate-900 space-y-4"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
                QRIS · Tanda Kasih
              </p>
              <h3 className="text-xl font-serif font-semibold text-slate-900 mt-0.5">
                {coupleName}
              </h3>
              {isDemo && (
                <p className="text-[11px] font-semibold text-amber-700 mt-1">
                  Contoh Kode Demo
                </p>
              )}
            </div>
            <div className="w-full aspect-square bg-white p-3 rounded-2xl border border-slate-200">
              <img
                src={data.qris_url}
                alt={`QRIS ${coupleName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
                draggable="false"
              />
            </div>
            <p className="text-xs text-slate-500">
              Arahkan kamera aplikasi bank atau e-wallet ke kode QR ini.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleDownload}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
              >
                {busyAction === 'download' ? 'Memproses...' : 'Unduh Kartu'}
              </button>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
