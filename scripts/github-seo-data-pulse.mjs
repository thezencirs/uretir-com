import fs from "node:fs/promises";

const SITE_URL = (process.env.SITE_URL || "https://www.uretir.com").replace(/\/$/, "");

const API_ENDPOINTS = [
  { name: "HaberAI · 81 İl & Yapay Zeka Gündem API", path: "/api/haber-ai" },
  { name: "Yapay Zeka & 6 Sektör Canlı Haber Radarı API", path: "/api/sector-pulse?sector=all" },
  { name: "FinansAI · Canlı Piyasa & Döviz API", path: "/api/haber-ai?view=finance" },
  { name: "WhatsApp Feed · HaberAI (81 İl + Yapay Zeka)", path: "/api/channel-feed/haber-ai" },
  { name: "WhatsApp Feed · FinansAI", path: "/api/channel-feed/finans-ai" },
  { name: "WhatsApp Feed · İndirimAI", path: "/api/channel-feed/indirim-ai" },
  { name: "WhatsApp Feed · PuanAI", path: "/api/channel-feed/puan-ai" },
  { name: "WhatsApp Feed · ArabaAI", path: "/api/channel-feed/araba-ai" },
  { name: "WhatsApp Feed · EvAI", path: "/api/channel-feed/ev-ai" },
  { name: "Web Sayfası · Gelişmeler (Canlı Yapay Zeka & Teknoloji)", path: "/gelismeler" },
  { name: "Web Sayfası · HaberAI (81 İl & Yapay Zeka Haritası)", path: "/haber-ai" },
  { name: "Web Sayfası · TeşvikAI (Aile Yardımı & Hibe Robotu)", path: "/tesvik-ai" },
  { name: "Web Sayfası · MemurAI (KPSS, İŞKUR & Promosyon)", path: "/memur-ai" },
  { name: "Web Sayfası · İnşaatAI (Maliyet, Metraj & İmar)", path: "/insaat-ai" },
  { name: "Web Sayfası · EmlakAI (TÜFE Kira, Tapu & Kredi)", path: "/emlak-ai" },
  { name: "Web Sayfası · İndirimAI (Dip Fiyat)", path: "/indirim-ai" },
  { name: "Web Sayfası · FinansAI (Canlı Piyasa)", path: "/finans-ai" },
  { name: "Web Sayfası · PuanAI (Kart Kampanya)", path: "/puan-ai" },
  { name: "Web Sayfası · ArabaAI (Sıfır & 2. El)", path: "/araba-ai" },
  { name: "Web Sayfası · EvAI (Konut & İhale)", path: "/ev-ai" },
  { name: "Web Sayfası · SporAI (Canlı Spor Verisi)", path: "/spor-ai" },
  { name: "Web Sayfası · OyunAI (Oyun & Espor)", path: "/oyun-ai" },
];

const SEO_ENDPOINTS = [
  "/sitemap.xml",
  "/robots.txt",
  "/feed.xml",
  "/",
  "/gelismeler?kategori=teknoloji",
  "/tesvik-ai/dogum-ve-cocuk-yardimi",
  "/memur-ai/kpss-sartsiz-kamu-isci-alimi-ve-iskur-iup",
  "/insaat-ai/mustakil-ev-ve-villa-insaat-maliyeti-hesaplama",
  "/emlak-ai/tufe-kira-artis-orani-ve-kira-zammi-hesaplama",
  "/haber-ai/il/istanbul",
  "/haber-ai/il/ankara",
  "/haber-ai/il/izmir",
  "/haber-ai/il/bursa",
  "/haber-ai/il/antalya",
  "/haber-ai/il/adana",
  "/haber-ai/il/konya",
  "/haber-ai/il/gaziantep",
  "/haber-ai/il/trabzon",
  "/haber-ai/il/erzurum",
  "/haber-ai/il/diyarbakir",
  "/haber-ai/il/samsun",
];

async function checkEndpoint(url) {
  const started = Date.now();
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Uretir-GitHub-Actions-Pulse/3.0 (+https://www.uretir.com)",
        "Cache-Control": "no-cache",
      },
      signal: AbortSignal.timeout(25_000),
    });
    const elapsedMs = Date.now() - started;
    const text = await res.text();
    return { ok: res.ok, status: res.status, elapsedMs, bytes: text.length, text };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      elapsedMs: Date.now() - started,
      bytes: 0,
      error: err?.message || String(err),
    };
  }
}

