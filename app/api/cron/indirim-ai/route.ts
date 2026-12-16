import { NextRequest, NextResponse } from "next/server";
import { collectTrustedCommercePrices } from "@/lib/indirim-ai/collector";
import { collectAffiliateFeeds, triggerWhatsAppBotWebhook } from "@/lib/indirim-ai/affiliate-feed";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!process.env.CRON_SECRET || token !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const [commerce, affiliate] = await Promise.all([
      collectTrustedCommercePrices(),
      collectAffiliateFeeds(),
    ]);
    const totalStored = (commerce.stored || 0) + (affiliate.stored || 0);
    const webhook =
      totalStored > 0 ? await triggerWhatsAppBotWebhook() : { triggered: false };
    return NextResponse.json({
      ...commerce,
      affiliate,
      totalStored,
      webhook,
    });
  } catch {
    return NextResponse.json({ error: "İndirimAI taraması tamamlanamadı." }, { status: 503 });
  }
}
