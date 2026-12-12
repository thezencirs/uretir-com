import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { hasSameOrigin, isAdminRequest, verifyAdminPassword } from "@/lib/puan-ai/admin-auth";
import { getTrafficSummary, recordTrafficHit } from "@/lib/traffic-store";

function hasValidBearer(request: NextRequest): boolean {
  const auth = request.headers.get("authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return false;
  const token = auth.slice(7).trim();
  if (!token) return false;
  if (verifyAdminPassword(token)) return true;
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(cronSecret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request) && !hasValidBearer(request)) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const summary = await getTrafficSummary();
    return NextResponse.json(summary, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Trafik verisi okunamadı." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Geçersiz kaynak." }, { status: 403 });
  }
  const body = (await request.json().catch(() => null)) as { path?: unknown; referrer?: unknown } | null;
  if (!body) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const forwarded = request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "0.0.0.0";
  const ip = forwarded.split(",")[0]?.trim() || "0.0.0.0";
  const userAgent = request.headers.get("user-agent") ?? "";
  try {
    const recorded = await recordTrafficHit({
      path: body.path,
      referrer: body.referrer,
      ip,
      userAgent,
    });
    return NextResponse.json({ ok: true, recorded });
  } catch {
    return NextResponse.json({ ok: false, recorded: false }, { status: 202 });
  }
}
