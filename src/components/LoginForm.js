'use client';
import { useState } from 'react';
import Link from 'next/link';
import FluxMonogram from '@/components/BrandMark';

export default function LoginForm({ initialError = '' }) {
  const [errorMsg, setErrorMsg] = useState(initialError);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });
      const res = await response.json();
      if (!response.ok || !res?.success) {
        setErrorMsg(res?.error || 'Username atau Password salah!');
        setIsLoading(false);
        return;
      }
      window.location.assign('/dashboard');
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal menghubungi server login.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0A08] flex items-center justify-center p-5 sm:p-6 font-sans selection:bg-amber-200 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[110%] max-w-2xl h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,transparent_72%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-md bg-[#FCFBF9] p-7 sm:p-10 rounded-3xl shadow-2xl border border-[#D4AF37]/25">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-5">
            <FluxMonogram size={48} dark />
          </div>
          <h1 className="text-2xl font-serif font-semibold text-[#0E0D0B] tracking-tight mb-1">
            Flux<span className="italic text-[#B5892E]">Wedding</span> Admin
          </h1>
          <p className="text-sm text-slate-500">Masuk ke ruang kendali undangan.</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-semibold text-center">
            {errorMsg}
          </div>
        )}

        <form action="/api/auth/login" method="POST" onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="login-username"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Username
            </label>
            <input
              id="login-username"
              type="text"
              name="username"
              required
              autoComplete="username"
              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#B5892E] focus:bg-white transition-colors text-sm font-medium text-slate-900"
            />
          </div>
          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#B5892E] focus:bg-white transition-colors text-sm font-medium text-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-[#0E0D0B] text-[#FAF6EE] py-3.5 rounded-xl font-semibold tracking-[0.1em] text-xs uppercase hover:bg-[#B5892E] transition-colors active:scale-[0.98] disabled:opacity-70 flex justify-center items-center gap-2 cursor-pointer"
          >
            {isLoading ? 'Memproses...' : 'Masuk Sistem'}
          </button>
        </form>

        <div className="mt-7 pt-5 border-t border-slate-200 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-slate-500 hover:text-[#0E0D0B] transition-colors"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
