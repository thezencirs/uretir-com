import { createHash } from "node:crypto";
import { XMLParser, XMLValidator } from "fast-xml-parser";

export type SectorPulseKey =
  | "yapay-zeka"
  | "teknoloji-girisim"
  | "tesvik-ai"
  | "memur-ai"
  | "insaat-ai"
  | "emlak-ai";

export type LivePulseItem = {
  id: string;
  sector: SectorPulseKey;
  categoryLabel: string;
  title: string;
  summary: string;
  sourceName: string;
  sourceUrl: string;
  publishedAt: string;
  checkedAt: string;
  badge: string;
  toolHref: string;
};

const SECTOR_CONFIG: Record<
  SectorPulseKey,
  {
    label: string;
    badge: string;
    toolHref: string;
    rssUrl: string;

  }
> = {
  "yapay-zeka": {
    label: "Yapay Zeka & Otonom",
    badge: "🤖 YAPAY ZEKA RADARI",
    toolHref: "/haber-ai",
    rssUrl:
      "https://news.google.com/rss/search?q=yapay+zeka+OR+OpenAI+OR+Gemini+OR+ChatGPT+OR+DeepSeek+OR+otonom+OR+robotik+when:3d&hl=tr&gl=TR&ceid=TR:tr",

  },
  "teknoloji-girisim": {
    label: "Türkiye Teknoloji & Ar-Ge",
    badge: "🚀 YERLİ TEKNOLOJİ",
    toolHref: "/gelismeler",
    rssUrl:
      "https://news.google.com/rss/search?q=T%C3%9CB%C4%B0TAK+OR+TEKNOFEST+OR+Teknopark+OR+yerli+yapay+zeka+OR+savunma+sanayii+teknoloji+when:4d&hl=tr&gl=TR&ceid=TR:tr",

  },
  "tesvik-ai": {
    label: "Aile Yardımı & Teşvik",
    badge: "🍼 TEŞVİKAI GÜNCEL",
    toolHref: "/tesvik-ai",
    rssUrl:
      "https://news.google.com/rss/search?q=aile+destek+OR+do%C4%9Fum+yard%C4%B1m%C4%B1+OR+evlilik+kredisi+OR+KOSGEB+destek+OR+sosyal+yard%C4%B1m+OR+evde+bak%C4%B1m+maa%C5%9F%C4%B1+when:4d&hl=tr&gl=TR&ceid=TR:tr",

  },
  "memur-ai": {
    label: "KPSS, Memur & Maaş",
    badge: "🎯 MEMURAI GÜNCEL",
    toolHref: "/memur-ai",
    rssUrl:
      "https://news.google.com/rss/search?q=memur+al%C4%B1m%C4%B1+OR+KPSS+OR+%C4%B0%C5%9EKUR+kamu+OR+emekli+promosyon+OR+memur+maa%C5%9F+zamm%C4%B1+when:4d&hl=tr&gl=TR&ceid=TR:tr",

  },
  "insaat-ai": {
    label: "İnşaat, TOKİ & Dönüşüm",
    badge: "🏗️ İNŞAATAI GÜNCEL",
    toolHref: "/insaat-ai",
    rssUrl:
      "https://news.google.com/rss/search?q=TOK%C4%B0+konut+OR+kentsel+d%C3%B6n%C3%BC%C5%9F%C3%BCm+OR+Yar%C4%B1s%C4%B1+Bizden+OR+in%C5%9Faat+maliyet+endeksi+when:5d&hl=tr&gl=TR&ceid=TR:tr",

  },
  "emlak-ai": {
    label: "Kira, Tapu & Konut",
    badge: "🏠 EMLAKAI GÜNCEL",
    toolHref: "/emlak-ai",
    rssUrl:
      "https://news.google.com/rss/search?q=kira+art%C4%B1%C5%9F+oran%C4%B1+OR+konut+kredisi+faiz+OR+tapu+harc%C4%B1+OR+Milli+Emlak+arsa+OR+konut+sat%C4%B1%C5%9Flar%C4%B1+when:5d&hl=tr&gl=TR&ceid=TR:tr",

  },
};

