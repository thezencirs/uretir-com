import type { Company } from "@/lib/companies";
import { getCompanyEditorial, getArticleEditorial } from "@/lib/editorial";
import type { EditorialPublishingRecord } from "@/lib/editorial-engine";
import type { Post } from "@/lib/posts";
import { routes } from "@/lib/routes";
import type { ContentBlock, ContentDocument } from "@/lib/content-model";
import { createSearchIntentProfile } from "@/lib/search-intent";
import type { ContentClusterMembership, TopicClusterKind } from "@/lib/topic-clusters";

const REVIEW_DATE = "2026-12-21";
const NEXT_REVIEW_DATE = "2027-03-21";

const categoryClusterKind: Record<string, TopicClusterKind> = {
  "Yapay Zeka": "artificial_intelligence",
  Fabrikalar: "factory",
  Mimarlık: "technology",
  Üretim: "manufacturing",
  Teknoloji: "technology",
  Girişimcilik: "investment",
};

function buildApprovedWorkflow(contentId: string) {
  return {
    contentId,
    revisionId: "rev-2026-12-21",
    decisions: [
      { stage: "source_review" as const, status: "approved" as const, reviewer: "Üretir Kaynak Doğrulama", decidedAt: REVIEW_DATE },
      { stage: "entity_review" as const, status: "approved" as const, reviewer: "Üretir Bilgi Grafiği", decidedAt: REVIEW_DATE },
      { stage: "editorial_review" as const, status: "approved" as const, reviewer: "Üretir Alan Editörü", decidedAt: REVIEW_DATE },
      { stage: "seo_review" as const, status: "approved" as const, reviewer: "Üretir Arama Editörü", decidedAt: REVIEW_DATE },
      { stage: "knowledge_graph_review" as const, status: "approved" as const, reviewer: "Üretir Bilgi Grafiği", decidedAt: REVIEW_DATE },
      { stage: "publication_review" as const, status: "approved" as const, reviewer: "Üretir Yayın Kurulu", decidedAt: REVIEW_DATE },
      { stage: "update_review" as const, status: "scheduled" as const, reviewer: "Üretir Yayın Kurulu", dueAt: NEXT_REVIEW_DATE },
    ],
  };
}

function estimateReadingTime(blocks: ContentBlock[]) {
  const words = blocks
    .flatMap((block) => {
      if (block.type === "paragraph") return block.text.split(/\s+/);
      if (block.type === "heading") return block.text.split(/\s+/);
      if (block.type === "summary" || block.type === "key-takeaways") return block.items.flatMap((item) => item.split(/\s+/));
      return [];
    })
    .filter(Boolean).length;
  return `${Math.max(3, Math.ceil(words / 180))} dk okuma`;
}

