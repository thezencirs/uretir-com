import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import { TaskCopyCard } from "@/components/ai-literacy/task-copy-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { GLOSSARY_TERMS, getGlossaryTerm, getRelatedGlossaryTerms } from "@/lib/ai-literacy/glossary";
import { SITE_URL } from "@/lib/seo";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY_TERMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) return { title: "Kavram bulunamadı", robots: { index: false, follow: false } };
  const canonical = `/ai-sozlugu/${term.slug}`;
  return {
    title: `${term.term} Nedir? — Sade Türkçe AI Sözlüğü`,
    description: term.shortAnswer,
    alternates: { canonical },
    openGraph: {
      title: `${term.term} Nedir? (${term.plainTitle}) — Üretir`,
      description: term.shortAnswer,
      url: canonical,
      type: "article",
    },
  };
}

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) notFound();

  const related = getRelatedGlossaryTerms(term.slug);
  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    description: term.shortAnswer,
    url: `${SITE_URL}/ai-sozlugu/${term.slug}`,
    inDefinedTermSet: `${SITE_URL}/ai-sozlugu#termset`,
  };

  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          definedTermSchema,
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "AI Sözlüğü", path: "/ai-sozlugu" },
            { name: term.term, path: `/ai-sozlugu/${term.slug}` },
          ]),
          faqPageSchema(term.faq),
        ]}
      />

      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "AI Sözlüğü", href: "/ai-sozlugu" }, { label: term.term }]} />

        <Link href="/ai-sozlugu" className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-[var(--foreground)]">
          <ArrowLeft size={14} aria-hidden="true" /> Tüm AI Sözlüğü ({GLOSSARY_TERMS.length} Terim)
        </Link>

        <article className="mt-6 max-w-4xl">
          <span className="rounded-full border hairline bg-[var(--surface)] px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
            {term.category}
          </span>
          <h1 className="mt-4 display-lg">
            {term.term} <span className="italic text-[#769d32]">nedir?</span>
          </h1>
          <p className="mt-2 text-lg font-semibold text-muted">{term.plainTitle}</p>

          {/* Kısa Cevap Kutusu (GEO / AI Search Özet Formatı) */}
          <div className="mt-8 border-l-2 border-[#769d32] bg-[var(--surface)] p-6">
            <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">Kısa Cevap</p>
            <p className="mt-2 text-base leading-7">{term.shortAnswer}</p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="border hairline bg-[var(--surface)] p-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-[#769d32]">
                <Lightbulb size={15} aria-hidden="true" /> Günlük Hayat Benzetmesi
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{term.everydayAnalogy}</p>
            </section>

            <section className="border hairline bg-[var(--surface)] p-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-[#769d32]">
                <Sparkles size={15} aria-hidden="true" /> Pratik Türkiye Örneği
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{term.practicalExample}</p>
            </section>
          </div>

          <section className="mt-6 border border-amber-500/30 bg-amber-500/[0.06] p-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-amber-700 dark:text-amber-300">
              <AlertTriangle size={15} aria-hidden="true" /> Yeni Başlayanların En Sık Yaptığı Hata
            </p>
            <p className="mt-2 text-sm leading-7">{term.commonMistake}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-display text-3xl">Hemen kendin dene</h2>
            <p className="mt-2 text-sm text-muted">
              Aşağıdaki günlük Türkçe görevi tek tıkla kopyala ya da UretirAI Görev Dönüştürücü ile kendi durumuna uyarla:
            </p>
            <div className="mt-4">
              <TaskCopyCard
                title={`${term.term} — Örnek Günlük Görev`}
                scenario={term.plainTitle}
                taskText={term.tryTask}
              />
            </div>
            <Link
              href="/uretir-ai#ilk-adim"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:text-[#6e9630]"
            >
              UretirAI Görev Dönüştürücü ile genişlet <ArrowUpRight size={13} />
            </Link>
          </section>

          {/* Sık Sorulan Sorular */}
          <section className="mt-12 border-t hairline pt-8">
            <h2 className="font-display text-3xl">Sık sorulan sorular</h2>
            <div className="mt-5 space-y-4">
              {term.faq.map((f) => (
                <div key={f.question} className="border hairline bg-[var(--surface)] p-5">
                  <h3 className="text-sm font-bold">{f.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* İlgili Kavramlar */}
          {related.length > 0 && (
            <section className="mt-12 border-t hairline pt-8">
              <h2 className="font-display text-2xl">İlgili kavramlar</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/ai-sozlugu/${r.slug}`}
                    className="border hairline bg-[var(--surface)] p-4 transition hover:border-[var(--foreground)]"
                  >
                    <p className="font-display text-xl">{r.term}</p>
                    <p className="mt-1 text-xs text-muted">{r.plainTitle}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
