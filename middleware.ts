
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get('auth_token')?.value

  const { pathname } = request.nextUrl

  const isAuthPage = pathname === '/login';

  if (isAuthPage) {
    if (authToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return null;
  }
  
  if (!authToken && !isAuthPage && pathname !== '/') {
     const from = pathname;
     return NextResponse.redirect(new URL(`/login?from=${encodeURIComponent(from)}`, request.url))
  }
  
  if (pathname === '/') {
    if (authToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/login', '/dashboard/:path*'],
}
