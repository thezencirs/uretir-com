import { createHash } from "node:crypto";
import { XMLParser } from "fast-xml-parser";
import { getPrisma } from "@/lib/puan-ai/db";
import { isSafeExternalHttpUrl } from "@/lib/short-link";

function parseFeedPrice(raw: unknown): number | null {
  if (typeof raw === "number") return Number.isFinite(raw) && raw > 0 ? raw : null;
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/[^\d.,]/g, "").trim();
  if (!cleaned) return null;
  // Both "." and "," present -> determine which is decimal separator by last position
  let normalized = cleaned;
  const lastDot = cleaned.lastIndexOf(".");
  const lastComma = cleaned.lastIndexOf(",");
  if (lastDot !== -1 && lastComma !== -1) {
    normalized =
      lastComma > lastDot
        ? cleaned.replaceAll(".", "").replace(",", ".")
        : cleaned.replaceAll(",", "");
  } else if (lastComma !== -1) {
    const decimals = cleaned.length - lastComma - 1;
    normalized = decimals === 2 || decimals === 1 ? cleaned.replace(",", ".") : cleaned.replaceAll(",", "");
  } else if (lastDot !== -1) {
    const decimals = cleaned.length - lastDot - 1;
    normalized = decimals === 3 ? cleaned.replaceAll(".", "") : cleaned;
  }
  const value = Number(normalized);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export type AffiliateFeedConfig = {
  id: string;
  name: string;
  url: string;
  format?: "xml" | "json";
  trustScore?: number;
};

export type ParsedAffiliateOffer = {
  productKey: string;
  productName: string;
  merchantName: string;
  amount: number;
  oldAmount: number | null;
  currency: string;
  availability: "IN_STOCK" | "OUT_OF_STOCK" | "UNKNOWN";
  sourceUrl: string;
  imageUrl: string | null;
  sourceName: string;
  trustScore: number;
};

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  trimValues: true,
});

function str(v: unknown): string {
  if (typeof v === "string") return v.trim();
  if (typeof v === "number") return String(v);
  if (v && typeof v === "object" && "#text" in v) {
    return str((v as Record<string, unknown>)["#text"]);
  }
  return "";
}

