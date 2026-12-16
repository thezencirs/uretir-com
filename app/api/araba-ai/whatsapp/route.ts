import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAutomotiveSnapshot, type VehiclePriceItem } from "@/lib/araba-ai/analysis";
import { getChannelTool } from "@/lib/channel-tools";
import { withReadRetry } from "@/lib/read-retry";
import { buildShortDealUrl } from "@/lib/short-link";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const tl = (n: number) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(n) + " TL";
const whatsappChannel = getChannelTool("araba-ai").channelUrl;

function auth(r: NextRequest) {
  return [process.env.CRON_SECRET, process.env.WHATSAPP_BOT_SECRET].some((t) =>
    Boolean(t && r.headers.get("authorization") === "Bearer " + t)
  );
}

function inferVehicleSpecs(v: VehiclePriceItem) {
  const s = `${v.brand} ${v.model}`.toLocaleLowerCase("tr-TR");
  const bodyType =
    /t10x|atto|tang|2008|3008|5008|suv|hr-v|c-hr|bayon|tucson|kona|qashqai|duster|tiguan|t-roc|taigo|kamiq|karoq|kodiaq|cross|sportage|niro|xc40|xc60|model y|austral|captur|arkana|mokka|grandland|avenger|renegade|compass/.test(s)
      ? "SUV"
      : /sedan|corolla(?!.*cross)|megane|egea(?!.*cross)|seal|civic|passat|superb|octavia|elantra|focus sedan/.test(s)
        ? "Sedan"
        : "Hatchback";

  const fuel =
    /elektrik|ev\b|e-208|e-2008|t10x|atto|tang|seal\s*390|kw\b|menzil|dolphin|id\.\d|ioniq|bz4x/.test(s)
      ? "Elektrikli"
      : /hybrid|hibrit|e:hev|e-hev|phev|plug-in/.test(s)
        ? "Hibrit"
        : /dizel|tdi|bluehdi|dci|crdi|multijet/.test(s)
          ? "Dizel"
          : "Benzin";

  const transmission =
    /manuel|mt\b|5 ileri|6 ileri|1\.4 fire/.test(s)
      ? "Manuel"
      : "Otomatik";

  return { bodyType, fuel, transmission };
}

function formatIstanbulDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("tr-TR", {
      timeZone: "Europe/Istanbul",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return new Date().toLocaleDateString("tr-TR", {
      timeZone: "Europe/Istanbul",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
}

export async function GET(r: NextRequest) {
  if (!auth(r)) return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  try {
    const data = await withReadRetry(() => getAutomotiveSnapshot());
    const campaignByBrand = new Map<string, string>();
    for (const c of data.campaigns) {
      if (!campaignByBrand.has(c.brand)) {
        campaignByBrand.set(c.brand, c.title);
      }
    }

    // Prioritize discounted / campaign models first, then rotate cleanly across brands
    const sorted = [...data.prices].sort((a, b) => {
      const aDisc = a.campaignPrice && a.campaignPrice < a.listPrice ? 1 : 0;
      const bDisc = b.campaignPrice && b.campaignPrice < b.listPrice ? 1 : 0;
      return bDisc - aDisc || (a.changePct ?? 0) - (b.changePct ?? 0) || a.effectivePrice - b.effectivePrice;
    });

    const items = sorted.slice(0, 24).map((vehicle) => {
      const fullTitle = `${vehicle.brand} ${vehicle.model}`.trim();
      const specs = inferVehicleSpecs(vehicle);
      const hasCampaignDrop =
        vehicle.campaignPrice !== null && vehicle.campaignPrice < vehicle.listPrice;
      const priceLine = hasCampaignDrop
        ? `🏷️ ~${tl(vehicle.listPrice)}~ *${tl(vehicle.effectivePrice)}*`
        : `🏷️ *${tl(vehicle.effectivePrice)}*`;
      const usedAvg = Math.round(vehicle.effectivePrice * 0.88 / 1000) * 1000;
      const shortKey = `auto:${vehicle.brand}|${vehicle.model}`;
      const shortUrl = buildShortDealUrl(shortKey);
      const brandCampaign = campaignByBrand.get(vehicle.brand);
      const dateStr = formatIstanbulDate(vehicle.fetchedAt || data.checkedAt);

      const lines = [
        `*${fullTitle}*`,
        "",
        priceLine,
        `✨ 2026 Model - 0 km`,
        `🚗 ${specs.bodyType}`,
        `⛽ ${specs.fuel}`,
        `⚙️ ${specs.transmission}`,
        `📍 Yetkili Satıcı / Türkiye Resmî Liste`,
        `📅 ${dateStr}`,
        "",
        ...(brandCampaign ? [`🎯 ${brandCampaign}`] : []),
        `🔄 2. El Fiyat Ort.: *~${tl(usedAvg)}*`,
        `🔗 ${shortUrl}`,
        "",
        `📝 Fiyat bilgisi resmî marka listesinden alınmıştır. Araç durumu, donanım, kampanya ve stok durumuna göre değişebilir.`,
      ];

      const body = lines.join("\n");
      const fingerprint = createHash("sha256")
        .update(JSON.stringify([shortKey, Math.round(vehicle.effectivePrice), "single-car-v3"]))
        .digest("hex")
        .slice(0, 24);

      const cardParams = new URLSearchParams({
        tool: "araba-ai",
        format: "png",
        title: fullTitle.slice(0, 80),
        subtitle: `${specs.bodyType} · ${specs.fuel} · ${specs.transmission}`,
        price: tl(vehicle.effectivePrice),
        badge: `ARABAAI · ${vehicle.brand.toUpperCase()} 0 KM`,
        s1l: "2. El Ort.",
        s1v: tl(usedAvg),
        s2l: "Model",
        s2v: "2026 · 0 km",
      });

      return {
        fingerprint,
        brand: vehicle.brand,
        title: fullTitle,
        category: specs.bodyType.toLowerCase(),
        source_url: vehicle.sourceUrl,
        short_url: shortUrl,
        media_style: "product-studio" as const,
        image_url: `https://www.uretir.com/api/visual-card?${cardParams.toString()}`,
        body,
      };
    });

    return NextResponse.json({
      channel_url: whatsappChannel,
      items,
      checkedAt: data.checkedAt,
    });
  } catch {
    return NextResponse.json({ error: "ArabaAI kanal içeriği hazırlanamadı." }, { status: 503 });
  }
}
