import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? "").toLowerCase();
  const url = request.nextUrl;
  const pathname = url.pathname;

  console.log("Host:", host);
  console.log("Next URL:", url);
  console.log("Pathname:", pathname);

  const isAdminHost = host.startsWith("admin.");
  if (isAdminHost) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|sw\\.js|favicon\\.ico).*)"],
};