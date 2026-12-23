import "server-only";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";

export const REFRESH_COOKIE_NAME = "shifaa_refresh_token";
// Swagger (POST /api/v1/auth/login): rotating refresh token is valid for 7 days.
export const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60;

const baseCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: process.env.NODE_ENV === "production",
} as const;

export function setRefreshCookie(response: NextResponse, token: string) {
  response.cookies.set({
    name: REFRESH_COOKIE_NAME,
    value: token,
    ...baseCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
}

export function clearRefreshCookie(response: NextResponse) {
  response.cookies.set({
    name: REFRESH_COOKIE_NAME,
    value: "",
    ...baseCookieOptions,
    maxAge: 0,
  });
}

export async function getRefreshToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_COOKIE_NAME)?.value;
}
