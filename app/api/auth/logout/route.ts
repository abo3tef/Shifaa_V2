import axios from "axios";
import { NextResponse } from "next/server";
import { serverApiClient } from "@/lib/api/server-client";
import { clearSessionCookies, getRefreshToken } from "@/lib/auth/refresh-cookie";

export async function POST(request: Request) {
  const refreshToken = await getRefreshToken();
  const authorization = request.headers.get("authorization");
  let status = 200;
  let body: unknown = { message: "Signed out" };

  try {
    const response = await serverApiClient.post("/auth/logout", { refreshToken }, {
      headers: authorization ? { Authorization: authorization } : undefined,
    });
    status = response.status;
    body = response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      status = error.response?.status || 500;
      body = error.response?.data || { message: "Unable to sign out" };
    } else {
      status = 500;
      body = { message: "Unexpected error occurred on the server" };
    }
  }

  const result = NextResponse.json(body, { status });
  clearSessionCookies(result);
  return result;
}
