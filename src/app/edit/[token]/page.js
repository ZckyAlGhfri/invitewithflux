import { notFound } from 'next/navigation';
import Link from 'next/link';
import { headers } from 'next/headers';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getPublicTemplateSettings } from '@/lib/actions';
import { getTierConfig } from '@/lib/tierConfig';
import EditClient from './EditClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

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

  let coupleLabel = '';
  let coverImage = DEFAULT_OG_IMAGE;

  if (token) {
    const db = supabaseAdmin || supabase;
    const { data } = await db
      .from('invitations')
      .select('nama_pria, nama_wanita, foto_sampul')
      .eq('edit_token', token)
      .maybeSingle();
    if (data?.nama_pria && data?.nama_wanita) {
      coupleLabel = ` — ${data.nama_pria} & ${data.nama_wanita}`;
    }
    if (data?.foto_sampul) {
      coverImage = data.foto_sampul;
    }
  }

  const title = `Portal Edit Undangan${coupleLabel} | InviteWithFlux`;
  const description =
    'Perbarui foto, jadwal acara, rekening tanda kasih, dan detail undangan digital Anda kapan saja.';

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/edit/${token}`,
      siteName: 'InviteWithFlux',
      images: [{ url: coverImage, width: 1200, height: 630, alt: title }],
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [coverImage],
    },
  };
}

export default async function MagicEditPage({ params }) {
  const unwrappedParams = await params;
  const token = unwrappedParams.token;
  if (!token) notFound();

  const db = supabaseAdmin || supabase;
  let [{ data, error }, templateSettings] = await Promise.all([
    db
      .from('invitations')
      .select('*, bank_accounts(*), galleries(*), guestbook(*)')
      .eq('edit_token', token)
      .maybeSingle(),
    getPublicTemplateSettings(),
  ]);

  if (!data && error) {
    const { data: plain } = await db
      .from('invitations')
      .select('*')
      .eq('edit_token', token)
      .maybeSingle();
    if (plain) {
      const [{ data: banks }, { data: galleries }, { data: guestbook }] = await Promise.all([
        db.from('bank_accounts').select('*').eq('invitation_id', plain.id),
        db.from('galleries').select('*').eq('invitation_id', plain.id),
        db.from('guestbook').select('*').eq('invitation_id', plain.id),
      ]);
      data = {
        ...plain,
        bank_accounts: banks || [],
        galleries: galleries || [],
        guestbook: guestbook || [],
      };
    }
  }

  if (!data || (data.slug && (data.slug === 'master-demo' || data.slug.startsWith('demo-')))) {
    notFound();
  }

  if (!getTierConfig(data.tier).allowMagicEdit) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm">
          <h1 className="text-lg font-bold text-slate-900 mb-2">
            Magic Edit Tersedia Mulai Paket Premium
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            Paket Basic tidak menyertakan fitur Magic Edit Mandiri. Hubungi admin jika Anda ingin revisi data atau upgrade paket.
          </p>
          <Link
            href={`/${data.slug || ''}`}
            className="inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors"
          >
            Lihat Undangan
          </Link>
        </div>
      </div>
    );
  }

  return <EditClient initialData={data} templateSettings={templateSettings} />;
}