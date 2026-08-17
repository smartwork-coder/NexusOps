import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if the route is a protected workspace route
  if (pathname.startsWith('/workspace/')) {
    // Check for our auth token in cookies
    const token = request.cookies.get('nexus_token')?.value;
    
    if (!token) {
      // Missing token, immediately redirect to login to prevent rendering/caching
      const url = new URL('/login', request.url);
      url.searchParams.set('redirect', pathname);
      return NextResponse.redirect(url);
    }
    
    // Extract orgSlug (e.g., /workspace/acme-corp/dashboard -> acme-corp)
    const segments = pathname.split('/');
    if (segments.length >= 3) {
      const orgSlug = segments[2];
      
      // Pass the extracted orgSlug downstream in headers
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-tenant-slug', orgSlug);

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