async function main() {
  console.log(`[Üretir GitHub Actions Veri & SEO Nabzı] ${SITE_URL} taranıyor...`);
  const apiResults = [];
  for (const ep of API_ENDPOINTS) {
    const url = `${SITE_URL}${ep.path}`;
    const r = await checkEndpoint(url);
    apiResults.push({ ...ep, url, ...r });
    console.log(`${r.ok ? "✅" : "⚠️"} ${ep.name} (${ep.path}) -> HTTP ${r.status} (${r.elapsedMs}ms, ${r.bytes}B)`);
  }

  const seoResults = [];
  let sitemapUrlCount = 0;
  let sitemapUrls = [];
  for (const p of SEO_ENDPOINTS) {
    const url = `${SITE_URL}${p}`;
    const r = await checkEndpoint(url);
    if (p === "/sitemap.xml" && r.text) {
      sitemapUrls = [...r.text.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
      sitemapUrlCount = sitemapUrls.length;
    }
    seoResults.push({ path: p, url, ok: r.ok, status: r.status, elapsedMs: r.elapsedMs, bytes: r.bytes });
  }

  console.log(`🗺️ Sitemap.xml toplam indekslenen URL sayısı: ${sitemapUrlCount}`);

  if (sitemapUrls.length > 0 && SITE_URL === "https://www.uretir.com") {
    try {
      const indexNowRes = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: "www.uretir.com",
          key: "uretir2026indexnow81tr2026",
          keyLocation: "https://www.uretir.com/uretir2026indexnow81tr2026.txt",
          urlList: sitemapUrls.slice(0, 250),
        }),
        signal: AbortSignal.timeout(15_000),
      });
      console.log(`🚀 IndexNow arama motoru bildirimi -> HTTP ${indexNowRes.status} (${sitemapUrls.length} URL)`);
    } catch (err) {
      console.warn(`IndexNow bildirimi atlandı: ${err?.message || String(err)}`);
    }
  }

  const report = {
    checkedAt: new Date().toISOString(),
    siteUrl: SITE_URL,
    sitemapUrlCount,
    apiSuccessCount: apiResults.filter((x) => x.ok).length,
    apiTotalCount: apiResults.length,
    seoSuccessCount: seoResults.filter((x) => x.ok).length,
    seoTotalCount: seoResults.length,
    apiResults: apiResults.map(({ text, ...rest }) => rest),
    seoResults,
  };

  await fs.mkdir("reports/seo-pulse", { recursive: true });
  await fs.writeFile("reports/seo-pulse/latest-pulse.json", JSON.stringify(report, null, 2), "utf8");

  if (process.env.GITHUB_STEP_SUMMARY) {
    const md = [
      `## 🌐 Üretir (\`uretir.com\`) 12 AI Aracı, Canlı Yapay Zeka Gündemi & 81 İl SEO Nabzı`,
      `- **Kontrol Zamanı (TSİ):** ${new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}`,
      `- **Canlı Veri & Kanal API Sağlığı:** **${report.apiSuccessCount} / ${report.apiTotalCount}** aktif`,
      `- **SEO & 81 İl Harita Rotaları:** **${report.seoSuccessCount} / ${report.seoTotalCount}** aktif`,
      `- **Google Sitemap (\`/sitemap.xml\`) Kayıtlı URL:** **${sitemapUrlCount}** (81 İl + 12 AI Aracı + 23 SEO Rehberi)`,
      ``,
      `### 📊 12 AI Aracı, Yapay Zeka Radarı & 6 WhatsApp Kanal Beslemesi Durumu`,
      `| Servis / Kanal | Endpoint | Durum | Yanıt Süresi | Boyut |`,
      `| :--- | :--- | :--- | :--- | :--- |`,
      ...apiResults.map(
        (r) =>
          `| **${r.name}** | \`${r.path}\` | ${r.ok ? "✅ HTTP " + r.status : "⚠️ HTTP " + r.status} | ${r.elapsedMs} ms | ${r.bytes} B |`
      ),
      ``,
    ].join("\n");
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, md + "\n", "utf8");
  }
}

main().catch((err) => {
  console.error("SEO & Data Pulse hatası:", err);
  process.exitCode = 1;
});
