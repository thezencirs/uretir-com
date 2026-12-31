#!/usr/bin/env node
/**
 * Üretir (https://www.uretir.com) Günlük Otomatik Hukuki Uyum, Telif/Marka ve Sağlık Denetçisi
 * - Sıfır AI kotası, sıfır harici bağımlılık (yalnızca Node.js 20+ fetch).
 * - Her gün GitHub Actions (08:30 İstanbul) ve isteğe bağlı yerel komutla çalıştırılır.
 */
import fs from "node:fs";

const SITE_URL = (process.env.SITE_URL || "https://www.uretir.com").replace(/\/+$/, "");
const REPORT_FILE = process.env.AUDIT_REPORT_FILE || "";
const TIMEOUT_MS = 25000;

const FORBIDDEN_GLOBAL_REGEX =
  /\b(Sahibinden|Emlakjet|Hepsiemlak|Zingat|Arabam\.com|Letgo|CircleRar|UretirRar|CirclePin|CircleLine|CircleRef|CircleOku|Circle Studio|UretirAllDM|dyson-combi360|COMBI360)\b|query1\.finance\.yahoo\.com/i;

const PAGE_CHECKS = [
  { path: "/", minBytes: 5000, mustContain: ["uretir", "ca-pub-6221523566311714", "google-consent-default"] },
  { path: "/ads.txt", minBytes: 30, mustContain: ["google.com, pub-6221523566311714, DIRECT, f08c47fec0942fa0"], skipForbiddenScan: true },
  { path: "/robots.txt", minBytes: 40, mustContain: ["Sitemap:", "https://www.uretir.com/sitemap.xml"], skipForbiddenScan: true },
  { path: "/sitemap.xml", minBytes: 2000, mustContain: ["https://www.uretir.com/gizlilik-politikasi", "https://www.uretir.com/uretir-ai"], skipForbiddenScan: true },
  { path: "/llms.txt", minBytes: 300, mustContain: ["7 ücretsiz", "Uretir Teleprompter"] },
  { path: "/gizlilik-politikasi", minBytes: 5000, mustContain: ["6698", "KVKK", "Google Consent Mode v2", "AdSense", "merhaba@uretir.com"] },
  { path: "/kullanim-kosullari", minBytes: 5000, mustContain: ["5651", "5846", "24–48 saat", "#işbirliği", "1136", "1219", "3568", "SPK", "merhaba@uretir.com"] },
  { path: "/hakkimizda", minBytes: 5000, mustContain: ["7 Ücretsiz Ürün", "6698", "5651", "merhaba@uretir.com"] },
  { path: "/iletisim", minBytes: 4000, mustContain: ["merhaba@uretir.com"] },
  { path: "/sponsorluk", minBytes: 4000, mustContain: ["uretir"] },
  { path: "/uretir-ai", minBytes: 10000, mustContain: ["UretirPin", "UretirLine", "UretirRef", "Uretir Arşiv", "Uretir Oku", "Uretir Studio", "Uretir Teleprompter", "google-consent-default"] },
  { path: "/uretir-map", minBytes: 10000, mustContain: ["7 Ücretsiz Ürün", "Üretir Map"] },
  { path: "/kanallar", minBytes: 5000, mustContain: ["HukukAI", "SağlıkAI", "VergiAI"] },
  { path: "/hukuk-ai", minBytes: 5000, mustContain: ["1136", "avukat"] },
  { path: "/saglik-ai", minBytes: 5000, mustContain: ["112", "teşhis"] },
  { path: "/vergi-ai", minBytes: 5000, mustContain: ["3568", "Mali Müşavir"] },
  { path: "/finans-ai", minBytes: 5000, mustContain: ["TCMB", "SPK", "yatırım tavsiyesi değildir"] },
  { path: "/indirim-ai", minBytes: 5000, mustContain: ["6502", "#işbirliği"], mustNotContain: ["-%23.5 Dönem Dibi", "-%23.2 Dönem Dibi"] },
  { path: "/ev-ai", minBytes: 5000, mustContain: ["ilan.gov.tr"], mustNotContain: ["ilan.gov.tr - Türkiye'nin İlan Portalı", "₺2.450.000"] },
  { path: "/araba-ai", minBytes: 5000, mustContain: ["ArabaAI"] },
  { path: "/puan-ai", minBytes: 5000, mustContain: ["PuanAI"] },
  { path: "/haber-ai", minBytes: 5000, mustContain: ["HaberAI"] },
];

async function fetchWithRetry(url, attempts = 2) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        redirect: "follow",
        headers: { "user-agent": "UretirDailyComplianceAuditor/1.0 (+https://www.uretir.com)" },
      });
      const text = await res.text();
      clearTimeout(timer);
      return { status: res.status, text, finalUrl: res.url };
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      if (i + 1 < attempts) await new Promise((r) => setTimeout(r, 1500));
    }
  }
  throw lastErr;
}

const failures = [];
const results = [];

