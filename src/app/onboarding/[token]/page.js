import Link from 'next/link';
import { headers } from 'next/headers';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getPublicTemplateSettings } from '@/lib/actions';
import OnboardingClient from './OnboardingClient';

export const dynamic = 'force-dynamic';

const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200';

async function resolveBaseUrl() {
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, '');
  }
  try {
    const h = await headers();
    const host = h.get('x-forwarded-host') || h.get('host');
    const proto = h.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https');
    if (host) return `${proto}://${host}`;
  } catch {}
  return 'http://localhost:3000';
}

export async function generateMetadata({ params }) {
  const unwrapped = await params;
  const token = unwrapped?.token ? String(unwrapped.token).trim() : '';
  const baseUrl = await resolveBaseUrl();

  let customerLabel = '';
  if (token) {
    const dbClient = supabaseAdmin || supabase;
    const { data } = await dbClient
      .from('invitations')
      .select('customer_name, nama_wanita, nama_pria')
      .eq('onboard_token', token)
      .maybeSingle();
    if (data?.nama_wanita && data?.nama_pria) {
      customerLabel = ` — ${data.nama_wanita} & ${data.nama_pria}`;
    } else if (data?.customer_name) {
      customerLabel = ` — ${data.customer_name}`;
    }
  }

  const title = `Form Data Pernikahan${customerLabel} | InviteWithFlux`;
  const description =
    'Lengkapi detail mempelai, jadwal acara, galeri foto, dan tanda kasih agar undangan digital Anda segera aktif.';

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/onboarding/${token}`,
      siteName: 'InviteWithFlux',
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }],
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function OnboardingPage(props) {
  const params = await props.params;
  const token = params?.token ? String(params.token).trim() : '';

  if (!token) {
    return <InvalidTicketState />;
  }

  const dbClient = supabaseAdmin || supabase;
  const [{ data, error }, templateSettings] = await Promise.all([
    dbClient
      .from('invitations')
      .select('id, status, tier, theme, theme_color, customer_name, nama_wanita, nama_pria, tanggal_akad')
      .eq('onboard_token', token)
      .maybeSingle(),
    getPublicTemplateSettings(),
  ]);

  if (error || !data) {
    return <InvalidTicketState />;
  }

  return <OnboardingClient token={token} initialTicket={data} templateSettings={templateSettings} />;
}

function InvalidTicketState() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h1 className="text-lg font-bold text-slate-900 mb-2">
          Tiket Pendaftaran Tidak Valid
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed mb-6">
          Link pendaftaran ini tidak ditemukan, sudah pernah digunakan untuk menerbitkan undangan, atau sudah kadaluarsa. Silakan hubungi admin untuk mendapatkan link baru.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}