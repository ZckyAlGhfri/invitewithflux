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

  useEffect(() => {
    async function loadProfile() {
      const data = await getAdminProfile();
      if (data && data.display_name) {
        setAdminName(data.display_name);
      }
    }
    loadProfile();
  }, []);

  const handleLogout = async () => {
    if (confirm('Yakin ingin keluar dari Ruang Kendali?')) {
      await logoutAdmin();
      router.push('/login');
    }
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

  return (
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

      <nav className="p-4 flex-1 space-y-1.5">
        {navItems.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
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
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-[#A9A194] hover:bg-white/[0.05] hover:text-[#D4AF37] transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
            <span className="whitespace-nowrap">Buka Situs Utama</span>
          </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-white/10 bg-[#090807]">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-between px-2.5 py-2 cursor-pointer hover:bg-red-500/10 rounded-xl transition-colors group text-left"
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
                Keluar
              </p>
            </div>
          </div>

          <svg className="w-4 h-4 text-[#7F786C] group-hover:text-red-400 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </aside>
  );
}