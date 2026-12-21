import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Calculator, Scale } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { InteractiveCalculator } from "@/components/calculators/interactive-calculator";
import { AdSlot as GoogleAdSlot } from "@/components/google-monetization";
import { JsonLd } from "@/components/json-ld";
import { CALCULATOR_CATALOG, getCalculatorBySlug } from "@/lib/calculators/catalog";
import { SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return CALCULATOR_CATALOG.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = getCalculatorBySlug(slug);
  if (!spec) return {};
  return {
    title: spec.title,
    description: spec.description,
    alternates: { canonical: `/hesapla/${spec.slug}` },
    openGraph: {
      title: `${spec.title} — Üretir`,
      description: spec.description,
      url: `${SITE_URL}/hesapla/${spec.slug}`,
      type: "website",
    },
  };
}

export default async function CalculatorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = getCalculatorBySlug(slug);
  if (!spec) notFound();

  const related = CALCULATOR_CATALOG.filter((c) => c.slug !== spec.slug).slice(0, 4);
  const hasAdSense = Boolean(
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT && process.env.NEXT_PUBLIC_ADSENSE_SLOT_INFEED
  );

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: spec.title,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    inLanguage: "tr-TR",
    url: `${SITE_URL}/hesapla/${spec.slug}`,
    description: spec.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spec.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="page-reveal">
      <JsonLd data={[appSchema, faqSchema]} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs
          items={[
            { label: "Hesaplayıcılar", href: "/hesapla" },
            { label: spec.h1 },
          ]}
        />

        <header className="mt-8 border-b hairline pb-10">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Calculator size={13} /> {spec.category} · {spec.parentToolName}
          </p>
          <h1 className="mt-4 display-lg">{spec.h1}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">{spec.description}</p>

          {/* GEO Short Answer Box */}
          <div className="mt-6 rounded-2xl border border-[#c8f560]/35 bg-[#c8f560]/[0.07] p-4 text-xs leading-6">
            <strong className="font-mono text-[10px] uppercase tracking-[.12em] text-[#769d32]">
              KISA CEVAP &amp; FORMÜL ÖZETİ
            </strong>
            <p className="mt-1 text-[var(--foreground)]">{spec.shortAnswer}</p>
          </div>
        </header>

        <div className="mt-8">
          <InteractiveCalculator spec={spec} />
        </div>

        {/* Optional AdSense In-Feed Slot (zero empty box when env not set) */}
        {hasAdSense && (
          <div className="mt-8">
            <GoogleAdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INFEED!} format="fluid" />
          </div>
        )}

        {/* Legal & Official Source Strip */}
        <div className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-xs leading-relaxed text-muted">
          <p className="flex items-start gap-2">
            <Scale size={15} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" />
            <span>
              <strong className="text-[var(--foreground)]">Kaynak &amp; Sorumluluk Sınırı:</strong> {spec.disclaimer}{" "}
              <span className="font-semibold text-[var(--foreground)]">Referans:</span> {spec.officialSource}.
            </span>
          </p>
        </div>

        {/* Parent Tool & AI Profile Bridges */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={spec.parentToolHref}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013]"
          >
            {spec.parentToolName} Tam Ekranı <ArrowUpRight size={13} />
          </Link>
          <Link
            href={spec.relatedAiProfileHref}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] hover:border-[#c8f560]"
          >
            {spec.relatedAiProfileName} Araştırma Ajanı <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* FAQs */}
        <section className="mt-12 border-t border-[var(--line)] pt-10">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Sık sorulan sorular</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {spec.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="text-sm font-bold leading-6 text-[var(--foreground)]">{faq.q}</h3>
                <p className="mt-2 text-xs leading-6 text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Calculators */}
        <section className="mt-12 border-t border-[var(--line)] pt-10">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold">Diğer hesaplama robotları</h2>
            <Link href="/hesapla" className="text-xs font-bold underline underline-offset-4 hover:text-[#769d32]">
              Tümü (12) →
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/hesapla/${r.slug}`}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition hover:border-[#c8f560]"
              >
                <p className="font-mono text-[10px] font-bold uppercase text-[#769d32]">{r.category}</p>
                <p className="mt-1.5 text-xs font-bold leading-5 text-[var(--foreground)]">{r.title}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
