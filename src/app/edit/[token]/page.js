import { notFound } from 'next/navigation';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import EditClient from './EditClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export default async function MagicEditPage({ params }) {
  const unwrappedParams = await params;
  const token = unwrappedParams.token;
  if (!token) notFound();

  const db = supabaseAdmin || supabase;
  let { data, error } = await db
    .from('invitations')
    .select('*, bank_accounts(*), galleries(*), guestbook(*)')
    .eq('edit_token', token)
    .maybeSingle();

  if (!data && error) {
    // Fallback query without nested relations in case join metadata is stale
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

  return <EditClient initialData={data} />;
}