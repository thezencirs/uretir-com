import type { MetadataRoute } from "next";
import { publicContent } from "@/lib/members/store";
import { categories, posts } from "@/lib/posts";
import { companies } from "@/lib/companies";
import { createArticleDocument, createCompanyDocument } from "@/lib/content-factory";
import { isIndexableReference } from "@/lib/publication";
import { absoluteUrl } from "@/lib/seo";
import { hubGuides } from "@/lib/content-hubs";
import { createHubGuideDocument } from "@/lib/hub-guide-document";
import { RECRUITMENT_TRACKS } from "@/lib/tesvik-memur-data";
import { EMLAK_GUIDES, INSAAT_GUIDES } from "@/lib/insaat-emlak-data";
import { GLOSSARY_TERMS } from "@/lib/ai-literacy/glossary";
import { PROFESSION_GUIDES } from "@/lib/ai-literacy/professions";
import { SOCIAL_AI_CHANNELS } from "@/lib/social-channels";
import { ALL_81_PROVINCES } from "@/lib/provinces-atlas/data";
import { CALCULATOR_CATALOG } from "@/lib/calculators/catalog";
import provinces from "@/lib/haber-ai/provinces.json";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const indexablePosts = posts.filter((post) => isIndexableReference(createArticleDocument(post)));
  const indexableCompanies = companies.filter((company) => isIndexableReference(createCompanyDocument(company)));
  const indexableGuides = hubGuides.map(createHubGuideDocument).filter(isIndexableReference);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "hourly", priority: 1.0 },
    { url: absoluteUrl("/uretir-ai"), lastModified: now, changeFrequency: "daily", priority: 0.99 },
    { url: absoluteUrl("/grafik-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.97 },
    { url: absoluteUrl("/ceviri"), lastModified: now, changeFrequency: "weekly", priority: 0.97 },
    { url: absoluteUrl("/spor-kocu"), lastModified: now, changeFrequency: "weekly", priority: 0.97 },
    { url: absoluteUrl("/profil"), lastModified: now, changeFrequency: "weekly", priority: 0.96 },
    { url: absoluteUrl("/ajan"), lastModified: now, changeFrequency: "weekly", priority: 0.97 },
    { url: absoluteUrl("/tasarla"), lastModified: now, changeFrequency: "weekly", priority: 0.97 },
    { url: absoluteUrl("/kanallar"), lastModified: now, changeFrequency: "daily", priority: 0.98 },
    { url: absoluteUrl("/uretir-map"), lastModified: now, changeFrequency: "daily", priority: 0.98 },
    { url: absoluteUrl("/81-il"), lastModified: now, changeFrequency: "daily", priority: 0.96 },
    { url: absoluteUrl("/hesapla"), lastModified: now, changeFrequency: "weekly", priority: 0.96 },
    { url: absoluteUrl("/raporlar"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/ai-sozlugu"), lastModified: now, changeFrequency: "weekly", priority: 0.96 },
    { url: absoluteUrl("/meslekler"), lastModified: now, changeFrequency: "weekly", priority: 0.96 },
    { url: absoluteUrl("/ai-testi"), lastModified: now, changeFrequency: "weekly", priority: 0.94 },
    { url: absoluteUrl("/ai-guvenligi"), lastModified: now, changeFrequency: "weekly", priority: 0.94 },
    { url: absoluteUrl("/trendler"), lastModified: now, changeFrequency: "hourly", priority: 0.95 },
    { url: absoluteUrl("/haber-ai"), lastModified: now, changeFrequency: "hourly", priority: 0.97 },
    { url: absoluteUrl("/indirim-ai"), lastModified: now, changeFrequency: "hourly", priority: 0.96 },
    { url: absoluteUrl("/finans-ai"), lastModified: now, changeFrequency: "hourly", priority: 0.96 },
    { url: absoluteUrl("/puan-ai"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/tesvik-ai"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/memur-ai"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/insaat-ai"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/emlak-ai"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/araba-ai"), lastModified: now, changeFrequency: "daily", priority: 0.94 },
    { url: absoluteUrl("/ev-ai"), lastModified: now, changeFrequency: "daily", priority: 0.94 },
    { url: absoluteUrl("/spor-ai"), lastModified: now, changeFrequency: "daily", priority: 0.93 },
    { url: absoluteUrl("/oyun-ai"), lastModified: now, changeFrequency: "daily", priority: 0.92 },
    { url: absoluteUrl("/mimar-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: absoluteUrl("/fiyat-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: absoluteUrl("/ihracat-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/emekli-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/zam-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/trafik-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: absoluteUrl("/fitness-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: absoluteUrl("/beslenme-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: absoluteUrl("/guzel-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.86 },
    { url: absoluteUrl("/insan-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.86 },
    { url: absoluteUrl("/magazin-ai"), lastModified: now, changeFrequency: "weekly", priority: 0.86 },
    { url: absoluteUrl("/kaynaklar/e-kitaplar"), lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: absoluteUrl("/harita"), lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/kesfet"), lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/gelismeler"), lastModified: now, changeFrequency: "daily", priority: 0.88 },
    { url: absoluteUrl("/araclar"), lastModified: now, changeFrequency: "daily", priority: 0.88 },
    { url: absoluteUrl("/uygulamalar"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: absoluteUrl("/cozumler"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: absoluteUrl("/girisimler"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/girisimler/web"), lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: absoluteUrl("/kaynaklar"), lastModified: now, changeFrequency: "weekly", priority: 0.82 },
    { url: absoluteUrl("/kaynaklar/destek"), lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: absoluteUrl("/ekosistem"), lastModified: now, changeFrequency: "weekly", priority: 0.82 },
    { url: absoluteUrl("/ekosistem/harita"), lastModified: now, changeFrequency: "daily", priority: 0.84 },
    { url: absoluteUrl("/ekosistem/marketplace"), lastModified: now, changeFrequency: "daily", priority: 0.84 },
    { url: absoluteUrl("/kaynaklar/topluluk"), lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: absoluteUrl("/urun-gonder"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/hakkimizda"), lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: absoluteUrl("/sponsorluk"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/iletisim"), lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: absoluteUrl("/kullanim-kosullari"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/gizlilik-politikasi"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    {
      url: absoluteUrl("/en"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: { languages: { tr: absoluteUrl("/"), en: absoluteUrl("/en") } },
    },
    { url: absoluteUrl("/en/araclar"), lastModified: now, changeFrequency: "weekly", priority: 0.65 },
    { url: absoluteUrl("/en/gelismeler"), lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: absoluteUrl("/en/harita"), lastModified: now, changeFrequency: "weekly", priority: 0.65 },
    { url: absoluteUrl("/en/uygulamalar"), lastModified: now, changeFrequency: "weekly", priority: 0.65 },
    ...(indexablePosts.length ? [{ url: absoluteUrl("/blog"), lastModified: now, changeFrequency: "daily" as const, priority: 0.9 }] : []),
    ...(indexableCompanies.length ? [{ url: absoluteUrl("/ne-uretir"), lastModified: now, changeFrequency: "weekly" as const, priority: 0.88 }] : []),
  ];

  const socialChannelRoutes: MetadataRoute.Sitemap = SOCIAL_AI_CHANNELS.map((ch) => ({
    url: absoluteUrl(`/${ch.slug}`),
    lastModified: new Date(`${ch.updatedAt}T00:00:00.000Z`),
    changeFrequency: "weekly" as const,
    priority: 0.96,
  }));

  const provinceAtlasRoutes: MetadataRoute.Sitemap = ALL_81_PROVINCES.map((prov) => ({
    url: absoluteUrl(`/81-il/${prov.slug}`),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.87,
  }));

  const calculatorRoutes: MetadataRoute.Sitemap = CALCULATOR_CATALOG.map((calc) => ({
    url: absoluteUrl(`/hesapla/${calc.slug}`),
    lastModified: new Date(`${calc.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.91,
  }));

  const glossaryRoutes: MetadataRoute.Sitemap = GLOSSARY_TERMS.map((term) => ({
    url: absoluteUrl(`/ai-sozlugu/${term.slug}`),
    lastModified: new Date(`${term.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.86,
  }));

  const professionRoutes: MetadataRoute.Sitemap = PROFESSION_GUIDES.map((guide) => ({
    url: absoluteUrl(`/meslekler/${guide.slug}`),
    lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.88,
  }));

  const memurSubRoutes: MetadataRoute.Sitemap = RECRUITMENT_TRACKS.map((track) => ({
    url: absoluteUrl(`/memur-ai/${track.slug}`),
    lastModified: new Date(`${track.updatedAt}T00:00:00.000Z`),
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  const insaatSubRoutes: MetadataRoute.Sitemap = INSAAT_GUIDES.map((guide) => ({
    url: absoluteUrl(`/insaat-ai/${guide.slug}`),
    lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  const emlakSubRoutes: MetadataRoute.Sitemap = EMLAK_GUIDES.map((guide) => ({
    url: absoluteUrl(`/emlak-ai/${guide.slug}`),
    lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  const provinceNewsRoutes: MetadataRoute.Sitemap = provinces.map((p) => ({
    url: absoluteUrl(`/haber-ai?city=${p.code}`),
    lastModified: now,
    changeFrequency: "hourly" as const,
    priority: 0.8,
  }));

  const categoryRoutes = categories
    .filter((category) => indexablePosts.some((post) => post.category === category.name))
    .map((category) => ({
      url: absoluteUrl(`/kategori/${category.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  const articleRoutes = indexablePosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: post.featured ? 0.92 : 0.84,
  }));

  const companyRoutes = indexableCompanies.map((company) => ({
    url: absoluteUrl(`/ne-uretir/${company.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.84,
  }));

  const guideRoutes = indexableGuides.map((guide) => ({
    url: absoluteUrl(guide.seo.canonicalPath),
    lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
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
      memberRoutes.push({ url: absoluteUrl("/uye/" + handle), lastModified: now, changeFrequency: "weekly", priority: 0.55 });
    }
  } catch {
    console.warn("Member sitemap unavailable");
  }

  const allRoutes: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...socialChannelRoutes,
    ...calculatorRoutes,
    ...provinceAtlasRoutes,
    ...glossaryRoutes,
    ...professionRoutes,
    ...memurSubRoutes,
    ...insaatSubRoutes,
    ...emlakSubRoutes,
    ...categoryRoutes,
    ...articleRoutes,
    ...companyRoutes,
    ...guideRoutes,
    ...provinceNewsRoutes,
    ...memberRoutes,
  ];
  return [...new Map(allRoutes.map((route) => [route.url, route])).values()];
}
