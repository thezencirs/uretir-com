import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/puan-ai/db";
import { triggerWhatsAppBotWebhook } from "@/lib/indirim-ai/affiliate-feed";
import { buildShortDealUrl, isSafeExternalHttpUrl } from "@/lib/short-link";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const dealInputSchema = z.object({
  productName: z.string().trim().min(3).max(180),
  merchantName: z.string().trim().min(2).max(80),
  currentPrice: z.number().positive(),
  oldPrice: z.number().positive().optional(),
  sourceUrl: z.string().trim().refine(isSafeExternalHttpUrl, "Geçerli HTTPS ürün linki gerekir."),
  imageUrl: z.string().trim().refine(isSafeExternalHttpUrl, "Geçerli HTTPS görsel linki gerekir.").optional(),
  couponNote: z.string().trim().max(140).optional(),
  category: z.string().trim().max(60).optional(),
});

const ingestBodySchema = z.object({
  deals: z.array(dealInputSchema).min(1).max(25),
  triggerWhatsApp: z.boolean().optional(),
});

function isAuthorized(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  return [process.env.CRON_SECRET, process.env.WHATSAPP_BOT_SECRET].some(
    (secret) => Boolean(secret && token === secret)
  );
}

function sha(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function normalizeName(v: string) {
  return v
    .toLocaleLowerCase("tr-TR")
    .normalize("NFKD")
    .replace(/[^a-z0-9çğıöşü]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  let parsedBody: z.infer<typeof ingestBodySchema>;
  try {
    parsedBody = ingestBodySchema.parse(await req.json());
  } catch (err) {
    return NextResponse.json(
      { error: "Geçersiz indirim yükü.", details: err instanceof Error ? err.message : String(err) },
      { status: 400 }
    );
  }

  const prisma = getPrisma();
  const saved: Array<{ productKey: string; shortUrl: string; currentPrice: number }> = [];

  for (const deal of parsedBody.deals) {
    const fullName = deal.couponNote
      ? `${deal.productName} (${deal.couponNote})`
      : deal.productName;
    const productKey = `live:${sha(normalizeName(`${deal.merchantName} ${deal.productName}`)).slice(0, 24)}`;

    const existing = await prisma.priceObservation.findFirst({
      where: { productKey },
      orderBy: { fetchedAt: "desc" },
    });

    if (!existing && deal.oldPrice && deal.oldPrice > deal.currentPrice) {
      const refDate = new Date(Date.now() - 32 * 86_400_000);
      await prisma.priceObservation.create({
        data: {
          productKey,
          productName: fullName.slice(0, 180),
          merchantName: deal.merchantName,
          amount: deal.oldPrice,
          currency: "TRY",
          shippingAmount: null,
          availability: "IN_STOCK",
          sourceUrl: deal.sourceUrl,
          imageUrl: deal.imageUrl ?? null,
          sourceName: deal.category ? `${deal.merchantName} · ${deal.category}` : deal.merchantName,
          sourceKind: "TRUSTED_MARKETPLACE",
          trustScore: 95,
          fetchedAt: refDate,
          lastVerifiedAt: refDate,
          fingerprint: sha(JSON.stringify([productKey, deal.oldPrice, "ref"])),
        },
      });
    }

    const now = new Date();
    await prisma.priceObservation.create({
      data: {
        productKey,
        productName: fullName.slice(0, 180),
        merchantName: deal.merchantName,
        amount: deal.currentPrice,
        currency: "TRY",
        shippingAmount: null,
        availability: "IN_STOCK",
        sourceUrl: deal.sourceUrl,
        imageUrl: deal.imageUrl ?? null,
        sourceName: deal.category ? `${deal.merchantName} · ${deal.category}` : deal.merchantName,
        sourceKind: "TRUSTED_MARKETPLACE",
        trustScore: 95,
        fetchedAt: now,
        lastVerifiedAt: now,
        fingerprint: sha(JSON.stringify([productKey, deal.currentPrice, now.toISOString().slice(0, 13)])),
      },
    });

    saved.push({
      productKey,
      shortUrl: buildShortDealUrl(productKey),
      currentPrice: deal.currentPrice,
    });
  }

  const webhook = parsedBody.triggerWhatsApp
    ? await triggerWhatsAppBotWebhook()
    : { triggered: false };

  return NextResponse.json({
    ok: true,
    stored: saved.length,
    deals: saved,
    webhook,
  });
}