async function runPageChecks() {
  for (const check of PAGE_CHECKS) {
    const url = `${SITE_URL}${check.path}`;
    const issues = [];
    try {
      const { status, text } = await fetchWithRetry(url);
      if (status !== 200) issues.push(`HTTP ${status} (200 bekleniyordu)`);
      if (text.length < check.minBytes) issues.push(`Beklenenden küçük yanıt (${text.length} B < ${check.minBytes} B)`);
      if (/__next_error__|NEXT_HTTP_ERROR_FALLBACK/i.test(text) && check.path !== "/robots.txt" && check.path !== "/ads.txt") {
        issues.push("Next.js hata sayfası tespit edildi");
      }
      for (const token of check.mustContain || []) {
        if (!text.toLocaleLowerCase("tr-TR").includes(token.toLocaleLowerCase("tr-TR"))) {
          issues.push(`Eksik zorunlu ifade: "${token}"`);
        }
      }
      for (const bad of check.mustNotContain || []) {
        if (text.includes(bad)) {
          issues.push(`Yasaklı/hatalı ifade tespit edildi: "${bad}"`);
        }
      }
      if (!check.skipForbiddenScan) {
        const match = text.match(FORBIDDEN_GLOBAL_REGEX);
        if (match) issues.push(`Yasaklı üçüncü parti/eski marka izi: "${match[0]}"`);
      }
      results.push({ path: check.path, status, bytes: text.length, ok: issues.length === 0, issues });
      if (issues.length > 0) failures.push({ target: check.path, issues });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      results.push({ path: check.path, status: 0, bytes: 0, ok: false, issues: [`Bağlantı hatası: ${msg}`] });
      failures.push({ target: check.path, issues: [`Bağlantı hatası: ${msg}`] });
    }
  }
}

async function runApiChecks() {
  // 1. Desktop 8-app manifest check
  try {
    const { status, text } = await fetchWithRetry(`${SITE_URL}/api/masaustu/manifest`);
    const issues = [];
    if (status !== 200) issues.push(`HTTP ${status}`);
    const data = JSON.parse(text);
    const apps = Array.isArray(data.apps) ? data.apps : [];
    if (apps.length !== 8) issues.push(`Manifestte 8 yerine ${apps.length} uygulama var`);
    const expectedSlugs = ["uretir-pin", "uretir-line", "uretir-ref", "uretir-arsiv", "uretir-oku", "uretir-studio", "uretir-teleprompter", "uretir-ceviri"];
    for (const slug of expectedSlugs) {
      const app = apps.find((a) => a.slug === slug);
      if (!app) {
        issues.push(`Eksik uygulama: ${slug}`);
      } else {
        if (!/^[a-f0-9]{64}$/i.test(app.sha256 || "")) issues.push(`${slug}: geçersiz SHA-256`);
        if (!String(app.downloadUrl || "").startsWith("https://")) issues.push(`${slug}: geçersiz downloadUrl`);
      }
    }
    const forbidden = text.match(FORBIDDEN_GLOBAL_REGEX);
    if (forbidden) issues.push(`Manifestte yasaklı ifade: "${forbidden[0]}"`);
    results.push({ path: "/api/masaustu/manifest", status, bytes: text.length, ok: issues.length === 0, issues });
    if (issues.length > 0) failures.push({ target: "/api/masaustu/manifest", issues });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ path: "/api/masaustu/manifest", status: 0, bytes: 0, ok: false, issues: [msg] });
    failures.push({ target: "/api/masaustu/manifest", issues: [msg] });
  }

  // 2. FinansAI official TCMB + Gold-API live feed check
  try {
    const { status, text } = await fetchWithRetry(`${SITE_URL}/api/finans-ai`);
    const issues = [];
    if (status !== 200) issues.push(`HTTP ${status}`);
    if (/yahoo/i.test(text)) issues.push("FinansAI API yanıtında Yahoo izi tespit edildi");
    const data = JSON.parse(text);
    const items = Array.isArray(data.items) ? data.items : [];
    const liveCount = items.filter((i) => typeof i.price === "number" && Number.isFinite(i.price) && i.price > 0).length;
    if (liveCount < 15) issues.push(`Canlı fiyatlı gösterge sayısı düşük (${liveCount}/15+)`);
    results.push({ path: "/api/finans-ai", status, bytes: text.length, ok: issues.length === 0, issues });
    if (issues.length > 0) failures.push({ target: "/api/finans-ai", issues });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ path: "/api/finans-ai", status: 0, bytes: 0, ok: false, issues: [msg] });
    failures.push({ target: "/api/finans-ai", issues: [msg] });
  }
}

await runPageChecks();
await runApiChecks();

const nowIso = new Date().toISOString();
const passed = results.filter((r) => r.ok).length;
const total = results.length;
const lines = [
  `# Üretir Günlük Hukuki Uyum ve Canlı Sağlık Raporu`,
  ``,
  `- **Site:** ${SITE_URL}`,
  `- **Tarih (UTC):** ${nowIso}`,
  `- **Sonuç:** ${failures.length === 0 ? "✅ TÜM KONTROLLER GEÇTİ" : "❌ MÜDAHALE GEREKİYOR"} (**${passed}/${total}** kontrol başarılı)`,
  ``,
  `| Rota | HTTP | Boyut | Durum | Notlar |`,
  `| :--- | :---: | :---: | :---: | :--- |`,
  ...results.map((r) => `| \`${r.path}\` | ${r.status} | ${r.bytes} B | ${r.ok ? "✅" : "❌"} | ${r.issues.length ? r.issues.join("; ") : "Temiz"} |`),
];

const report = lines.join("\n") + "\n";
console.log(report);

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report, "utf8");
}
if (REPORT_FILE) {
  fs.writeFileSync(REPORT_FILE, report, "utf8");
}

if (failures.length > 0) {
  console.error(`\n[HATA] ${failures.length} hedefte sorun tespit edildi.`);
  process.exit(1);
}
