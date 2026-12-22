import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const ALLOWED_HOSTS = new Set([
  'res.cloudinary.com',
  'images.unsplash.com',
]);

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawUrl = searchParams.get('url');
    if (!rawUrl) {
      return NextResponse.json({ error: 'Parameter url wajib diisi.' }, { status: 400 });
    }

    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return NextResponse.json({ error: 'URL tidak valid.' }, { status: 400 });
    }

    if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) {
      return NextResponse.json({ error: 'Host gambar tidak diizinkan.' }, { status: 403 });
    }

    const upstream = await fetch(parsed.toString(), {
      cache: 'force-cache',
      headers: { Accept: 'image/*' },
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: 'Gagal memuat gambar QRIS.' }, { status: 502 });
    }

    const contentType = upstream.headers.get('content-type') || 'image/png';
    if (!contentType.startsWith('image/')) {
      return NextResponse.json({ error: 'File bukan gambar yang valid.' }, { status: 415 });
    }

    const bytes = await upstream.arrayBuffer();
    return new NextResponse(bytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('QRIS Proxy Error:', error);
    return NextResponse.json({ error: 'Terjadi kesalahan saat memproses gambar QRIS.' }, { status: 500 });
  }
}
