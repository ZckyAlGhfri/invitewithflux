'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getAdminProfile, updateAdminProfile } from '@/lib/actions';

export default function SettingsPage() {
  const [profile, setProfile] = useState({ display_name: '', email: '', username: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    async function loadData() {
      const data = await getAdminProfile();
      if (data) setProfile(data);
    }
    loadData();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    const formData = new FormData(e.target);
    const pwd1 = formData.get('newPassword');
    const pwd2 = formData.get('confirmPassword');

    if (pwd1 !== pwd2) {
      setFeedback({ type: 'error', text: 'Password baru dan konfirmasi tidak cocok.' });
      setIsSaving(false);
      return;
    }

    try {
      await updateAdminProfile(formData);
      setFeedback({
        type: 'success',
        text: 'Pengaturan berhasil disimpan. Jika Anda mengganti password, silakan login ulang saat memuat ulang halaman.',
      });
      e.target.newPassword.value = '';
      e.target.confirmPassword.value = '';
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan pengaturan.' });
    }
    setIsSaving(false);
  };

  return (
    <main className="p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-end mb-6 sm:mb-8 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <Link
                href="/dashboard"
                aria-label="Kembali ke Dashboard"
                className="p-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700 transition-colors shrink-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </Link>
              <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0E0D0B] tracking-tight">
                Pengaturan Sistem
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm sm:ml-11">
              Kelola profil admin dan konfigurasi keamanan akun Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById('settingsForm')?.requestSubmit()}
            disabled={isSaving}
            className="w-full md:w-auto px-7 py-3 bg-[#0E0D0B] text-[#FAF6EE] text-xs font-semibold tracking-[0.12em] uppercase rounded-xl hover:bg-[#B5892E] transition-colors active:scale-[0.98] disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>

        {feedback && (
          <div
            className={`mb-6 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-4 ${
              feedback.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div className="lg:col-span-1">
            <div className="p-4 bg-[#FAF4E6] border border-[#D4AF37]/40 rounded-2xl">
              <p className="font-semibold text-[#0E0D0B] text-sm">Profil &amp; Keamanan</p>
              <p className="text-xs text-[#7F6224] mt-0.5">Kredensial login ruang kendali</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <form id="settingsForm" onSubmit={handleSave} className="space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
                <h2 className="text-lg font-serif font-semibold text-[#0E0D0B] mb-5">
                  Informasi Dasar
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Nama Tampilan
                      </label>
                      <input
                        type="text"
                        name="displayName"
                        defaultValue={profile.display_name}
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#B5892E] focus:bg-white transition-colors text-sm font-medium text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Username (Login)
                      </label>
                      <input
                        type="text"
                        defaultValue={profile.username}
                        disabled
                        className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl outline-none text-sm font-medium text-slate-500 cursor-not-allowed"
                        title="Username tidak dapat diubah"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Email Pemberitahuan
                    </label>
                    <input
                      type="email"
                      name="email"
                      defaultValue={profile.email}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#B5892E] focus:bg-white transition-colors text-sm font-medium text-slate-800"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
                <h2 className="text-lg font-serif font-semibold text-[#0E0D0B] mb-1.5">
                  Ganti Password
                </h2>
                <p className="text-xs text-slate-500 mb-5">
                  Kosongkan kolom ini jika Anda tidak ingin mengubah password.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Password Baru
                    </label>
                    <input
                      type="password"
                      name="newPassword"
                      placeholder="Minimal 6 karakter"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#B5892E] focus:bg-white transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Konfirmasi Password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Ulangi sandi baru"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#B5892E] focus:bg-white transition-colors text-sm"
                    />
                  </div>
                </div>
              </div>
            </form>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src="/fluxwedding-ig-avatar.png"
                  alt="Avatar InviteWithFlux Instagram 1080x1080"
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-serif text-lg font-semibold text-slate-900">
                    Foto Profil Instagram (@invitewithflux)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    File PNG resmi 1080×1080 piksel, siap langsung diunggah tanpa pecah.
                  </p>
                </div>
              </div>
              <a
                href="/fluxwedding-ig-avatar.png"
                download="fluxwedding-ig-avatar.png"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0E0D0B] text-[#F2D58A] hover:bg-[#1E1A15] text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0"
              >
                Unduh PNG (1080px)
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}