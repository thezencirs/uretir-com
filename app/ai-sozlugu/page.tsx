import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlossaryBrowser } from "@/components/ai-literacy/glossary-browser";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { GLOSSARY_TERMS } from "@/lib/ai-literacy/glossary";
import { SITE_URL } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Teknik Terimsiz Yapay Zekâ Sözlüğü — 36 Kavram Sade Türkçe",
  description:
    "Yapay zekâ kavramlarını teknik jargonsuz anla: 36 temel terim için 1 cümlelik net anlam, günlük hayat benzetmesi, pratik örnek ve sık yapılan hata kalkanı.",
  alternates: { canonical: "/ai-sozlugu" },
  openGraph: {
    title: "Teknik Terimsiz AI Sözlüğü — Üretir",
    description: "36 temel yapay zekâ kavramı, günlük benzetmeler ve hemen denenebilir Türkçe örneklerle.",
    url: "/ai-sozlugu",
    type: "website",
  },
};

export default function AiGlossaryPage() {
  const definedTermSet = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${SITE_URL}/ai-sozlugu#termset`,
    name: "Üretir Teknik Terimsiz Yapay Zekâ Sözlüğü",
    description: "Herkesin anlayacağı sade Türkçe yapay zekâ kavramları sözlüğü.",
    inLanguage: "tr-TR",
    hasDefinedTerm: GLOSSARY_TERMS.map((item) => ({
      "@type": "DefinedTerm",
      name: item.term,
      description: item.shortAnswer,
      url: `${SITE_URL}/ai-sozlugu/${item.slug}`,
    })),
  };

  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          definedTermSet,
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "UretirAI", path: "/uretir-ai" },
            { name: "AI Sözlüğü", path: "/ai-sozlugu" },
          ]),
        ]}
      />

      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "UretirAI", href: "/uretir-ai" }, { label: "AI Sözlüğü" }]} />

        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / Yapay Zekâ Okuryazarlığı</p>
            <h1 className="mt-6 display-lg">
              Teknik terimsiz<br />
              <span className="italic text-[#769d32]">AI sözlüğü.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Yapay zekâ dünyasında sıkça duyduğun <strong>{GLOSSARY_TERMS.length} temel kavramı</strong> karmaşık
              İngilizce kısaltmalara boğmadan, mutfaktan ve günlük hayattan benzetmelerle 60 saniyede kavra.
            </p>
          </div>
          <div className="border hairline bg-[var(--surface)] p-6">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[#769d32]">Teoride kalma</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Kavramları öğrendikten sonra kendi mesleğine özel 5 hazır görevi aç veya 45 saniyelik testle seviyeni gör.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/meslekler" className="inline-flex items-center gap-1 rounded-full bg-[var(--foreground)] px-4 py-2 text-xs font-bold text-[var(--background)]">
                Meslek Rehberi <ArrowUpRight size={13} />
              </Link>
              <Link href="/ai-testi" className="inline-flex items-center gap-1 rounded-full border hairline px-4 py-2 text-xs font-bold">
                45 Sn AI Testi
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pb-16">
          <GlossaryBrowser terms={GLOSSARY_TERMS} />
        </div>
      </div>
    </div>
  );
}
