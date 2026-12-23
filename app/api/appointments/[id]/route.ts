import { NextResponse } from "next/server";
import { proxyBackend } from "@/lib/api/proxy";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ message: "Invalid appointment id" }, { status: 400 });
  }
  return proxyBackend({ method: "GET", path: `/appointments/${id}`, request });
}
