import { NextRequest, NextResponse } from "next/server";
import { getSocialChannelBySlug } from "@/lib/social-channels";
import { runChannelResearchAgent } from "@/lib/social-channels/agent-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: { channelSlug?: string; query?: string; acceptedDisclaimer?: boolean } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek gövdesi." }, { status: 400 });
  }

  const slug = String(body.channelSlug || "").trim();
  const query = String(body.query || "").trim();
  const acceptedDisclaimer = Boolean(body.acceptedDisclaimer);

  const channel = getSocialChannelBySlug(slug);
  if (!channel) {
    return NextResponse.json({ error: "İstenen AI kanalı bulunamadı." }, { status: 404 });
  }

  if (!acceptedDisclaimer) {
    return NextResponse.json(
      {
        error:
          "Araştırma ajanını kullanmadan önce yasal bilgilendirme sınırını (yetkili uzman/kurum tavsiyesi yerine geçmediğini) onaylamanız gerekir.",
      },
      { status: 400 }
    );
  }

  if (query.length < 4) {
    return NextResponse.json(
      { error: "Lütfen sorunuzu veya yaşadığınız durumu en az birkaç kelimeyle yazın." },
      { status: 400 }
    );
  }

  const result = runChannelResearchAgent(channel, query);
  return NextResponse.json(result, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
