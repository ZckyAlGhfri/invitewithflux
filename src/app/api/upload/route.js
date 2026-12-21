import { NextResponse } from 'next/server';
import { uploadImageBuffer } from '@/lib/cloudinary';

export const runtime = 'nodejs';
export const maxDuration = 60;

const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string' || file.size === 0) {
      return NextResponse.json(
        { success: false, error: 'Tidak ada file gambar yang dipilih.' },
        { status: 400 }
      );
    }

    if (file.type && !file.type.startsWith('image/')) {
      return NextResponse.json(
        { success: false, error: 'Hanya file gambar yang diperbolehkan.' },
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
    const result = await uploadImageBuffer(buffer, file.type || 'image/jpeg');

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
