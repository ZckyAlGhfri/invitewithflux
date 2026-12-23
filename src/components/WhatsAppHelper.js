'use client';
import { useState, useMemo, useSyncExternalStore } from 'react';

const SENT_EVENT = 'flux-wa-sent-updated';
const noopSubscribe = () => () => {};

function subscribeSentStorage(callback) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(SENT_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SENT_EVENT, callback);
  };
}

export default function WhatsAppHelper({ slug, namaWanita, namaPria, allowBulk = false }) {
  const [mode, setMode] = useState('single');
  const [guestName, setGuestName] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [bulkFilter, setBulkFilter] = useState('all');
  const [isFormal, setIsFormal] = useState(true);
  const [toast, setToast] = useState('');

  const storageKey = `flux_wa_sent_${slug || 'default'}`;

  const rawSentJson = useSyncExternalStore(
    subscribeSentStorage,
    () => {
      if (typeof window === 'undefined' || !slug) return '{}';
      try {
        return window.localStorage.getItem(storageKey) || '{}';
      } catch {
        return '{}';
      }
    },
    () => '{}'
  );

  const sentMap = useMemo(() => {
    try {
      const parsed = JSON.parse(rawSentJson);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }, [rawSentJson]);

  const persistSentMap = (next) => {
    if (typeof window === 'undefined' || !slug) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(SENT_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  const notify = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? '' : prev)), 2200);
  };

  const baseUrl = useSyncExternalStore(
    noopSubscribe,
    () => (typeof window !== 'undefined' ? window.location.origin : ''),
    () => ''
  );

  const buildMessage = (rawName) => {
    const cleanName = (rawName || '').trim() || 'Tamu Undangan';
    const invitationUrl = `${baseUrl}/${slug}?to=${encodeURIComponent(cleanName)}`;
    if (isFormal) {
      return `Yth. ${cleanName},\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Anda untuk menghadiri acara pernikahan kami:\n\n*${namaWanita} & ${namaPria}*\n\nDetail acara dan konfirmasi kehadiran dapat dilihat melalui tautan undangan digital berikut:\n${invitationUrl}\n\nMerupakan suatu kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.\n\nTerima kasih.`;
    }
    return `Halo ${cleanName}!\n\nAda kabar bahagia nih, kami mau mengundang kamu untuk hadir di acara pernikahan kami:\n\n*${namaWanita} & ${namaPria}*\n\nInfo lengkapnya ada di link undangan ini ya:\n${invitationUrl}\n\nSampai ketemu di sana!`;
  };

  const copyText = async (text, label = 'Teks undangan berhasil disalin') => {
    try {
      await navigator.clipboard.writeText(text);
      notify(label);
    } catch {
      notify('Gagal menyalin otomatis. Silakan salin manual.');
    }
  };

  const openWa = (rawName) => {
    const message = encodeURIComponent(buildMessage(rawName));
    const popup = window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer');
    if (!popup) {
      copyText(buildMessage(rawName), 'Pesan disalin — buka WhatsApp untuk menempel.');
    }
    const key = (rawName || '').trim().toLowerCase();
    if (key) {
      persistSentMap({ ...sentMap, [key]: true });
    }
  };

  const parsedBulkGuests = useMemo(() => {
    const lines = bulkInput
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*[-*\d.)]+\s*/, '').trim())
      .filter(Boolean);
    const seen = new Set();
    const unique = [];
    for (const name of lines) {
      const key = name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push({ name, key });
      }
      if (unique.length >= 200) break;
    }
    return unique;
  }, [bulkInput]);

  const sentCount = parsedBulkGuests.filter((g) => Boolean(sentMap[g.key])).length;

  const visibleBulkGuests = parsedBulkGuests.filter((g) => {
    if (bulkFilter === 'sent') return Boolean(sentMap[g.key]);
    if (bulkFilter === 'pending') return !sentMap[g.key];
    return true;
  });

  const toggleSent = (key) => {
    persistSentMap({ ...sentMap, [key]: !sentMap[key] });
  };

  const handleResetSent = () => {
    persistSentMap({});
    notify('Penanda kirim direset.');
  };

  return (
    <div className="w-full max-w-2xl bg-white p-5 sm:p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 mt-4">
      {toast && (
        <div className="mb-4 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold text-center">
          {toast}
        </div>
      )}

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl mb-6">
        <button
          type="button"
          onClick={() => setMode('single')}
          className={`py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            mode === 'single' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Kirim Satu Nama
        </button>
        <button
          type="button"
          onClick={() => setMode('bulk')}
          className={`py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            mode === 'bulk' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Kirim Massal</span>
          {!allowBulk && (
            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
              Premium+
            </span>
          )}
        </button>
      </div>

      {/* Tone Switcher */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Gaya Bahasa</span>
        <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setIsFormal(true)}
            className={`px-3.5 py-1.5 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
              isFormal ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Formal
          </button>
          <button
            type="button"
            onClick={() => setIsFormal(false)}
            className={`px-3.5 py-1.5 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
              !isFormal ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Santai
          </button>
        </div>
      </div>

      {mode === 'single' ? (
        <div className="space-y-5">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">
              Nama Tamu
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Contoh: Bpk. Ahmad & Keluarga"
              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 text-sm transition-colors"
            />
          </div>

          <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 max-h-44 overflow-y-auto">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Pratinjau Pesan
            </p>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
              {buildMessage(guestName)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => copyText(buildMessage(guestName))}
              className="py-3.5 bg-slate-100 text-slate-800 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Salin Teks
            </button>
            <button
              type="button"
              onClick={() => openWa(guestName || 'Tamu Undangan')}
              className="py-3.5 bg-emerald-600 text-white rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-emerald-700 shadow-md shadow-emerald-100 transition-colors cursor-pointer"
            >
              Kirim ke WA
            </button>
          </div>
        </div>
      ) : !allowBulk ? (
        <div className="text-center py-10 px-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
          <div className="mx-auto w-11 h-11 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </div>
          <h3 className="font-serif text-lg font-semibold text-slate-900">
            Sebar Massal Tersedia Mulai Paket Premium
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
            Tempel hingga 200 nama tamu sekaligus, kirim satu klik ke WhatsApp, dan tandai siapa saja yang sudah terkirim. Hubungi Admin jika ingin upgrade paket.
          </p>
          <button
            type="button"
            onClick={() => setMode('single')}
            className="mt-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Kembali ke Mode Satu Nama
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                Tempel Daftar Tamu (1 Nama per Baris)
              </label>
              <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                {parsedBulkGuests.length} / 200 tamu
              </span>
            </div>
            <textarea
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              rows="5"
              placeholder={'Budi & Keluarga\nRina Kusuma\nDr. Hendra Wijaya\nTim Kantor Divisi Marketing'}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 text-sm leading-relaxed"
            />
            <p className="text-[11px] text-slate-400 mt-1.5">
              Status &ldquo;Sudah Dikirim&rdquo; tersimpan otomatis di browser ini agar tidak dobel kirim.
            </p>
          </div>

          {parsedBulkGuests.length > 0 && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: `Semua (${parsedBulkGuests.length})` },
                    { id: 'pending', label: `Belum (${parsedBulkGuests.length - sentCount})` },
                    { id: 'sent', label: `Terkirim (${sentCount})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setBulkFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer tabular-nums ${
                        bulkFilter === f.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                {sentCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetSent}
                    className="text-[11px] font-semibold text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    Reset Tanda
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-slate-50/40">
                {visibleBulkGuests.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-400">
                    Tidak ada nama pada filter ini.
                  </p>
                ) : (
                  visibleBulkGuests.map((guest) => {
                    const isSent = Boolean(sentMap[guest.key]);
                    return (
                      <div
                        key={guest.key}
                        className={`px-3.5 py-3 flex items-center justify-between gap-2.5 ${
                          isSent ? 'bg-emerald-50/50' : 'bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleSent(guest.key)}
                          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                          title="Tandai sudah / belum dikirim"
                        >
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              isSent
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white border-slate-300 text-transparent'
                            }`}
                          >
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          </span>
                          <span
                            className={`text-xs sm:text-sm font-medium truncate ${
                              isSent ? 'text-emerald-800 line-through' : 'text-slate-800'
                            }`}
                          >
                            {guest.name}
                          </span>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => copyText(buildMessage(guest.name), `Teks untuk ${guest.name} disalin`)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-[10px] font-bold transition-colors cursor-pointer"
                          >
                            Salin
                          </button>
                          <button
                            type="button"
                            onClick={() => openWa(guest.name)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-[10px] font-bold transition-colors cursor-pointer"
                          >
                            {isSent ? 'Kirim Lagi' : 'Kirim WA'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}