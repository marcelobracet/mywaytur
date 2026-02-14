import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["pt-BR", "en"] as const;
const DEFAULT_LOCALE = "pt-BR";

type Locale = (typeof LOCALES)[number];

function getLocaleFromPathname(pathname: string): Locale | null {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (!segment) return null;
  return (LOCALES as readonly string[]).includes(segment)
    ? (segment as Locale)
    : null;
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Ignore Next.js internals and common static assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.endsWith(".png") ||
    pathname.endsWith(".jpg") ||
    pathname.endsWith(".jpeg") ||
    pathname.endsWith(".svg") ||
    pathname.endsWith(".ico")
  ) {
    return NextResponse.next();
  }

  const localeFromPath = getLocaleFromPathname(pathname);

  // Redirect / -> /pt-BR
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}`;
    return NextResponse.redirect(url);
  }

  // If path doesn't start with a locale, prefix it
  if (!localeFromPath) {
    const url = req.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
    url.search = search;
    return NextResponse.redirect(url);
  }

  // Persist locale in a cookie (lets root layout set <html lang>)
  const res = NextResponse.next();
  res.cookies.set("NEXT_LOCALE", localeFromPath, {
    path: "/",
    sameSite: "lax",
    httpOnly: false,
  });
  return res;
}

export const config = {
  matcher: ["/((?!_next).*)"],
};
