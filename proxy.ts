import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canAccess, isRole, roleHomes } from "@/lib/access";

/**
 * Optimistic route protection for the dashboard.
 *
 * Next.js 16 renamed Middleware to Proxy; the behaviour is the same. This is
 * a demo-grade cookie check, not real authorisation — a production build would
 * verify a signed session here and re-check on the server for every read.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const role = request.cookies.get("trace_role")?.value;

  if (!isRole(role)) {
    const login = new URL("/login", request.url);
    // Send the user back where they were headed once they authenticate.
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if (!canAccess(pathname, role)) {
    const home = new URL(roleHomes[role], request.url);
    home.searchParams.set("denied", pathname);
    return NextResponse.redirect(home);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
