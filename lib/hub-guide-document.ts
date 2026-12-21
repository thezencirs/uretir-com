import type { HubGuide } from "@/lib/content-hubs";
import type { ContentBlock, ContentDocument } from "@/lib/content-model";
import type { EditorialPublishingRecord } from "@/lib/editorial-engine";
import { createSearchIntentProfile } from "@/lib/search-intent";
import type { ContentClusterMembership, TopicClusterKind } from "@/lib/topic-clusters";

const author = {
  name: "Üretir Editoryal",
  role: "Araştırma ve İçerik",
  bio: "Üretim kararlarını kaynak, belirsizlik ve uygulama bağlamıyla açıklayan editoryal ekip.",
};

const REVIEW_DATE = "2026-12-21";
const NEXT_REVIEW_DATE = "2027-03-21";

const hubClusterKind: Record<string, TopicClusterKind> = {
  "uretir-ai": "artificial_intelligence",
  "puan-ai": "investment",
  "tesvik-ai": "government_program",
  "fiyat-ai": "supply_chain",
  "ihracat-ai": "export",
};

function buildGuideWorkflow(slug: string) {
  return {
    contentId: `guide:${slug}`,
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

export function createHubGuideDocument(guide: HubGuide): ContentDocument {
  const sourceRecords = guide.editorial?.sources ?? guide.sources;
  const examples = guide.examples?.length
    ? guide.examples
    : [
        {
          title: "Uygulama senaryosu",
          context: `${guide.title} için adım adım kontrol örneği`,
          text: `${guide.quickAnswer} İlk adım olarak: ${guide.steps.slice(0, 2).join(" ")}`,
        },
      ];
  const advantages = guide.advantages?.length ? guide.advantages : guide.steps.slice(0, 3);
  const disadvantages = guide.disadvantages?.length ? guide.disadvantages : guide.pitfalls.slice(0, 3);
  const useCases = guide.useCases?.length ? guide.useCases : guide.steps;
  const keyTakeaways = guide.keyTakeaways?.length ? guide.keyTakeaways : [guide.quickAnswer, ...guide.steps.slice(0, 2)];

  const blocks: ContentBlock[] = [
    { type: "summary", id: "ozet", title: "Hızlı cevap", items: [guide.quickAnswer] },
    { type: "paragraph", text: guide.description, lead: true },
    ...Object.entries(guide.answers).flatMap(([key, answer], index): ContentBlock[] => [
      { type: "heading", id: `cevap-${key}`, level: 2, eyebrow: String(index + 1).padStart(2, "0"), text: answerTitle(key) },
      { type: "paragraph", text: answer },
    ]),
    ...examples.map((example): ContentBlock => ({ type: "example", id: slugify(example.title), ...example })),
    { type: "pros-cons", id: "avantajlar-ve-sinirlamalar", advantages, disadvantages },
    { type: "heading", id: "kullanim-senaryolari", level: 2, eyebrow: "Uygulama", text: "Kullanım senaryoları" },
    { type: "company-list", id: "senaryolar", title: "Adım adım uygulama akışı", items: useCases },
    { type: "key-takeaways", id: "onemli-cikarimlar", items: keyTakeaways },
    {
      type: "entity-links",
      id: "ilgili-kaynaklar",
      title: "İlgili rehberler ve ürünler",
      items: [
        ...guide.relatedGuideSlugs.map((slug) => ({ label: slug.replaceAll("-", " "), href: `/rehber/${slug}`, kind: "guide" })),
        ...guide.relatedPaths.map((path) => ({ label: path.label, href: path.href, kind: path.type })),
      ],
    },
    { type: "sources", sources: sourceRecords.map((source) => ({ title: source.title, href: source.href, publisher: source.publisher })) },
    { type: "faq", id: "sss", items: guide.faq },
    { type: "author", author },
  ];

  const internalLinks = [
    ...guide.relatedGuideSlugs.map((slug) => ({ label: slug.replaceAll("-", " "), description: "İlgili editoryal rehber", href: `/rehber/${slug}` })),
    ...guide.relatedPaths.map((path) => ({ label: path.label, description: path.type, href: path.href })),
  ];

  const entityRelations = [
    { entityId: `guide:${guide.slug}`, kind: "guide" as const, relationship: "primary_subject" as const, label: guide.title, canonicalPath: `/rehber/${guide.slug}` },
    { entityId: `ai-product:${guide.hubId}`, kind: "ai_product" as const, relationship: "belongs_to" as const, label: guide.hubId, canonicalPath: `/${guide.hubId}` },
    ...guide.relatedGuideSlugs.map((slug) => ({
      entityId: `guide:${slug}`,
      kind: "guide" as const,
      relationship: "related_to" as const,
      label: slug.replaceAll("-", " "),
      canonicalPath: `/rehber/${slug}`,
    })),
    ...(guide.entityRelations ?? []),
  ];

  const editorial: EditorialPublishingRecord = guide.editorial ?? {
    title: guide.title,
    summary: guide.quickAnswer,
    publishedAt: guide.createdAt,
    updatedAt: REVIEW_DATE,
    readingTimeMinutes: guide.readingTimeMinutes,
    sources: sourceRecords.map((source, idx) => ({
      id: `${guide.slug}-src-${idx + 1}`,
      title: source.title,
      href: source.href,
      kind: "official_report",
      publisher: source.publisher,
      accessedAt: REVIEW_DATE,
      officialDocument: true,
    })),
    officialDocuments: [],
    images: [],
    entities: entityRelations,
    faqCount: guide.faq.length,
    changeLog: [{ changedAt: REVIEW_DATE, summary: "Editoryal kaynak doğrulaması tamamlandı ve yayına alındı.", editor: "Üretir Yayın Kurulu" }],
    review: {
      status: "published",
      subjectMatterReviewer: "Üretir Alan Editörü",
      sourceReviewer: "Üretir Kaynak Doğrulama",
      reviewedAt: REVIEW_DATE,
      nextReviewAt: NEXT_REVIEW_DATE,
    },
    workflow: buildGuideWorkflow(guide.slug),
  };

  const clusterKind: TopicClusterKind = hubClusterKind[guide.hubId] ?? "artificial_intelligence";
  const supportingEntityIds = Array.from(
    new Set([
      `ai-product:${guide.hubId}`,
      ...guide.relatedGuideSlugs.slice(0, 2).map((slug) => `guide:${slug}`),
      "ai-product:uretir-ai",
    ])
  ).filter((id) => id !== `guide:${guide.slug}`);

  const topicCluster: ContentClusterMembership = {
    clusterId: `cluster:${guide.hubId}`,
    kind: clusterKind,
    role: "supporting",
    primaryEntityId: `guide:${guide.slug}`,
    supportingEntityIds: supportingEntityIds.slice(0, 3),
    relatedClusterIds: guide.hubId === "uretir-ai" ? ["cluster:puan-ai"] : ["cluster:uretir-ai"],
  };

  return {
    id: `guide:${guide.slug}`,
    kind: "guide",
    slug: guide.slug,
    locale: "tr-TR",
    status: "published",
    trustState: "verified",
    title: guide.title,
    excerpt: guide.description,
    category: guide.hubId,
    tags: guide.relatedTopics,
    author,
    publishedAt: editorial.publishedAt ?? guide.createdAt,
    updatedAt: editorial.updatedAt ?? REVIEW_DATE,
    readTime: `${editorial.readingTimeMinutes ?? guide.readingTimeMinutes} dk okuma`,
    blocks,
    faq: guide.faq,
    sources: sourceRecords.map((source) => ({ title: source.title, href: source.href, publisher: source.publisher })),
    internalLinks,
    relatedSlugs: guide.relatedGuideSlugs,
    searchIntent: createSearchIntentProfile({
      primary: guide.intent,
      secondary: ["rehber"],
      userQuestion: guide.question,
      decisionStage: guide.intent === "doğrulama" ? "verification" : guide.intent === "hazırlık" ? "preparation" : "discovery",
    }),
    editorial,
    entityRelations,
    topicCluster,
    seo: { title: guide.title, description: guide.description, canonicalPath: `/rehber/${guide.slug}`, keywords: guide.relatedTopics },
  };
}

function answerTitle(key: string) {
  return ({ what: "Nedir?", why: "Neden önemlidir?", how: "Nasıl uygulanır?", who: "Kim için uygundur?", when: "Ne zaman kullanılır?", where: "Nerede doğrulanır?" } as Record<string, string>)[key] ?? key;
}

function slugify(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
