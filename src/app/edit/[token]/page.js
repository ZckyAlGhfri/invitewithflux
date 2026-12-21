import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getPublicTemplateSettings } from '@/lib/actions';
import { getTierConfig } from '@/lib/tierConfig';
import EditClient from './EditClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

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

  if (!data || (data.slug && data.slug.startsWith('demo-'))) {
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