import { NextResponse, type NextRequest } from "next/server";
import { hasSameOrigin, isAdminRequest } from "@/lib/puan-ai/admin-auth";
import {
  createDesktopBugReport,
  desktopBugReportInputSchema,
  desktopBugReportPatchSchema,
  listDesktopBugReports,
  updateDesktopBugReport,
} from "@/lib/masaustu-store";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 12;
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

const PUBLIC_CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};

function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) return false;
  entry.count += 1;
  return true;
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: PUBLIC_CORS });
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Çok fazla bildirim gönderildi. Lütfen bir dakika bekleyin." },
      { status: 429, headers: PUBLIC_CORS }
    );
  }

  const rawBody = await request.json().catch(() => null);
  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { error: "Geçersiz bildirim gövdesi." },
      { status: 400, headers: PUBLIC_CORS }
    );
  }

  const parsed = desktopBugReportInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Bildirim alanlarını kontrol edin." },
      { status: 400, headers: PUBLIC_CORS }
    );
  }

  // Honeypot bot protection (returns 200 silently without saving)
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, ticketId: "URT-RECEIVED" }, { status: 200, headers: PUBLIC_CORS });
  }

  try {
    const { record } = await createDesktopBugReport(parsed.data);
    return NextResponse.json(
      {
        ok: true,
        ticketId: record.ticketId,
        id: record.id,
        createdAt: record.createdAt,
      },
      { status: 201, headers: PUBLIC_CORS }
    );
  } catch {
    return NextResponse.json(
      { error: "Bildirim kaydedilemedi. Lütfen kısa süre sonra tekrar deneyin." },
      { status: 503, headers: PUBLIC_CORS }
    );
  }
}

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const reports = await listDesktopBugReports(150);
    return NextResponse.json({ data: reports });
  } catch {
    return NextResponse.json({ error: "Hata bildirimleri okunamadı." }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Geçersiz kaynak." }, { status: 403 });
  }
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  const parsed = desktopBugReportPatchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz durum güncellemesi." }, { status: 400 });
  }
  const updated = await updateDesktopBugReport(parsed.data);
  if (!updated) {
    return NextResponse.json({ error: "Bildirim bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ data: updated });
}
