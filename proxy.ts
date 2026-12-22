import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? "").toLowerCase();
  const url = request.nextUrl;
  const pathname = url.pathname;

  console.log("Host:", host);
  console.log("Next URL:", url);
  console.log("Pathname:", pathname);

  // Rule: Check if admin-wazifa.runasp.net then enter the dashboard
  const isAdminHost = host.includes("admin-wazifa.runasp.net");
  if (isAdminHost && !pathname.includes("/dashboard")) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Rule: Check if wazifa.runasp.net and trying to access /dashboard, then redirect to home
  const isMainDomain = host.includes("wazifa.runasp.net");
  if (isMainDomain && pathname.includes("/dashboard")) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|sw\\.js|favicon\\.ico).*)"],
};