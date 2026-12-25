import Link from 'next/link';
import { headers } from 'next/headers';
import { getDashboardData, getDashboardStats, getActiveResellerOptions } from '@/lib/actions';
import CopyButton from '@/components/CopyButton';
import DeleteButton from '@/components/DeleteButton';
import LockButton from '@/components/LockButton';
import LiveSearch from '@/components/LiveSearch';
import CreateTicketModal from '@/components/CreateTicketModal';
import SortDropdown from '@/components/SortDropdown';
import OrderActionButtons from '@/components/OrderActionButtons';
import { getTierConfig, isDateExpired } from '@/lib/tierConfig';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard(props) {
  const headerList = await headers();
  const host = headerList.get('x-forwarded-host') || headerList.get('host') || 'localhost:3000';
  const proto = headerList.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
  const rawBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${proto}://${host}`;
  const baseUrl = rawBaseUrl.replace(/\/$/, '');
  const searchParams = await props.searchParams;
  const query = searchParams?.q || '';
  const currentPage = Number(searchParams?.page) || 1;
  const sortParam = searchParams?.sort || 'newest';
  const statusFilter = searchParams?.status || 'all';
  const limit = 8;

  const [tableData, stats, resellerOptions] = await Promise.all([
    getDashboardData(query, currentPage, limit, sortParam, statusFilter),
    getDashboardStats(),
    getActiveResellerOptions(),
  ]);

  const { data: invitations, totalPages } = tableData;

  const tierColors = {
    basic: 'bg-slate-100 text-slate-700',
    premium: 'bg-blue-100 text-blue-700',
    exclusive: 'bg-amber-100 text-amber-800 font-bold border border-amber-200',
  };

  const themeMap = {
    luxury: { label: 'Luxury', css: 'bg-slate-900 text-amber-300' },
    classic: { label: 'Classic', css: 'bg-amber-50 text-amber-800 border border-amber-200' },
    botanical: { label: 'Botanical', css: 'bg-emerald-50 text-emerald-800 border border-emerald-200' },
    modern: { label: 'Modern', css: 'bg-zinc-900 text-white' },
    celestial: { label: 'Celestial', css: 'bg-sky-50 text-sky-900 border border-sky-200' },
    heritage: { label: 'Heritage', css: 'bg-orange-50 text-amber-900 border border-amber-300' },
    velvet: { label: 'Velvet Noir', css: 'bg-[#260E14] text-[#E5BE8B] border border-[#D4A770]/40' },
    paper: { label: 'Paper Minimal', css: 'bg-[#F5F2EC] text-[#2B2620] border border-[#D7CFC3]' },
    coastal: { label: 'Coastal Linen', css: 'bg-[#E9F2F7] text-[#2B5670] border border-[#BFD5E2]' },
    deco: { label: 'Deco Atelier', css: 'bg-[#171310] text-[#DFBD78] border border-[#D4AF5A]/50' },
    serambi: { label: 'Serambi Courtyard', css: 'bg-[#F3E9DC] text-[#9E492D] border border-[#DFAA8B]' },
    nabawi: { label: 'Sakinah Nabawi', css: 'bg-[#E2EFE7] text-[#1D5B40] border border-[#A5CEB6]' },
    pavilion: { label: 'Botanica Pavilion', css: 'bg-[#E9EFE5] text-[#355A3D] border border-[#BBD0B9]' },
    mahligai: { label: 'Mahligai Nusantara', css: 'bg-[#211810] text-[#E7BF71] border border-[#B28138]' },
    dewata: { label: 'Tirta Dewata', css: 'bg-[#191F2E] text-[#E7BC78] border border-[#6E5C3E]' },
    chateau: { label: 'Imperial Chateau', css: 'bg-[#EFEAE0] text-[#7A5E2B] border border-[#D8C294]' },
  };

  const showPending = stats.pending > 0 || statusFilter === 'pending_order';
  const filterTabs = [
    { id: 'all', label: 'Semua', count: stats.total },
    ...(showPending ? [{ id: 'pending_order', label: 'Order Lama', count: stats.pending }] : []),
    { id: 'onboarding', label: 'Menunggu Form', count: stats.onboarding },
    { id: 'published', label: 'Aktif', count: stats.published },
    { id: 'locked', label: 'Terkunci', count: stats.locked },
  ];

  const buildFilterHref = (nextStatus, nextPage = 1) => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (sortParam) params.set('sort', sortParam);
    if (nextStatus && nextStatus !== 'all') params.set('status', nextStatus);
    if (nextPage > 1) params.set('page', String(nextPage));
    const qs = params.toString();
    return qs ? `/dashboard?${qs}` : '/dashboard';
  };

  const renderPagination = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <Link
          key={i}
          href={buildFilterHref(statusFilter, i)}
          className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-all tabular-nums ${
            currentPage === i
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-100'
          }`}
        >
          {i}
        </Link>
      );
    }
    return pages;
  };

  const renderStatusBadge = (inv, isPending, isOnboarding, isExpired) => {
    if (inv.is_locked) {
      return (
        <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2.5 py-1 rounded-md whitespace-nowrap">
          TERKUNCI
        </span>
      );
    }
    if (isPending) {
      return (
        <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md whitespace-nowrap">
          MENUNGGU AKTIVASI
        </span>
      );
    }
    if (isOnboarding) {
      return (
        <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md whitespace-nowrap">
          ONBOARDING
        </span>
      );
    }
    if (isExpired) {
      return (
        <span className="text-[10px] font-bold text-red-700 bg-red-100 px-2.5 py-1 rounded-md whitespace-nowrap">
          KADALUARSA
        </span>
      );
    }
    return (
      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md whitespace-nowrap">
        AKTIF
      </span>
    );
  };

  return (
    <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 sm:mb-8 gap-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
              Daftar Undangan Klien
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Buat link onboarding setelah deal via WhatsApp dan kelola undangan klien. Pengaturan demo tersedia di{' '}
              <Link href="/dashboard/templates" className="font-semibold text-slate-800 underline hover:text-amber-700">
                Galeri Template
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <LiveSearch />
            <CreateTicketModal baseUrl={baseUrl} resellerOptions={resellerOptions} />
          </div>
        </div>

        {/* STAT CARDS */}
        <div className={`grid grid-cols-2 ${showPending ? 'md:grid-cols-5' : 'md:grid-cols-4'} gap-3 sm:gap-4 mb-6 sm:mb-8`}>
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase tracking-widest mb-1">
              Total Klien
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">{stats.total}</p>
          </div>
          {showPending && (
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-amber-200 shadow-sm">
              <p className="text-[10px] sm:text-[11px] text-amber-700 font-bold uppercase tracking-widest mb-1">
                Order Lama
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-amber-600 tabular-nums">{stats.pending}</p>
            </div>
          )}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase tracking-widest mb-1">
              Menunggu Form
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-blue-600 tabular-nums">{stats.onboarding}</p>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase tracking-widest mb-1">
              Aktif (Live)
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-emerald-600 tabular-nums">{stats.published}</p>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase tracking-widest mb-1">
              Terkunci / Habis
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-red-600 tabular-nums">{stats.locked}</p>
          </div>
        </div>

        {/* STATUS TABS & SORT */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="flex overflow-x-auto no-scrollbar md:flex-wrap gap-2 pb-1 md:pb-0">
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <Link
                  key={tab.id}
                  href={buildFilterHref(tab.id, 1)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </Link>
              );
            })}
          </div>
          <SortDropdown defaultSort={sortParam} />
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          {/* OPSI A: MOBILE CARD LIST */}
          <div className="md:hidden divide-y divide-slate-100">
            {invitations.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-400">
                Belum ada data undangan pada filter ini.
              </div>
            ) : (
              invitations.map((inv) => {
                const isPending = inv.status === 'pending_order';
                const isOnboarding = inv.status === 'onboarding';
                const isExpired = isDateExpired(inv.expires_at);
                const tierStyle = tierColors[inv.tier] || tierColors.basic;
                const activeTheme = themeMap[inv.theme] || themeMap.luxury;

                return (
                  <div
                    key={inv.id}
                    className={`p-4 space-y-3.5 ${inv.is_locked ? 'bg-red-50/30' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {isPending ? (
                          <>
                            <p className="font-mono text-[11px] font-bold text-amber-700">
                              {inv.order_code || 'ORDER'}
                              {inv.referral_code ? ` · Ref: ${inv.referral_code}` : ''}
                            </p>
                            <p className="font-bold text-sm text-slate-900 mt-0.5 truncate">
                              {inv.customer_name || 'Calon Pengantin'}
                            </p>
                            {inv.customer_whatsapp && (
                              <p className="text-xs text-slate-500">{inv.customer_whatsapp}</p>
                            )}
                          </>
                        ) : isOnboarding ? (
                          <>
                            <p className="font-bold text-sm text-slate-800">
                              {inv.customer_name ? `${inv.customer_name}` : 'Menunggu Klien Isi Form'}
                            </p>
                            <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                              {inv.order_code ? `${inv.order_code} · ` : ''}
                              {inv.onboard_token?.substring(0, 8)}
                              {inv.referral_code ? (
                                <span className="text-amber-700 font-sans font-semibold">
                                  {' '}· Ref: {inv.referral_code}
                                </span>
                              ) : null}
                            </p>
                          </>
                        ) : (
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                              <img
                                src={
                                  inv.foto_wanita ||
                                  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=150'
                                }
                                alt="Avatar"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p
                                className={`font-bold text-sm truncate ${
                                  inv.is_locked ? 'text-slate-500 line-through' : 'text-slate-900'
                                }`}
                              >
                                {inv.nama_wanita} &amp; {inv.nama_pria}
                              </p>
                              <a
                                href={`/${inv.slug}`}
                                target="_blank"
                                className="text-[11px] text-blue-600 hover:underline font-semibold tracking-wide"
                              >
                                /{inv.slug} ↗
                              </a>
                              {inv.referral_code && (
                                <span className="ml-2 text-[10px] font-semibold text-amber-700">
                                  Ref: {inv.referral_code}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="shrink-0">
                        {renderStatusBadge(inv, isPending, isOnboarding, isExpired)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[10px]">
                      <span className={`px-2.5 py-1 rounded-lg uppercase tracking-wider ${tierStyle}`}>
                        {inv.tier}
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider ${activeTheme.css}`}>
                        {activeTheme.label}
                      </span>
                      {!isPending && !isOnboarding && !inv.is_locked && !isExpired && inv.expires_at && (
                        <span className="text-slate-400 tabular-nums ml-auto">
                          s/d{' '}
                          {new Date(inv.expires_at).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                      {isOnboarding && inv.onboard_token && (
                        <CopyButton
                          textToCopy={`${baseUrl}/onboarding/${inv.onboard_token}`}
                          label="Link Form"
                          type="blue"
                        />
                      )}
                      {!isPending && !isOnboarding && inv.edit_token && getTierConfig(inv.tier).allowMagicEdit && (
                        <CopyButton
                          textToCopy={`${baseUrl}/edit/${inv.edit_token}`}
                          label="Magic Edit"
                          type="purple"
                        />
                      )}
                      <OrderActionButtons invitation={inv} baseUrl={baseUrl} />

                      <div className="flex items-center gap-1.5 ml-auto">
                        <Link
                          href={`/dashboard/edit/${inv.id}`}
                          title="Edit Data/Tier"
                          className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </Link>
                        <LockButton id={inv.id} isLocked={inv.is_locked} />
                        <DeleteButton id={inv.id} />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* DESKTOP FULL TABLE */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <th className="p-5 pl-6">Informasi Klien / Order</th>
                  <th className="p-5">Paket</th>
                  <th className="p-5">Tema</th>
                  <th className="p-5">Status &amp; Masa Aktif</th>
                  <th className="p-5">Tindakan / Link</th>
                  <th className="p-5 pr-6 text-right">Manajemen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invitations.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-sm text-slate-400">
                      Belum ada data undangan pada filter ini.
                    </td>
                  </tr>
                ) : (
                  invitations.map((inv) => {
                    const isPending = inv.status === 'pending_order';
                    const isOnboarding = inv.status === 'onboarding';
                    const isExpired = isDateExpired(inv.expires_at);
                    const tierStyle = tierColors[inv.tier] || tierColors.basic;
                    const activeTheme = themeMap[inv.theme] || themeMap.luxury;

                    return (
                      <tr
                        key={inv.id}
                        className={`hover:bg-slate-50/50 transition-colors ${
                          inv.is_locked ? 'bg-red-50/30' : ''
                        }`}
                      >
                        <td className="p-5 pl-6">
                          {isPending ? (
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-amber-700">
                                  {inv.order_code || 'ORDER'}
                                </span>
                                {inv.referral_code && (
                                  <span className="text-[11px] font-medium text-[#8A6619]">
                                    · Ref: {inv.referral_code}
                                  </span>
                                )}
                              </div>
                              <p className="font-bold text-sm text-slate-900 mt-1">
                                {inv.customer_name || 'Calon Pengantin'}
                                {(inv.nama_wanita || inv.nama_pria) &&
                                  ` (${inv.nama_wanita || '?'} & ${inv.nama_pria || '?'})`}
                              </p>
                              <p className="text-xs text-slate-500">{inv.customer_whatsapp}</p>
                            </div>
                          ) : isOnboarding ? (
                            <div>
                              <p className="font-bold text-sm text-slate-700">
                                {inv.customer_name
                                  ? `${inv.customer_name} (Menunggu Isi Data)`
                                  : 'Menunggu Klien Mengisi Form'}
                              </p>
                              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                                {inv.order_code ? `${inv.order_code} · ` : ''}Token:{' '}
                                {inv.onboard_token?.substring(0, 8)}
                                {inv.referral_code ? (
                                  <span className="text-amber-700 font-sans font-semibold">
                                    {' '}· Ref: {inv.referral_code}
                                  </span>
                                ) : null}
                              </p>
                            </div>
                          ) : (
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                                <img
                                  src={
                                    inv.foto_wanita ||
                                    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=150'
                                  }
                                  alt="Avatar"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <p
                                  className={`font-bold text-sm md:text-base ${
                                    inv.is_locked ? 'text-slate-500 line-through' : 'text-slate-900'
                                  }`}
                                >
                                  {inv.nama_wanita} &amp; {inv.nama_pria}
                                </p>
                                <a
                                  href={`/${inv.slug}`}
                                  target="_blank"
                                  className="text-[10px] text-blue-600 hover:underline font-bold uppercase tracking-wider"
                                >
                                  /{inv.slug} ↗
                                </a>
                                {inv.referral_code && (
                                  <span className="ml-2 text-[10px] font-semibold text-amber-700 uppercase tracking-wider">
                                    · Ref: {inv.referral_code}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </td>

                        <td className="p-5">
                          <span className={`px-3 py-1 rounded-lg text-[10px] uppercase tracking-widest ${tierStyle}`}>
                            {inv.tier}
                          </span>
                        </td>

                        <td className="p-5">
                          <span
                            className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest inline-block shadow-sm ${activeTheme.css}`}
                          >
                            {activeTheme.label}
                          </span>
                        </td>

                        <td className="p-5">
                          <div>
                            {renderStatusBadge(inv, isPending, isOnboarding, isExpired)}
                            {!inv.is_locked && !isPending && !isOnboarding && !isExpired && inv.expires_at && (
                              <p className="text-[10px] text-slate-400 mt-1 tabular-nums">
                                s/d{' '}
                                {new Date(inv.expires_at).toLocaleDateString('id-ID', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </p>
                            )}
                          </div>
                        </td>

                        <td className="p-5">
                          <div className="flex flex-wrap items-center gap-2">
                            {isOnboarding && inv.onboard_token && (
                              <CopyButton
                                textToCopy={`${baseUrl}/onboarding/${inv.onboard_token}`}
                                label="Link Form"
                                type="blue"
                              />
                            )}
                            {!isPending && !isOnboarding && inv.edit_token && getTierConfig(inv.tier).allowMagicEdit && (
                              <CopyButton
                                textToCopy={`${baseUrl}/edit/${inv.edit_token}`}
                                label="Magic Edit"
                                type="purple"
                              />
                            )}
                            <OrderActionButtons invitation={inv} baseUrl={baseUrl} />
                          </div>
                        </td>

                        <td className="p-5 pr-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/dashboard/edit/${inv.id}`}
                              title="Edit Data/Tier"
                              className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-colors"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                              </svg>
                            </Link>
                            <LockButton id={inv.id} isLocked={inv.is_locked} />
                            <DeleteButton id={inv.id} />
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium tabular-nums">
                Halaman {currentPage} dari {totalPages}
              </span>
              <div className="flex gap-2">
                {currentPage > 1 && (
                  <Link
                    href={buildFilterHref(statusFilter, currentPage - 1)}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    ←
                  </Link>
                )}
                <div className="flex gap-1">{renderPagination()}</div>
                {currentPage < totalPages && (
                  <Link
                    href={buildFilterHref(statusFilter, currentPage + 1)}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    →
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}