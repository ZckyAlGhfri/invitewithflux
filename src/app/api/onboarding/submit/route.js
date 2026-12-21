import { NextResponse } from 'next/server';
import { submitOnboardingData } from '@/lib/actions';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request) {
  try {
    const body = await request.json();
    const token = String(body?.token || '').trim();
    const formData = body?.formData;

    if (!token || !formData || typeof formData !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Data pendaftaran tidak lengkap.' },
        { status: 400 }
      );
    }

    const slug = await submitOnboardingData(token, formData);
    return NextResponse.json({ success: true, slug });
  } catch (error) {
    console.error('API Onboarding Submit Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Gagal menyimpan data undangan.',
      },
      { status: 500 }
    );
  }
}
