import { NextResponse } from "next/server";
import { resolveAdsTxtBody } from "@/lib/ads-txt";

export const dynamic = "force-dynamic";

export function GET() {
  return new NextResponse(`${resolveAdsTxtBody()}\n`, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
