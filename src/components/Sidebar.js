'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logoutAdmin, getAdminProfile } from '@/lib/actions';
import FluxMonogram from '@/components/BrandMark';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [adminName, setAdminName] = useState('Admin');
  const [openPath, setOpenPath] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const mobileOpen = openPath === pathname;

  const setMobileOpen = (open) => {
    setOpenPath(open ? pathname : null);
    if (!open) setConfirmLogout(false);
  };

  useEffect(() => {
    async function loadProfile() {
      const data = await getAdminProfile();
      if (data && data.display_name) {
        setAdminName(data.display_name);
      }
    }
    loadProfile();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenPath(null);
        setConfirmLogout(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    if (!confirmLogout) {
      setConfirmLogout(true);
      setTimeout(() => setConfirmLogout(false), 3500);
      return;
    }
    await logoutAdmin();
    router.push('/login');
  };

  const navItems = [
    {
      name: 'Ruang Kendali',
      href: '/dashboard',
      exact: true,
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      ),
    },
    {
      name: 'Galeri Template',
      href: '/dashboard/templates',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7zM9 11V8M15 11V8M9 16v-2M15 16v-2"
        />
      ),
    },
    {
      name: 'Portofolio & Ulasan',
      href: '/dashboard/portfolio',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
        />
      ),
    },
    {
      name: 'Reseller & Mitra',
      href: '/dashboard/resellers',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      ),
    },
    {
      name: 'Studio Promosi',
      href: '/dashboard/marketing',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      ),
    },
    {
      name: 'Pengaturan Sistem',
      href: '/dashboard/settings',
      icon: (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </>
      ),
    },
  ];

  const renderNavLinks = (onNavigate) => (
    <>
      {navItems.map((item) => {
        const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
              isActive
                ? 'bg-[#D4AF37]/12 text-[#FAF6EE] font-semibold border border-[#D4AF37]/30'
                : 'font-medium text-[#A9A194] hover:bg-white/[0.05] hover:text-[#FAF6EE] border border-transparent'
            }`}
          >
            <svg
              className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-[#D4AF37]' : 'text-[#8B8376]'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {item.icon}
            </svg>
            <span className="whitespace-nowrap">{item.name}</span>
          </Link>
        );
      })}

      <div className="pt-4 mt-4 border-t border-white/10">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-[#A9A194] hover:bg-white/[0.05] hover:text-[#D4AF37] transition-colors"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
          <span className="whitespace-nowrap">Buka Situs Utama</span>
        </Link>
      </div>
    </>
  );

  const renderProfileFooter = () => (
    <div className="p-4 border-t border-white/10 bg-[#090807]">
      <button
        type="button"
        onClick={handleLogout}
        className={`w-full flex items-center justify-between px-2.5 py-2 cursor-pointer rounded-xl transition-colors group text-left ${
          confirmLogout ? 'bg-red-500/20 border border-red-400/40' : 'hover:bg-red-500/10 border border-transparent'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#E5C675] flex items-center justify-center text-sm font-serif font-semibold uppercase shrink-0">
            {adminName.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#FAF6EE] leading-tight truncate">
              {adminName}
            </p>
            <p className="text-[10px] text-red-400 tracking-wider font-semibold mt-0.5 group-hover:text-red-300 transition-colors">
              {confirmLogout ? 'Ketuk lagi untuk keluar' : 'Keluar'}
            </p>
          </div>
        </div>

        <svg className="w-4 h-4 text-[#7F786C] group-hover:text-red-400 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </div>
  );

  return (
    <>
      {/* MOBILE STICKY TOPBAR */}
      <header className="md:hidden sticky top-0 z-40 h-14 px-4 bg-[#0E0D0B] border-b border-white/10 flex items-center justify-between shrink-0">
        <Link
          href="/dashboard"
          className="text-base font-serif font-semibold text-[#FAF6EE] tracking-wide flex items-center gap-2.5 whitespace-nowrap"
        >
          <FluxMonogram size={28} dark />
          <span>
            Flux<span className="italic text-[#D4AF37]">Wedding</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka menu navigasi admin"
          className="w-10 h-10 rounded-xl border border-white/15 bg-white/[0.04] text-[#FAF6EE] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </header>

      {/* MOBILE SLIDE-OVER DRAWER */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-[150] flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi admin"
        >
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] h-full bg-[#0E0D0B] text-[#CFC7B9] flex flex-col border-r border-white/10 shadow-2xl">
            <div className="px-5 h-16 border-b border-white/10 flex items-center justify-between">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="text-lg font-serif font-semibold text-[#FAF6EE] tracking-wide flex items-center gap-2.5 whitespace-nowrap"
              >
                <FluxMonogram size={30} dark />
                <span>
                  Flux<span className="italic text-[#D4AF37]">Wedding</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="w-9 h-9 rounded-lg border border-white/15 text-[#A9A194] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="p-4 flex-1 space-y-1.5 overflow-y-auto">
              {renderNavLinks(() => setMobileOpen(false))}
            </nav>

            {renderProfileFooter()}
          </aside>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      <aside className="w-64 bg-[#0E0D0B] text-[#CFC7B9] hidden md:flex flex-col border-r border-white/10 shrink-0">
        <div className="p-6 border-b border-white/10">
          <Link
            href="/dashboard"
            className="text-lg font-serif font-semibold text-[#FAF6EE] tracking-wide flex items-center gap-3 whitespace-nowrap"
          >
            <FluxMonogram size={34} dark />
            <span>
              Flux<span className="italic text-[#D4AF37]">Wedding</span>
            </span>
          </Link>
        </div>

        <nav className="p-4 flex-1 space-y-1.5">{renderNavLinks(undefined)}</nav>

        {renderProfileFooter()}
      </aside>
    </>
  );
}