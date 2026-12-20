import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuzelAiPlanner } from "@/components/calculators/guzel-ai-planner";

export const metadata: Metadata = {
  title: "GüzelAI — Kişisel Bakım Takvimi ve Bütçe Planlayıcı",
  description:
    "Mevcut kişisel bakım ürünlerinle aylık gerçek bütçeni hesapla, gereksiz tekrarları gör ve sabah-akşam sırası için hazır AI görevini tek tıkla kopyala.",
  alternates: { canonical: "/guzel-ai" },
  openGraph: {
    title: "GüzelAI — Kişisel Bakım Takvimi ve Bütçe Planlayıcı",
    description: "Elindeki ürünlerle sade sabah-akşam sırası ve aylık bakım bütçesi hesabı.",
    url: "/guzel-ai",
    type: "website",
  },
};

export default function GuzelAIPage() {
  return (
    <div className="page-reveal">
      <section className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Çözümler", href: "/cozumler" }, { label: "GüzelAI" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / GüzelAI · Sade Bakım ve Bütçe Planı</p>
            <h1 className="mt-6 display-lg">
              GüzelAI:<br />
              <span className="italic text-[#769d32]">az ama düzenli.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Reklam baskısıyla gereksiz ürün biriktirmek yerine elindeki kişisel bakım ürünlerinin aylık maliyetini
              hesapla ve çakışmayan sade bir kullanım sırası oluştur.
            </p>
          </div>
          <aside className="border hairline bg-[color:var(--surface)] p-6">
            <p className="eyebrow flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#769d32]" aria-hidden="true" />
              Sınırlarımız Açık
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              GüzelAI tıbbi teşhis veya tedavi önerisi sunmaz; yalnızca bütçe ve rutin düzenleme amacıyla çalışır.
              Cilt hassasiyeti veya rahatsızlıklarında mutlaka dermatoloğa başvurun.
            </p>
          </aside>
        </div>
      </section>

      <GuzelAiPlanner />

      <section className="section-wrap pb-20 pt-4 md:pb-28">
        <Link
          href="/uretir-ai#ilk-adim"
          className="flex flex-wrap items-center justify-between gap-4 border hairline bg-[color:var(--surface)] p-6 transition hover:border-[color:var(--foreground)]"
        >
          <div>
            <p className="eyebrow">UretirAI Başlangıç Köprüsü</p>
            <p className="mt-2 font-display text-2xl">Başka bir günlük iş için hazır AI görevi oluştur</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.1em]">
            UretirAI&apos;yi Aç <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </Link>
      </section>
    </div>
  );
}
