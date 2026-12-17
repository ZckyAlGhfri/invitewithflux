import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';

export async function middleware(req) {
  const authCookie = req.cookies.get('flux_admin_session');
  const session = await verifyAdminToken(authCookie?.value);

  const isDashboardRoute = req.nextUrl.pathname.startsWith('/dashboard');
  const isLoginRoute = req.nextUrl.pathname === '/login';

  if (isDashboardRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (isLoginRoute && session) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};