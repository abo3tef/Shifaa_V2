import axios from "axios";
import { NextResponse } from "next/server";
import { serverApiClient } from "@/lib/api/server-client";
import {
  clearSessionCookies,
  getRefreshToken,
  setSessionCookies,
} from "@/lib/auth/refresh-cookie";
import type { AuthResponse } from "@/features/auth/types/auth.types";

export async function POST() {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    return NextResponse.json(
      { message: "Unable to refresh the session" },
      { status: 401 },
    );
  }

  try {
    const response = await serverApiClient.post<AuthResponse>("/auth/refresh", {
      refreshToken,
    });
    const { refreshToken: nextRefreshToken, ...session } = response.data;
    const result = NextResponse.json(session, { status: response.status });
    if (nextRefreshToken && session.user?.role) {
      setSessionCookies(result, nextRefreshToken, session.user.role);
    }
    return result;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const result = NextResponse.json(
        error.response?.data || { message: "Unable to refresh the session" },
        { status: error.response?.status || 500 },
      );
      if (error.response?.status === 401) clearSessionCookies(result);
      return result;
    }
    return NextResponse.json(
      { message: "Unexpected error occurred on the server" },
      { status: 500 },
    );
  }
}
