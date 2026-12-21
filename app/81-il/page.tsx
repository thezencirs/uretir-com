import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ALL_81_PROVINCES } from "@/lib/provinces-atlas/data";
import { computeProvinceCounts, MAP_REGIONS, URETIR_MAP_STARTUPS } from "@/lib/uretir-map/startups";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "81 İl Ne Üretir? — Türkiye Şehir Üretim, Girişim ve Gündem Atlası",
  description:
    "Adana'dan Düzce'ye Türkiye'nin 81 ilinin üretim sektörleri, yerel teknoloji girişimleri, canlı şehir gündemi ve resmî karar araçları tek atlasta.",
  alternates: { canonical: "/81-il" },
  openGraph: {
    title: "81 İl Ne Üretir? — Üretir Türkiye Atlası",
    description: "Türkiye'nin 81 ili için üretim profili, canlı haberler ve Üretir Map girişim bağlantıları.",
    url: `${SITE_URL}/81-il`,
    type: "website",
  },
};

export default function EightyOneProvincesPage() {
  const startupCounts = computeProvinceCounts(URETIR_MAP_STARTUPS);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "81 İl Ne Üretir? — Türkiye Şehir Üretim Atlası",
    url: `${SITE_URL}/81-il`,
    numberOfItems: 81,
  };

  return (
    <div className="page-reveal">
      <JsonLd data={schema} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Ekosistem", href: "/ekosistem" }, { label: "81 İl Atlası" }]} />

        <header className="mt-10 grid gap-8 border-b hairline pb-12 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
              <Compass size={13} aria-hidden="true" /> 81 İL NE ÜRETİR? · TÜRKİYE ŞEHİR ATLASI
            </p>
            <h1 className="mt-4 display-lg">
              81 il, <span className="italic text-[#769d32]">81 üretim hikâyesi.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
              Türkiye&apos;nin her ili için temiz ve güncel şehir sayfası: öne çıkan üretim sektörleri, o şehrin
              doğrulanmış girişimleri (Üretir Map) ve canlı HaberAI şehir gündemi tek yerde.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/uretir-map"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013]"
              >
                İnteraktif Üretir Map <ArrowUpRight size={13} />
              </Link>
              <Link
                href="/haber-ai"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--foreground)]"
              >
                81 İl HaberAI Haritası
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">81</p>
              <p className="mt-1.5 text-xs text-muted">Şehir sayfası</p>
            </div>
            <div>
              <p className="font-display text-4xl">07</p>
              <p className="mt-1.5 text-xs text-muted">Coğrafi bölge</p>
            </div>
            <div>
              <p className="font-display text-4xl">{URETIR_MAP_STARTUPS.length}</p>
              <p className="mt-1.5 text-xs text-muted">Harita girişimi</p>
            </div>
          </div>
        </header>

        <div className="mt-10 space-y-12">
          {MAP_REGIONS.map((region) => {
            const list = ALL_81_PROVINCES.filter((p) => p.region === region);
            return (
              <section key={region}>
                <div className="flex items-baseline justify-between border-b border-[var(--line)] pb-3">
                  <h2 className="font-display text-2xl font-bold md:text-3xl">{region}</h2>
                  <span className="font-mono text-xs text-muted">{list.length} il</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {list.map((prov) => {
                    const count = startupCounts[prov.code] ?? 0;
                    return (
                      <Link
                        key={prov.code}
                        href={`/81-il/${prov.slug}`}
                        className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition hover:border-[#c8f560]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#769d32]">
                              <MapPin size={12} /> {prov.code}
                            </span>
                            {count > 0 && (
                              <span className="rounded-full bg-[#c8f560]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#769d32]">
                                {count} girişim
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 font-display text-xl font-bold group-hover:text-[#769d32]">
                            {prov.name}
                          </h3>
                          <p className="mt-1.5 text-[11px] leading-5 text-muted">{prov.sectors.join(" · ")}</p>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--foreground)]">
                          Şehir atlası <ArrowUpRight size={12} />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