export const FALLBACK_ITEMS: Record<SectorPulseKey, Array<{ sourceName: string; sourceUrl: string }>> = {
  "yapay-zeka": [
    {
      sourceName: "TRT Haber · Bilim & Teknoloji",
      sourceUrl: "https://www.trthaber.com/haber/bilim-teknoloji/",
    },
    {
      sourceName: "TÜBİTAK",
      sourceUrl: "https://tubitak.gov.tr/tr/duyuru",
    },
    {
      sourceName: "Anadolu Ajansı",
      sourceUrl: "https://www.aa.com.tr/tr/bilim-teknoloji",
    },
  ],
  "teknoloji-girisim": [
    {
      sourceName: "TÜBİTAK",
      sourceUrl: "https://tubitak.gov.tr/tr/duyuru",
    },
    {
      sourceName: "TEKNOFEST",
      sourceUrl: "https://www.teknofest.org/tr/",
    },
  ],
  "tesvik-ai": [
    {
      sourceName: "Aile ve Sosyal Hizmetler Bakanlığı",
      sourceUrl: "https://www.aile.gov.tr/duyurular/",
    },
    {
      sourceName: "KOSGEB",
      sourceUrl: "https://www.kosgeb.gov.tr/site/tr/genel/duyurular",
    },
  ],
  "memur-ai": [
    {
      sourceName: "Kariyer Kapısı",
      sourceUrl: "https://kariyerkapisi.gov.tr/isealim",
    },
    {
      sourceName: "ÖSYM",
      sourceUrl: "https://www.osym.gov.tr/",
    },
  ],
  "insaat-ai": [
    {
      sourceName: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
      sourceUrl: "https://www.csb.gov.tr",
    },
    {
      sourceName: "TOKİ",
      sourceUrl: "https://www.toki.gov.tr/duyurular",
    },
  ],
  "emlak-ai": [
    {
      sourceName: "TÜİK",
      sourceUrl: "https://www.tuik.gov.tr",
    },
    {
      sourceName: "Milli Emlak",
      sourceUrl: "https://www.milliemlak.gov.tr",
    },
  ],
};

function cleanText(value: unknown): string {
  return typeof value === "string"
    ? value
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/&amp;/gi, "&")
        .replace(/\s+/g, " ")
        .trim()
    : "";
}

function stripPublisherSuffix(title: string, publisher: string): string {
  const trimmed = title.trim();
  if (publisher && trimmed.toLocaleLowerCase("tr-TR").endsWith(` - ${publisher.toLocaleLowerCase("tr-TR")}`)) {
    return trimmed.slice(0, trimmed.length - publisher.length - 3).trim();
  }
  const lastDash = trimmed.lastIndexOf(" - ");
  if (lastDash > 24 && trimmed.length - lastDash < 42) {
    return trimmed.slice(0, lastDash).trim();
  }
  return trimmed;
}

const memoryCache = new Map<SectorPulseKey, { expiresAt: number; items: LivePulseItem[] }>();
const CACHE_TTL_MS = 10 * 60_000;

