import { NextRequest, NextResponse } from "next/server";
import { getPriceLowReport } from "@/lib/indirim-ai/analysis";
import { getAutomotiveSnapshot } from "@/lib/araba-ai/analysis";
import { applyAffiliateParams, makeShortCode } from "@/lib/short-link";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function redirectTo(destination: string) {
  return NextResponse.redirect(destination, {
    status: 307,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const clean = String(code || "").trim().toLowerCase();
  if (!/^[a-z0-9-]{4,32}$/.test(clean)) {
    return redirectTo("https://www.uretir.com/indirim-ai");
  }

  try {
    const report = await getPriceLowReport();
    const allDeals = [
      ...(report.lows["360"] ?? []),
      ...(report.lows["90"] ?? []),
      ...(report.lows["30"] ?? []),
      ...report.provisional,
    ];
    for (const deal of allDeals) {
      if (makeShortCode(deal.productKey) === clean) {
        return redirectTo(applyAffiliateParams(deal.sourceUrl));
      }
    }
  } catch {
    // Continue to automotive lookup
  }

  try {
    const auto = await getAutomotiveSnapshot();
    for (const vehicle of auto.prices) {
      const key = `auto:${vehicle.brand}|${vehicle.model}`;
      if (makeShortCode(key) === clean) {
        return redirectTo(applyAffiliateParams(vehicle.sourceUrl));
      }
    }
    for (const campaign of auto.campaigns) {
      const key = `auto-camp:${campaign.brand}|${campaign.title}`;
      if (makeShortCode(key) === clean) {
        return redirectTo(applyAffiliateParams(campaign.sourceUrl));
      }
    }
  } catch {
    // Fall back safely
  }

  return redirectTo("https://www.uretir.com/indirim-ai");
}
