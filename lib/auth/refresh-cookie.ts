import "server-only";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME, ROLE_COOKIE_NAME } from "./cookie-names";

// Swagger (POST /api/v1/auth/login): rotating refresh token is valid for 7 days.
const SESSION_COOKIE_MAX_AGE = 7 * 24 * 60 * 60;

const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: process.env.NODE_ENV === "production",
} as const;

export function setSessionCookies(
  response: NextResponse,
  refreshToken: string,
  role: string,
) {
  const options = { ...sessionCookieOptions, maxAge: SESSION_COOKIE_MAX_AGE };
  response.cookies.set({
    name: REFRESH_COOKIE_NAME,
    value: refreshToken,
    ...options,
  });
  response.cookies.set({ name: ROLE_COOKIE_NAME, value: role, ...options });
}

export function clearSessionCookies(response: NextResponse) {
  const options = { ...sessionCookieOptions, maxAge: 0 };
  response.cookies.set({ name: REFRESH_COOKIE_NAME, value: "", ...options });
  response.cookies.set({ name: ROLE_COOKIE_NAME, value: "", ...options });
}

export async function getRefreshToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_COOKIE_NAME)?.value;
}
