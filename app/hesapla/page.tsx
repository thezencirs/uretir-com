import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calculator } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { CALCULATOR_CATALOG } from "@/lib/calculators/catalog";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hesaplama Robotları — Maaş, BES, Mevduat, Kredi, MTV, DASK, Kira & Tapu",
  description:
    "Türkiye için 18 yüksek ihtiyaçlı ücretsiz hesaplama aracı: 2027 brüt-net maaş, BES %30 devlet katkısı, mevduat faizi, kredi taksiti, MTV, DASK, TÜFE kira, tapu harcı, boya/seramik/parke, kıdem, KDV ve şirket maliyeti.",
  alternates: { canonical: "/hesapla" },
  openGraph: {
    title: "Üretir Hesaplama Robotları — 18 Ücretsiz Günlük Hesaplayıcı",
    description:
      "2027 maaş, BES %30 katkı, mevduat, kredi, MTV, DASK, kira, tapu harcı, boya, seramik, parke, birim fiyat, kıdem, KDV, reel getiri ve şahıs-limited şirket kıyaslayıcı.",
    url: `${SITE_URL}/hesapla`,
    type: "website",
  },
};

export default function CalculatorsIndexPage() {
  const categories = [...new Set(CALCULATOR_CATALOG.map((c) => c.category))];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Üretir Hesaplama Robotları",
    url: `${SITE_URL}/hesapla`,
    numberOfItems: CALCULATOR_CATALOG.length,
  };

  return (
    <div className="page-reveal">
      <JsonLd data={schema} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Çözümler", href: "/cozumler" }, { label: "Hesaplayıcılar" }]} />

        <header className="mt-10 border-b hairline pb-12">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Calculator size={13} /> ÜRETİR / HESAPLAMA ROBOTLARI
          </p>
          <h1 className="mt-4 display-lg">
            Saniyeler içinde <span className="italic text-[#769d32]">net hesap.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Finans, sigorta, emlak, tadilat, çalışma hayatı ve ticaret kararlarında şeffaf formüllü{" "}
            {CALCULATOR_CATALOG.length} ücretsiz hesaplama aracı; her aracın altında o sonucu yapay zekâya
            yorumlatacak hazır Türkçe görev de bulunur.
          </p>
        </header>

        <div className="mt-10 space-y-12">
          {categories.map((cat) => (
            <section key={cat}>
              <h2 className="border-b border-[var(--line)] pb-3 font-display text-2xl font-bold md:text-3xl">{cat}</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {CALCULATOR_CATALOG.filter((c) => c.category === cat).map((calc) => (
                  <Link
                    key={calc.slug}
                    href={`/hesapla/${calc.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[#c8f560]"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#769d32]">
                        {calc.parentToolName} · {calc.relatedAiProfileName}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug group-hover:text-[#769d32]">
                        {calc.title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-muted">{calc.description}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--foreground)]">
                      Hesaplayıcıyı aç <ArrowUpRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
