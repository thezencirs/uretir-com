import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import provinces from "@/lib/haber-ai/provinces.json";
import {
  computeProvinceCounts,
  getRegionForCityCode,
  MAP_REGIONS,
  URETIR_MAP_STARTUPS,
} from "@/lib/uretir-map/startups";

const FORBIDDEN_BRAND_PATTERNS = [
  /product\s*hunt/i,
  /\bchatgpt\b/i,
  /\bopenai\b/i,
  /\bclaude\b/i,
  /\bgemini\b/i,
  /\bperplexity\b/i,
];

describe("Üretir Map — 81 İl Türkiye Girişim Haritası", () => {
  it("en az 40 doğrulanmış girişimi 25+ şehir ve 7 coğrafi bölgeye yayar", () => {
    expect(URETIR_MAP_STARTUPS.length).toBeGreaterThanOrEqual(40);
    const ids = new Set(URETIR_MAP_STARTUPS.map((s) => s.id));
    expect(ids.size).toBe(URETIR_MAP_STARTUPS.length);

    const counts = computeProvinceCounts(URETIR_MAP_STARTUPS);
    expect(Object.keys(counts).length).toBeGreaterThanOrEqual(25);

    const coveredRegions = new Set(URETIR_MAP_STARTUPS.map((s) => getRegionForCityCode(s.cityCode)));
    for (const region of MAP_REGIONS) {
      expect(coveredRegions.has(region), `Missing region ${region}`).toBe(true);
    }
  });

  it("tüm kayıtlar geçerli 01..81 il plaka koduna ve geçerli HTTPS bağlantısına sahiptir", () => {
    const validCodes = new Set(provinces.map((p) => p.code));
    for (const item of URETIR_MAP_STARTUPS) {
      expect(validCodes.has(item.cityCode), `Invalid cityCode ${item.cityCode} on ${item.id}`).toBe(true);
      expect(item.website.startsWith("https://"), `Invalid URL on ${item.id}`).toBe(true);
      expect(item.tagline.length).toBeGreaterThan(10);
      expect(item.baseVotes).toBeGreaterThan(0);
    }
  });

  it("üçüncü parti marka adı yasağını %100 sağlar", () => {
    const files = [
      "lib/uretir-map/startups.ts",
      "components/uretir-map/uretir-map-client.tsx",
      "app/uretir-map/page.tsx",
      "app/hakkimizda/page.tsx",
    ];
    for (const rel of files) {
      const content = readFileSync(path.resolve(rel), "utf8");
      for (const rx of FORBIDDEN_BRAND_PATTERNS) {
        expect(content, `${rel} matched forbidden ${rx}`).not.toMatch(rx);
      }
    }
  });
});
