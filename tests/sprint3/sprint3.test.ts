import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ALL_81_PROVINCES, getProvinceProfileBySlug } from "@/lib/provinces-atlas/data";
import { CALCULATOR_CATALOG, getCalculatorBySlug } from "@/lib/calculators/catalog";

const FORBIDDEN_BRANDS = [/\bchatgpt\b/i, /\bopenai\b/i, /\bclaude\b/i, /\bgemini\b/i, /\bperplexity\b/i, /product\s*hunt/i];

describe("Sprint 3 — 81 İl Atlası, 12 Hesaplama Robotu & Bağlamsal AI Köprüsü", () => {
  it("81 ilin tamamı için benzersiz temiz URL slug ve 3 üretim sektörü sunar", () => {
    expect(ALL_81_PROVINCES).toHaveLength(81);
    const slugs = new Set(ALL_81_PROVINCES.map((p) => p.slug));
    expect(slugs.size).toBe(81);
    expect(getProvinceProfileBySlug("kahramanmaras")?.code).toBe("46");
    expect(getProvinceProfileBySlug("istanbul")?.code).toBe("34");
    for (const p of ALL_81_PROVINCES) {
      expect(p.sectors).toHaveLength(3);
      expect(p.summary.length).toBeGreaterThan(30);
    }
  });

  it("18 yüksek talep hesaplama robotu tam GEO kısa cevap, SSS ve AI görevi içerir", () => {
    expect(CALCULATOR_CATALOG).toHaveLength(18);
    const slugs = new Set(CALCULATOR_CATALOG.map((c) => c.slug));
    expect(slugs.size).toBe(18);
    expect(getCalculatorBySlug("mevduat-faizi-getirisi")?.parentToolHref).toBe("/finans-ai");
    expect(getCalculatorBySlug("tufe-kira-artisi")?.relatedAiProfileHref).toBe("/hukuk-ai");
    expect(getCalculatorBySlug("brutten-nete-maas-hesaplama")?.parentToolHref).toBe("/memur-ai");
    expect(getCalculatorBySlug("bes-devlet-katkisi-hesaplama")?.parentToolHref).toBe("/finans-ai");
    expect(getCalculatorBySlug("dask-ve-konut-sigortasi-tahmini")?.parentToolHref).toBe("/emlak-ai");
    for (const calc of CALCULATOR_CATALOG) {
      expect(calc.shortAnswer.length).toBeGreaterThan(50);
      expect(calc.faqs.length).toBeGreaterThanOrEqual(3);
      expect(calc.aiPromptTemplate.length).toBeGreaterThan(40);
      expect(calc.disclaimer.length).toBeGreaterThan(30);
    }
  });

  it("Sprint 3 dosyalarında sıfır üçüncü parti marka ihlali bulunur", () => {
    const files = [
      "lib/provinces-atlas/data.ts",
      "lib/calculators/catalog.ts",
      "components/calculators/interactive-calculator.tsx",
      "components/ai-bridge/contextual-ai-strip.tsx",
      "app/raporlar/page.tsx",
    ];
    for (const rel of files) {
      const content = readFileSync(path.resolve(rel), "utf8");
      for (const rx of FORBIDDEN_BRANDS) {
        expect(content, `${rel} matched ${rx}`).not.toMatch(rx);
      }
    }
  });
});
