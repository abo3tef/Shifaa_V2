import { proxyBackend } from "@/lib/api/proxy";

export async function GET(request: Request) {
  return proxyBackend({ method: "GET", path: "/notifications/unread-count", request });
}
