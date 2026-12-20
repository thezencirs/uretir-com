import { NextResponse, type NextRequest } from "next/server";
import { getDesktopAppBySlug, getDesktopManifest } from "@/lib/masaustu-store";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: NextRequest) {
  const manifest = getDesktopManifest();
  const requestedSlug = request.nextUrl.searchParams.get("app");

  if (requestedSlug) {
    const app = getDesktopAppBySlug(requestedSlug);
    if (!app) {
      return NextResponse.json(
        {
          error: "Uygulama manifestte bulunamadı.",
          slug: requestedSlug,
          available: manifest.apps.map((a) => a.slug),
        },
        { status: 404, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      {
        updatedAt: manifest.updatedAt,
        releaseTag: manifest.releaseTag,
        runtimeUrl: manifest.runtimeUrl,
        app,
      },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  return NextResponse.json(manifest, { status: 200, headers: CORS_HEADERS });
}
