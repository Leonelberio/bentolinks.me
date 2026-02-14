import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SITE_ACCESS_COOKIE = "site_access";
const LANDING_PATH = "/";
const GATE_PATH = "/gate";

async function getExpectedCookieValue(): Promise<string> {
  const password = process.env.SITE_ACCESS_PASSWORD ?? "031997";
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow landing and gate pages
  if (pathname === LANDING_PATH || pathname === GATE_PATH) {
    return NextResponse.next();
  }

  // Allow _next (static), favicon, etc.
  if (pathname.startsWith("/_next") || pathname.startsWith("/favicon")) {
    return NextResponse.next();
  }

  // Allow API waitlist (used by landing) and API access (gate submit)
  if (pathname === "/api/waitlist" || pathname === "/api/access") {
    return NextResponse.next();
  }

  // Protect all other routes (including API auth, cards, profile, etc.)
  const cookieValue = request.cookies.get(SITE_ACCESS_COOKIE)?.value;
  const expected = await getExpectedCookieValue();

  if (cookieValue === expected) {
    return NextResponse.next();
  }

  const next = encodeURIComponent(pathname + request.nextUrl.search);
  const url = new URL(GATE_PATH, request.url);
  url.searchParams.set("next", next);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
