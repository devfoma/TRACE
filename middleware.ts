import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This is a mock middleware for demonstration purposes.
export function middleware(request: NextRequest) {
  // Check if the user is trying to access a protected route
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // In a real app, you would verify a JWT or session cookie here
    const roleCookie = request.cookies.get('trace_role');

    if (!roleCookie) {
      // Not logged in, redirect to login
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Role-based routing enforcement (Mock)
    const role = roleCookie.value;
    const path = request.nextUrl.pathname;

    // Example: If user is a contractor but tries to access auditor dashboard
    if (path.startsWith('/dashboard/auditor') && role !== 'auditor') {
      return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
    }
    if (path.startsWith('/dashboard/mda') && role !== 'mda') {
      return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
    }
    if (path.startsWith('/dashboard/contractor') && role !== 'contractor') {
      return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
    }
    if (path.startsWith('/dashboard/legislator') && role !== 'legislator') {
      return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
