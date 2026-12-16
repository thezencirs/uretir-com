import type { MetadataRoute } from "next";
import { publicContent } from "@/lib/members/store";
export const revalidate = 300;
import { categories, posts } from "@/lib/posts";
import { companies } from "@/lib/companies";
import { createArticleDocument, createCompanyDocument } from "@/lib/content-factory";
import { isIndexableReference } from "@/lib/publication";
import { absoluteUrl } from "@/lib/seo";
import { hubGuides } from "@/lib/content-hubs";
import { createHubGuideDocument } from "@/lib/hub-guide-document";
import { RECRUITMENT_TRACKS, SUPPORT_PROGRAMS } from "@/lib/tesvik-memur-data";
import { EMLAK_GUIDES, INSAAT_GUIDES } from "@/lib/insaat-emlak-data";
import provinces from "@/lib/haber-ai/provinces.json";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const indexablePosts = posts.filter((post) => isIndexableReference(createArticleDocument(post)));
  const indexableCompanies = companies.filter((company) => isIndexableReference(createCompanyDocument(company)));
  const indexableGuides = hubGuides.map(createHubGuideDocument).filter(isIndexableReference);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "hourly", priority: 1.0 },
    { url: absoluteUrl("/tesvik-ai"), changeFrequency: "daily", priority: 0.99 },
    { url: absoluteUrl("/emekli-ai"), priority: 0.9 },
    { url: absoluteUrl("/zam-ai"), priority: 0.9 },
    { url: absoluteUrl("/trafik-ai"), priority: 0.9 },
    { url: absoluteUrl("/memur-ai"), changeFrequency: "daily", priority: 0.98 },
    { url: absoluteUrl("/insaat-ai"), changeFrequency: "daily", priority: 0.98 },
    { url: absoluteUrl("/emlak-ai"), changeFrequency: "daily", priority: 0.98 },
    { url: absoluteUrl("/haber-ai"), changeFrequency: "hourly", priority: 0.98 },
    { url: absoluteUrl("/indirim-ai"), changeFrequency: "hourly", priority: 0.96 },
    { url: absoluteUrl("/finans-ai"), changeFrequency: "hourly", priority: 0.95 },
    { url: absoluteUrl("/puan-ai"), changeFrequency: "daily", priority: 0.94 },
    { url: absoluteUrl("/araba-ai"), changeFrequency: "daily", priority: 0.94 },
    { url: absoluteUrl("/ev-ai"), changeFrequency: "daily", priority: 0.94 },
    { url: absoluteUrl("/spor-ai"), changeFrequency: "daily", priority: 0.93 },
    { url: absoluteUrl("/fitness-ai"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/beslenme-ai"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/diyet-ai"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/oyun-ai"), changeFrequency: "daily", priority: 0.92 },
    { url: absoluteUrl("/harita"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/kesfet"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/gelismeler"), changeFrequency: "daily", priority: 0.88 },
    { url: absoluteUrl("/araclar"), changeFrequency: "daily", priority: 0.88 },
    { url: absoluteUrl("/uygulamalar"), changeFrequency: "weekly", priority: 0.85 },
    { url: absoluteUrl("/cozumler"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/girisimler"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/girisimler/web"), changeFrequency: "weekly", priority: 0.75 },
    { url: absoluteUrl("/kaynaklar"), changeFrequency: "weekly", priority: 0.75 },
    { url: absoluteUrl("/kaynaklar/destek"), changeFrequency: "weekly", priority: 0.75 },
    { url: absoluteUrl("/ekosistem"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/ekosistem/harita"), changeFrequency: "daily", priority: 0.82 },
    { url: absoluteUrl("/ekosistem/marketplace"), changeFrequency: "daily", priority: 0.82 },
    { url: absoluteUrl("/kaynaklar/topluluk"), changeFrequency: "daily", priority: 0.8 },
    { url: absoluteUrl("/urun-gonder"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/hakkimizda"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/iletisim"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/gizlilik-politikasi"), changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/kullanim-kosullari"), changeFrequency: "yearly", priority: 0.4 },
    {
      url: absoluteUrl("/en"),
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: { languages: { tr: absoluteUrl("/"), en: absoluteUrl("/en") } },
    },
    { url: absoluteUrl("/en/araclar"), changeFrequency: "weekly", priority: 0.65 },
    { url: absoluteUrl("/en/gelismeler"), changeFrequency: "daily", priority: 0.7 },
    { url: absoluteUrl("/en/harita"), changeFrequency: "weekly", priority: 0.65 },
    { url: absoluteUrl("/en/uygulamalar"), changeFrequency: "weekly", priority: 0.65 },
    ...(indexablePosts.length ? [{ url: absoluteUrl("/blog"), changeFrequency: "daily" as const, priority: 0.88 }] : []),
    ...(indexableCompanies.length ? [{ url: absoluteUrl("/ne-uretir"), changeFrequency: "weekly" as const, priority: 0.85 }] : []),
  ];

  const tesvikProgramRoutes: MetadataRoute.Sitemap = SUPPORT_PROGRAMS.map((prog) => ({
    url: absoluteUrl(`/tesvik-ai/${prog.slug}`),
    changeFrequency: "daily" as const,
    priority: 0.96,
  }));

  const memurTrackRoutes: MetadataRoute.Sitemap = RECRUITMENT_TRACKS.map((track) => ({
    url: absoluteUrl(`/memur-ai/${track.slug}`),
    changeFrequency: "daily" as const,
    priority: 0.95,
  }));

  const insaatGuideRoutes: MetadataRoute.Sitemap = INSAAT_GUIDES.map((guide) => ({
    url: absoluteUrl(`/insaat-ai/${guide.slug}`),
    changeFrequency: "daily" as const,
    priority: 0.95,
  }));

  const emlakGuideRoutes: MetadataRoute.Sitemap = EMLAK_GUIDES.map((guide) => ({
    url: absoluteUrl(`/emlak-ai/${guide.slug}`),
    changeFrequency: "daily" as const,
    priority: 0.95,
  }));

  // 81 Province News Map Canonical SEO URLs
  const provinceNewsRoutes: MetadataRoute.Sitemap = provinces.map((p) => ({
    url: absoluteUrl(`/haber-ai/il/${p.slug}`),
    changeFrequency: "hourly" as const,
    priority: 0.86,
  }));

  const categoryRoutes = categories
    .filter((category) => indexablePosts.some((post) => post.category === category.name))
    .map((category) => ({
      url: absoluteUrl(`/kategori/${category.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.78,
    }));

  const articleRoutes = indexablePosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: post.featured ? 0.92 : 0.8,
  }));

  const companyRoutes = indexableCompanies.map((company) => ({
    url: absoluteUrl(`/ne-uretir/${company.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.78,
  }));

  const guideRoutes = indexableGuides.map((guide) => ({
    url: absoluteUrl(guide.seo.canonicalPath),
    lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  let memberRoutes: MetadataRoute.Sitemap = [];
  try {
    const rows = (await publicContent()).filter((r) => r.kind === "startup" || r.kind === "post");
    memberRoutes = rows.map((r) => ({
      url: absoluteUrl((r.kind === "startup" ? "/ekosistem/girisim/" : "/topluluk/") + r.id),
      lastModified: new Date(r.published_at!),
      changeFrequency: "weekly" as const,
      priority: 0.65,
    }));
    for (const handle of new Set(rows.map((r) => r.handle))) {
      memberRoutes.push({ url: absoluteUrl("/uye/" + handle), changeFrequency: "weekly", priority: 0.55 });
    }
  } catch {
    console.warn("Member sitemap unavailable");
  }

  const allRoutes: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...tesvikProgramRoutes,
    ...memurTrackRoutes,
    ...insaatGuideRoutes,
    ...emlakGuideRoutes,
    ...provinceNewsRoutes,
    ...categoryRoutes,
    ...articleRoutes,
    ...companyRoutes,
    ...guideRoutes,
    ...memberRoutes,
  ];
  return [...new Map(allRoutes.map((route) => [route.url, route])).values()];
}
