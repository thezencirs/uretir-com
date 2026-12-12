import { createArticleDocument } from "@/lib/content-factory";
import { EMLAK_GUIDES, INSAAT_GUIDES } from "@/lib/insaat-emlak-data";
import { posts } from "@/lib/posts";
import { isIndexableReference } from "@/lib/publication";
import { absoluteUrl, DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/seo";
import { RECRUITMENT_TRACKS, SUPPORT_PROGRAMS } from "@/lib/tesvik-memur-data";

export const dynamic = "force-static";

type FeedEntry = {
  title: string;
  url: string;
  description: string;
  category: string;
  publishedAt: string;
};

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const publishedPosts: FeedEntry[] = posts
    .filter((post) => isIndexableReference(createArticleDocument(post)))
    .map((post) => ({
      title: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      description: post.excerpt,
      category: post.category,
      publishedAt: post.updatedAt ?? post.publishedAt,
    }));

  const programmaticEntries: FeedEntry[] = [
    ...SUPPORT_PROGRAMS.map((p) => ({
      title: p.title,
      url: absoluteUrl(`/tesvik-ai/${p.slug}`),
      description: p.seoDescription,
      category: "TeşvikAI · Devlet Yardımları",
      publishedAt: p.updatedAt,
    })),
    ...RECRUITMENT_TRACKS.map((t) => ({
      title: t.title,
      url: absoluteUrl(`/memur-ai/${t.slug}`),
      description: t.seoDescription,
      category: "MemurAI · Kamu İlan & Maaş",
      publishedAt: t.updatedAt,
    })),
    ...INSAAT_GUIDES.map((g) => ({
      title: g.title,
      url: absoluteUrl(`/insaat-ai/${g.slug}`),
      description: g.seoDescription,
      category: "İnşaatAI · Maliyet & Kentsel Dönüşüm",
      publishedAt: g.updatedAt,
    })),
    ...EMLAK_GUIDES.map((g) => ({
      title: g.title,
      url: absoluteUrl(`/emlak-ai/${g.slug}`),
      description: g.seoDescription,
      category: "EmlakAI · Kira, Tapu & Konut",
      publishedAt: g.updatedAt,
    })),
  ];

  const allEntries = [...publishedPosts, ...programmaticEntries].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const lastBuildDate = allEntries[0]?.publishedAt ?? "2026-12-12";

  const items = allEntries
    .map(
      (entry) => `
    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${entry.url}</link>
      <guid isPermaLink="true">${entry.url}</guid>
      <description>${escapeXml(entry.description)}</description>
      <category>${escapeXml(entry.category)}</category>
      <pubDate>${new Date(`${entry.publishedAt}T09:00:00+03:00`).toUTCString()}</pubDate>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(DEFAULT_DESCRIPTION)}</description>
    <language>tr-TR</language>
    <lastBuildDate>${new Date(`${lastBuildDate}T09:00:00+03:00`).toUTCString()}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