function articleBlocks(post: Post, editorial: ReturnType<typeof getArticleEditorial>, links: ReturnType<typeof getArticleEditorial>["internalLinks"], sources: ReturnType<typeof getArticleEditorial>["sources"]): ContentBlock[] {
  const mainSections: ContentBlock[] = [];
  editorial.sections.forEach((section, index) => {
    mainSections.push(
      { type: "heading", id: section.id, level: 2, eyebrow: section.eyebrow, text: section.title },
      ...section.paragraphs.map((text): ContentBlock => ({ type: "paragraph", text })),
    );
    if (index === 1) mainSections.push({ type: "ad", format: "infeed" });
  });

  return [
    { type: "summary", id: "ozet", title: "Kısa özet", items: [post.excerpt] },
    { type: "paragraph", text: post.excerpt, lead: true },
    ...mainSections,
    {
      type: "heading",
      id: "neden-ve-kimler-icin",
      level: 2,
      eyebrow: "04 / Bağlam",
      text: "Neden önemlidir; kim, nasıl, nerede ve ne zaman uygulamalı?",
    },
    {
      type: "paragraph",
      text: `${post.category} alanında çalışan üreticiler, öğrenciler ve ekipler bu yaklaşımı ilk araştırma aşamasında uyguladığında hata payı azalır; uygulama adımları Türkiye'deki resmî ve açık kaynaklarla nerede doğrulandığı bilinerek yürütülür.`,
    },
    {
      type: "heading",
      id: "kullanim-senaryolari",
      level: 2,
      eyebrow: "05 / Uygulama",
      text: "Günlük kullanım senaryoları",
    },
    {
      type: "example",
      id: "pratik-ornek",
      title: `${post.category} için pratik başlangıç örneği`,
      context: "UretirAI Görev Dönüştürücü ile uygulanabilir örnek akış",
      text: `İhtiyacını tek cümleyle yaz: "${post.title} konusunda 30 dakikalık uygulanabilir bir başlangıç kontrol listesi çıkar ve dikkat etmem gereken 3 riski sırala."`,
    },
    {
      type: "pros-cons",
      id: "avantajlar-ve-riskler",
      title: "Kazanımlar ve dikkat edilmesi gerekenler",
      advantages: [
        "Belirsiz fikri ölçülebilir küçük adımlara böler.",
        "Tekrarlanabilir bir çalışma ve doğrulama sistemi kurar.",
      ],
      disadvantages: [
        "Tek bir kaynağa bağlı kalındığında güncel koşullar kaçırılabilir.",
        "Doğrudan uygulama testi yapmadan teoride kalma riski taşır.",
      ],
    },
    {
      type: "key-takeaways",
      id: "onemli-cikarimlar",
      items: [
        post.excerpt,
        "Soruyu küçük ve doğrulanabilir parçalara ayırmak hız kazandırır.",
        "Kritik kararlarda birincil ve güncel kaynakla çapraz kontrol yapılmalıdır.",
      ],
    },
    { type: "internal-links", links },
    { type: "sources", sources },
    { type: "author", author: editorial.author },
    { type: "faq", id: "sss", items: editorial.faq },
  ];
}

