import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { createAdminToken, verifyPassword } from '@/lib/auth';

async function parseCredentials(req) {
  const contentType = req.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const body = await req.json();
    return {
      isJson: true,
      username: String(body?.username || '').trim(),
      password: String(body?.password || ''),
    };
  }
  const formData = await req.formData();
  return {
    isJson: false,
    username: String(formData.get('username') || '').trim(),
    password: String(formData.get('password') || ''),
  };
}

function getPublicOrigin(req) {
  const forwardedHost = req.headers.get('x-forwarded-host') || req.headers.get('host');
  const forwardedProto =
    req.headers.get('x-forwarded-proto') || (req.url.startsWith('https://') ? 'https' : 'http');
  if (forwardedHost) {
    const cleanHost = forwardedHost.split(',')[0].trim();
    const cleanProto = forwardedProto.split(',')[0].trim();
    return `${cleanProto}://${cleanHost}`;
  }
  return new URL(req.url).origin;
}

function buildErrorResponse(req, isJson, message, status = 400) {
  if (isJson) {
    return NextResponse.json({ success: false, error: message }, { status });
  }
  const loginUrl = new URL('/login', getPublicOrigin(req));
  loginUrl.searchParams.set('error', message);
  return NextResponse.redirect(loginUrl, 303);
}

export async function POST(req) {
  let isJson = true;
  try {
    const parsed = await parseCredentials(req);
    isJson = parsed.isJson;
    const cleanUser = parsed.username;
    const cleanPass = parsed.password;

    if (!cleanUser || !cleanPass) {
      return buildErrorResponse(req, isJson, 'Username dan password wajib diisi.', 400);
    }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return buildErrorResponse(
        req,
        isJson,
        'SUPABASE_SERVICE_ROLE_KEY belum terpasang di Environment Variables.',
        500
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
      return buildErrorResponse(
        req,
        isJson,
        `Gagal terhubung ke tabel admin_settings (${error.message}). Pastikan NEXT_PUBLIC_SUPABASE_URL benar dan skrip SQL sudah dijalankan.`,
        500
      );
    }

    if (!data) {
      return buildErrorResponse(
        req,
        isJson,
        'Akun admin belum tersedia di tabel admin_settings. Jalankan seed SQL terlebih dahulu.',
        401
      );
    }

    const isMatch = cleanUser === data.username && (await verifyPassword(cleanPass, data.password));
    if (!isMatch) {
      return buildErrorResponse(req, isJson, 'Username atau Password salah!', 401);
    }

    const token = await createAdminToken(data.username);
    const forwardedProto = req.headers.get('x-forwarded-proto') || '';
    const origin = req.headers.get('origin') || '';
    const isHttps =
      forwardedProto.includes('https') ||
      origin.startsWith('https://') ||
      req.url.startsWith('https://');

    const res = isJson
      ? NextResponse.json({ success: true })
      : NextResponse.redirect(new URL('/dashboard', getPublicOrigin(req)), 303);

    res.cookies.set('flux_admin_session', token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: isHttps ? 'none' : 'lax',
      partitioned: isHttps,
      maxAge: 60 * 60 * 24,
      path: '/',
    });

    return res;
  } catch (err) {
    return buildErrorResponse(
      req,
      isJson,
      err?.message || 'Terjadi kesalahan saat memproses login.',
      500
    );
  }
}
