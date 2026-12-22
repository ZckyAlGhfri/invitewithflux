import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import Link from 'next/link';
import { supabase, supabaseAdmin, getBuiltInDemoInvitation } from '@/lib/supabase';
import InvitationClient from './InvitationClient';
import { getTierConfig, isDateExpired } from '@/lib/tierConfig';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

async function resolveBaseUrl() {
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, '');
  }
  try {
    const h = await headers();
    const host = h.get('x-forwarded-host') || h.get('host');
    const proto = h.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https');
    if (host) return `${proto}://${host}`;
  } catch {
    // Fallback below if headers() is unavailable
  }
  return 'http://localhost:3000';
}

async function fetchInvitationBySlug(slug) {
  const db = supabaseAdmin || supabase;
  const { data, error } = await db
    .from('invitations')
    .select(`*, bank_accounts(*), galleries(*)`)
    .eq('slug', slug)
    .maybeSingle();

  if (data) return data;

  if (error) {
    // Fallback query without relational join in case relation metadata isn't cached yet
    const { data: plainData } = await db
      .from('invitations')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (plainData) {
      return { ...plainData, bank_accounts: [], galleries: [] };
    }
  }

  return getBuiltInDemoInvitation(slug);
}

export async function generateMetadata({ params, searchParams }) {
  const unwrappedParams = await params;
  const unwrappedSearchParams = await searchParams;
  const slug = unwrappedParams.slug;

  const data = await fetchInvitationBySlug(slug);

  if (!data) return { title: 'Undangan Digital - FluxWedding' };

  const tglAcara = data.tanggal_akad
    ? new Date(data.tanggal_akad).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Segera';
  const baseUrl = await resolveBaseUrl();

  const tierCfg = getTierConfig(data.tier);
  const namaTamu =
    tierCfg.allowOgGuestName && unwrappedSearchParams.to
      ? String(unwrappedSearchParams.to).slice(0, 80)
      : null;

  const metaTitle = namaTamu
    ? `${data.nama_pria} & ${data.nama_wanita} - Special Invitation for ${namaTamu}`
    : `The Wedding of ${data.nama_pria} & ${data.nama_wanita} | ${tglAcara}`;

  return {
    title: metaTitle,
    description: namaTamu
      ? `Yth. ${namaTamu}, tanpa mengurangi rasa hormat, kami memohon doa restu & kehadiran Anda pada hari bahagia kami.`
      : `Tanpa mengurangi rasa hormat, kami memohon doa restu & kehadiran Bapak/Ibu/Saudara/i pada hari bahagia kami.`,
    openGraph: {
      title: metaTitle,
      description: `Tanpa mengurangi rasa hormat, kami memohon doa restu & kehadiran Bapak/Ibu/Saudara/i di hari bahagia kami.`,
      url: `${baseUrl}/${slug}${namaTamu ? `?to=${encodeURIComponent(namaTamu)}` : ''}`,
      siteName: 'FluxWedding Invitation',
      images: [
        {
          url:
            data.foto_sampul ||
            'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
          width: 1200,
          height: 630,
          alt: `Cover Undangan ${data.nama_pria} & ${data.nama_wanita}`,
        },
      ],
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: `Kami memohon doa restu & kehadiran Bapak/Ibu/Saudara/i di hari bahagia kami.`,
      images: [
        data.foto_sampul ||
          'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
      ],
    },
  };
}

export default async function InvitationPage({ params, searchParams }) {
  const unwrappedParams = await params;
  const unwrappedSearchParams = await searchParams;
  const slug = unwrappedParams.slug;

  const data = await fetchInvitationBySlug(slug);

  if (!data || data.status !== 'published') {
    notFound();
  }

  let finalData = { ...data };
  const isDemoUrl =
    unwrappedSearchParams.isDemo === 'true' || slug.toLowerCase().includes('demo');

  if (isDemoUrl) {
    if (unwrappedSearchParams.color) {
      finalData.theme_color = unwrappedSearchParams.color;
    }
    if (unwrappedSearchParams.tier) {
      finalData.tier = unwrappedSearchParams.tier;
    }
  } else {
    const isExpired = isDateExpired(finalData.expires_at);
    if (finalData.is_locked || isExpired) {
      return (
        <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md w-full bg-white border border-stone-200 rounded-3xl p-10 shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h1 className="text-2xl font-serif text-stone-900 mb-3">
              {finalData.is_locked ? 'Undangan Sedang Dinonaktifkan' : 'Masa Aktif Undangan Berakhir'}
            </h1>
            <p className="text-sm text-stone-500 leading-relaxed mb-8">
              {finalData.is_locked
                ? 'Halaman undangan ini sementara dikunci oleh pemilik atau pengelola.'
                : `Undangan ${finalData.nama_wanita || ''} & ${finalData.nama_pria || ''} telah melewati batas masa aktif. Hubungi admin untuk perpanjangan.`}
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-xl bg-stone-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-colors"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      );
    }
  }

  const tierCfg = getTierConfig(finalData.tier);
  const tamu =
    tierCfg.allowGuestPersonalization && unwrappedSearchParams.to
      ? unwrappedSearchParams.to
      : 'Tamu Undangan';

  return <InvitationClient data={finalData} tamu={tamu} isDemo={isDemoUrl} />;
}