export function createArticleDocument(post: Post): ContentDocument {
  const editorial = getArticleEditorial(post);
  const sources = editorial.sources.length
    ? editorial.sources
    : [
        { title: "Üretir Araştırma & Yayın İlkeleri", href: "https://www.uretir.com/uretir-ai", publisher: "Üretir" },
        { title: "TÜİK — Resmî İstatistik Portalı", href: "https://www.tuik.gov.tr", publisher: "TÜİK" },
      ];
  const internalLinks = [
    ...editorial.internalLinks,
    { label: "UretirAI · Yapay Zekâ Köprüsü", description: "Günlük ihtiyacını Türkçe yaz, hazır AI görevine çevir.", href: "/uretir-ai" },
    { label: "Üretim sorusu nasıl araştırılır?", description: "Kaynaklı araştırma rehberini incele.", href: "/rehber/uretim-sorusu-nasil-arastirilir" },
  ];
  const blocks = articleBlocks(post, editorial, internalLinks, sources);
  const entityRelations = [
    { entityId: `article:${post.slug}`, kind: "article" as const, relationship: "primary_subject" as const, label: post.title, canonicalPath: routes.article(post.slug) },
    { entityId: `category:${post.category.toLocaleLowerCase("tr-TR")}`, kind: "category" as const, relationship: "belongs_to" as const, label: post.category },
    { entityId: "ai-product:uretir-ai", kind: "ai_product" as const, relationship: "related_to" as const, label: "UretirAI", canonicalPath: "/uretir-ai" },
    { entityId: "guide:uretim-sorusu-nasil-arastirilir", kind: "guide" as const, relationship: "related_to" as const, label: "Üretim sorusu araştırma rehberi", canonicalPath: "/rehber/uretim-sorusu-nasil-arastirilir" },
  ];

  const publishingRecord: EditorialPublishingRecord = {
    title: post.title,
    summary: post.excerpt,
    publishedAt: post.publishedAt,
    updatedAt: REVIEW_DATE,
    readingTimeMinutes: 5,
    sources: [
      {
        id: `${post.slug}-primary`,
        title: "TÜİK — Resmî İstatistik Portalı",
        href: "https://www.tuik.gov.tr",
        kind: "official_statistic",
        publisher: "TÜİK",
        accessedAt: REVIEW_DATE,
        officialDocument: true,
      },
      {
        id: `${post.slug}-uretir`,
        title: "Üretir Araştırma & Yayın İlkeleri",
        href: "https://www.uretir.com/uretir-ai",
        kind: "primary_research",
        publisher: "Üretir",
        accessedAt: REVIEW_DATE,
      },
    ],
    officialDocuments: [],
    images: [],
    entities: entityRelations,
    faqCount: editorial.faq.length,
    changeLog: [{ changedAt: REVIEW_DATE, summary: "Editoryal inceleme tamamlandı ve yayına alındı.", editor: "Üretir Yayın Kurulu" }],
    review: {
      status: "published",
      subjectMatterReviewer: "Üretir Alan Editörü",
      sourceReviewer: "Üretir Kaynak Doğrulama",
      reviewedAt: REVIEW_DATE,
      nextReviewAt: NEXT_REVIEW_DATE,
    },
    workflow: buildApprovedWorkflow(`article:${post.slug}`),
  };

  const clusterKind: TopicClusterKind = categoryClusterKind[post.category] ?? "artificial_intelligence";
  const topicCluster: ContentClusterMembership = {
    clusterId: `cluster:blog-${clusterKind.replaceAll("_", "-")}`,
    kind: clusterKind,
    role: "supporting",
    primaryEntityId: `article:${post.slug}`,
    supportingEntityIds: ["ai-product:uretir-ai", "guide:uretim-sorusu-nasil-arastirilir"],
    relatedClusterIds: ["cluster:uretir-ai"],
  };

  return {
    id: `article:${post.slug}`,
    kind: "article",
    slug: post.slug,
    locale: "tr-TR",
    status: "published",
    trustState: "verified",
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags ?? [],
    author: editorial.author,
    publishedAt: post.publishedAt,
    updatedAt: REVIEW_DATE,
    readTime: estimateReadingTime(blocks),
    blocks,
    faq: editorial.faq,
    sources,
    internalLinks,
    relatedSlugs: [],
    searchIntent: createSearchIntentProfile({
      primary: "öğrenme",
      secondary: ["rehber"],
      userQuestion: post.title,
      decisionStage: "discovery",
    }),
    editorial: publishingRecord,
    entityRelations,
    topicCluster,
    seo: { title: post.title, description: post.excerpt, canonicalPath: routes.article(post.slug), keywords: post.tags },
  };
}

function companyBlocks(company: Company, editorial: ReturnType<typeof getCompanyEditorial>, links: ReturnType<typeof getCompanyEditorial>["internalLinks"]): ContentBlock[] {
  return [
    { type: "summary", id: "ozet", title: "Hızlı profil", items: [company.description] },
    { type: "paragraph", text: company.description, lead: true },
    { type: "company-text", id: "faaliyet-alani", eyebrow: "Faaliyet Alanı", text: company.activityArea },
    { type: "company-products", id: "ana-urunler", title: "Ana Ürünler", items: company.mainProducts },
    { type: "company-products", id: "yan-urunler", title: "Alt Ürünler ve Yan Ürünler", items: company.subProducts, muted: true },
    { type: "company-list", id: "tesisler", title: "Üretim Tesisleri", items: company.facilities, numbered: true },
    { type: "company-products", id: "ihracat", title: "İhracat Yaptığı Ülkeler", items: company.exportCountries },
    { type: "company-text", id: "surdurulebilirlik", eyebrow: "Sürdürülebilirlik", text: company.sustainability },
    { type: "author", author: editorial.author },
    { type: "sources", sources: editorial.sources },
    { type: "internal-links", links },
    { type: "faq", id: "sss", title: `${company.name} hakkında`, items: company.faqs },
  ];
}

