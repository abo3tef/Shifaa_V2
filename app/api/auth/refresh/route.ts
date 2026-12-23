import axios from "axios";
import { NextResponse } from "next/server";
import { serverApiClient } from "@/lib/api/server-client";
import {
  clearRefreshCookie,
  getRefreshToken,
  setRefreshCookie,
} from "@/lib/auth/refresh-cookie";
import type { AuthResponse } from "@/features/auth/types/auth.types";

export async function POST() {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    const result = NextResponse.json(
      { message: "Unable to refresh the session" },
      { status: 401 },
    );
    clearRefreshCookie(result);
    return result;
  }

  try {
    const response = await serverApiClient.post<AuthResponse>("/auth/refresh", {
      refreshToken,
    });
    const { refreshToken: nextRefreshToken, ...session } = response.data;
    const result = NextResponse.json(session, { status: response.status });
    if (nextRefreshToken) setRefreshCookie(result, nextRefreshToken);
    return result;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const result = NextResponse.json(
        error.response?.data || { message: "Unable to refresh the session" },
        { status: error.response?.status || 500 },
      );
      if (error.response?.status === 401) clearRefreshCookie(result);
      return result;
    }
    return NextResponse.json(
      { message: "Unexpected error occurred on the server" },
      { status: 500 },
    );
  }
}
