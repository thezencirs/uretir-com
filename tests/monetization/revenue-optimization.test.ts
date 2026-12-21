import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { isValidAdSenseSlot, selectHighRpmBridge } from "@/lib/monetization";
import { CALCULATOR_CATALOG, getCalculatorBySlug } from "@/lib/calculators/catalog";
import { applyAffiliateParams } from "@/lib/short-link";

const FORBIDDEN_BRANDS = [/\bchatgpt\b/i, /\bopenai\b/i, /\bclaude\b/i, /\bgemini\b/i, /\bperplexity\b/i, /product\s*hunt/i];

describe("Gelir & RPM Optimizasyonu (AdSense Slot Guard, 2027 Yüksek CPC Hesaplayıcılar & Sponsorluk)", () => {
  it("AdSense slot doğrulayıcısı yer tutucu metinleri reddeder, yalnızca gerçek sayısal birim ID'lerini kabul eder", () => {
    expect(isValidAdSenseSlot(undefined)).toBe(false);
    expect(isValidAdSenseSlot("")).toBe(false);
    expect(isValidAdSenseSlot("emlak-top")).toBe(false);
    expect(isValidAdSenseSlot("home-leaderboard")).toBe(false);
    expect(isValidAdSenseSlot("12345")).toBe(false);
    expect(isValidAdSenseSlot("1234567890")).toBe(true);
    expect(isValidAdSenseSlot(" 9876543210 ")).toBe(true);
    expect(selectHighRpmBridge("emlak-top").href).toBe("/hesapla/dask-ve-konut-sigortasi-tahmini");
    expect(selectHighRpmBridge("dask-ve-konut-sigortasi-tahmini").href).toBe("/hesapla/kredi-taksit-hesaplama");
    expect(selectHighRpmBridge("brutten-nete-maas-hesaplama").href).toBe("/hesapla/kidem-ve-ihbar-tazminati");
    expect(selectHighRpmBridge("mtv-ve-yillik-arac-gideri").href).toBe("/hesapla/elektrikli-arac-sarj-maliyeti");
    expect(selectHighRpmBridge("mevduat-faizi-getirisi").href).toBe("/hesapla/bes-devlet-katkisi-hesaplama");
  });

  it("6 yeni 2027 yüksek CPC finans, sigorta, vergi ve şirket hesaplayıcısı eksiksiz tanımlıdır", () => {
    const peakSlugs = [
      "brutten-nete-maas-hesaplama",
      "bes-devlet-katkisi-hesaplama",
      "mtv-ve-yillik-arac-gideri",
      "dask-ve-konut-sigortasi-tahmini",
      "altin-doviz-reel-getiri",
      "sahis-vs-limited-sirket-maliyeti",
    ] as const;

    expect(CALCULATOR_CATALOG).toHaveLength(18);
    for (const slug of peakSlugs) {
      const calc = getCalculatorBySlug(slug);
      expect(calc, slug).toBeDefined();
      expect(calc!.officialSource.length).toBeGreaterThan(15);
      expect(calc!.disclaimer.length).toBeGreaterThan(30);
      expect(calc!.faqs.length).toBe(3);
    }
  });

  it("Affiliate yönlendirme motoru güvenli HTTPS URL'leri korur ve güvensiz hedefleri engeller", () => {
    expect(applyAffiliateParams("javascript:alert(1)")).toBe("https://www.uretir.com/indirim-ai");
    expect(applyAffiliateParams("http://localhost:3000/test")).toBe("https://www.uretir.com/indirim-ai");
    expect(applyAffiliateParams("https://www.amazon.com.tr/dp/B0EXAMPLE")).toMatch(/^https:\/\/www\.amazon\.com\.tr/);
  });

  it("Sponsorluk, gizlilik politikası ve gelir dosyalarında üçüncü parti yasaklı marka adı bulunmaz", () => {
    const files = [
      "lib/monetization.ts",
      "app/sponsorluk/page.tsx",
      "components/sponsor-brief-form.tsx",
      "components/adsense-unit.tsx",
      "components/google-monetization.tsx",
      "app/gizlilik-politikasi/page.tsx",
    ];
    for (const rel of files) {
      const content = readFileSync(path.resolve(rel), "utf8");
      for (const rx of FORBIDDEN_BRANDS) {
        expect(content, `${rel} matched ${rx}`).not.toMatch(rx);
      }
    }
  });
});
