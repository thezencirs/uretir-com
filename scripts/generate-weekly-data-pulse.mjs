#!/usr/bin/env node
/**
 * Haftalık Veri Gazeteciliği & Canlı Önbellek Isıtma Betiği (0% Yerel CPU — GitHub Actions)
 * uretir.com canlı uçlarını yoklar ve haftalık sağlık/veri özetini JSON olarak üretir.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const BASE = (process.env.SITE_URL || "https://www.uretir.com").replace(/\/$/, "");
const TARGET_PATHS = [
  "/raporlar",
  "/trendler",
  "/uretir-map",
  "/kanallar",
  "/81-il",
  "/81-il/istanbul",
  "/81-il/ankara",
  "/81-il/izmir",
  "/81-il/kahramanmaras",
  "/hesapla",
  "/hesapla/mevduat-faizi-getirisi",
  "/hesapla/tufe-kira-artisi",
  "/hesapla/ev-boyama-maliyeti",
  "/hukuk-ai",
  "/saglik-ai",
  "/sitemap.xml",
  "/llms.txt",
];

async function run() {
  const results = [];
  for (const rel of TARGET_PATHS) {
    const url = `${BASE}${rel}`;
    const started = Date.now();
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "UretirWeeklyJournalismBot/1.0 (+https://www.uretir.com)" },
        signal: AbortSignal.timeout(20_000),
      });
      const text = await res.text();
      results.push({
        path: rel,
        status: res.status,
        ok: res.ok,
        bytes: text.length,
        ms: Date.now() - started,
      });
    } catch (err) {
      results.push({
        path: rel,
        status: 0,
        ok: false,
        error: err instanceof Error ? err.message : String(err),
        ms: Date.now() - started,
      });
    }
  }

  const outDir = path.resolve("reports", "weekly");
  mkdirSync(outDir, { recursive: true });
  const payload = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE,
    checkedCount: results.length,
    passedCount: results.filter((r) => r.ok).length,
    results,
  };
  writeFileSync(path.join(outDir, "latest-report.json"), JSON.stringify(payload, null, 2), "utf8");
  console.log(`Weekly pulse complete: ${payload.passedCount}/${payload.checkedCount} OK`);
  if (payload.passedCount < payload.checkedCount) {
    process.exitCode = 1;
  }
}

run();
