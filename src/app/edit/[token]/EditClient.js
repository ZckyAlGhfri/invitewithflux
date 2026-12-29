'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteRSVP } from '@/lib/actions';
import { uploadImageFile } from '@/lib/uploadClient';
import MusicPreview from '@/components/MusicPreview';
import ImageUploader from '@/components/ImageUploader';
import WhatsAppHelper from '@/components/WhatsAppHelper';
import PhotoModeSelector from '@/components/PhotoModeSelector';
import { resolvePhotoPolicy } from '@/components/NoPhotoVisuals';
import {
  MUSIC_CATALOG,
  GREETING_PRESETS,
  getGreetingPreset,
  mergeThemeSettings,
  getTierConfig,
  canUseTheme,
  canUseColor,
  getColorMinTier,
  getDefaultColorForTheme,
  getDefaultColorForTier,
  getThemeById,
} from '@/lib/tierConfig';

export default function EditClient({ initialData, templateSettings = [] }) {
  const activeThemes = mergeThemeSettings(templateSettings).filter((t) => t.isActive);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const [toast, setToast] = useState(null);
  const [hasUnsaved, setHasUnsaved] = useState(false);

  const notify = (text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 5000);
  };

  const initialGaleri = initialData.galleries
    ? [...initialData.galleries].sort((a, b) => a.position - b.position).map((g) => g.image_url)
    : [];

  const [guestList, setGuestList] = useState(
    initialData.guestbook
      ? [...initialData.guestbook].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      : []
  );

  const stats = {
    total: guestList.length,
    hadir: guestList.filter((g) => g.kehadiran === 'Hadir').length,
    tidakHadir: guestList.filter((g) => g.kehadiran === 'Tidak Hadir').length,
    ragu: guestList.filter((g) => g.kehadiran === 'Masih Ragu').length,
  };

  let parsedRules = [];
  if (initialData.house_rules) {
    try {
      parsedRules =
        typeof initialData.house_rules === 'string'
          ? JSON.parse(initialData.house_rules)
          : initialData.house_rules;
    } catch {
      parsedRules = [];
    }
  }

  let parsedStory = [];
  if (initialData.love_story) {
    try {
      parsedStory =
        typeof initialData.love_story === 'string'
          ? JSON.parse(initialData.love_story)
          : initialData.love_story;
    } catch {
      parsedStory = [];
    }
  }

  const mappedBanks =
    initialData.bank_accounts && initialData.bank_accounts.length > 0
      ? initialData.bank_accounts.map((b) => ({
          bankName: b.bank_name || b.bankName || '',
          accountNumber: b.account_number || b.accountNumber || '',
          accountName: b.account_name || b.accountName || '',
        }))
      : [{ bankName: '', accountNumber: '', accountName: '' }];

  const initialTheme = initialData.theme || 'luxury';

  const [formData, setFormData] = useState({
    token: initialData.edit_token,
    tier: initialData.tier || 'basic',
    theme: initialTheme,
    themeColor: initialData.theme_color || getDefaultColorForTheme(initialTheme),
    photoMode: initialData.photo_mode || 'photo',
    avatarStyle: initialData.avatar_style || 'islamic',
    salamPembuka: initialData.salam_pembuka || 'universal',
    closingText: initialData.closing_text || '',
    qrisUrl: initialData.qris_url || '',
    fotoSampul: initialData.foto_sampul || '',
    namaWanita: initialData.nama_wanita || '',
    namaLengkapWanita: initialData.nama_lengkap_wanita || '',
    ayahWanita: initialData.nama_ayah_wanita || '',
    ibuWanita: initialData.nama_ibu_wanita || '',
    fotoWanita: initialData.foto_wanita || '',
    namaPria: initialData.nama_pria || '',
    namaLengkapPria: initialData.nama_lengkap_pria || '',
    ayahPria: initialData.nama_ayah_pria || '',
    ibuPria: initialData.nama_ibu_pria || '',
    fotoPria: initialData.foto_pria || '',
    tanggalAkad: initialData.tanggal_akad ? initialData.tanggal_akad.split('T')[0] : '',
    waktuAkad: initialData.waktu_akad || '',
    tempatAkad: initialData.tempat_akad || '',
    mapLinkAkad: initialData.map_link_akad || '',
    tanggalResepsi: initialData.tanggal_resepsi ? initialData.tanggal_resepsi.split('T')[0] : '',
    waktuResepsi: initialData.waktu_resepsi || '',
    tempatResepsi: initialData.tempat_resepsi || '',
    mapLinkResepsi: initialData.map_link_resepsi || '',
    alamatKadoFisik: initialData.alamat_kado_fisik || '',
    mapLinkKadoFisik: initialData.map_link_kado_fisik || '',
    musicUrl: initialData.music_url || MUSIC_CATALOG[0].url,
    videoPrewedding: initialData.video_prewedding || '',
    quotes: initialData.quotes || '',
    houseRules: parsedRules.length > 0 ? parsedRules : [],
    loveStory: parsedStory,
    bankAccounts: mappedBanks,
    fotoGaleri: initialGaleri,
    portfolioConsent: initialData.portfolio_consent || 'none',
    testimonialText: initialData.testimonial_text || '',
    testimonialRating: initialData.testimonial_rating ? String(initialData.testimonial_rating) : '',
  });

  const [jumlahFoto, setJumlahFoto] = useState(initialGaleri.length > 0 ? initialGaleri.length : 1);
  const tierCfg = getTierConfig(formData.tier);
  const maxFoto = tierCfg.maxGallery;
  const maxBanks = tierCfg.maxBankAccounts || 1;
  const maxLoveStory = tierCfg.maxLoveStory;
  const maxHouseRules = tierCfg.maxHouseRules;

  const [mountNow] = useState(() => Date.now());
  const expiryDateObj = initialData.expires_at ? new Date(initialData.expires_at) : null;
  const expiryText = expiryDateObj
    ? expiryDateObj.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;
  const daysRemaining = expiryDateObj
    ? Math.ceil((expiryDateObj.getTime() - mountNow) / (1000 * 60 * 60 * 24))
    : null;
  const adminWaDigits = (process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392').replace(/\D/g, '');
  const renewalWaHref = `https://wa.me/${adminWaDigits}?text=${encodeURIComponent(
    `Halo Admin InviteWithFlux, saya ingin memperpanjang masa aktif undangan ${initialData.nama_wanita || ''} & ${initialData.nama_pria || ''} (/${initialData.slug || ''}).`
  )}`;

  const handleChange = (e) => {
    setHasUnsaved(true);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectTheme = (themeId) => {
    if (!canUseTheme(formData.tier, themeId, templateSettings)) {
      notify('Tema ini tersedia pada paket lebih tinggi. Hubungi admin untuk upgrade.', 'error');
      return;
    }
    setHasUnsaved(true);
    setFormData({
      ...formData,
      theme: themeId,
      themeColor: getDefaultColorForTier(formData.tier, themeId, templateSettings),
    });
  };

  const handleHouseRuleChange = (index, field, value) => {
    const newRules = [...formData.houseRules];
    newRules[index][field] = value;
    setFormData({ ...formData, houseRules: newRules });
  };
  const addHouseRule = () => {
    if (formData.houseRules.length >= maxHouseRules) return;
    setFormData({ ...formData, houseRules: [...formData.houseRules, { icon: 'clock', text: '' }] });
  };
  const removeHouseRule = (index) =>
    setFormData({ ...formData, houseRules: formData.houseRules.filter((_, i) => i !== index) });

  const handleLoveStoryChange = (index, field, value) => {
    const newStory = [...formData.loveStory];
    newStory[index][field] = value;
    setFormData({ ...formData, loveStory: newStory });
  };
  const addLoveStory = () => {
    if (formData.loveStory.length >= maxLoveStory) return;
    setFormData({
      ...formData,
      loveStory: [...formData.loveStory, { year: '2020', title: 'Pertama Bertemu', text: '' }],
    });
  };
  const removeLoveStory = (index) =>
    setFormData({ ...formData, loveStory: formData.loveStory.filter((_, i) => i !== index) });

  const handleQuotePreset = (e) => {
    if (e.target.value) setFormData({ ...formData, quotes: e.target.value });
  };

  const handleBankChange = (index, field, value) => {
    const newBanks = [...formData.bankAccounts];
    newBanks[index][field] = value;
    setFormData({ ...formData, bankAccounts: newBanks });
  };
  const addBankAccount = () => {
    if (formData.bankAccounts.length >= maxBanks) return;
    setFormData({
      ...formData,
      bankAccounts: [...formData.bankAccounts, { bankName: '', accountNumber: '', accountName: '' }],
    });
  };
  const removeBankAccount = (index) =>
    setFormData({ ...formData, bankAccounts: formData.bankAccounts.filter((_, i) => i !== index) });
  const handleUpdateGaleriArray = (index, url) => {
    const newGaleri = [...formData.fotoGaleri];
    newGaleri[index] = url;
    setFormData({ ...formData, fotoGaleri: newGaleri });
  };

  const handleExportCSV = () => {
    if (guestList.length === 0) return notify('Belum ada data tamu untuk diekspor.', 'error');

    const headers = ['Tanggal Isi', 'Nama Tamu', 'Status Kehadiran', 'Pesan / Doa'];
    const csvData = guestList.map((g) => {
      const tanggal = new Date(g.created_at).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      const pesanAman = `"${String(g.pesan || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`;
      return [`"${tanggal}"`, `"${g.nama}"`, `"${g.kehadiran}"`, pesanAman];
    });

    const csvContent = [headers.join(','), ...csvData.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Daftar_Tamu_${formData.namaWanita}_${formData.namaPria}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify('File CSV berhasil diunduh.');
  };

  const handleExportPDF = async () => {
    if (stats.total === 0) return notify('Belum ada data tamu untuk diekspor.', 'error');
    if (typeof window === 'undefined') return;

    try {
      const jsPDFModule = await import('jspdf');
      const jsPDF = jsPDFModule.default || jsPDFModule.jsPDF;
      const autoTableModule = await import('jspdf-autotable');
      const autoTable = autoTableModule.default;

      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text(`Daftar Hadir Tamu - ${formData.namaWanita} & ${formData.namaPria}`, 14, 20);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100);
      doc.text(
        `Dicetak pada: ${new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })} WIB`,
        14,
        28
      );
      doc.text(
        `Total Mengisi: ${stats.total}  |  Hadir: ${stats.hadir}  |  Ragu: ${stats.ragu}  |  Tidak Hadir: ${stats.tidakHadir}`,
        14,
        34
      );

      const tableColumn = ['No', 'Nama Tamu', 'Tgl Isi', 'Status', 'Pesan / Doa'];
      const tableRows = guestList.map((guest, index) => [
        index + 1,
        guest.nama,
        new Date(guest.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
        guest.kehadiran,
        guest.pesan,
      ]);

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 40,
        theme: 'grid',
        headStyles: { fillColor: [217, 119, 6] },
        styles: { fontSize: 9, cellPadding: 3, font: 'helvetica' },
        columnStyles: {
          0: { cellWidth: 10, halign: 'center' },
          1: { cellWidth: 40 },
          2: { cellWidth: 20 },
          3: { cellWidth: 22 },
          4: { cellWidth: 'auto' },
        },
      });

      doc.save(`Daftar_Hadir_${formData.namaWanita}_${formData.namaPria}.pdf`);
      notify('Dokumen PDF berhasil diunduh.');
    } catch (err) {
      console.error('Gagal memuat pembuat PDF:', err);
      notify('Terjadi kesalahan saat memuat mesin cetak PDF.', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let finalData = { ...formData };
      const uploadedUrls = [];
      const uploadIfFile = async (item) => {
        if (item instanceof Blob || item instanceof File) {
          const url = await uploadImageFile(item, { token: formData.token });
          if (typeof url === 'string' && url.includes('fluxwedding/')) {
            uploadedUrls.push(url);
          }
          return url;
        }
        return item;
      };

      const submitPolicy = resolvePhotoPolicy({
        photo_mode: finalData.photoMode,
        avatar_style: finalData.avatarStyle,
      });
      if (submitPolicy.cover === 'photo') {
        finalData.fotoSampul = await uploadIfFile(finalData.fotoSampul);
      }
      if (submitPolicy.couple === 'photo') {
        finalData.fotoWanita = await uploadIfFile(finalData.fotoWanita);
        finalData.fotoPria = await uploadIfFile(finalData.fotoPria);
      }
      if (tierCfg.allowQris) {
        finalData.qrisUrl = await uploadIfFile(finalData.qrisUrl);
      } else {
        finalData.qrisUrl = '';
      }

      if (submitPolicy.gallery === 'show' && finalData.fotoGaleri?.length > 0) {
        const validPhotos = finalData.fotoGaleri.filter((foto) => foto);
        finalData.fotoGaleri = await Promise.all(validPhotos.map((foto) => uploadIfFile(foto)));
      }

      const res = await fetch('/api/edit/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: finalData.token, formData: finalData, uploadedUrls }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(`Server mengembalikan respons tak terduga (HTTP ${res.status}).`);
      }

      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.error || 'Gagal menyimpan perubahan data.');
      }

      setHasUnsaved(false);
      notify('Perubahan data undangan berhasil disimpan.');
      router.refresh();
    } catch (err) {
      notify('Gagal menyimpan data: ' + err.message, 'error');
    }
    setIsSubmitting(false);
  };

  const handleDeleteGuest = async (guest) => {
    try {
      await deleteRSVP(guest.id, formData.token);
      setGuestList((prev) => prev.filter((item) => item.id !== guest.id));
      notify(`Ucapan dari ${guest.nama} berhasil dihapus.`);
      router.refresh();
    } catch (err) {
      notify(err.message || 'Gagal menghapus ucapan.', 'error');
    }
  };

  const tabs = [
    { id: 1, label: 'Cover & Tema' },
    { id: 2, label: 'Mempelai' },
    { id: 3, label: 'Galeri' },
    { id: 4, label: 'Acara' },
    { id: 5, label: 'Kado' },
    { id: 6, label: 'Musik' },
    { id: 7, label: 'Personalisasi' },
    { id: 8, label: 'Daftar Tamu' },
    { id: 9, label: 'Sebar Undangan' },
  ];

  const activeThemeMeta = getThemeById(formData.theme);
  const photoPolicy = resolvePhotoPolicy({
    photo_mode: formData.photoMode,
    avatar_style: formData.avatarStyle,
  });

  return (
    <div className="min-h-screen bg-slate-50 p-0 sm:p-4 md:p-8 font-sans pb-40 flex justify-center selection:bg-amber-200">
      <div className="max-w-4xl w-full">
        {toast && (
          <div
            className={`fixed top-5 right-5 z-[120] px-5 py-3.5 rounded-2xl shadow-xl border text-xs font-bold tracking-wide transition-all ${
              toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {toast.text}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-white p-4 md:p-6 rounded-none sm:rounded-[2rem] border-b sm:border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900">Magic Edit Undangan</h1>
            <p className="text-slate-500 text-xs md:text-sm mt-0.5">
              Sesuaikan tampilan dan detail acara Anda kapan saja.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {expiryText && (
              <span
                className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold ${
                  daysRemaining !== null && daysRemaining <= 0
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : daysRemaining !== null && daysRemaining <= 14
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {daysRemaining !== null && daysRemaining <= 0
                  ? `Berakhir ${expiryText}`
                  : `Aktif s/d ${expiryText}`}
              </span>
            )}
            {daysRemaining !== null && daysRemaining <= 14 && (
              <a
                href={renewalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors whitespace-nowrap"
              >
                Perpanjang via WA
              </a>
            )}
            <div className="flex items-center gap-2 bg-slate-50 px-3 md:px-4 py-1.5 rounded-xl border border-slate-200">
              <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">
                Paket:
              </span>
              <span className="text-amber-700 font-bold text-xs md:text-sm uppercase tracking-wider">
                {tierCfg.name}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-t-[2.5rem] rounded-b-none sm:rounded-[2.5rem] sm:shadow-xl sm:border border-slate-200 overflow-hidden relative">
          <div className="flex overflow-x-auto border-b border-slate-100 px-4 md:px-6 pt-4 md:pt-6 scrollbar-hide bg-slate-50/50">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-4 sm:px-5 py-3 sm:py-4 text-xs md:text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-all relative ${
                  activeTab === tab.id ? 'text-amber-600' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-500 rounded-t-full"></div>
                )}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-8 md:p-12 bg-white min-h-[500px]">
            {/* TAB 1: COVER & TEMA */}
            {activeTab === 1 && (
              <div className="space-y-10">
                <div>
                  <div className="border-b border-slate-100 pb-3 mb-5">
                    <h2 className="text-lg md:text-xl font-bold text-slate-800">Pilih Tema & Nuansa Warna</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Tema yang tersedia menyesuaikan paket {tierCfg.name} Anda.
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-2 sm:hidden">
                    Geser ke samping untuk melihat tema lain →
                  </p>
                  <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-1 px-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:gap-3.5 mb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {activeThemes.map((themeItem) => {
                      const unlocked = canUseTheme(formData.tier, themeItem.id, templateSettings);
                      const isSelected = formData.theme === themeItem.id;
                      return (
                        <button
                          key={themeItem.id}
                          type="button"
                          onClick={() => handleSelectTheme(themeItem.id)}
                          className={`shrink-0 w-[68%] sm:w-auto snap-start text-left rounded-2xl border-2 overflow-hidden transition-all cursor-pointer ${
                            isSelected
                              ? 'border-amber-500 ring-2 ring-amber-100 bg-amber-50/30'
                              : unlocked
                              ? 'border-slate-200 hover:border-slate-300 bg-white'
                              : 'border-slate-100 opacity-60 bg-slate-50'
                          }`}
                        >
                          <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden">
                            <img src={themeItem.preview} alt={themeItem.name} className="w-full h-full object-cover" />
                            {isSelected && (
                              <span
                                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-sm"
                                aria-label="Tema terpilih"
                              >
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                            )}
                            {!unlocked && (
                              <div className="absolute inset-0 bg-slate-900/65 flex items-center justify-center p-2.5 text-center">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                                  Min. Paket {themeItem.minTier}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="p-2.5 sm:p-3">
                            <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">{themeItem.name}</p>
                            <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1 mt-0.5">{themeItem.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider mr-2">
                      Warna {activeThemeMeta.name}:
                    </span>
                    {activeThemeMeta.colors.map((color) => {
                      const colorAllowed = canUseColor(formData.tier, formData.theme, color.id, templateSettings);
                      const reqTier = getColorMinTier(formData.theme, color.id, templateSettings);
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => {
                            if (!colorAllowed) {
                              notify(`Warna ${color.name} tersedia mulai paket ${reqTier}. Hubungi admin untuk upgrade.`, 'error');
                              return;
                            }
                            setHasUnsaved(true);
                            setFormData({ ...formData, themeColor: color.id });
                          }}
                          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                            !colorAllowed
                              ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
                              : formData.themeColor === color.id
                              ? 'bg-slate-900 text-white shadow-sm cursor-pointer'
                              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer'
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full ${color.swatch} ${!colorAllowed ? 'opacity-50' : ''}`}></span>
                          <span>{color.name}</span>
                          {!colorAllowed && (
                            <span className="text-[9px] uppercase tracking-wider text-amber-700">
                              · {reqTier === 'exclusive' ? 'Excl' : 'Prem'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <PhotoModeSelector
                  photoMode={formData.photoMode}
                  avatarStyle={formData.avatarStyle}
                  theme={formData.theme}
                  colorVariant={formData.themeColor}
                  onChange={({ photoMode, avatarStyle }) => {
                    setHasUnsaved(true);
                    setFormData((prev) => ({ ...prev, photoMode, avatarStyle }));
                  }}
                />

                {photoPolicy.cover === 'photo' && (
                  <div>
                    <div className="border-b border-slate-100 pb-3 md:pb-4 mb-5 md:mb-6">
                      <h2 className="text-lg md:text-xl font-bold text-slate-800">Foto Sampul Depan</h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Foto utama yang akan tampil memenuhi layar saat undangan pertama dibuka.
                      </p>
                    </div>
                    <ImageUploader
                      label="Foto Background Utama (Crop Portrait 9:16)"
                      aspectRatio={9 / 16}
                      currentImage={formData.fotoSampul}
                      onUploadSuccess={(url) => {
                        setHasUnsaved(true);
                        setFormData({ ...formData, fotoSampul: url });
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: MEMPELAI */}
            {activeTab === 2 && (
              <div className="space-y-12">
                <div>
                  <div className="border-b border-slate-100 pb-4 mb-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-sm">1</span>
                      Mempelai Wanita
                    </h2>
                  </div>
                  {photoPolicy.couple !== 'photo' ? (
                    <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                      Profil mempelai memakai {photoPolicy.couple === 'monogram' ? 'Monogram Murni' : 'Ilustrasi Cat Air'} — ubah di Tab Cover &amp; Tema jika ingin memakai foto asli.
                    </div>
                  ) : (
                    <div className="mb-6">
                      <ImageUploader
                        label="Foto Wanita"
                        currentImage={formData.fotoWanita}
                        onUploadSuccess={(url) => {
                          setHasUnsaved(true);
                          setFormData({ ...formData, fotoWanita: url });
                        }}
                      />
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Panggilan</label>
                      <input type="text" name="namaWanita" value={formData.namaWanita} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Lengkap</label>
                      <input type="text" name="namaLengkapWanita" value={formData.namaLengkapWanita} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Ayah</label>
                      <input type="text" name="ayahWanita" value={formData.ayahWanita} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Ibu</label>
                      <input type="text" name="ibuWanita" value={formData.ibuWanita} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-5">2. Mempelai Pria</h3>
                  {photoPolicy.couple !== 'photo' ? (
                    <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                      Profil mempelai memakai {photoPolicy.couple === 'monogram' ? 'Monogram Murni' : 'Ilustrasi Cat Air'}.
                    </div>
                  ) : (
                    <div className="mb-6">
                      <ImageUploader
                        label="Foto Pria"
                        currentImage={formData.fotoPria}
                        onUploadSuccess={(url) => {
                          setHasUnsaved(true);
                          setFormData({ ...formData, fotoPria: url });
                        }}
                      />
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Panggilan</label>
                      <input type="text" name="namaPria" value={formData.namaPria} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Lengkap</label>
                      <input type="text" name="namaLengkapPria" value={formData.namaLengkapPria} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Ayah</label>
                      <input type="text" name="ayahPria" value={formData.ayahPria} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Ibu</label>
                      <input type="text" name="ibuPria" value={formData.ibuPria} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: GALERI & VIDEO */}
            {activeTab === 3 && (
              <div className="space-y-8">
                {maxFoto === 0 ? (
                  <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200">
                    <h2 className="text-xl font-bold text-slate-800 mb-2">Fitur Galeri Terkunci</h2>
                    <p className="text-sm text-slate-500">Upgrade ke Paket Premium atau Exclusive untuk menampilkan galeri foto.</p>
                  </div>
                ) : (
                  <>
                    <div className="border-b border-slate-100 pb-4">
                      <h2 className="text-xl font-bold text-slate-800">Visualisasi Kebahagiaan</h2>
                      <p className="text-sm text-slate-500 mt-1">
                        Foto-foto ini akan disusun rapi menjadi grid galeri pada undangan Anda.
                      </p>
                    </div>

                    {tierCfg.allowVideoPrewedding && (
                      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                        <label className="block text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">
                          Video Pre-Wedding (YouTube, Shorts, TikTok, Reels)
                        </label>
                        <input
                          type="url"
                          name="videoPrewedding"
                          value={formData.videoPrewedding}
                          onChange={handleChange}
                          placeholder="https://youtu.be/... atau link Shorts / TikTok / Reels"
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm"
                        />
                        <p className="text-[11px] text-amber-800/80 mt-2 leading-relaxed">
                          YouTube/Shorts diputar langsung di halaman. Link TikTok &amp; Instagram Reels tampil sebagai kartu poster yang membuka aplikasi aslinya.
                        </p>
                      </div>
                    )}

                    {photoPolicy.gallery === 'hide' ? (
                      <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-900 leading-relaxed">
                        <p className="font-bold mb-1">Galeri Foto Disembunyikan</p>
                        <p className="text-xs text-amber-800">
                          Galeri foto tidak ditampilkan di undangan. Anda tetap bisa melampirkan Video Pre-Wedding di atas (paket Exclusive) atau aktifkan kembali galeri di Tab Cover &amp; Tema.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-slate-800">Jumlah Slot Foto</h3>
                            <p className="text-xs text-slate-500 mt-1">
                              Terpasang: {Math.min(formData.fotoGaleri.filter(Boolean).length, maxFoto)} / {maxFoto} foto
                            </p>
                            <div className="w-full max-w-[220px] h-1.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                              <div
                                className="h-full bg-amber-600 rounded-full transition-all duration-300"
                                style={{ width: `${Math.min(100, Math.round((formData.fotoGaleri.filter(Boolean).length / Math.max(1, maxFoto)) * 100))}%` }}
                              />
                            </div>
                          </div>
                          <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                            <button type="button" onClick={() => setJumlahFoto(Math.max(1, jumlahFoto - 1))} className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-lg">-</button>
                            <span className="w-8 text-center font-bold text-slate-800 text-lg tabular-nums">{jumlahFoto}</span>
                            <button type="button" onClick={() => setJumlahFoto(Math.min(maxFoto, jumlahFoto + 1))} className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-lg">+</button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {Array.from({ length: Math.min(jumlahFoto, maxFoto) }).map((_, index) => (
                            <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
                              <div className="absolute -top-3 -left-3 w-8 h-8 bg-amber-500 text-white text-xs font-bold flex items-center justify-center rounded-full border-4 border-white z-10">
                                {index + 1}
                              </div>
                              <ImageUploader
                                label={`Galeri ${index + 1}`}
                                currentImage={formData.fotoGaleri[index]}
                                onUploadSuccess={(url) => handleUpdateGaleriArray(index, url)}
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            )}

            {/* TAB 4: ACARA */}
            {activeTab === 4 && (
              <div className="space-y-8">
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <h2 className="text-xl font-bold text-slate-800">Jadwal & Lokasi</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <h3 className="font-bold text-slate-700 mb-4">Akad Nikah</h3>
                    <input type="date" name="tanggalAkad" value={formData.tanggalAkad} onChange={handleChange} className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    <input type="time" name="waktuAkad" value={formData.waktuAkad} onChange={handleChange} className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    <input type="text" name="tempatAkad" value={formData.tempatAkad} onChange={handleChange} placeholder="Nama Tempat/Gedung" className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    <input type="url" name="mapLinkAkad" value={formData.mapLinkAkad} onChange={handleChange} placeholder="Link Google Maps (URL)" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-blue-600 outline-none focus:border-amber-400 text-sm" />
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <h3 className="font-bold text-slate-700 mb-4">Resepsi</h3>
                    <input type="date" name="tanggalResepsi" value={formData.tanggalResepsi} onChange={handleChange} className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    <input type="time" name="waktuResepsi" value={formData.waktuResepsi} onChange={handleChange} className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    <input type="text" name="tempatResepsi" value={formData.tempatResepsi} onChange={handleChange} placeholder="Nama Tempat/Gedung" className="w-full px-4 py-3 mb-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400" />
                    <input type="url" name="mapLinkResepsi" value={formData.mapLinkResepsi} onChange={handleChange} placeholder="Link Google Maps (URL)" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-blue-600 outline-none focus:border-amber-400 text-sm" />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: KADO */}
            {activeTab === 5 && (
              <div className="space-y-6">
                {!tierCfg.allowDigitalGift ? (
                  <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200">
                    <h2 className="text-xl font-bold text-slate-800 mb-2">Fitur Kado Digital Terkunci</h2>
                    <p className="text-sm text-slate-500">Tersedia mulai Paket Premium & Exclusive.</p>
                  </div>
                ) : (
                  <>
                    <div className="border-b border-slate-100 pb-4 mb-6">
                      <h2 className="text-xl font-bold text-slate-800">Rekening & Kado Digital</h2>
                    </div>
                    {formData.bankAccounts.map((bank, index) => (
                      <div key={index} className="flex flex-col md:flex-row gap-4 items-start mb-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-4">
                          <input type="text" placeholder="Bank (BCA/DANA)" value={bank.bankName} onChange={(e) => handleBankChange(index, 'bankName', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                          <input type="text" placeholder="Nomor Rekening" value={bank.accountNumber} onChange={(e) => handleBankChange(index, 'accountNumber', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                          <input type="text" placeholder="Atas Nama" value={bank.accountName} onChange={(e) => handleBankChange(index, 'accountName', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                        </div>
                        {formData.bankAccounts.length > 1 && (
                          <button type="button" onClick={() => removeBankAccount(index)} className="p-3 bg-white border border-slate-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors w-full md:w-auto">
                            Hapus
                          </button>
                        )}
                      </div>
                    ))}
                    {formData.bankAccounts.length < maxBanks && (
                      <button type="button" onClick={addBankAccount} className="mt-2 text-sm font-bold text-amber-600 bg-amber-50 px-6 py-3 rounded-xl hover:bg-amber-100 border border-amber-200 transition-colors">
                        + Tambah Rekening Lain
                      </button>
                    )}
                    {tierCfg.allowQris && (
                      <div className="mt-8 pt-8 border-t border-slate-200">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-slate-800">Gambar QRIS / QR Bank (Opsional)</h3>
                            <p className="text-xs text-slate-500">Unggah 1 gambar QRIS agar tamu bisa scan langsung.</p>
                          </div>
                          {formData.qrisUrl && (
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, qrisUrl: '' })}
                              className="text-xs font-bold text-red-500 hover:underline"
                            >
                              Hapus QRIS
                            </button>
                          )}
                        </div>
                        <ImageUploader
                          label="Upload Gambar QRIS (Rasio 1:1)"
                          aspectRatio={1}
                          currentImage={formData.qrisUrl}
                          onUploadSuccess={(url) => setFormData({ ...formData, qrisUrl: url })}
                        />
                      </div>
                    )}
                    {tierCfg.allowPhysicalGift && (
                      <div className="mt-10 pt-8 border-t border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4">Alamat Kirim Kado Fisik (Khusus Exclusive)</h3>
                        <textarea name="alamatKadoFisik" value={formData.alamatKadoFisik} onChange={handleChange} placeholder="Tuliskan alamat lengkap pengiriman kado..." rows="3" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm transition-colors"></textarea>
                        <label className="block text-xs font-semibold text-slate-600 mt-4 mb-1.5">
                          Link Google Maps Pengiriman Kado (Opsional)
                        </label>
                        <input
                          type="url"
                          name="mapLinkKadoFisik"
                          value={formData.mapLinkKadoFisik}
                          onChange={handleChange}
                          placeholder="https://maps.google.com/..."
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm text-blue-600 transition-colors"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">
                          Tombol “Buka Maps” hanya tampil di undangan jika link diisi.
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* TAB 6: MUSIK */}
            {activeTab === 6 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Musik Pengiring</h2>
                <div className="p-8 bg-slate-50 border border-slate-200 rounded-2xl">
                  <label className="font-bold text-slate-700 block mb-3">Pilih Lagu Romantis</label>
                  <select name="musicUrl" value={formData.musicUrl} onChange={handleChange} className="w-full px-4 py-4 bg-white border border-slate-200 rounded-xl outline-none text-slate-800 font-bold focus:ring-2 focus:ring-amber-400 mb-6 cursor-pointer">
                    {MUSIC_CATALOG.map((m) => (
                      <option key={m.url} value={m.url}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <MusicPreview url={formData.musicUrl} />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 7: PERSONALISASI */}
            {activeTab === 7 && (
              <div className="space-y-10">
                {/* SALAM PEMBUKA, KUTIPAN & PENUTUP */}
                {(() => {
                  const activePreset = getGreetingPreset(formData.salamPembuka);
                  return (
                    <div className="bg-slate-50 p-5 sm:p-7 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
                      <div className="border-b border-slate-200 pb-4">
                        <h2 className="text-xl font-bold text-slate-800">Personalisasi Teks Undangan</h2>
                        <p className="text-sm text-slate-500 mt-1">
                          Atur ucapan pembuka, kutipan doa, dan kalimat penutup secara terpisah.
                        </p>
                      </div>

                      {/* 1. UCAPAN PEMBUKA */}
                      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                            1. Salam &amp; Ucapan Pembuka
                          </label>
                          <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                            Otomatis · Tidak dapat diedit
                          </span>
                        </div>
                        <select
                          name="salamPembuka"
                          value={formData.salamPembuka}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl outline-none font-semibold text-sm cursor-pointer hover:border-amber-400 transition-colors"
                        >
                          {GREETING_PRESETS.map((preset) => (
                            <option key={preset.id} value={preset.id}>
                              {preset.label} — {preset.greeting}
                            </option>
                          ))}
                        </select>
                        <div className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                          <p className="text-[11px] font-medium text-slate-500">{activePreset.kicker}</p>
                          <p className="text-sm font-serif font-semibold text-slate-900">
                            {activePreset.greeting}
                          </p>
                        </div>
                      </div>

                      {/* 2. KUTIPAN */}
                      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                            2. Kutipan / Doa / Kata Puitis
                          </label>
                          <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                            Bisa dipilih atau ditulis sendiri
                          </span>
                        </div>
                        <select
                          onChange={handleQuotePreset}
                          className="w-full px-4 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl outline-none font-semibold text-sm cursor-pointer hover:border-amber-400 transition-colors"
                        >
                          <option value="">Pilih Kutipan Otomatis (Opsional)...</option>
                          <optgroup label="Berdasarkan Agama">
                            <option value={`وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ\n\nDi antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir. (QS. Ar-Rum: 21)`}>Islami: QS. Ar-Rum: 21</option>
                            <option value={`بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ\n\nSemoga Allah memberkahimu di waktu bahagia dan memberkahimu di waktu susah, serta semoga Allah menghimpun kalian berdua dalam kebaikan. (HR. Abu Dawud, Tirmidzi, dan Ahmad).`}>Islami: Doa Nabi Muhammad SAW</option>
                            <option value="Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia. (Matius 19:6)">Kristiani: Matius 19:6</option>
                            <option value="Dan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan. (Kolose 3:14)">Kristiani: Kolose 3:14</option>
                          </optgroup>
                          <optgroup label="Universal & Puitis">
                            <option value="Cinta tidak berupa tatapan satu sama lain, tetapi memandang ke luar bersama ke arah yang sama. (Antoine de Saint-Exupéry)">Puitis: Memandang Bersama</option>
                            <option value="Dua jiwa namun satu pikiran, dua hati namun satu detak. (John Keats)">Puitis: Dua Jiwa Satu Detak</option>
                            <option value="Aku memilihmu. Dan aku akan memilihmu terus menerus, tanpa henti, tanpa ragu, dalam setiap detak jantungku.">Puitis: Aku Memilihmu</option>
                          </optgroup>
                        </select>
                        <textarea
                          name="quotes"
                          value={formData.quotes}
                          onChange={handleChange}
                          placeholder="Atau ketik kutipan pilihan Anda sendiri di sini..."
                          rows="4"
                          className="w-full p-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm text-slate-700 leading-relaxed"
                        />
                      </div>

                      {/* 3. UCAPAN PENUTUP */}
                      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                            3. Ucapan Penutup / Terima Kasih
                          </label>
                          <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                            Opsional · Bisa dikustomisasi
                          </span>
                        </div>
                        <div className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Teks Penutup Bawaan ({activePreset.label}) jika dikosongkan:
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {activePreset.closingDefault}
                          </p>
                        </div>
                        <textarea
                          name="closingText"
                          value={formData.closingText}
                          onChange={handleChange}
                          placeholder="Kosongkan untuk memakai teks penutup bawaan di atas, atau tulis kalimat penutup Anda sendiri..."
                          rows="3"
                          className="w-full p-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm text-slate-700 leading-relaxed"
                        />
                      </div>
                    </div>
                  );
                })()}

                {/* TATA TERTIB */}
                <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                  <div className="border-b border-slate-200 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">Tata Tertib Acara</h2>
                      <p className="text-sm text-slate-500 mt-1">
                        {formData.tier === 'premium'
                          ? `Maksimal ${maxHouseRules} aturan untuk Paket Premium.`
                          : 'Pilih ikon dan buat aturan khusus untuk tamu undangan Anda.'}
                      </p>
                    </div>
                    {tierCfg.allowHouseRules && formData.houseRules.length < maxHouseRules && (
                      <button type="button" onClick={addHouseRule} className="px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-amber-600 transition-colors whitespace-nowrap">
                        + Tambah Aturan
                      </button>
                    )}
                  </div>

                  {!tierCfg.allowHouseRules ? (
                    <div className="text-center py-10 bg-white border border-slate-200 border-dashed rounded-2xl">
                      <p className="text-slate-500 text-sm font-medium">
                        Fitur Tata Tertib Acara tersedia untuk Paket Premium & Exclusive.
                      </p>
                    </div>
                  ) : formData.houseRules.length === 0 ? (
                    <div className="text-center py-10 bg-white border border-slate-200 border-dashed rounded-2xl text-slate-400 text-sm font-medium">
                      Belum ada tata tertib yang ditambahkan.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {formData.houseRules.map((rule, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-3 items-start md:items-center p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                          <select value={rule.icon} onChange={(e) => handleHouseRuleChange(index, 'icon', e.target.value)} className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg outline-none cursor-pointer text-sm font-bold text-slate-700 w-full md:w-48 focus:border-amber-400">
                            <option value="clock">Waktu / Jadwal</option>
                            <option value="dress">Pakaian / Dresscode</option>
                            <option value="kids">Larangan / Batasan</option>
                            <option value="camera">Kamera / Gadget</option>
                            <option value="gift">Kado / Amplop</option>
                            <option value="food">Makanan / Minuman</option>
                            <option value="warning">Perhatian Khusus</option>
                            <option value="info">Informasi Umum</option>
                            <option value="love">Harapan / Doa</option>
                          </select>
                          <input type="text" value={rule.text} onChange={(e) => handleHouseRuleChange(index, 'text', e.target.value)} placeholder="Tuliskan aturan detail di sini..." className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-amber-400 focus:bg-white transition-colors text-sm" />
                          <button type="button" onClick={() => removeHouseRule(index)} className="p-3.5 text-red-500 hover:text-white bg-red-50 border border-red-100 rounded-lg hover:bg-red-500 w-full md:w-auto font-bold text-xs uppercase tracking-widest transition-colors">
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* PORTOFOLIO & ULASAN (OPT-IN) */}
                <div className="bg-slate-50 p-5 sm:p-7 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-5">
                  <div className="border-b border-slate-200 pb-4">
                    <h2 className="text-xl font-bold text-slate-800">Izin Portofolio &amp; Ulasan (Opsional)</h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Default terkunci demi privasi Anda. Undangan hanya akan ditampilkan jika Anda mengizinkan dan sudah dikurasi admin.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                      Pilihan Privasi Portofolio
                    </label>
                    <select
                      name="portfolioConsent"
                      value={formData.portfolioConsent}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl outline-none font-semibold text-sm cursor-pointer hover:border-amber-400 transition-colors"
                    >
                      <option value="none">Tidak ditampilkan di portofolio (Default / Paling Privat)</option>
                      <option value="card_only">Izinkan kartu sampul &amp; ulasan saja (Tanpa tautan undangan)</option>
                      <option value="with_link">Izinkan kartu sampul, ulasan &amp; tautan undangan</option>
                    </select>
                  </div>

                  {formData.portfolioConsent !== 'none' && (
                    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                          Penilaian Pengalaman (Opsional)
                        </label>
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((star) => {
                            const active = Number(formData.testimonialRating) >= star;
                            return (
                              <button
                                key={star}
                                type="button"
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    testimonialRating: prev.testimonialRating === String(star) ? '' : String(star),
                                  }))
                                }
                                className="p-1 cursor-pointer transition-transform hover:scale-110"
                                aria-label={`Beri ${star} bintang`}
                              >
                                <svg
                                  className={`w-6 h-6 ${active ? 'text-amber-500' : 'text-slate-200'}`}
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                >
                                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                                </svg>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                          Cerita Singkat Anda (Maks. 280 karakter)
                        </label>
                        <textarea
                          name="testimonialText"
                          value={formData.testimonialText}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              testimonialText: e.target.value.slice(0, 280),
                            }))
                          }
                          rows="3"
                          placeholder="Contoh: Desainnya elegan, revisi cepat lewat Magic Edit, dan tamu suka banget sama tampilan undangannya!"
                          className="w-full p-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm text-slate-700 leading-relaxed"
                        />
                        <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                          Untuk saran perbaikan atau keluhan pribadi, silakan hubungi WhatsApp Admin langsung agar segera kami bantu.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* LOVE STORY */}
                <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                  <div className="border-b border-slate-200 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">Perjalanan Cinta (Love Story)</h2>
                      <p className="text-sm text-slate-500 mt-1">
                        {formData.tier === 'premium'
                          ? `Maksimal ${maxLoveStory} cerita untuk Paket Premium.`
                          : 'Ceritakan momen bersejarah hubungan Anda.'}
                      </p>
                    </div>
                    {tierCfg.allowLoveStory && formData.loveStory.length < maxLoveStory && (
                      <button type="button" onClick={addLoveStory} className="px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-amber-600 transition-colors whitespace-nowrap">
                        + Tambah Cerita
                      </button>
                    )}
                  </div>

                  {!tierCfg.allowLoveStory ? (
                    <div className="text-center py-10 bg-white border border-slate-200 border-dashed rounded-2xl">
                      <p className="text-slate-500 text-sm font-medium">
                        Fitur Love Story Timeline tersedia untuk Paket Premium & Exclusive.
                      </p>
                    </div>
                  ) : formData.loveStory.length === 0 ? (
                    <div className="text-center py-10 bg-white border border-slate-200 border-dashed rounded-2xl text-slate-400 text-sm font-medium">
                      Belum ada cerita yang ditambahkan.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {formData.loveStory.map((story, index) => (
                        <div key={index} className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                          <div className="flex gap-2 mb-3">
                            <input type="text" value={story.year} onChange={(e) => handleLoveStoryChange(index, 'year', e.target.value)} placeholder="Tahun (Ex: 2021)" className="w-1/3 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-amber-400 text-xs font-bold text-amber-600" />
                            <input type="text" value={story.title} onChange={(e) => handleLoveStoryChange(index, 'title', e.target.value)} placeholder="Judul (Ex: Pertama Bertemu)" className="w-2/3 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-amber-400 text-sm font-bold text-slate-800" />
                          </div>
                          <textarea value={story.text} onChange={(e) => handleLoveStoryChange(index, 'text', e.target.value)} placeholder="Ceritakan kisah singkatnya di sini..." rows="2" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-amber-400 focus:bg-white transition-colors text-xs text-slate-600 mb-3"></textarea>
                          <button type="button" onClick={() => removeLoveStory(index)} className="text-red-500 hover:text-white hover:bg-red-500 p-2 rounded-lg w-full font-bold text-[10px] uppercase tracking-widest transition-colors">
                            Hapus Cerita
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 8: DAFTAR TAMU / RSVP */}
            {activeTab === 8 && (
              <div className="space-y-8">
                {!tierCfg.allowGuestbookDashboard ? (
                  <div className="text-center py-16 md:py-20 bg-slate-50 rounded-[2rem] border border-slate-200 p-6">
                    <h2 className="text-2xl font-serif italic text-slate-800 mb-4">Manajemen RSVP Terkunci</h2>
                    <p className="text-sm md:text-base text-slate-500 max-w-md mx-auto leading-relaxed">
                      Dashboard manajemen tamu, filter kehadiran, ekspor CSV/PDF, dan moderasi pesan tersedia pada Paket Premium & Exclusive.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-6 gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-slate-800">Daftar Kehadiran Tamu</h2>
                        <p className="text-sm text-slate-500 mt-1">Pantau ucapan dan kelola status kehadiran tamu undangan Anda.</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {tierCfg.allowCsvExport && (
                          <button
                            type="button"
                            onClick={handleExportCSV}
                            className="px-4 py-2.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-200 transition-colors text-xs whitespace-nowrap"
                          >
                            Ekspor CSV
                          </button>
                        )}
                        {tierCfg.allowPdfExport ? (
                          <button
                            type="button"
                            onClick={handleExportPDF}
                            className="px-5 py-2.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl font-bold hover:bg-amber-100 transition-colors text-xs whitespace-nowrap"
                          >
                            Cetak PDF
                          </button>
                        ) : (
                          <span className="px-4 py-2.5 bg-slate-50 text-slate-400 border border-slate-200 rounded-xl font-bold text-xs whitespace-nowrap">
                            PDF (Exclusive)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total Isi</p>
                        <p className="text-3xl font-bold text-slate-800 tabular-nums">{stats.total}</p>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center">
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Hadir</p>
                        <p className="text-3xl font-bold text-emerald-700 tabular-nums">{stats.hadir}</p>
                      </div>
                      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-center">
                        <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">Ragu-ragu</p>
                        <p className="text-3xl font-bold text-amber-700 tabular-nums">{stats.ragu}</p>
                      </div>
                      <div className="bg-red-50 p-4 rounded-2xl border border-red-100 text-center">
                        <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-1">Tidak Hadir</p>
                        <p className="text-3xl font-bold text-red-700 tabular-nums">{stats.tidakHadir}</p>
                      </div>
                    </div>

                    <div className="mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                      {guestList.length === 0 ? (
                        <div className="p-12 text-center text-slate-400 font-medium">
                          Belum ada tamu yang mengisi buku tamu.
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-slate-50 text-[11px] uppercase tracking-widest text-slate-500 border-b border-slate-200">
                                <th className="p-4 font-bold">Tamu & Tanggal</th>
                                <th className="p-4 font-bold">Status</th>
                                <th className="p-4 font-bold">Pesan / Doa</th>
                                <th className="p-4 font-bold text-center">Aksi</th>
                              </tr>
                            </thead>
                            <tbody className="text-sm">
                              {guestList.map((guest, idx) => (
                                <tr key={guest.id || idx} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                                  <td className="p-4 align-top whitespace-nowrap">
                                    <p className="font-bold text-slate-800">{guest.nama}</p>
                                    <p className="text-[10px] text-slate-400 mt-1">
                                      {new Date(guest.created_at).toLocaleDateString('id-ID', {
                                        day: 'numeric',
                                        month: 'short',
                                        year: 'numeric',
                                      })}
                                    </p>
                                  </td>
                                  <td className="p-4 align-top whitespace-nowrap">
                                    <span
                                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                        guest.kehadiran === 'Hadir'
                                          ? 'bg-emerald-100 text-emerald-700'
                                          : guest.kehadiran === 'Tidak Hadir'
                                          ? 'bg-red-100 text-red-700'
                                          : 'bg-amber-100 text-amber-700'
                                      }`}
                                    >
                                      {guest.kehadiran}
                                    </span>
                                  </td>
                                  <td className="p-4 align-top min-w-[200px] text-slate-600 italic">&quot;{guest.pesan}&quot;</td>
                                  <td className="p-4 align-top text-center">
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteGuest(guest)}
                                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                      title="Hapus Pesan"
                                    >
                                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" />
                                      </svg>
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 9: SEBAR UNDANGAN */}
            {activeTab === 9 && (
              <div className="flex flex-col items-center">
                {!tierCfg.allowGuestPersonalization ? (
                  <div className="text-center py-16 md:py-24 bg-slate-50 rounded-[3rem] border border-slate-200 p-8 max-w-2xl w-full">
                    <h2 className="text-2xl md:text-3xl font-serif italic text-slate-800 mb-6">
                      Fitur Nama Tamu Personal
                    </h2>
                    <p className="text-sm md:text-base text-slate-500 mb-6 leading-relaxed">
                      Custom Guest Link (?to=NamaTamu) dan Generator Pesan WhatsApp tersedia pada Paket Premium & Exclusive.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-serif italic text-slate-800">Siapkan Undangan Anda</h2>
                      <p className="text-sm text-slate-500 mt-2 px-4">
                        Gunakan alat di bawah untuk membuat pesan WhatsApp yang rapi dan personal.
                      </p>
                    </div>
                    <WhatsAppHelper
                      slug={initialData.slug}
                      namaWanita={formData.namaWanita}
                      namaPria={formData.namaPria}
                      allowBulk={formData.tier !== 'basic'}
                    />
                  </>
                )}
              </div>
            )}
          </div>

          <div className="bg-slate-50 border-t border-slate-200 p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Perubahan langsung terbit ke undangan
            </span>
            <div className="flex gap-4 w-full sm:w-auto">
              <button
                type="submit"
                disabled={isSubmitting}
                className="hidden sm:flex px-10 py-4 rounded-xl font-bold text-white bg-slate-900 hover:bg-amber-600 shadow-xl transition-all disabled:opacity-50 items-center justify-center gap-2 w-full sm:w-auto text-sm md:text-base whitespace-nowrap"
              >
                {isSubmitting ? 'Menyimpan...' : 'Simpan & Upload Perubahan'}
              </button>
            </div>
          </div>
        </form>

        <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 pb-4 flex flex-col gap-2 z-[100] sm:hidden">
          {hasUnsaved && (
            <p className="text-[11px] font-semibold text-amber-700 text-center">
              Ada perubahan yang belum disimpan
            </p>
          )}
          <div className="flex items-center gap-2.5 w-full">
            {initialData.slug && (
              <a
                href={`/${initialData.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-4 rounded-full border border-slate-300 text-slate-700 font-bold text-xs uppercase tracking-wider flex items-center justify-center shrink-0 whitespace-nowrap"
              >
                Lihat
              </a>
            )}
            <button
              type="button"
              onClick={() => document.querySelector('form')?.requestSubmit()}
              disabled={isSubmitting}
              className="flex-1 h-12 rounded-full font-bold text-white bg-amber-600 hover:bg-amber-700 shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-xs tracking-widest uppercase cursor-pointer"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan & Upload'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
