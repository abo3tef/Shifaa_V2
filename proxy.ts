import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { REFRESH_COOKIE_NAME, ROLE_COOKIE_NAME } from "./lib/auth/cookie-names";

const intlMiddleware = createMiddleware(routing);

const dashboardRoleByPath: Record<string, "PATIENT" | "DOCTOR"> = {
  "/patient/dashboard": "PATIENT",
  "/doctor/dashboard": "DOCTOR",
};

export default function proxy(request: NextRequest) {
  const intlResponse = intlMiddleware(request);

  // Let next-intl locale redirects through unchanged.
  if (
    intlResponse.status >= 300 &&
    intlResponse.status < 400 &&
    intlResponse.headers.has("location")
  ) {
    return intlResponse;
  }

  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const first = segments[0];
  const locale =
    first && (routing.locales as readonly string[]).includes(first)
      ? first
      : routing.defaultLocale;
  const rest = first === locale ? segments.slice(1) : segments;
  const pathWithoutLocale = `/${rest.join("/")}`.replace(/\/$/, "");
  const requiredRole = dashboardRoleByPath[pathWithoutLocale];

  if (requiredRole) {
    if (!request.cookies.has(REFRESH_COOKIE_NAME)) {
      return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
    }

    const role = request.cookies.get(ROLE_COOKIE_NAME)?.value;
    if (role && role !== requiredRole) {
      const target =
        role === "PATIENT" || role === "DOCTOR"
          ? `/${role.toLowerCase()}/dashboard`
          : "/login";
      return NextResponse.redirect(new URL(`/${locale}${target}`, request.url));
    }
  }

  return intlResponse;
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
