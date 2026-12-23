import { proxyBackend } from "@/lib/api/proxy";

export async function PATCH(request: Request) {
  return proxyBackend({ method: "PATCH", path: "/notifications/read-all", request });
}
