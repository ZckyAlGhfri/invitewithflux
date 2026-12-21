import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { verifyAdminToken } from '@/lib/auth';
import { updateClientByAdmin } from '@/lib/actions';
import { deleteCloudinaryUrls } from '@/lib/cloudinary';

export const runtime = 'nodejs';
export const maxDuration = 60;

async function isSameOrigin() {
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

export async function POST(request) {
  let uploadedUrls = [];
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('flux_admin_session')?.value;
    const session = await verifyAdminToken(token);
    if (!session || !(await isSameOrigin())) {
      return NextResponse.json(
        { success: false, error: 'Akses ditolak: Silakan login sebagai admin terlebih dahulu.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const id = String(body?.id || '').trim();
    const formData = body?.formData;
    uploadedUrls = Array.isArray(body?.uploadedUrls) ? body.uploadedUrls : [];

    if (!id || !formData || typeof formData !== 'object') {
      return NextResponse.json(
        { success: false, error: 'ID undangan atau data tidak lengkap.' },
        { status: 400 }
      );
    }

    const slug = await updateClientByAdmin(id, formData);
    return NextResponse.json({ success: true, slug });
  } catch (error) {
    if (uploadedUrls.length > 0) {
      await deleteCloudinaryUrls(uploadedUrls).catch(() => {});
    }
    console.error('API Admin Update Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Gagal menyimpan perubahan admin.',
      },
      { status: 500 }
    );
  }
}