export async function fetchSectorPulse(sector: SectorPulseKey, limit = 8): Promise<LivePulseItem[]> {
  const nowMs = Date.now();
  const cached = memoryCache.get(sector);
  if (cached && cached.expiresAt > nowMs) {
    return cached.items.slice(0, limit);
  }

  const cfg = SECTOR_CONFIG[sector];
  const nowIso = new Date().toISOString();
  const parsedItems: LivePulseItem[] = [];

  try {
    const res = await fetch(cfg.rssUrl, {
      redirect: "error",
      signal: AbortSignal.timeout(6500),
      headers: { "User-Agent": "Uretir-LivePulse/2.0 (+https://www.uretir.com)" },
      next: { revalidate: 600 },
    });

    if (res.ok) {
      const xml = await res.text();
      if (xml.length < 2_000_000 && !/<!DOCTYPE|<!ENTITY/i.test(xml) && XMLValidator.validate(xml) === true) {
        const parsed = new XMLParser({
          ignoreAttributes: false,
          processEntities: true,
          attributeNamePrefix: "@",
        }).parse(xml);

        const rawItems = parsed?.rss?.channel?.item ?? [];
        const list = Array.isArray(rawItems) ? rawItems : [rawItems];

        for (const item of list.slice(0, 24)) {
          const rawTitle = cleanText(item?.title);
          if (!rawTitle || rawTitle.length < 12) continue;

          const rawSource = item?.source;
          const sourceName =
            cleanText(
              typeof rawSource === "object" && rawSource
                ? (rawSource as Record<string, unknown>)["#text"]
                : rawSource
            ) ;
          if (!sourceName) continue;

          const cleanTitle = stripPublisherSuffix(rawTitle, sourceName);
          let validUrl = "";
          try {
            const u = new URL(cleanText(item?.link));
            if (u.protocol === "https:" && !u.username && !u.password) {
              validUrl = u.toString();
            }
          } catch {
            // skip invalid URL
          }
          if (!validUrl) continue;

          const pubDate = new Date(item?.pubDate);
          if (!Number.isFinite(pubDate.getTime()) || pubDate.getTime() > nowMs ||
              nowMs - pubDate.getTime() > 5 * 86400000 || !cleanTitle) continue;
          const publishedAt = pubDate.toISOString();

          const id =
            sector +
            "-" +
            createHash("sha256").update(validUrl).digest("hex").slice(0, 16);

          parsedItems.push({
            id,
            sector,
            categoryLabel: cfg.label,
            title: cleanTitle.slice(0, 175),
            summary: `${sourceName} · ${cleanTitle}`.slice(0,420),
            sourceName: sourceName.slice(0, 80),
            sourceUrl: validUrl,
            publishedAt,
            checkedAt: nowIso,
            badge: cfg.badge,
            toolHref: cfg.toolHref,
          });
        }
      }
    }
  } catch {
    // Fallback below ensures 100% availability
  }

  if (parsedItems.length === 0) {
    const fallbacks = FALLBACK_ITEMS[sector] || FALLBACK_ITEMS["yapay-zeka"];
    for (let i = 0; i < fallbacks.length; i++) {
      const fb = fallbacks[i];
      parsedItems.push({
        id: `${sector}-fb-${i + 1}`,
        sector,
        categoryLabel: cfg.label,
        title: `${fb.sourceName} yayınlarını incele`,
        summary: "Kaynak rehberi · Güncel başlık alınamadı.",
        sourceName: fb.sourceName,
        sourceUrl: fb.sourceUrl,
        publishedAt: "",
        checkedAt: nowIso,
        badge: "Kaynak rehberi",
        toolHref: cfg.toolHref,
      });
    }
  }

  const seen = new Set<string>();
  const unique = parsedItems.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).filter(x=>{
    const title=x.title.toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}]+/gu," ").trim();
    if (!title || seen.has(title) || seen.has(x.sourceUrl)) return false;
    seen.add(title);
    seen.add(x.sourceUrl);
    return true;
  });
  memoryCache.set(sector, { expiresAt: nowMs + CACHE_TTL_MS, items: unique });
  return unique.slice(0, limit);
}

export async function fetchAllSectorsPulse(limitPerSector = 4) {
  const keys: SectorPulseKey[] = [
    "yapay-zeka",
    "teknoloji-girisim",
    "tesvik-ai",
    "memur-ai",
    "insaat-ai",
    "emlak-ai",
  ];
  const settled = await Promise.all(keys.map((k) => fetchSectorPulse(k, limitPerSector)));
  return {
    checkedAt: settled.flat().map(x=>x.checkedAt).sort()[0] || null,
    bySector: Object.fromEntries(keys.map((k, idx) => [k, settled[idx]])) as Record<
      SectorPulseKey,
      LivePulseItem[]
    >,
    combined: settled.flat().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  };
}
