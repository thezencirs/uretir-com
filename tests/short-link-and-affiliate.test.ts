import { describe, expect, it } from "vitest";
import { applyAffiliateParams, buildShortDealUrl, isSafeExternalHttpUrl, makeShortCode } from "@/lib/short-link";
import { parseAffiliateXmlFeed } from "@/lib/indirim-ai/affiliate-feed";
import { inferProductCategory, splitDealTitleAndNote, type PriceLowItem } from "@/lib/indirim-ai/analysis";

describe("Branded short-link & affiliate XML pipeline", () => {
  it("generates deterministic 7-char base36 short codes and safe external URLs", () => {
    const code1 = makeShortCode("telegram:dyson-360-combi-hepa-karbon-filtre-2al1ode");
    const code2 = makeShortCode("telegram:dyson-360-combi-hepa-karbon-filtre-2al1ode");
    expect(code1).toBe(code2);
    expect(code1).toMatch(/^[a-z0-9]{7}$/);
    expect(buildShortDealUrl("test-key")).toMatch(/^https:\/\/www\.uretir\.com\/go\/[a-z0-9]{7}$/);
    expect(isSafeExternalHttpUrl("https://www.n11.com/urun/test-123")).toBe(true);
    expect(isSafeExternalHttpUrl("http://localhost:3000/secret")).toBe(false);
    expect(applyAffiliateParams("javascript:alert(1)")).toBe("https://www.uretir.com/indirim-ai");
  });

  it("parses Google Merchant & Admitad XML product feeds with old/sale prices and real images", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
      <channel>
        <item>
          <g:id>SKU-9001</g:id>
          <g:title>Tefal Köpüklüm Türk Kahve Makinesi Siyah</g:title>
          <g:link>https://www.n11.com/urun/tefal-kopuklum-123</g:link>
          <g:image_link>https://cdn.example.com/tefal-kopuklum.jpg</g:image_link>
          <g:price>2.499,00 TRY</g:price>
          <g:sale_price>1.999,00 TRY</g:sale_price>
          <g:availability>in_stock</g:availability>
        </item>
      </channel>
    </rss>`;
    const offers = parseAffiliateXmlFeed(xml, {
      id: "n11-aff",
      name: "n11",
      url: "https://feed.example.com/n11.xml",
    });
    expect(offers).toHaveLength(1);
    expect(offers[0].amount).toBe(1999);
    expect(offers[0].oldAmount).toBe(2499);
    expect(offers[0].imageUrl).toBe("https://cdn.example.com/tefal-kopuklum.jpg");
    expect(offers[0].availability).toBe("IN_STOCK");
  });

  it("infers Turkish categories and splits parenthetical coupon notes cleanly", () => {
    expect(inferProductCategory("Tefal Köpüklüm Türk Kahve Makinesi", "n11")).toBe("Küçük Ev Aletleri");
    expect(inferProductCategory("Karaca Home Pamuk Çift Kişilik Pike Takımı", "n11")).toBe("Ev, Ofis, Yaşam");
    const sample: PriceLowItem = {
      productKey: "k1",
      productName: "Dyson 360 Filtre (COMBI360 Kuponuyla 2 Al 1 Öde)",
      merchantName: "Dyson Türkiye",
      sourceUrl: "https://www.dyson.com.tr",
      imageUrl: null,
      currentPrice: 1950,
      currency: "TRY",
      windowDays: 360,
      windowLow: 1950,
      windowHigh: 3899,
      median: 3899,
      dropFromHighPct: 50,
      observedDays: 60,
      coverageDays: 360,
      fetchedAt: "2026-12-16T00:00:00.000Z",
    };
    const { cleanTitle, couponNote } = splitDealTitleAndNote(sample, "360 gün dibi");
    expect(cleanTitle).toBe("Dyson 360 Filtre");
    expect(couponNote).toContain("COMBI360");
  });
});
