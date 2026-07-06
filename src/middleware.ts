import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const adminAuth = request.cookies.get("admin_auth");

  // If trying to access dashboard without auth, redirect to login
  if (request.nextUrl.pathname.startsWith("/admin/dashboard")) {
    if (!adminAuth || adminAuth.value !== "true") {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  // If already authenticated and on login page, redirect to dashboard
  if (request.nextUrl.pathname === "/admin") {
    if (adminAuth && adminAuth.value === "true") {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
