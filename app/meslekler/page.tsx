import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PROFESSION_GUIDES } from "@/lib/ai-literacy/professions";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Mesleklere Göre Yapay Zekâ Başlangıç Rehberi — 20 Meslek, 100 Hazır Görev",
  description:
    "Öğretmen, esnaf, mimar, muhasebeci, emlakçı, avukat, öğrenci ve 13 meslek daha: her meslek için kopyalanabilir 5 günlük Türkçe yapay zekâ görevi ve hata kalkanı.",
  alternates: { canonical: "/meslekler" },
  openGraph: {
    title: "Mesleklere Göre Yapay Zekâ Rehberi (20 Meslek) — Üretir",
    description: "20 farklı meslek ve yaşam rolü için 100 hazır Türkçe yapay zekâ görevi.",
    url: "/meslekler",
    type: "website",
  },
};

export default function ProfessionsPage() {
  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Mesleklere Göre Yapay Zekâ Başlangıç Rehberi",
            description: "20 meslek için 100 kopyalanabilir günlük Türkçe AI görevi.",
            path: "/meslekler",
          }),
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "UretirAI", path: "/uretir-ai" },
            { name: "Meslek Rehberi", path: "/meslekler" },
          ]),
        ]}
      />

      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "UretirAI", href: "/uretir-ai" }, { label: "Meslek Rehberi" }]} />

        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / Mesleklere Göre AI</p>
            <h1 className="mt-6 display-lg">
              Mesleğin için<br />
              <span className="italic text-[#769d32]">5 hazır AI görevi.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Yapay zekâyı nereden kullanacağını düşünmene gerek yok. Kendi mesleğini veya günlük rolünü seç;{" "}
              <strong>{PROFESSION_GUIDES.length} meslek, {PROFESSION_GUIDES.length * 5} kopyalanabilir Türkçe görev</strong>{" "}
              ve dikkat etmen gereken 3 kritik hatayla bugün hemen başla.
            </p>
          </div>
          <div className="grid max-w-sm grid-cols-2 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">{PROFESSION_GUIDES.length}</p>
              <p className="mt-2 text-xs text-muted">Meslek rehberi</p>
            </div>
            <div>
              <p className="font-display text-4xl">{PROFESSION_GUIDES.length * 5}</p>
              <p className="mt-2 text-xs text-muted">Hazır Türkçe görev</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSION_GUIDES.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/meslekler/${guide.slug}`}
              className="group flex flex-col justify-between border hairline bg-[var(--surface)] p-6 transition hover:border-[var(--foreground)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl leading-none text-muted/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border hairline bg-[var(--background)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.08em] text-muted">
                    {guide.sector}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl leading-tight group-hover:text-[#6e9630]">{guide.shortTitle}</h2>
                <p className="mt-2 text-xs leading-6 text-muted">{guide.shortAnswer}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t hairline pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-muted">
                  <Clock size={12} className="text-[#769d32]" aria-hidden="true" />
                  Haftada ~{guide.weeklyHoursSaved.min}–{guide.weeklyHoursSaved.max} saat
                </span>
                <span className="inline-flex items-center gap-1 font-bold">
                  <Briefcase size={12} aria-hidden="true" /> 5 görev <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
