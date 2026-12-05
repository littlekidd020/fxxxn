import { NextResponse } from "next/server";
import { MAINTENANCE_MODE } from "./lib/maintenance";

const ALLOWED_MAINTENANCE_PATHS = new Set([
  "/maintenance",
  "/images/logo.svg",
  "/images/logo-icon.svg",
  "/images/logo.webp",
]);

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (MAINTENANCE_MODE) {
    if (ALLOWED_MAINTENANCE_PATHS.has(pathname) && pathname.startsWith("/images/")) {
      return NextResponse.next();
    }

    if (pathname !== "/maintenance") {
      const maintenanceUrl = request.nextUrl.clone();
      maintenanceUrl.pathname = "/maintenance";
      maintenanceUrl.search = "";
      const response = NextResponse.redirect(maintenanceUrl, 307);
      response.headers.set("Cache-Control", "no-store, must-revalidate");
      return response;
    }

    const response = NextResponse.next();
    response.headers.set("Cache-Control", "no-store, must-revalidate");
    return response;
  }

  if (pathname === "/maintenance") {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = "/";
    homeUrl.search = "";
    return NextResponse.redirect(homeUrl, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Intercept all routes (including pages, APIs, and public media)
     * except Next.js static bundles, image optimizer, and favicon.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
