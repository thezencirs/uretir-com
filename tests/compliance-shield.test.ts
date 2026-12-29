import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

describe("Üretir sıfır-risk telif, marka ve yasal şeffaflık kalkanı", () => {
  it("telifli Dyson ürün fotoğrafı depodan kaldırılmış olmalıdır", () => {
    expect(fs.existsSync(path.join(ROOT, "public", "images", "deals", "dyson-combi360.jpg"))).toBe(false);
  });

  it("kod tabanında izinsiz ilan platformu (Sahibinden/Emlakjet/Hepsiemlak/Arabam/Letgo/Zingat) kaynak veya vitrin referansı bulunmamalıdır", () => {
    const files = [
      "components/marketplace-hub.tsx",
      "components/seo-explainer.tsx",
      "components/live-language-provider.tsx",
      "lib/channel-tools.ts",
      "lib/agents/engine.ts",
      "lib/marketplace/store.ts",
      "lib/ev-ai/sources.ts",
      "scripts/social-video-automation.mjs",
    ];
    for (const rel of files) {
      const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(content, `${rel} içinde izinsiz platform referansı kalmamalı`).not.toMatch(
        /Sahibinden|Emlakjet|Hepsiemlak|Arabam\.com|Letgo|Zingat|COMBI360/i,
      );
    }
  });

  it("FinansAI ve piyasa özetinde gayriresmî Yahoo Finance ucu kullanılmaz ve SPK uyarısı görünür", () => {
    const files = ["lib/finans-ai.ts", "lib/haber-ai/markets.ts", "components/finance-dashboard.tsx"];
    for (const rel of files) {
      const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(content, `${rel} içinde Yahoo Finance bulunmamalı`).not.toMatch(/yahoo/i);
    }
    const dash = fs.readFileSync(path.join(ROOT, "components/finance-dashboard.tsx"), "utf8");
    expect(dash).toContain("SPK");
    expect(dash).toContain("yatırım tavsiyesi değildir");
  });

  it("EvAI ve ArabaAI deposu sahte yedek fiyat veya yapay 2. el ortalama üretmez", () => {
    const store = fs.readFileSync(path.join(ROOT, "lib/marketplace/store.ts"), "utf8");
    expect(store).not.toContain("2450000");
    expect(store).not.toContain("effectivePrice*1.12");
    expect(store).not.toContain("effectivePrice*0.92");
    expect(store).not.toContain("usedSample:4");
  });

  it("İndirimAI temsili referansları sahte dönem dibi indirim yüzdesi basmaz ve 6502 bildirimi görünür", () => {
    const analysis = fs.readFileSync(path.join(ROOT, "lib/indirim-ai/analysis.ts"), "utf8");
    expect(analysis).toContain("isSample:true");
    const page = fs.readFileSync(path.join(ROOT, "app/indirim-ai/page.tsx"), "utf8");
    expect(page).toContain("6502");
    expect(page).toContain("#işbirliği");
  });

  it("Google Consent Mode v2 (varsayılan denied) ve 6698 KVKK çerez kontrolü aktif olmalıdır", () => {
    const mon = fs.readFileSync(path.join(ROOT, "components/google-monetization.tsx"), "utf8");
    expect(mon).toContain('gtag("consent", "default"');
    expect(mon).toContain("ad_storage");
    expect(mon).toContain("analytics_storage");
    const notice = fs.readFileSync(path.join(ROOT, "components/cookie-notice.tsx"), "utf8");
    expect(notice).toContain("uretir-open-cookie-prefs");
    expect(notice).toContain("Yalnızca Zorunlu");
  });

  it("HukukAI başlık uyarısı 1136 Sayılı Kanunu doğrudan belirtir", () => {
    const hukuk = fs.readFileSync(path.join(ROOT, "lib/social-channels/data-hukuk-saglik.ts"), "utf8");
    expect(hukuk).toMatch(/shortBanner:\s*"1136 sayılı Avukatlık Kanunu/);
  });

  it("İndirimAI ve EvAI dış sitelerden ürün/ilan fotoğrafı sıcak bağlantısı (og:image) çekmez ve İndirimAI HTML taraması varsayılan kapalıdır", () => {
    const indirim = fs.readFileSync(path.join(ROOT, "lib/indirim-ai/collector.ts"), "utf8");
    expect(indirim).toContain('INDIRIMAI_ENABLE_HTML_CRAWL!=="1"');
    expect(indirim).not.toContain("og:image");
    const ev = fs.readFileSync(path.join(ROOT, "lib/ev-ai/collector.ts"), "utf8");
    expect(ev).not.toContain('meta(html,"og:image")');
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
