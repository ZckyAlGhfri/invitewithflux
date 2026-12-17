import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { createAdminToken, verifyPassword } from '@/lib/auth';

export async function POST(req) {
  try {
    const body = await req.json();
    const cleanUser = String(body?.username || '').trim();
    const cleanPass = String(body?.password || '');

    if (!cleanUser || !cleanPass) {
      return NextResponse.json(
        { success: false, error: 'Username dan password wajib diisi.' },
        { status: 400 }
      );
    }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        {
          success: false,
          error: 'SUPABASE_SERVICE_ROLE_KEY belum terpasang di Environment Variables.',
        },
        { status: 500 }
      );
    }

    const dbClient = supabaseAdmin || supabase;

    let { data, error } = await dbClient
      .from('admin_settings')
      .select('username, password')
      .eq('username', cleanUser)
      .maybeSingle();

    if (!data && !error) {
      const fallback = await dbClient
        .from('admin_settings')
        .select('username, password')
        .eq('id', 1)
        .maybeSingle();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: `Gagal terhubung ke tabel admin_settings (${error.message}). Pastikan NEXT_PUBLIC_SUPABASE_URL benar dan skrip SQL sudah dijalankan.`,
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          error: 'Akun admin belum tersedia di tabel admin_settings. Jalankan seed SQL terlebih dahulu.',
        },
        { status: 401 }
      );
    }

    const isMatch = cleanUser === data.username && (await verifyPassword(cleanPass, data.password));
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: 'Username atau Password salah!' },
        { status: 401 }
      );
    }

    const token = await createAdminToken(data.username);
    const forwardedProto = req.headers.get('x-forwarded-proto') || '';
    const origin = req.headers.get('origin') || '';
    const isHttps =
      forwardedProto.includes('https') ||
      origin.startsWith('https://') ||
      req.url.startsWith('https://');

    const res = NextResponse.json({ success: true });
    res.cookies.set('flux_admin_session', token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: isHttps ? 'none' : 'lax',
      maxAge: 60 * 60 * 24,
      path: '/',
    });

    return res;
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err?.message || 'Terjadi kesalahan saat memproses login.',
      },
      { status: 500 }
    );
  }
}
