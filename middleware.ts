import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get('admin_session')?.value;

  // Si on essaie d'accéder à l'admin mais qu'on n'est pas connecté
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (session !== 'authenticated') {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Si on est déjà connecté et qu'on essaie d'accéder au login, on renvoie vers le dashboard
  if (pathname === '/admin/login' && session === 'authenticated') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};