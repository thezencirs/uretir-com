import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { UretirMapClient } from "@/components/uretir-map/uretir-map-client";
import { publicContent } from "@/lib/members/store";
import {
  computeProvinceCounts,
  getProvinceName,
  URETIR_MAP_STARTUPS,
  type MapStartupItem,
} from "@/lib/uretir-map/startups";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Üretir Map — 81 İl Türkiye Girişim & Ürün Keşif Haritası",
  description:
    "Türkiye'nin 81 ilindeki teknoloji girişimlerini, AI ürünlerini, oyun stüdyolarını, SaaS araçlarını ve teknoparkları interaktif haritada keşfet, oyla ve kendi girişimini ekle.",
  alternates: { canonical: "/uretir-map" },
  openGraph: {
    title: "Üretir Map — Türkiye Girişim & Ürün Keşif Haritası",
    description:
      "81 il haritası üzerinde Türkiye'nin tüm girişimlerini, ürün lansmanlarını ve üretici ekiplerini keşfet ve destekle.",
    url: `${SITE_URL}/uretir-map`,
    type: "website",
  },
};

export default async function UretirMapPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const { city } = await searchParams;

  let dbItems: MapStartupItem[] = [];
  try {
    const rows = await publicContent("startup");
    dbItems = rows
      .filter((r) => r.payload.name && r.payload.cityCode)
      .map((r) => ({
        id: `member-${r.id}`,
        name: r.payload.name!,
        tagline: r.payload.product || "Türkiye merkezli doğrulanmış girişim",
        description: r.payload.description || "",
        cityCode: r.payload.cityCode!,
        category: "SaaS & Yazılım" as const,
        stage: "Canlı Ürün" as const,
        website: r.payload.website || `${SITE_URL}/ekosistem/girisim/${r.id}`,
        internalHref: `/ekosistem/girisim/${r.id}`,
        monogram: r.payload.name!.slice(0, 2).toLocaleUpperCase("tr-TR"),
        accent: "#c8f560",
        baseVotes: 12,
        featuredToday: true,
        launchedAt: (r.published_at || "2026-12-21").slice(0, 10),
        tags: ["Topluluk", getProvinceName(r.payload.cityCode!)],
        verifiedSource: "Üretir ID Doğrulandı",
      }));
  } catch {
    dbItems = [];
  }

  const merged = [...dbItems, ...URETIR_MAP_STARTUPS];
  const provinceCounts = computeProvinceCounts(merged);
  const coveredCount = Object.keys(provinceCounts).length;

  const mapSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Üretir Map — 81 İl Türkiye Girişim & Ürün Keşif Haritası",
    url: `${SITE_URL}/uretir-map`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: merged.length,
      itemListElement: merged.slice(0, 20).map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${item.name} (${getProvinceName(item.cityCode)})`,
        url: item.internalHref ? `${SITE_URL}${item.internalHref}` : item.website,
      })),
    },
  };

  return (
    <div className="page-reveal">
      <JsonLd data={mapSchema} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Ekosistem", href: "/ekosistem" }, { label: "Üretir Map" }]} />

        <header className="mt-10 grid gap-8 border-b hairline pb-12 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
              <Compass size={13} aria-hidden="true" /> ÜRETİR MAP · 81 İL TÜRKİYE GİRİŞİM HARİTASI
            </p>
            <h1 className="mt-4 display-lg">
              Türkiye&apos;nin tüm girişimleri, <span className="italic text-[#769d32]">tek haritada.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
              İstanbul&apos;dan Kahramanmaraş&apos;a, Ankara&apos;dan İzmir&apos;e, Konya&apos;dan Van&apos;a:
              Türkiye&apos;de geliştirilen yapay zekâ ürünlerini, oyun stüdyolarını, SaaS girişimlerini ve teknoparkları
              81 il haritasında keşfet, oyla ve kendi ürününü sahneye çıkar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kanallar"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--foreground)] hover:border-[#c8f560]"
              >
                8 Dikey AI Profili <ArrowUpRight size={13} />
              </Link>
              <Link
                href="/uretir-id"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold text-muted hover:text-[var(--foreground)]"
              >
                Üretir ID ile Resmî Başvuru
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">{merged.length}</p>
              <p className="mt-1.5 text-xs text-muted">Doğrulanmış girişim</p>
            </div>
            <div>
              <p className="font-display text-4xl">{coveredCount}/81</p>
              <p className="mt-1.5 text-xs text-muted">Aktif şehir</p>
            </div>
            <div>
              <p className="font-display text-4xl">7/7</p>
              <p className="mt-1.5 text-xs text-muted">Coğrafi bölge</p>
            </div>
          </div>
        </header>

        <div className="mt-10">
          <UretirMapClient initialStartups={merged} initialCity={city || ""} />
        </div>
      </div>
    </div>
  );
}
