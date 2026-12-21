import { NextResponse } from 'next/server';
import { updateClientByToken } from '@/lib/actions';
import { deleteCloudinaryUrls } from '@/lib/cloudinary';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request) {
  let uploadedUrls = [];
  try {
    const body = await request.json();
    const token = String(body?.token || '').trim();
    const formData = body?.formData;
    uploadedUrls = Array.isArray(body?.uploadedUrls) ? body.uploadedUrls : [];

    if (!token || !formData || typeof formData !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Token atau data perubahan tidak lengkap.' },
        { status: 400 }
      );
    }

    await updateClientByToken(token, formData);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (uploadedUrls.length > 0) {
      await deleteCloudinaryUrls(uploadedUrls).catch(() => {});
    }
    console.error('API Edit Update Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Gagal menyimpan perubahan undangan.',
      },
      { status: 500 }
    );
  }
}
