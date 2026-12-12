import type { Article } from "./model";
import provinces from "./provinces.json";
import { newsDay } from "./dates";
import { getChannelTool } from "../channel-tools";

export const whatsappChannel = getChannelTool("haber-ai").channelUrl;

export function buildBulletin(articles: Article[], day = newsDay()) {
  const seen = new Set<string>();
  const selected = articles
    .filter((a) => !a.hidden && newsDay(a.publishedAt) === day && a.provinceCodes.length)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .filter((a) => {
      if (seen.has(a.url)) return false;
      seen.add(a.url);
      return true;
    })
    .slice(0, 3);

  if (!selected.length) return "";

  const nums = ["1️⃣", "2️⃣", "3️⃣"];
  const items = selected.map((a, idx) => {
    const tags = a.provinceCodes
      .slice(0, 3)
      .map((code) => "#" + (provinces.find((p) => p.code === code)?.name ?? "Türkiye"))
      .join(" ");
    return `${nums[idx] ?? "•"} ${tags} — *${a.title}*\n🔗 ${a.url}`;
  });

  return [
    `⚡ *GÜNÜN EN KRİTİK ${selected.length} GELİŞMESİ (${day})*`,
    ...items,
    `🗺️ *81 İl Canlı Gündem Haritası:* https://www.uretir.com/haber-ai`,
  ].join("\n\n");
}
