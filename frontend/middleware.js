import { NextResponse } from 'next/server';
import { decodeJwt } from 'jose';

/**
 * Auth middleware (Edge runtime).
 *
 * Notes:
 * - Session-based auth is enforced client-side via sessionStorage, which Edge middleware cannot read.
 * - Keeping middleware as a pass-through avoids incorrect redirects that would break valid sessions.
 */
export function middleware(request) {
  return NextResponse.next();
}

// Apply to all routes except Next internals/static assets.
export const config = {
  matcher: [
    /*
     * Skip:
     * - /api (API routes)
     * - /_next/static (static files)
     * - /_next/image (image optimizer)
     * - /favicon.ico
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
  ],
};

