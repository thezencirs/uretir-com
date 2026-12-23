import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

describe("Üretir telif, marka ve yasal şeffaflık kalkanı", () => {
  it("telifli Dyson ürün fotoğrafı depodan kaldırılmış olmalıdır", () => {
    expect(fs.existsSync(path.join(ROOT, "public", "images", "deals", "dyson-combi360.jpg"))).toBe(false);
  });

  it("kamuya açık vitrin bileşenlerinde izinsiz ilan platformu (Sahibinden/Emlakjet/Hepsiemlak/Arabam/Letgo) veri kaynağı iddiası bulunmamalıdır", () => {
    const files = [
      "components/marketplace-hub.tsx",
      "components/seo-explainer.tsx",
      "components/live-language-provider.tsx",
      "lib/channel-tools.ts",
      "lib/agents/engine.ts",
      "lib/marketplace/store.ts",
    ];
    for (const rel of files) {
      const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(content, `${rel} içinde izinsiz platform referansı kalmamalı`).not.toMatch(
        /Sahibinden|Emlakjet|Hepsiemlak|Arabam\.com|Letgo/i,
      );
    }
  });

  it("Kullanım Koşulları 5651 Uyar-Kaldır ve 6502 Affiliate şeffaflık maddelerini içerir", () => {
    const terms = fs.readFileSync(path.join(ROOT, "app", "kullanim-kosullari", "page.tsx"), "utf8");
    expect(terms).toContain("uyar-kaldir");
    expect(terms).toContain("5651");
    expect(terms).toContain("24–48 saat");
    expect(terms).toContain("#işbirliği");
  });

  it("Gelişmeler bileşeni üçüncü parti AI marka adı barındırmaz", () => {
    const dev = fs.readFileSync(path.join(ROOT, "components", "developments.tsx"), "utf8");
    expect(dev).not.toMatch(/\b(OpenAI|Gemini|DeepSeek|ChatGPT|Claude)\b/i);
  });
});