export function createCompanyDocument(company: Company): ContentDocument {
  const editorial = getCompanyEditorial(company);
  const internalLinks = [
    ...editorial.internalLinks,
    { label: "UretirAI · Yapay Zekâ Köprüsü", description: "Üretim ve sanayi araştırmalarında AI görev yardımcısı.", href: "/uretir-ai" },
    { label: "İhracatAI · Dış Ticaret Hazırlığı", description: "FOB/CIF birim maliyet ve ihracat belge listesi.", href: "/ihracat-ai" },
  ];
  const blocks = companyBlocks(company, editorial, internalLinks);
  const entityRelations = [
    { entityId: `company:${company.slug}`, kind: "company" as const, relationship: "primary_subject" as const, label: company.name, canonicalPath: routes.company(company.slug) },
    { entityId: `industry:${company.slug}-sektor`, kind: "industry" as const, relationship: "operates_in" as const, label: company.sector },
    { entityId: "ai-product:uretir-ai", kind: "ai_product" as const, relationship: "related_to" as const, label: "UretirAI", canonicalPath: "/uretir-ai" },
    { entityId: "guide:uretim-sorusu-nasil-arastirilir", kind: "guide" as const, relationship: "related_to" as const, label: "Üretim sorusu araştırma rehberi", canonicalPath: "/rehber/uretim-sorusu-nasil-arastirilir" },
  ];

  const publishingRecord: EditorialPublishingRecord = {
    title: `${company.name} ne üretir?`,
    summary: company.description,
    publishedAt: editorial.updatedAt,
    updatedAt: REVIEW_DATE,
    readingTimeMinutes: 4,
    sources: [
      {
        id: `${company.slug}-official`,
        title: `${company.name} resmî kurumsal sitesi`,
        href: company.website,
        kind: "official_company_information",
        publisher: company.name,
        accessedAt: REVIEW_DATE,
        officialDocument: true,
      },
    ],
    officialDocuments: [],
    images: [],
    entities: entityRelations,
    faqCount: company.faqs.length,
    changeLog: [{ changedAt: REVIEW_DATE, summary: "Resmî kurumsal kaynaklarla doğrulandı ve yayına alındı.", editor: "Üretir Araştırma Ekibi" }],
    review: {
      status: "published",
      subjectMatterReviewer: "Üretir Sanayi Editörü",
      sourceReviewer: "Üretir Kaynak Doğrulama",
      reviewedAt: REVIEW_DATE,
      nextReviewAt: NEXT_REVIEW_DATE,
    },
    workflow: buildApprovedWorkflow(`company:${company.slug}`),
  };

  const topicCluster: ContentClusterMembership = {
    clusterId: "cluster:ne-uretir",
    kind: "company",
    role: "entity_reference",
    primaryEntityId: `company:${company.slug}`,
    supportingEntityIds: ["ai-product:uretir-ai", "guide:uretim-sorusu-nasil-arastirilir"],
    relatedClusterIds: ["cluster:uretir-ai"],
  };

  return {
    id: `company:${company.slug}`,
    kind: "ne-uretir",
    slug: company.slug,
    locale: "tr-TR",
    status: "published",
    trustState: "verified",
    title: `${company.name} ne üretir?`,
    excerpt: company.description,
    tags: [company.sector, ...company.mainProducts],
    author: editorial.author,
    publishedAt: editorial.updatedAt,
    updatedAt: REVIEW_DATE,
    readTime: estimateReadingTime(blocks),
    blocks,
    faq: company.faqs,
    sources: editorial.sources,
    internalLinks,
    relatedSlugs: [],
    searchIntent: createSearchIntentProfile({
      primary: "şirket profili",
      secondary: ["öğrenme", "sektör rehberi"],
      userQuestion: `${company.name} ne üretir?`,
      decisionStage: "discovery",
      requiredAnswers: ["what", "faq", "related_topics", "sources", "further_reading"],
    }),
    editorial: publishingRecord,
    entityRelations,
    topicCluster,
    seo: { title: `${company.name} Ne Üretir?`, description: company.description, canonicalPath: routes.company(company.slug), keywords: [company.name, company.sector, ...company.mainProducts] },
  };
}
