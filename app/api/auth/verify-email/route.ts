import { NextResponse } from "next/server";
import { serverApiClient } from "@/lib/api/server-client";
import { setSessionCookies } from "@/lib/auth/refresh-cookie";
import type { AuthResponse } from "@/features/auth/types/auth.types";
import axios from "axios";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await serverApiClient.post<AuthResponse>(
      "/auth/verify-email",
      body,
    );

    const { refreshToken, ...session } = response.data;
    const result = NextResponse.json(session, { status: response.status });
    if (refreshToken && session.user?.role) {
      setSessionCookies(result, refreshToken, session.user.role);
    }
    return result;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data || { message: "Failed to verify email" },
        { status: error.response?.status || 500 },
      );
    }
    return NextResponse.json(
      { message: "Unexpected error occurred on the server" },
      { status: 500 },
    );
  }
}
