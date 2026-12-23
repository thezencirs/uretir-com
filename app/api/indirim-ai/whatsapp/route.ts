import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getPriceLowReport,
  inferProductCategory,
  rankAllPriceDeals,
  splitDealTitleAndNote,
  type CatalogPriceDeal,
} from "@/lib/indirim-ai/analysis";
import { getChannelTool } from "@/lib/channel-tools";
import { withReadRetry } from "@/lib/read-retry";
import { buildShortDealUrl } from "@/lib/short-link";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const tl = (n: number) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(n) + " TL";
const whatsappChannel = getChannelTool("indirim-ai").channelUrl;

function buildSingleDealCard(entry: CatalogPriceDeal) {
  const item = entry.item;
  const { cleanTitle, couponNote } = splitDealTitleAndNote(item, entry.label);
  const category = inferProductCategory(item.productName, item.merchantName);
  const shortUrl = buildShortDealUrl(item.productKey);
  const hasRealDrop = item.windowHigh > item.currentPrice * 1.03;
  const dropPct = Math.round(item.dropFromHighPct);
  const priceLine = hasRealDrop
    ? `🏷️ ~${tl(item.windowHigh)}~ *${tl(item.currentPrice)}*${dropPct >= 5 ? ` _(-%${dropPct})_` : ""}`
    : `🏷️ *${tl(item.currentPrice)}*`;

  const body = [
    `*${cleanTitle}*`,
    "",
    priceLine,
    `💬 ${couponNote}`,
    `📁 ${category}`,
    `🛍️ ${item.merchantName}`,
    `🔗 ${shortUrl}`,
  ].join("\n");

  const fingerprint = createHash("sha256")
    .update(JSON.stringify([item.productKey, Math.round(item.currentPrice), "single-card-v3"]))
    .digest("hex")
    .slice(0, 24);

  const realPhoto =
    item.imageUrl && !item.imageUrl.includes("/api/visual-card")
      ? item.imageUrl
      : null;

  const fallbackCardParams = new URLSearchParams({
    tool: "indirim-ai",
    format: "png",
    title: cleanTitle.slice(0, 80),
    subtitle: `${item.merchantName} · ${couponNote.slice(0, 64)}`,
    price: tl(item.currentPrice),
    badge: `İNDİRİMAI · ${dropPct >= 5 ? `-%${dropPct} DİP FİYAT` : "GÜNCEL FIRSAT"}`,
    s1l: "Kategori",
    s1v: category,
    s2l: "Mağaza",
    s2v: item.merchantName.slice(0, 24),
  });

  return {
    rank: entry.rank,
    fingerprint,
    productKey: item.productKey,
    title: cleanTitle,
    price: item.currentPrice,
    old_price: hasRealDrop ? item.windowHigh : null,
    drop_pct: dropPct,
    coupon_note: couponNote,
    category,
    merchant: item.merchantName,
    source_url: item.sourceUrl,
    short_url: shortUrl,
    real_image_url: realPhoto,
    image_url: realPhoto || `https://www.uretir.com/api/visual-card?${fallbackCardParams.toString()}`,
    media_style: "product-studio" as const,
    label: entry.label,
    qualified: entry.qualified,
    body,
  };
}

export async function GET() {
  try {
    const report = await withReadRetry(() => getPriceLowReport());
    const deals = rankAllPriceDeals(report, 12).filter(
      (entry) => !entry.item.productKey.startsWith("seed:"),
    );
    if (!deals.length) {
      return NextResponse.json({
        channel_url: whatsappChannel,
        body: null,
        items: [],
        status: "price_history_accumulating",
        coverage: { products: report.productCount, observations: report.observationCount },
      });
    }

    const items = deals.map(buildSingleDealCard);
    const lead = items[0];

    return NextResponse.json({
      channel_url: whatsappChannel,
      fingerprint: lead.fingerprint,
      body: lead.body,
      image_url: lead.image_url,
      real_image_url: lead.real_image_url,
      media_style: "product-studio",
      short_url: lead.short_url,
      source_url: lead.source_url,
      items,
      ranked: items.slice(0, 3).map((x) => ({
        rank: x.rank,
        productKey: x.productKey,
        title: x.title,
        price: x.price,
        merchant: x.merchant,
        image_url: x.image_url,
        source_url: x.source_url,
        short_url: x.short_url,
        label: x.label,
        qualified: x.qualified,
      })),
      status: deals.slice(0, 3).every((x) => x.qualified)
        ? "ranked_price_lows"
        : "ranked_tracking",
      checkedAt: report.checkedAt,
      coverage: { products: report.productCount, observations: report.observationCount },
    });
  } catch (error) {
    console.error("IndirimAI WhatsApp feed unavailable", error);
    return NextResponse.json(
      {
        channel_url: whatsappChannel,
        body: null,
        image_url: null,
        items: [],
        ranked: [],
        status: "temporarily_unavailable",
        checkedAt: new Date().toISOString(),
        coverage: { products: 0, observations: 0 },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
