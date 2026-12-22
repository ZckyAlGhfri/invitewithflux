import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { uploadImageBuffer } from '@/lib/cloudinary';
import { verifyAdminToken } from '@/lib/auth';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getTierConfig, isDateExpired } from '@/lib/tierConfig';

export const runtime = 'nodejs';
export const maxDuration = 60;

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);

async function isSameOriginForCookieAuth() {
  const headerList = await headers();
  const origin = headerList.get('origin');
  if (!origin) return true;
  const host = headerList.get('x-forwarded-host') || headerList.get('host');
  if (!host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function authorizeUploadRequest(token) {
  // 1. Admin session cookie
  const cookieStore = await cookies();
  const adminCookie = cookieStore.get('flux_admin_session')?.value;
  if (adminCookie) {
    const adminSession = await verifyAdminToken(adminCookie);
    if (adminSession && (await isSameOriginForCookieAuth())) {
      return { authorized: true, role: 'admin' };
    }
  }

  // 2. Onboarding or Magic Edit token
  const cleanToken = String(token || '').trim();
  if (!cleanToken) {
    return { authorized: false, error: 'Akses unggah foto membutuhkan sesi admin atau token yang valid.' };
  }

  const db = supabaseAdmin || supabase;

  const { data: onboardRow } = await db
    .from('invitations')
    .select('id, status')
    .eq('onboard_token', cleanToken)
    .maybeSingle();

  if (onboardRow?.id) {
    return { authorized: true, role: 'onboarding', invitationId: onboardRow.id };
  }

  const { data: editRow } = await db
    .from('invitations')
    .select('id, slug, tier, is_locked, expires_at')
    .eq('edit_token', cleanToken)
    .maybeSingle();

  if (editRow?.id) {
    if (editRow.slug && (editRow.slug === 'master-demo' || editRow.slug.startsWith('demo-'))) {
      return { authorized: false, error: 'Konten demo hanya dapat diubah oleh Admin.' };
    }
    if (editRow.is_locked) {
      return { authorized: false, error: 'Undangan sedang dikunci oleh Admin.' };
    }
    if (isDateExpired(editRow.expires_at)) {
      return { authorized: false, error: 'Masa aktif undangan telah berakhir.' };
    }
    if (!getTierConfig(editRow.tier).allowMagicEdit) {
      return { authorized: false, error: 'Fitur unggah ulang tersedia mulai Paket Premium.' };
    }
    return { authorized: true, role: 'edit', invitationId: editRow.id };
  }

  return { authorized: false, error: 'Token unggah foto tidak valid atau sudah kadaluarsa.' };
}

export async function POST(request) {
  try {
    const contentType = request.headers.get('content-type') || '';
    const isMultipart =
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded');

    if (!isMultipart) {
      const auth = await authorizeUploadRequest('');
      if (!auth.authorized) {
        return NextResponse.json(
          { success: false, error: auth.error || 'Tidak diizinkan mengunggah foto.' },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { success: false, error: 'Permintaan unggah harus menggunakan form-data.' },
        { status: 400 }
      );
    }

    const formData = await request.formData();
    const token = formData.get('token');
    const auth = await authorizeUploadRequest(token);

    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error || 'Tidak diizinkan mengunggah foto.' },
        { status: 401 }
      );
    }

    const file = formData.get('file');
    if (!file || typeof file === 'string' || file.size === 0) {
      return NextResponse.json(
        { success: false, error: 'Tidak ada file gambar yang dipilih.' },
        { status: 400 }
      );
    }

    const mime = String(file.type || '').toLowerCase();
    if (mime && !ALLOWED_MIME.has(mime)) {
      return NextResponse.json(
        { success: false, error: 'Format gambar harus JPG, PNG, WebP, atau GIF.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { success: false, error: 'Ukuran foto melebihi batas 8MB setelah crop.' },
        { status: 413 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const result = await uploadImageBuffer(buffer, mime || 'image/jpeg');

    return NextResponse.json(result);
  } catch (error) {
    console.error('API Upload Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Gagal mengunggah gambar ke server.',
      },
      { status: 500 }
    );
  }
}
