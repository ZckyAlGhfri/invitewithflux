'use client';
import { useState, useEffect } from 'react';
import { submitRSVP, getGuestbook } from '@/lib/actions';

export default function Guestbook({ invitationId, theme = 'luxury', colorVariant = 'gold' }) {
  const [listUcapan, setListUcapan] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [statusNote, setStatusNote] = useState(null);

  useEffect(() => {
    async function fetchComments() {
      if (!invitationId) return;
      const data = await getGuestbook(invitationId);
      setListUcapan(data);
      setLoading(false);
    }
    fetchComments();
  }, [invitationId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusNote(null);
    const formData = new FormData(e.target);

    try {
      const response = await submitRSVP(invitationId, formData);
      e.target.reset();

      if (response && response.isDemo) {
        setListUcapan((prev) => [response.data, ...prev]);
        setStatusNote(response.message || 'Ucapan tersampaikan (Demo Mode).');
      } else {
        const newData = await getGuestbook(invitationId);
        setListUcapan(newData);
        setStatusNote('Terima kasih! Ucapan dan doa Anda telah tersimpan.');
      }
    } catch (error) {
      setStatusNote(error.message || 'Gagal mengirim ucapan.');
    }
    setIsSending(false);
  };

  const getColorData = (t, v) => {
    if (t === 'luxury') {
      const map = {
        gold: { ring: 'focus:ring-amber-400', btnHover: 'hover:bg-amber-600' },
        silver: { ring: 'focus:ring-slate-400', btnHover: 'hover:bg-slate-600' },
        'rose-gold': { ring: 'focus:ring-rose-400', btnHover: 'hover:bg-rose-600' },
      };
      return map[v] || map.gold;
    }
    if (t === 'classic') {
      const map = {
        emerald: { focus: 'focus:border-emerald-800', btn: 'border-emerald-800 text-emerald-800 hover:bg-emerald-800 hover:text-white' },
        sapphire: { focus: 'focus:border-blue-800', btn: 'border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white' },
        ruby: { focus: 'focus:border-rose-800', btn: 'border-rose-800 text-rose-800 hover:bg-rose-800 hover:text-white' },
        gold: { focus: 'focus:border-amber-800', btn: 'border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white' },
        monochrome: { focus: 'focus:border-stone-800', btn: 'border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white' },
      };
      return map[v] || map.monochrome;
    }
    if (t === 'modern') {
      const map = {
        slate: { text: 'text-slate-400', focus: 'focus:border-slate-400', bgHover: 'hover:bg-slate-500', borderL: 'border-slate-400' },
        indigo: { text: 'text-indigo-500', focus: 'focus:border-indigo-500', bgHover: 'hover:bg-indigo-500', borderL: 'border-indigo-500' },
        rose: { text: 'text-rose-500', focus: 'focus:border-rose-500', bgHover: 'hover:bg-rose-500', borderL: 'border-rose-500' },
        teal: { text: 'text-teal-400', focus: 'focus:border-teal-400', bgHover: 'hover:bg-teal-400', borderL: 'border-teal-400' },
        amber: { text: 'text-amber-500', focus: 'focus:border-amber-500', bgHover: 'hover:bg-amber-500', borderL: 'border-amber-500' },
      };
      return map[v] || map.slate;
    }
    if (t === 'botanical') {
      const map = {
        sage: { border: 'border-[#CEDBC6]', text: 'text-[#253629]', accent: 'text-[#5B7B5E]', btn: 'bg-[#2E4632] hover:bg-[#3F5E44] text-white' },
        terracotta: { border: 'border-[#E6C7B5]', text: 'text-[#4A261A]', accent: 'text-[#B55939]', btn: 'bg-[#8F4026] hover:bg-[#A64E31] text-white' },
        blush: { border: 'border-[#E8CCD4]', text: 'text-[#4A2934]', accent: 'text-[#B35D76]', btn: 'bg-[#7E3F53] hover:bg-[#944D64] text-white' },
        olive: { border: 'border-[#D1D5BA]', text: 'text-[#31361F]', accent: 'text-[#6F7B38]', btn: 'bg-[#4B5326] hover:bg-[#5E6831] text-white' },
      };
      return map[v] || map.sage;
    }
    if (t === 'heritage') {
      const map = {
        teak: { card: 'bg-[#281E17] border-[#C89B54]/40 text-[#F8EFE2]', input: 'bg-[#1D1510] border-[#C89B54]/40 text-[#F8EFE2]', label: 'text-[#D6A65A]', btn: 'bg-[#C89B54] hover:bg-[#D9AC65] text-[#1D1510]', muted: 'text-[#CBBBA6]' },
        'ivory-gold': { card: 'bg-white border-[#C59B43]/50 text-[#2D2216]', input: 'bg-[#F8F3EA] border-[#C59B43]/40 text-[#2D2216]', label: 'text-[#B2832A]', btn: 'bg-[#2D2216] hover:bg-[#463624] text-[#F8F3EA]', muted: 'text-[#6D5B47]' },
        'indigo-batik': { card: 'bg-[#18233A] border-[#D3A85E]/40 text-[#F3F4F8]', input: 'bg-[#101829] border-[#D3A85E]/40 text-[#F3F4F8]', label: 'text-[#E1B66B]', btn: 'bg-[#E1B66B] hover:bg-[#ECC57F] text-[#101829]', muted: 'text-[#B0BED4]' },
        maroon: { card: 'bg-[#39171C] border-[#D4A359]/40 text-[#FAF2EB]', input: 'bg-[#2A1014] border-[#D4A359]/40 text-[#FAF2EB]', label: 'text-[#E3B56C]', btn: 'bg-[#E3B56C] hover:bg-[#F0C682] text-[#2A1014]', muted: 'text-[#D8BFC2]' },
      };
      return map[v] || map.teak;
    }
    return {};
  };

  const c = getColorData(theme, colorVariant);

  const styles = {
    luxury: {
      section: 'py-24 px-4 bg-transparent',
      title: 'text-4xl font-serif italic text-slate-900 mb-4',
      container: 'bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-slate-100 mb-12',
      label: 'text-slate-700 font-medium',
      input: `w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all text-slate-800 focus:ring-2 ${c.ring}`,
      button: `w-full bg-slate-900 text-white py-4 rounded-2xl font-medium tracking-widest uppercase text-sm transition-all shadow-lg active:scale-[0.98] ${c.btnHover}`,
      pesan: 'space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar',
      item: 'bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white shadow-sm mb-6',
      name: 'font-bold text-slate-800',
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-bold uppercase tracking-tight rounded-md',
      text: 'text-slate-600 font-light',
      tanggal: 'text-[9px] opacity-40 uppercase tracking-tighter font-bold',
    },
    classic: {
      section: 'py-24 px-4 bg-transparent',
      title: 'text-3xl font-serif text-stone-800 uppercase tracking-widest mb-4',
      container: 'bg-white border border-stone-300 p-8 md:p-12 mb-12 relative overflow-hidden',
      label: 'text-stone-700 font-serif italic text-xs uppercase tracking-widest',
      input: `w-full bg-transparent border-b border-stone-300 px-2 py-4 outline-none transition-all text-stone-800 font-serif italic ${c.focus}`,
      button: `w-full py-4 border font-bold uppercase tracking-[0.3em] text-[10px] transition-all ${c.btn}`,
      pesan: 'space-y-4 max-h-[600px] border border-stone-200 p-7 overflow-y-auto pr-2 custom-scrollbar',
      item: 'border-b border-stone-200 py-8 last:border-0 mb-0',
      name: 'font-serif text-lg text-stone-900',
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-bold uppercase tracking-tight rounded-md',
      text: 'text-stone-700 font-serif italic leading-relaxed',
      tanggal: 'text-[9px] opacity-40 uppercase tracking-tighter font-bold',
    },
    modern: {
      section: 'py-24 px-4 bg-transparent',
      title: 'text-5xl font-black uppercase tracking-tighter italic text-white mb-4',
      container: 'bg-stone-900 border border-white/10 p-8 md:p-12 mb-12',
      label: `${c.text} font-black uppercase tracking-[0.2em] text-[10px]`,
      input: `w-full bg-black border border-white/10 rounded-none px-5 py-4 outline-none transition-all text-white font-bold uppercase text-xs tracking-widest ${c.focus}`,
      button: `w-full py-5 bg-white text-black font-black uppercase tracking-[0.4em] text-[10px] ${c.bgHover} hover:text-white transition-all shadow-none`,
      pesan: 'space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar',
      item: `bg-stone-900/50 border-l-4 ${c.borderL} p-8 mb-6`,
      name: 'font-black uppercase tracking-tighter text-white text-xl',
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-bold uppercase tracking-tight rounded-md',
      text: 'text-white/60 font-medium uppercase tracking-wider text-xs leading-loose',
      tanggal: 'text-[9px] opacity-70 uppercase tracking-tighter font-bold text-white',
    },
    botanical: {
      section: 'py-24 px-6 bg-transparent',
      title: `text-4xl md:text-5xl font-serif ${c.text} mb-4`,
      container: `bg-white p-8 md:p-10 rounded-3xl border ${c.border} shadow-sm mb-10`,
      label: `text-xs font-bold uppercase tracking-widest ${c.accent}`,
      input: `w-full px-4 py-3.5 bg-stone-50/60 border ${c.border} rounded-xl outline-none ${c.text} text-sm`,
      button: `w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors ${c.btn}`,
      pesan: 'space-y-4 max-h-[550px] overflow-y-auto pr-2 custom-scrollbar',
      item: `bg-white p-6 rounded-2xl border ${c.border} shadow-sm`,
      name: `font-serif text-lg font-bold ${c.text}`,
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-bold uppercase tracking-tight rounded-md',
      text: 'text-slate-600 text-sm leading-relaxed',
      tanggal: 'text-[10px] text-slate-400 font-semibold',
    },
    heritage: {
      section: 'py-24 px-6 bg-transparent',
      title: `text-4xl md:text-5xl font-serif ${theme === 'heritage' && colorVariant === 'ivory-gold' ? 'text-[#2D2216]' : 'text-[#F8EFE2]'} mb-4`,
      container: `p-8 md:p-10 border ${c.card} mb-10`,
      label: `text-[11px] font-bold uppercase tracking-[0.2em] ${c.label}`,
      input: `w-full px-4 py-3.5 border ${c.input} outline-none text-sm`,
      button: `w-full py-4 text-xs font-bold uppercase tracking-[0.25em] transition-colors ${c.btn}`,
      pesan: 'space-y-4 max-h-[550px] overflow-y-auto pr-2 custom-scrollbar',
      item: `p-6 border ${c.card}`,
      name: 'font-serif text-lg font-bold',
      badgeBase: 'text-[9px] px-2.5 py-0.5 font-bold uppercase tracking-tight',
      text: `text-sm leading-relaxed ${c.muted}`,
      tanggal: `text-[10px] opacity-60`,
    },
  };

  const getBadgeColor = (status, currentTheme) => {
    const map = {
      luxury: { Hadir: 'bg-green-100 text-green-700', 'Tidak Hadir': 'bg-red-100 text-red-700', 'Masih Ragu': 'bg-amber-100 text-amber-700' },
      classic: { Hadir: 'bg-stone-100 text-stone-700 border border-stone-200', 'Tidak Hadir': 'bg-stone-50 text-stone-400 border border-stone-200', 'Masih Ragu': 'bg-stone-50 text-stone-500 border border-stone-200' },
      modern: { Hadir: 'bg-green-500 text-black', 'Tidak Hadir': 'bg-red-500 text-white', 'Masih Ragu': 'bg-stone-500 text-white' },
      botanical: { Hadir: 'bg-emerald-100 text-emerald-800', 'Tidak Hadir': 'bg-rose-100 text-rose-800', 'Masih Ragu': 'bg-amber-100 text-amber-800' },
      heritage: { Hadir: 'bg-emerald-900/60 text-emerald-200 border border-emerald-700', 'Tidak Hadir': 'bg-red-900/60 text-red-200 border border-red-700', 'Masih Ragu': 'bg-amber-900/60 text-amber-200 border border-amber-700' },
    };
    return map[currentTheme]?.[status] || 'bg-slate-100 text-slate-600';
  };

  const current = styles[theme] || styles.luxury;

  return (
    <section id="rsvp" className={current.section}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className={current.title}>Ucapan &amp; Doa</h2>
          <p
            className={
              theme === 'modern'
                ? 'text-white/40 uppercase text-[10px] tracking-[0.4em]'
                : theme === 'heritage' && colorVariant !== 'ivory-gold'
                ? 'text-[#CBBBA6] font-serif italic text-sm'
                : 'text-slate-500 font-light italic'
            }
          >
            Berikan doa restu Anda untuk kedua mempelai
          </p>
        </div>

        <div className={current.container}>
          {theme === 'classic' && <div className="absolute top-0 left-0 w-full h-1 bg-stone-200"></div>}
          {statusNote && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              {statusNote}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={`block mb-2 px-1 ${current.label}`}>Nama Lengkap</label>
              <input type="text" name="nama" placeholder="Masukkan nama Anda" className={current.input} required />
            </div>

            <div>
              <label className={`block mb-2 px-1 ${current.label}`}>Konfirmasi Kehadiran</label>
              <select name="kehadiran" className={current.input} required>
                <option value="Hadir">Hadir</option>
                <option value="Tidak Hadir">Tidak Hadir</option>
                <option value="Masih Ragu">Masih Ragu</option>
              </select>
            </div>

            <div>
              <label className={`block mb-2 px-1 ${current.label}`}>Ucapan &amp; Doa</label>
              <textarea name="pesan" rows="4" placeholder="Tuliskan ucapan Anda..." className={current.input + ' resize-none'} required></textarea>
            </div>

            <button type="submit" disabled={isSending} className={current.button}>
              {isSending ? 'Mengirim...' : 'Kirim Ucapan'}
            </button>
          </form>
        </div>

        <div className={current.pesan}>
          {loading ? (
            <p className="text-center text-slate-400 italic font-serif">Memuat doa &amp; harapan...</p>
          ) : listUcapan.length > 0 ? (
            listUcapan.map((item) => (
              <div key={item.id} className={current.item}>
                <div className="flex justify-between items-start mb-3 gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className={current.name}>{item.nama}</h4>
                    <span className={`${current.badgeBase} ${getBadgeColor(item.kehadiran, theme)}`}>
                      {item.kehadiran}
                    </span>
                  </div>
                  <span className={current.tanggal}>{new Date(item.created_at).toLocaleDateString('id-ID')}</span>
                </div>
                <p className={current.text}>{item.pesan}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-400 font-serif italic">Belum ada ucapan. Jadilah yang pertama!</p>
          )}
        </div>
      </div>
    </section>
  );
}