import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { TaskCopyCard } from "@/components/ai-literacy/task-copy-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PROFESSION_GUIDES, getProfessionGuide } from "@/lib/ai-literacy/professions";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROFESSION_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getProfessionGuide(slug);
  if (!guide) return { title: "Rehber bulunamadı", robots: { index: false, follow: false } };
  const canonical = `/meslekler/${guide.slug}`;
  return {
    title: `${guide.title} — 5 Hazır Günlük Görev`,
    description: guide.shortAnswer,
    alternates: { canonical },
    openGraph: {
      title: `${guide.title} — Üretir`,
      description: guide.shortAnswer,
      url: canonical,
      type: "article",
    },
  };
}

export default async function ProfessionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getProfessionGuide(slug);
  if (!guide) notFound();

  const others = PROFESSION_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 6);

  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "Meslek Rehberi", path: "/meslekler" },
            { name: guide.shortTitle, path: `/meslekler/${guide.slug}` },
          ]),
          faqPageSchema(guide.faq),
        ]}
      />

      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Meslek Rehberi", href: "/meslekler" }, { label: guide.shortTitle }]} />

        <Link href="/meslekler" className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-[var(--foreground)]">
          <ArrowLeft size={14} aria-hidden="true" /> Tüm Meslek Rehberleri ({PROFESSION_GUIDES.length})
        </Link>

        <article className="mt-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border hairline bg-[var(--surface)] px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
              {guide.sector}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#c8f560]/25 px-3 py-1 text-[11px] font-bold text-[#4e6a1d] dark:text-[#c8f560]">
              <Clock size={12} aria-hidden="true" /> Tahmini haftada {guide.weeklyHoursSaved.min}–{guide.weeklyHoursSaved.max} saat zaman kazanımı
            </span>
          </div>

          <h1 className="mt-4 display-lg">{guide.title}</h1>

          <div className="mt-8 border-l-2 border-[#769d32] bg-[var(--surface)] p-6">
            <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">Kısa Özet</p>
            <p className="mt-2 text-base leading-7">{guide.shortAnswer}</p>
            <p className="mt-3 text-xs leading-6 text-muted">
              <Sparkles size={13} className="mr-1 inline text-[#769d32]" aria-hidden="true" />
              <strong>İlk gün ipucu:</strong> {guide.beginnerTip}
            </p>
          </div>

          <section className="mt-10">
            <h2 className="font-display text-3xl">Kopyala ve hemen kullan: 5 hazır günlük görev</h2>
            <p className="mt-2 text-sm text-muted">
              Köşeli parantez içindeki yerleri kendi bilgilerinle değiştirip herhangi bir yapay zekâ asistanına yapıştırabilirsin.
            </p>
            <div className="mt-6 space-y-4">
              {guide.readyTasks.map((task, idx) => (
                <TaskCopyCard
                  key={task.title}
                  title={`${idx + 1}. ${task.title}`}
                  scenario={task.scenario}
                  taskText={task.taskText}
                  timeSavedMinutes={task.timeSavedMinutes}
                />
              ))}
            </div>
          </section>

          <section className="mt-10 border border-amber-500/30 bg-amber-500/[0.06] p-6">
            <h2 className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[.1em] text-amber-700 dark:text-amber-300">
              <AlertTriangle size={16} aria-hidden="true" /> Bu Meslekte Yapılmaması Gereken 3 Hata
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6">
              {guide.threeMistakes.map((mistake) => (
                <li key={mistake} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" aria-hidden="true" />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-3xl">Bu meslek için önerilen Üretir araçları</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {guide.recommendedTools.map((tool) => (
                <Link
                  key={tool.href + tool.label}
                  href={tool.href}
                  className="group flex flex-col justify-between border hairline bg-[var(--surface)] p-5 transition hover:border-[var(--foreground)]"
                >
                  <div>
                    <p className="font-display text-2xl group-hover:text-[#6e9630]">{tool.label}</p>
                    <p className="mt-2 text-xs leading-6 text-muted">{tool.reason}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold">
                    Aracı aç <ArrowUpRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12 border-t hairline pt-8">
            <h2 className="font-display text-3xl">Sık sorulan sorular</h2>
            <div className="mt-5 space-y-4">
              {guide.faq.map((f) => (
                <div key={f.question} className="border hairline bg-[var(--surface)] p-5">
                  <h3 className="text-sm font-bold">{f.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 border-t hairline pt-8">
            <h2 className="font-display text-2xl">Diğer meslek rehberleri</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/meslekler/${o.slug}`} className="border hairline bg-[var(--surface)] p-4 text-sm font-semibold hover:border-[var(--foreground)]">
                  {o.shortTitle} →
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