function normalizeName(v: string): string {
  return v
    .toLocaleLowerCase("tr-TR")
    .normalize("NFKD")
    .replace(/[^a-z0-9çğıöşü]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sha(v: string): string {
  return createHash("sha256").update(v).digest("hex");
}

function asArray<T>(val: T | T[] | undefined | null): T[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

function parseOfferNode(
  node: Record<string, unknown>,
  source: AffiliateFeedConfig
): ParsedAffiliateOffer | null {
  const title =
    str(node["g:title"]) ||
    str(node.title) ||
    str(node.name) ||
    str(node.productName) ||
    str(node.product_name);
  if (title.length < 3) return null;

  const link =
    str(node["g:link"]) ||
    str(node.link) ||
    str(node.url) ||
    str(node.productUrl) ||
    str(node.sourceUrl);
  if (!isSafeExternalHttpUrl(link)) return null;

  const salePrice = parseFeedPrice(
    str(node["g:sale_price"]) ||
      str(node.sale_price) ||
      str(node.salePrice) ||
      str(node.discountPrice)
  );
  const regularPrice = parseFeedPrice(
    str(node["g:price"]) ||
      str(node.price) ||
      str(node.currentPrice) ||
      str(node.amount)
  );
  const explicitOldPrice = parseFeedPrice(
    str(node.oldprice) ||
      str(node.old_price) ||
      str(node.oldPrice) ||
      str(node.list_price) ||
      str(node.listPrice)
  );

  const amount = salePrice ?? regularPrice;
  if (!amount || amount <= 0) return null;

  const candidateOld = explicitOldPrice ?? (salePrice && regularPrice && regularPrice > salePrice ? regularPrice : null);
  const oldAmount = candidateOld && candidateOld > amount ? candidateOld : null;

  const rawImg =
    str(node["g:image_link"]) ||
    str(node.image_link) ||
    str(node.imageUrl) ||
    str(node.image_url) ||
    str(node.picture) ||
    str(node.image);
  const imageUrl = isSafeExternalHttpUrl(rawImg) ? rawImg : null;

  const availRaw = (
    str(node["g:availability"]) ||
    str(node.availability) ||
    str(node["@_available"]) ||
    ""
  ).toLowerCase();
  const availability: "IN_STOCK" | "OUT_OF_STOCK" | "UNKNOWN" =
    availRaw === "false" || /out.?of.?stock|soldout/i.test(availRaw)
      ? "OUT_OF_STOCK"
      : availRaw === "true" || /in.?stock/i.test(availRaw)
        ? "IN_STOCK"
        : "UNKNOWN";

  const gtin = (str(node["g:gtin"]) || str(node.gtin) || str(node.barcode)).replace(/\D/g, "");
  const sku = str(node["g:id"]) || str(node["@_id"]) || str(node.id) || str(node.sku);
  const merchantName =
    str(node.merchant) ||
    str(node.merchantName) ||
    str(node.vendor) ||
    source.name;

  const productKey = gtin
    ? `gtin:${gtin}`
    : sku
      ? `aff:${source.id}:${sku.slice(0, 48)}`
      : `name:${sha(normalizeName(title)).slice(0, 32)}`;

  return {
    productKey,
    productName: title.slice(0, 180),
    merchantName: merchantName.slice(0, 80),
    amount,
    oldAmount,
    currency: "TRY",
    availability,
    sourceUrl: link,
    imageUrl,
    sourceName: source.name,
    trustScore: Math.max(70, Math.min(99, source.trustScore ?? 92)),
  };
}

export function parseAffiliateXmlFeed(
  xml: string,
  source: AffiliateFeedConfig,
  maxItems = 120
): ParsedAffiliateOffer[] {
  const parsed = xmlParser.parse(xml) as Record<string, unknown>;
  const rss = parsed.rss as Record<string, unknown> | undefined;
  const channel = rss?.channel as Record<string, unknown> | undefined;
  const feed = parsed.feed as Record<string, unknown> | undefined;
  const yml = parsed.yml_catalog as Record<string, unknown> | undefined;
  const shop = yml?.shop as Record<string, unknown> | undefined;
  const offersWrap = shop?.offers as Record<string, unknown> | undefined;
  const productsWrap = parsed.products as Record<string, unknown> | undefined;

  const rawNodes = [
    ...asArray(channel?.item),
    ...asArray(feed?.entry),
    ...asArray(offersWrap?.offer),
    ...asArray(productsWrap?.product),
  ].filter((n): n is Record<string, unknown> => Boolean(n && typeof n === "object"));

  const out: ParsedAffiliateOffer[] = [];
  for (const node of rawNodes) {
    const offer = parseOfferNode(node, source);
    if (offer && offer.availability !== "OUT_OF_STOCK") {
      out.push(offer);
      if (out.length >= maxItems) break;
    }
  }
  return out;
}

export function parseAffiliateJsonFeed(
  jsonData: unknown,
  source: AffiliateFeedConfig,
  maxItems = 120
): ParsedAffiliateOffer[] {
  const rawList = Array.isArray(jsonData)
    ? jsonData
    : jsonData && typeof jsonData === "object"
      ? asArray(
          (jsonData as Record<string, unknown>).items ??
            (jsonData as Record<string, unknown>).products ??
            (jsonData as Record<string, unknown>).offers
        )
      : [];

  const out: ParsedAffiliateOffer[] = [];
  for (const node of rawList) {
    if (!node || typeof node !== "object") continue;
    const offer = parseOfferNode(node as Record<string, unknown>, source);
    if (offer && offer.availability !== "OUT_OF_STOCK") {
      out.push(offer);
      if (out.length >= maxItems) break;
    }
  }
  return out;
}

export async function collectAffiliateFeeds(maxPerFeed = 40) {
  const rawConfig = process.env.INDIRIMAI_AFFILIATE_FEEDS_JSON?.trim();
  if (!rawConfig) {
    return { configured: 0, stored: 0, feeds: [] as Array<{ id: string; stored: number; skipped: number }> };
  }

  let configs: AffiliateFeedConfig[] = [];
  try {
    const parsed = JSON.parse(rawConfig);
    if (Array.isArray(parsed)) {
      configs = parsed.filter(
        (c): c is AffiliateFeedConfig =>
          Boolean(c && typeof c.id === "string" && typeof c.name === "string" && isSafeExternalHttpUrl(c.url))
      );
    }
  } catch {
    return { configured: 0, stored: 0, feeds: [] };
  }

  const prisma = getPrisma();
  const feedSummaries: Array<{ id: string; stored: number; skipped: number }> = [];
  let totalStored = 0;

  for (const feedCfg of configs) {
    let stored = 0;
    let skipped = 0;
    try {
      const res = await fetch(feedCfg.url, {
        signal: AbortSignal.timeout(20_000),
        headers: { "User-Agent": "Uretir-IndirimAI-Affiliate/1.0 (+https://www.uretir.com/indirim-ai)" },
      });
      if (!res.ok) {
        feedSummaries.push({ id: feedCfg.id, stored: 0, skipped: 1 });
        continue;
      }
      const bodyText = await res.text();
      const offers =
        feedCfg.format === "json" || bodyText.trimStart().startsWith("{") || bodyText.trimStart().startsWith("[")
          ? parseAffiliateJsonFeed(JSON.parse(bodyText), feedCfg, maxPerFeed)
          : parseAffiliateXmlFeed(bodyText, feedCfg, maxPerFeed);

      for (const offer of offers) {
        try {
          const latest = await prisma.priceObservation.findFirst({
            where: { productKey: offer.productKey, sourceUrl: offer.sourceUrl },
            orderBy: { fetchedAt: "desc" },
          });
          if (
            latest &&
            latest.amount.toNumber() === offer.amount &&
            Date.now() - latest.fetchedAt.getTime() < 6 * 3600_000
          ) {
            skipped++;
            continue;
          }
          // Record old price reference once if this is a brand-new discounted offer
          if (!latest && offer.oldAmount && offer.oldAmount > offer.amount) {
            const refDate = new Date(Date.now() - 31 * 86_400_000);
            await prisma.priceObservation.create({
              data: {
                productKey: offer.productKey,
                productName: offer.productName,
                merchantName: offer.merchantName,
                amount: offer.oldAmount,
                currency: offer.currency,
                shippingAmount: null,
                availability: "IN_STOCK",
                sourceUrl: offer.sourceUrl,
                imageUrl: offer.imageUrl,
                sourceName: offer.sourceName,
                sourceKind: "TRUSTED_MARKETPLACE",
                trustScore: offer.trustScore,
                fetchedAt: refDate,
                lastVerifiedAt: refDate,
                fingerprint: sha(JSON.stringify([offer.productKey, offer.oldAmount, "ref", offer.sourceUrl])),
              },
            });
          }

          const now = new Date();
          await prisma.priceObservation.create({
            data: {
              productKey: offer.productKey,
              productName: offer.productName,
              merchantName: offer.merchantName,
              amount: offer.amount,
              currency: offer.currency,
              shippingAmount: null,
              availability: offer.availability,
              sourceUrl: offer.sourceUrl,
              imageUrl: offer.imageUrl,
              sourceName: offer.sourceName,
              sourceKind: "TRUSTED_MARKETPLACE",
              trustScore: offer.trustScore,
              fetchedAt: now,
              lastVerifiedAt: now,
              fingerprint: sha(JSON.stringify([offer.productKey, offer.amount, offer.currency, offer.sourceUrl])),
            },
          });
          stored++;
          totalStored++;
        } catch {
          skipped++;
        }
      }
    } catch {
      skipped++;
    }
    feedSummaries.push({ id: feedCfg.id, stored, skipped });
  }

  return { configured: configs.length, stored: totalStored, feeds: feedSummaries };
}

export async function triggerWhatsAppBotWebhook(): Promise<{ triggered: boolean; status?: number }> {
  const webhookUrl = process.env.WA_BOT_WEBHOOK_URL?.trim();
  if (!webhookUrl || !isSafeExternalHttpUrl(webhookUrl)) {
    return { triggered: false };
  }
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.WA_BOT_WEBHOOK_TOKEN) {
      headers.Authorization = `Bearer ${process.env.WA_BOT_WEBHOOK_TOKEN.trim()}`;
    }
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ source: "indirim-ai-ingest", at: new Date().toISOString() }),
      signal: AbortSignal.timeout(8_000),
    });
    return { triggered: res.ok, status: res.status };
  } catch {
    return { triggered: false };
  }
}
