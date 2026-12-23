import { NextResponse } from "next/server";
import { proxyBackend } from "@/lib/api/proxy";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ message: "Invalid appointment id" }, { status: 400 });
  }

  let body: unknown = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  return proxyBackend({
    method: "PATCH",
    path: `/appointments/${id}/cancel`,
    request,
    body,
  });
}
