import "server-only";
import axios from "axios";
import { NextResponse } from "next/server";
import { serverApiClient } from "./server-client";

type ProxyOptions = {
  method: "GET" | "PATCH" | "POST";
  /** Backend path relative to AUTH_API_BASE_URL, without the query string. */
  path: string;
  request: Request;
  body?: unknown;
};

export async function proxyBackend({
  method,
  path,
  request,
  body,
}: ProxyOptions) {
  const authorization = request.headers.get("authorization");
  const query = new URL(request.url).search;

  try {
    const response = await serverApiClient.request({
      method,
      url: `${path}${query}`,
      ...(authorization ? { headers: { Authorization: authorization } } : {}),
      ...(body !== undefined ? { data: body } : {}),
    });
    return NextResponse.json(response.data, { status: response.status });
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data ?? null, {
        status: error.response.status,
      });
    }
    return NextResponse.json(
      { message: "Backend is unavailable" },
      { status: 502 },
    );
  }
}
