import type { Metadata } from "next";
import { StartupDirectory } from "@/components/startup-directory";
import { publicContent } from "@/lib/members/store";
import { startupEntries as curatedEntries, type StartupEntry } from "@/lib/startup-directory";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Marketplace — Doğrulanmış Yerli Ürünler ve Girişimler",
  description: "Türkiye'nin doğrulanmış üreticileri, bağımsız teknoloji girişimleri ve ücretsiz UretirAI ürünleri kataloğu.",
  alternates: { canonical: "/ekosistem/marketplace" },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ city?: string }> }) {
  const { city } = await searchParams;
  let dbEntries: StartupEntry[] = [];
  try {
    const rows = await publicContent("startup");
    dbEntries = rows.map((e) => ({
      id: e.id,
      name: e.payload.name!,
      cityCode: e.payload.cityCode!,
      description: e.payload.description!,
      website: e.payload.website ?? "",
      product: e.payload.product!,
      reviewedAt: e.published_at ?? "",
    }));
  } catch {
    dbEntries = [];
  }
  const merged = [...dbEntries, ...curatedEntries];
  return <StartupDirectory mode="marketplace" startupEntries={merged} initialCity={city} />;
}
