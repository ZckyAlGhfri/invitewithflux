'use client';

import { useState } from 'react';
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

export default function OnboardingClient({ token, initialTicket, templateSettings = [] }) {
  const activeThemes = mergeThemeSettings(templateSettings).filter((t) => t.isActive);
  const initialTier = initialTicket?.tier || 'basic';
  const fallbackTheme =
    activeThemes.find((t) => canUseTheme(initialTier, t.id, templateSettings))?.id ||
    activeThemes[0]?.id ||
    'luxury';
  const initialTheme = canUseTheme(initialTier, initialTicket?.theme, templateSettings)
    ? initialTicket.theme
    : fallbackTheme;

  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [finalSlug, setFinalSlug] = useState(null);
  const clientTier = initialTier;

  const [formData, setFormData] = useState({
    theme: initialTheme,
    themeColor: initialTicket?.theme_color || getDefaultColorForTheme(initialTheme),
    photoMode: initialTicket?.photo_mode || 'photo',
    avatarStyle: initialTicket?.avatar_style || 'islamic',
    salamPembuka: 'universal',
    closingText: '',
    portfolioConsent: 'none',
    qrisUrl: '',
    fotoSampul: '',
    fotoWanita: '',
    fotoPria: '',
    namaWanita: initialTicket?.nama_wanita || '',
    namaLengkapWanita: '',
    ayahWanita: '',
    ibuWanita: '',
    namaPria: initialTicket?.nama_pria || '',
    namaLengkapPria: '',
    ayahPria: '',
    ibuPria: '',
    tanggalAkad: initialTicket?.tanggal_akad ? String(initialTicket.tanggal_akad).split('T')[0] : '',
    waktuAkad: '',
    tempatAkad: '',
    mapLinkAkad: '',
    tanggalResepsi: '',
    waktuResepsi: '',
    tempatResepsi: '',
    mapLinkResepsi: '',
    alamatKadoFisik: '',
    mapLinkKadoFisik: '',
    musicUrl: MUSIC_CATALOG[0].url,
    videoPrewedding: '',
    quotes: '',
    houseRules: [],
    loveStory: [],
    bankAccounts: [{ bankName: '', accountNumber: '', accountName: '' }],
    fotoGaleri: [],
  });

  const [skip, setSkip] = useState({ wanita: false, pria: false, akad: false, resepsi: false });
  const [jumlahFoto, setJumlahFoto] = useState(1);

  const tierCfg = getTierConfig(clientTier);
  const maxFoto = tierCfg.maxGallery;
  const maxBanks = tierCfg.maxBankAccounts || 1;
  const maxLoveStory = tierCfg.maxLoveStory;
  const maxHouseRules = tierCfg.maxHouseRules;
  const totalSteps = 5;
  const photoPolicy = resolvePhotoPolicy({
    photo_mode: formData.photoMode,
    avatar_style: formData.avatarStyle,
  });

  const handleThemeSelect = (selectedTheme) => {
    const defaultColorForTheme = getDefaultColorForTier(clientTier, selectedTheme, templateSettings);
    setFormData({ ...formData, theme: selectedTheme, themeColor: defaultColorForTheme });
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
    const newStory = [...(formData.loveStory || [])];
    newStory[index][field] = value;
    setFormData({ ...formData, loveStory: newStory });
  };
  const addLoveStory = () => {
    if ((formData.loveStory || []).length >= maxLoveStory) return;
    setFormData({
      ...formData,
      loveStory: [...(formData.loveStory || []), { year: '2020', title: 'Pertama Bertemu', text: '' }],
    });
  };
  const removeLoveStory = (index) =>
    setFormData({ ...formData, loveStory: (formData.loveStory || []).filter((_, i) => i !== index) });
  const handleQuotePreset = (e) => {
    if (e.target.value) setFormData({ ...formData, quotes: e.target.value });
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    if (step < totalSteps) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    try {
      let finalData = { ...formData };
      if (skip.wanita) {
        finalData.namaWanita = '';
        finalData.namaLengkapWanita = '';
        finalData.ayahWanita = '';
        finalData.ibuWanita = '';
        finalData.fotoWanita = '';
      }
      if (skip.pria) {
        finalData.namaPria = '';
        finalData.namaLengkapPria = '';
        finalData.ayahPria = '';
        finalData.ibuPria = '';
        finalData.fotoPria = '';
      }
      if (skip.akad) {
        finalData.tanggalAkad = '';
        finalData.waktuAkad = '';
        finalData.tempatAkad = '';
        finalData.mapLinkAkad = '';
      }
      if (skip.resepsi) {
        finalData.tanggalResepsi = '';
        finalData.waktuResepsi = '';
        finalData.tempatResepsi = '';
        finalData.mapLinkResepsi = '';
      }

      const submitPolicy = resolvePhotoPolicy({
        photo_mode: finalData.photoMode,
        avatar_style: finalData.avatarStyle,
      });
      const skipCoverPhoto = submitPolicy.cover === 'ornament';
      const skipCouplePhoto = submitPolicy.couple !== 'photo';
      const skipGalleryPhoto = submitPolicy.gallery === 'hide';

      const pendingFields = [];
      if (!skipCoverPhoto && (finalData.fotoSampul instanceof Blob || finalData.fotoSampul instanceof File)) pendingFields.push('sampul');
      if (!skipCouplePhoto && !skip.wanita && (finalData.fotoWanita instanceof Blob || finalData.fotoWanita instanceof File)) pendingFields.push('wanita');
      if (!skipCouplePhoto && !skip.pria && (finalData.fotoPria instanceof Blob || finalData.fotoPria instanceof File)) pendingFields.push('pria');
      if (tierCfg.allowQris && (finalData.qrisUrl instanceof Blob || finalData.qrisUrl instanceof File)) pendingFields.push('qris');
      const galleryFiles = skipGalleryPhoto ? [] : (finalData.fotoGaleri || []).filter((f) => f instanceof Blob || f instanceof File);
      const totalUploads = pendingFields.length + galleryFiles.length;
      let uploadedCount = 0;
      const uploadedUrls = [];

      const uploadIfFile = async (item) => {
        if (item instanceof Blob || item instanceof File) {
          uploadedCount += 1;
          setSubmitStatus(`Mengunggah foto (${uploadedCount}/${totalUploads})...`);
          const url = await uploadImageFile(item, { token });
          if (typeof url === 'string' && url.includes('fluxwedding/')) {
            uploadedUrls.push(url);
          }
          return url;
        }
        return item;
      };

      finalData.fotoSampul = skipCoverPhoto ? '' : await uploadIfFile(finalData.fotoSampul);
      if (!skip.wanita) finalData.fotoWanita = skipCouplePhoto ? '' : await uploadIfFile(finalData.fotoWanita);
      if (!skip.pria) finalData.fotoPria = skipCouplePhoto ? '' : await uploadIfFile(finalData.fotoPria);
      if (tierCfg.allowQris) {
        finalData.qrisUrl = await uploadIfFile(finalData.qrisUrl);
      } else {
        finalData.qrisUrl = '';
      }

      if (!skipGalleryPhoto && finalData.fotoGaleri?.length > 0) {
        const validPhotos = finalData.fotoGaleri.filter((foto) => foto);
        const uploadedGallery = [];
        for (const foto of validPhotos) {
          uploadedGallery.push(await uploadIfFile(foto));
        }
        finalData.fotoGaleri = uploadedGallery;
      } else if (skipGalleryPhoto) {
        finalData.fotoGaleri = [];
      }

      setSubmitStatus('Menyimpan data undangan...');
      const submitRes = await fetch('/api/onboarding/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, formData: finalData, uploadedUrls }),
      });

      const contentType = submitRes.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(`Server mengembalikan respons tak terduga (HTTP ${submitRes.status}).`);
      }

      const submitJson = await submitRes.json();
      if (!submitRes.ok || !submitJson?.success || !submitJson?.slug) {
        throw new Error(submitJson?.error || 'Gagal menyimpan data undangan.');
      }

      setFinalSlug(submitJson.slug);
    } catch (err) {
      setSubmitError('Gagal menyimpan data: ' + err.message);
    }
    setSubmitStatus('');
    setIsSubmitting(false);
  };

  if (finalSlug) {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 py-20 text-center selection:bg-amber-200">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-green-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif italic text-slate-900 mb-4">
          Momen Bahagia Siap Dibagikan!
        </h1>
        <p className="text-slate-500 mb-10 max-w-md">
          Data Anda telah tersimpan. Gunakan alat di bawah untuk mulai mengundang tamu melalui WhatsApp.
        </p>
        <div className="bg-white px-8 py-5 rounded-2xl shadow-lg border border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-2 mb-6 w-full max-w-lg">
          <span className="text-slate-400 font-medium text-sm md:text-base break-all">
            {baseUrl}/<strong className="text-amber-600 text-lg">{finalSlug}</strong>
          </span>
        </div>
        <WhatsAppHelper
          slug={finalSlug}
          namaWanita={formData.namaWanita || 'Wanita'}
          namaPria={formData.namaPria || 'Pria'}
          allowBulk={clientTier !== 'basic'}
        />
        <div className="mt-10 flex gap-4">
          <a
            href={`/${finalSlug}`}
            className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold uppercase tracking-widest shadow-xl hover:bg-amber-600 transition-colors text-sm whitespace-nowrap"
          >
            Lihat Undangan
          </a>
        </div>
      </div>
    );
  }

  const activeThemeMeta = getThemeById(formData.theme);

  return (
    <div className="min-h-screen bg-slate-50 flex py-0 sm:py-12 px-0 sm:px-4 justify-center selection:bg-amber-200">
      <div className="bg-white max-w-3xl w-full p-6 sm:p-10 md:p-14 rounded-none sm:rounded-[2.5rem] sm:shadow-2xl border-0 sm:border border-slate-200 h-fit mb-24 sm:mb-0 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
          <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${(step / totalSteps) * 100}%` }}></div>
        </div>

        <div className="text-center mb-10 pt-4">
          <span className="inline-block px-4 py-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase rounded-full mb-4">
            Langkah {step} dari {totalSteps} — Paket {tierCfg.name}
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-slate-900">
            {step === 1 && 'Profil Mempelai'}
            {step === 2 && 'Pilih Desain Undangan'}
            {step === 3 && 'Visual & Musik'}
            {step === 4 && 'Detail Acara'}
            {step === 5 && 'Kado Digital & Cerita'}
          </h1>
          {initialTicket?.customer_name && step === 1 && (
            <p className="text-xs text-slate-500 mt-3">
              Selamat datang, <strong className="text-slate-700">{initialTicket.customer_name}</strong>. Silakan lengkapi data undangan Anda.
            </p>
          )}
        </div>

        {submitError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs font-semibold">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* STEP 1: MEMPELAI */}
          {step === 1 && (
            <div className="space-y-10">
              <PhotoModeSelector
                photoMode={formData.photoMode}
                avatarStyle={formData.avatarStyle}
                theme={formData.theme}
                colorVariant={formData.themeColor}
                onChange={({ photoMode, avatarStyle }) =>
                  setFormData((prev) => ({ ...prev, photoMode, avatarStyle }))
                }
              />

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 mb-5 gap-3">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-xs">1</span>
                    Mempelai Wanita
                  </h3>
                  <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 w-fit hover:bg-slate-100 transition-colors">
                    <input type="checkbox" checked={skip.wanita} onChange={(e) => setSkip({ ...skip, wanita: e.target.checked })} className="w-4 h-4 accent-amber-500 rounded cursor-pointer" />
                    <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Lewati Bagian Ini</span>
                  </label>
                </div>
                <div className={`transition-all duration-300 ${skip.wanita ? 'opacity-40 grayscale-[50%] pointer-events-none' : ''}`}>
                  {photoPolicy.couple === 'photo' && (
                    <div className="mb-6">
                      <ImageUploader label="Foto Avatar Wanita (Crop 3:4)" currentImage={formData.fotoWanita} onUploadSuccess={(url) => setFormData({ ...formData, fotoWanita: url })} />
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Panggilan</label>
                      <input type="text" name="namaWanita" required={!skip.wanita} disabled={skip.wanita} value={formData.namaWanita} onChange={handleChange} placeholder="Sarah" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Lengkap & Gelar</label>
                      <input type="text" name="namaLengkapWanita" required={!skip.wanita} disabled={skip.wanita} value={formData.namaLengkapWanita} onChange={handleChange} placeholder="Sarah Anderson, S.E." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Ayah</label>
                      <input type="text" name="ayahWanita" required={!skip.wanita} disabled={skip.wanita} value={formData.ayahWanita} onChange={handleChange} placeholder="Nama Ayah Mempelai Wanita" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Ibu</label>
                      <input type="text" name="ibuWanita" required={!skip.wanita} disabled={skip.wanita} value={formData.ibuWanita} onChange={handleChange} placeholder="Nama Ibu Mempelai Wanita" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 mb-5 gap-3">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">2</span>
                    Mempelai Pria
                  </h3>
                  <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 w-fit hover:bg-slate-100 transition-colors">
                    <input type="checkbox" checked={skip.pria} onChange={(e) => setSkip({ ...skip, pria: e.target.checked })} className="w-4 h-4 accent-amber-500 rounded cursor-pointer" />
                    <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Lewati Bagian Ini</span>
                  </label>
                </div>
                <div className={`transition-all duration-300 ${skip.pria ? 'opacity-40 grayscale-[50%] pointer-events-none' : ''}`}>
                  {photoPolicy.couple === 'photo' && (
                    <div className="mb-6">
                      <ImageUploader label="Foto Avatar Pria (Crop 3:4)" currentImage={formData.fotoPria} onUploadSuccess={(url) => setFormData({ ...formData, fotoPria: url })} />
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Panggilan</label>
                      <input type="text" name="namaPria" required={!skip.pria} disabled={skip.pria} value={formData.namaPria} onChange={handleChange} placeholder="Naufal" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Lengkap & Gelar</label>
                      <input type="text" name="namaLengkapPria" required={!skip.pria} disabled={skip.pria} value={formData.namaLengkapPria} onChange={handleChange} placeholder="Naufal Farrel, S.T." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Ayah</label>
                      <input type="text" name="ayahPria" required={!skip.pria} disabled={skip.pria} value={formData.ayahPria} onChange={handleChange} placeholder="Nama Ayah Mempelai Pria" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Ibu</label>
                      <input type="text" name="ibuPria" required={!skip.pria} disabled={skip.pria} value={formData.ibuPria} onChange={handleChange} placeholder="Nama Ibu Mempelai Pria" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PILIH TEMA & WARNA */}
          {step === 2 && (
            <div className="space-y-6">
              <p className="text-center text-slate-500 text-sm mb-8">
                Pilih gaya visual yang paling mencerminkan kepribadian Anda dan pasangan.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {activeThemes.map((theme) => {
                  const isLocked = !canUseTheme(clientTier, theme.id, templateSettings);
                  const isSelected = formData.theme === theme.id;

                  return (
                    <div
                      key={theme.id}
                      onClick={() => !isLocked && handleThemeSelect(theme.id)}
                      className={`relative group overflow-hidden rounded-[2rem] border-2 transition-all duration-300 ${
                        isLocked
                          ? 'border-slate-100 cursor-not-allowed'
                          : isSelected
                          ? 'border-amber-500 ring-4 ring-amber-50 cursor-pointer'
                          : 'border-slate-100 hover:border-slate-300 cursor-pointer'
                      }`}
                    >
                      <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
                        <img
                          src={theme.preview}
                          alt={theme.name}
                          className={`w-full h-full object-cover transition-transform duration-700 ${
                            isLocked ? 'grayscale opacity-50' : 'group-hover:scale-105'
                          }`}
                        />
                        {isLocked && (
                          <div className="absolute inset-0 bg-slate-900/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                            <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-1">
                              Terkunci
                            </p>
                            <p className="text-white/80 text-[11px] leading-relaxed">
                              Minimal Paket {theme.minTier.toUpperCase()}
                            </p>
                          </div>
                        )}
                        {isSelected && !isLocked && (
                          <div className="absolute top-4 right-4 bg-amber-500 text-white p-2 rounded-full shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="p-6 bg-white">
                        <h4 className={`font-bold mb-1 ${isLocked ? 'text-slate-400' : 'text-slate-900'}`}>
                          {theme.name}
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{theme.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {formData.theme && (
                <div className="bg-slate-50 border border-slate-200 p-6 md:p-8 rounded-[2rem]">
                  <h3 className="font-bold text-slate-800 mb-6 text-center text-sm uppercase tracking-widest">
                    Pilih Nuansa Warna
                  </h3>

                  <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
                    {activeThemeMeta.colors.map((color) => {
                      const colorAllowed = canUseColor(clientTier, formData.theme, color.id, templateSettings);
                      const reqTier = getColorMinTier(formData.theme, color.id, templateSettings);
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => {
                            if (!colorAllowed) return;
                            setFormData({ ...formData, themeColor: color.id });
                          }}
                          title={colorAllowed ? color.name : `Tersedia mulai paket ${reqTier}`}
                          className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold text-xs transition-all ${
                            !colorAllowed
                              ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
                              : formData.themeColor === color.id
                              ? 'bg-white shadow-md border-2 border-slate-800 text-slate-900 scale-105 cursor-pointer'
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

                  <div className="text-center pt-6 border-t border-slate-200">
                    <a
                      href={`/demo-${formData.theme}?color=${formData.themeColor}&tier=${clientTier}&photoMode=${encodeURIComponent(formData.photoMode)}&avatar=${encodeURIComponent(formData.avatarStyle)}&isDemo=true`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-amber-600 transition-colors shadow-xl whitespace-nowrap"
                    >
                      Lihat Preview Live
                    </a>
                    <p className="text-[10px] text-slate-400 mt-4 uppercase tracking-[0.2em] font-medium max-w-xs mx-auto leading-relaxed">
                      Preview disesuaikan dengan paket <strong className="text-amber-600">({clientTier})</strong>.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: VISUAL & MUSIK */}
          {step === 3 && (
            <div className="space-y-10">
              <div>
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-5">
                  Foto Sampul Depan & Kutipan
                </h3>

                <div className="mb-6 space-y-5">
                  {/* 1. UCAPAN PEMBUKA */}
                  {(() => {
                    const activePreset = getGreetingPreset(formData.salamPembuka);
                    return (
                      <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                            1. Salam &amp; Ucapan Pembuka
                          </label>
                          <span className="text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">
                            Otomatis · Tidak dapat diedit
                          </span>
                        </div>
                        <select
                          name="salamPembuka"
                          value={formData.salamPembuka}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl outline-none font-semibold text-sm cursor-pointer hover:border-amber-400"
                        >
                          {GREETING_PRESETS.map((preset) => (
                            <option key={preset.id} value={preset.id}>
                              {preset.label} — {preset.greeting}
                            </option>
                          ))}
                        </select>
                        <div className="w-full p-4 bg-white border border-slate-200 rounded-xl space-y-1">
                          <p className="text-[11px] font-medium text-slate-500">{activePreset.kicker}</p>
                          <p className="text-sm font-serif font-semibold text-slate-900">
                            {activePreset.greeting}
                          </p>
                        </div>
                      </div>
                    );
                  })()}

                  {/* 2. KUTIPAN */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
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
                      className="w-full px-4 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl outline-none font-semibold text-sm cursor-pointer hover:border-amber-400"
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
                    ></textarea>
                  </div>
                </div>

                {photoPolicy.cover === 'ornament' ? (
                  <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50 text-xs text-amber-800 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span>
                      <strong>Sampul Ornamen Monogram aktif:</strong> Sampul undangan menampilkan ornamen cincin &amp; inisial tema tanpa perlu mengunggah foto sampul.
                    </span>
                  </div>
                ) : (
                  <ImageUploader
                    label="Foto Background Utama (Crop Portrait 9:16)"
                    aspectRatio={9 / 16}
                    currentImage={formData.fotoSampul}
                    onUploadSuccess={(url) => setFormData({ ...formData, fotoSampul: url })}
                  />
                )}
              </div>

              {tierCfg.allowVideoPrewedding && (
                <div>
                  <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-5">
                    Video Pre-Wedding (Eksklusif)
                  </h3>
                  <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                    <label className="block text-[11px] font-bold text-amber-700 uppercase tracking-widest mb-2">
                      Link Video (YouTube, Shorts, TikTok, atau Instagram Reels)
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
                      Video YouTube/Shorts diputar langsung di undangan. Link TikTok &amp; Instagram Reels tampil sebagai kartu poster rapi yang membuka aplikasinya.
                    </p>
                  </div>
                </div>
              )}

              {maxFoto > 0 && photoPolicy.gallery === 'show' && (
                <div>
                  <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-5">
                    Galeri Foto Pre-Wedding
                  </h3>
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-slate-700 text-sm">Jumlah Foto Galeri</h4>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Kuota terpakai: {Math.min(formData.fotoGaleri.filter(Boolean).length, maxFoto)} / {maxFoto} foto
                      </p>
                      <div className="w-full max-w-[200px] h-1.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                        <div
                          className="h-full bg-amber-600 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(100, Math.round((formData.fotoGaleri.filter(Boolean).length / Math.max(1, maxFoto)) * 100))}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm w-fit">
                      <button type="button" onClick={() => setJumlahFoto(Math.max(1, jumlahFoto - 1))} className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold">-</button>
                      <span className="w-6 text-center font-bold text-slate-800 tabular-nums">{jumlahFoto}</span>
                      <button type="button" onClick={() => setJumlahFoto(Math.min(maxFoto, jumlahFoto + 1))} className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold">+</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {Array.from({ length: Math.min(jumlahFoto, maxFoto) }).map((_, index) => (
                      <div key={index} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm relative">
                        <div className="absolute -top-2 -left-2 w-6 h-6 bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white z-10">
                          {index + 1}
                        </div>
                        <ImageUploader
                          label={`Foto Galeri ${index + 1} (Crop 3:4)`}
                          currentImage={formData.fotoGaleri ? formData.fotoGaleri[index] : null}
                          onUploadSuccess={(url) => handleUpdateGaleriArray(index, url)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-5">
                  Lagu Pengiring Romantis
                </h3>
                <select
                  name="musicUrl"
                  value={formData.musicUrl}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-amber-400 focus:bg-white outline-none text-slate-700 font-medium mb-4 text-sm sm:text-base"
                >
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

          {/* STEP 4: DETAIL ACARA */}
          {step === 4 && (
            <div className="space-y-8">
              <div className="p-5 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
                  <h3 className="font-bold text-slate-700">Akad Nikah</h3>
                  <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-200 w-fit">
                    <input type="checkbox" checked={skip.akad} onChange={(e) => setSkip({ ...skip, akad: e.target.checked })} className="w-4 h-4 accent-amber-500 rounded cursor-pointer" />
                    <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Lewati Bagian Ini</span>
                  </label>
                </div>
                <div className={`space-y-4 ${skip.akad ? 'opacity-40 pointer-events-none' : ''}`}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Tanggal</label>
                      <input type="date" name="tanggalAkad" required={!skip.akad} disabled={skip.akad} value={formData.tanggalAkad} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Waktu WIB</label>
                      <input type="time" name="waktuAkad" required={!skip.akad} disabled={skip.akad} value={formData.waktuAkad} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Tempat / Gedung</label>
                    <input type="text" name="tempatAkad" required={!skip.akad} disabled={skip.akad} value={formData.tempatAkad} onChange={handleChange} placeholder="Gedung Pernikahan Flux" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Link Google Maps (URL)</label>
                    <input type="url" name="mapLinkAkad" disabled={skip.akad} value={formData.mapLinkAkad} onChange={handleChange} placeholder="https://maps.google.com/..." className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-xs text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
                  <h3 className="font-bold text-slate-700">Resepsi</h3>
                  <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-200 w-fit">
                    <input type="checkbox" checked={skip.resepsi} onChange={(e) => setSkip({ ...skip, resepsi: e.target.checked })} className="w-4 h-4 accent-amber-500 rounded cursor-pointer" />
                    <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Lewati Bagian Ini</span>
                  </label>
                </div>
                <div className={`space-y-4 ${skip.resepsi ? 'opacity-40 pointer-events-none' : ''}`}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Tanggal</label>
                      <input type="date" name="tanggalResepsi" required={!skip.resepsi} disabled={skip.resepsi} value={formData.tanggalResepsi} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Waktu WIB</label>
                      <input type="time" name="waktuResepsi" required={!skip.resepsi} disabled={skip.resepsi} value={formData.waktuResepsi} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Tempat / Gedung</label>
                    <input type="text" name="tempatResepsi" required={!skip.resepsi} disabled={skip.resepsi} value={formData.tempatResepsi} onChange={handleChange} placeholder="Gedung Pernikahan Flux" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-sm" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Link Google Maps (URL)</label>
                    <input type="url" name="mapLinkResepsi" disabled={skip.resepsi} value={formData.mapLinkResepsi} onChange={handleChange} placeholder="https://maps.google.com/..." className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-amber-400 text-xs text-blue-600" />
                  </div>
                </div>
              </div>

              {/* House Rules - Gated by tierCfg.allowHouseRules */}
              <div className="pt-8 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-2">
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Tata Tertib Acara (House Rules)</h3>
                    <p className="text-xs text-slate-500">
                      {!tierCfg.allowHouseRules
                        ? 'Fitur ini tersedia mulai Paket Premium.'
                        : clientTier === 'premium'
                        ? `Maksimal ${maxHouseRules} aturan untuk Paket Premium.`
                        : 'Pilih ikon dan ketik aturan untuk tamu undangan Anda.'}
                    </p>
                  </div>
                </div>

                {!tierCfg.allowHouseRules ? (
                  <div className="p-6 bg-slate-50 border border-slate-200 border-dashed rounded-2xl text-center text-xs text-slate-500">
                    Paket Basic tidak menyertakan Tata Tertib Acara. Langsung tekan Selesai untuk membuat undangan Anda.
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {formData.houseRules.map((rule, index) => (
                        <div key={index} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center p-4 bg-slate-50 border border-slate-200 rounded-xl">
                          <select value={rule.icon} onChange={(e) => handleHouseRuleChange(index, 'icon', e.target.value)} className="p-3.5 bg-white border border-slate-200 rounded-lg outline-none cursor-pointer text-sm font-bold text-slate-700 w-full md:w-48 focus:border-amber-400">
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
                          <input type="text" value={rule.text} onChange={(e) => handleHouseRuleChange(index, 'text', e.target.value)} placeholder="Contoh: Mohon hadir tepat waktu..." className="w-full p-3 bg-white border border-slate-200 rounded-lg outline-none focus:border-amber-400 text-sm" />
                          <button type="button" onClick={() => removeHouseRule(index)} className="p-3 text-red-500 bg-white border border-slate-200 rounded-lg hover:bg-red-50 w-full sm:w-auto font-bold text-xs uppercase">
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>

                    {formData.houseRules.length < maxHouseRules && (
                      <button
                        type="button"
                        onClick={addHouseRule}
                        className="mt-4 px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-amber-600 transition-colors"
                      >
                        + Tambah Aturan
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* STEP 5: KADO DIGITAL, QRIS, LOVE STORY & PENUTUP */}
          {step === 5 && (
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-slate-800 mb-1">Rekening Bank / E-Wallet</h3>
                <p className="text-xs text-slate-500 mb-5">
                  Fasilitas kado digital untuk tamu undangan (maksimal {maxBanks} rekening untuk Paket {tierCfg.name}). Kosongkan jika tidak ingin memakai.
                </p>

                {formData.bankAccounts.map((bank, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-4 items-start mb-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <div className="flex-1 w-full space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Nama Bank (BCA/DANA)</label>
                        <input type="text" value={bank.bankName} onChange={(e) => handleBankChange(index, 'bankName', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-400" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Nomor Rekening</label>
                        <input type="text" value={bank.accountNumber} onChange={(e) => handleBankChange(index, 'accountNumber', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-400" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Atas Nama</label>
                        <input type="text" value={bank.accountName} onChange={(e) => handleBankChange(index, 'accountName', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-400" />
                      </div>
                    </div>
                    {formData.bankAccounts.length > 1 && (
                      <button type="button" onClick={() => removeBankAccount(index)} className="p-3 text-red-500 bg-white border border-slate-200 rounded-xl hover:bg-red-50 font-bold text-xs uppercase tracking-widest w-full sm:w-auto mt-2 sm:mt-6">
                        Hapus
                      </button>
                    )}
                  </div>
                ))}

                {formData.bankAccounts.length < maxBanks && (
                  <button type="button" onClick={addBankAccount} className="mt-2 text-sm font-bold text-amber-600 bg-amber-50 border border-amber-200 px-5 py-2.5 rounded-xl hover:bg-amber-100 transition-colors">
                    + Tambah Rekening Lain
                  </button>
                )}

                {tierCfg.allowQris && (
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">Gambar QRIS / QR Bank (Opsional)</h4>
                        <p className="text-[11px] text-slate-500">Unggah 1 gambar QRIS agar tamu bisa scan langsung.</p>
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
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Alamat Pengiriman Kado Fisik (Khusus Exclusive)
                    </label>
                    <textarea
                      name="alamatKadoFisik"
                      value={formData.alamatKadoFisik}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Tuliskan alamat lengkap rumah/gedung penerima kado..."
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-amber-400"
                    />
                    <label className="block text-xs font-semibold text-slate-600 mt-4 mb-1.5">
                      Link Google Maps Pengiriman Kado (Opsional)
                    </label>
                    <input
                      type="url"
                      name="mapLinkKadoFisik"
                      value={formData.mapLinkKadoFisik}
                      onChange={handleChange}
                      placeholder="https://maps.google.com/..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-blue-600 outline-none focus:border-amber-400"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">
                      Tombol “Buka Maps” hanya tampil di undangan jika link diisi.
                    </p>
                  </div>
                )}
              </div>

              {/* 3. UCAPAN PENUTUP */}
              {(() => {
                const activePreset = getGreetingPreset(formData.salamPembuka);
                return (
                  <div className="pt-8 mt-8 border-t border-slate-200">
                    <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          3. Ucapan Penutup / Terima Kasih
                        </h3>
                        <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                          Opsional · Bisa dikustomisasi
                        </span>
                      </div>
                      <div className="w-full p-4 bg-white border border-slate-200 rounded-xl space-y-1">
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
                        rows="3"
                        placeholder="Kosongkan untuk memakai teks penutup bawaan di atas, atau tulis kalimat penutup Anda sendiri..."
                        className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 leading-relaxed outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                );
              })()}

              {/* LOVE STORY */}
              {tierCfg.allowLoveStory && (
              <div className="pt-10 mt-10 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Perjalanan Cinta (Love Story)</h3>
                    <p className="text-xs text-slate-500">Ceritakan momen bersejarah hubungan Anda.</p>
                    {clientTier === 'premium' && (
                      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600 mt-2">
                        Maksimal {maxLoveStory} Cerita (Paket Premium)
                      </p>
                    )}
                  </div>
                  {(formData.loveStory || []).length < maxLoveStory && (
                    <button
                      type="button"
                      onClick={addLoveStory}
                      className="px-5 py-2.5 bg-slate-900 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl hover:bg-amber-600 transition-colors whitespace-nowrap"
                    >
                      + Tambah Cerita
                    </button>
                  )}
                </div>

                {(formData.loveStory || []).length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 border border-slate-200 border-dashed rounded-2xl text-slate-400 text-xs font-medium">
                    Belum ada cerita yang ditambahkan.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {(formData.loveStory || []).map((story, index) => (
                      <div key={index} className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
                        <div className="flex flex-col sm:flex-row gap-3 mb-3">
                          <input type="text" value={story.year} onChange={(e) => handleLoveStoryChange(index, 'year', e.target.value)} placeholder="Tahun (Ex: 2021)" className="w-full sm:w-1/3 p-3 bg-white border border-slate-200 rounded-lg outline-none focus:border-amber-400 text-xs font-bold text-amber-600" />
                          <input type="text" value={story.title} onChange={(e) => handleLoveStoryChange(index, 'title', e.target.value)} placeholder="Judul (Ex: Pertama Bertemu)" className="w-full sm:w-2/3 p-3 bg-white border border-slate-200 rounded-lg outline-none focus:border-amber-400 text-sm font-bold text-slate-800" />
                        </div>
                        <textarea value={story.text} onChange={(e) => handleLoveStoryChange(index, 'text', e.target.value)} placeholder="Ceritakan kisah singkatnya di sini..." rows="2" className="w-full p-3 bg-white border border-slate-200 rounded-lg outline-none focus:border-amber-400 text-xs text-slate-600 mb-3" />
                        <button type="button" onClick={() => removeLoveStory(index)} className="w-full p-2 bg-white border border-slate-200 rounded-lg text-red-500 font-bold text-[10px] uppercase tracking-widest transition-colors hover:text-white hover:bg-red-500">
                          Hapus Cerita Ini
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              )}
            </div>
          )}

          {/* IZIN PORTOFOLIO (OPT-IN OPSIONAL) */}
          {step === totalSteps && (
            <div className="pt-6 border-t border-slate-100">
              <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Izin Tampil Portofolio (Opsional)
                  </label>
                  <span className="text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">
                    Default: Privat
                  </span>
                </div>
                <select
                  name="portfolioConsent"
                  value={formData.portfolioConsent}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white text-slate-700 border border-slate-200 rounded-xl outline-none font-semibold text-sm cursor-pointer hover:border-amber-400"
                >
                  <option value="none">Tidak ditampilkan di portofolio (Default / Paling Privat)</option>
                  <option value="card_only">Izinkan kartu sampul saja (Tanpa link undangan)</option>
                  <option value="with_link">Izinkan kartu sampul &amp; tautan undangan</option>
                </select>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Tenang, semua pilihan tetap melalui kurasi admin terlebih dahulu dan bisa Anda ubah kapan saja.
                </p>
              </div>
            </div>
          )}

          {/* NAVIGASI BAWAH */}
          <div className="hidden sm:flex gap-4 pt-8 border-t border-slate-100">
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setStep(step - 1);
                  window.scrollTo(0, 0);
                }}
                className="w-1/3 px-6 py-4 rounded-xl font-bold text-slate-500 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all"
              >
                Kembali
              </button>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold tracking-widest uppercase text-sm hover:bg-amber-600 shadow-xl transition-all disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {isSubmitting ? (submitStatus || 'Memproses Data...') : step < totalSteps ? 'Lanjutkan' : 'Selesai & Buat Undangan'}
            </button>
          </div>
        </form>

        <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 pb-5 flex gap-3 items-center justify-center z-[100] sm:hidden">
          {step > 1 && (
            <button
              type="button"
              onClick={() => {
                setStep(step - 1);
                window.scrollTo(0, 0);
              }}
              className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 border border-slate-200 flex-shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={() => document.querySelector('form')?.requestSubmit()}
            disabled={isSubmitting}
            className="flex-1 h-14 rounded-full font-bold text-white bg-amber-600 hover:bg-amber-700 shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-sm tracking-widest uppercase"
          >
            {isSubmitting ? (submitStatus || 'Menyimpan...') : step < totalSteps ? 'Lanjut' : 'Selesai & Simpan'}
          </button>
        </div>
      </div>
    </div>
  );
}
