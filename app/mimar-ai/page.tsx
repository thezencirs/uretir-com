import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Layers, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MimarAiCalculator } from "@/components/calculators/mimar-ai-calculator";

export const metadata: Metadata = {
  title: "MimarAI — Boya, Seramik, Parke Metraj ve Alan Hesaplayıcı",
  description:
    "Oda ölçülerinize göre duvar boyası (litre), seramik (kutu) ve parke (paket) ihtiyacını kesim/fire payıyla anında hesaplayın; usta ve alışveriş brifi için hazır AI görevi oluşturun.",
  alternates: { canonical: "/mimar-ai" },
  openGraph: {
    title: "MimarAI — Boya, Seramik ve Parke Metraj Hesaplayıcı",
    description: "Gerçek geometri ve ürün ambalaj verisiyle boya, seramik ve parke fire hesabı.",
    url: "/mimar-ai",
    type: "website",
  },
};

export default function MimarAIPage() {
  return (
    <div className="page-reveal">
      <section className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Çözümler", href: "/cozumler" }, { label: "MimarAI" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / MimarAI · Mekân ve Metraj Yardımcısı</p>
            <h1 className="mt-6 display-lg">
              MimarAI:<br />
              <span className="italic text-[#769d32]">ölçüyle başla.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Ev tadilatı, boya, seramik veya parke seçimi öncesinde tahmine dayalı sipariş verme. Odanın net ölçülerini
              ve ürün ambalaj değerini girerek şeffaf metrajını çıkar, ardından hazır AI brifini kopyala.
            </p>
          </div>
          <aside className="border hairline bg-[color:var(--surface)] p-6">
            <p className="eyebrow flex items-center gap-2">
              <Compass size={14} className="text-[#769d32]" aria-hidden="true" />
              Şeffaf Metraj İlkesi
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Tüm hesaplar doğrudan girdiğin en, boy, yükseklik ve kutu/litre kaplama değerlerine dayanır. Uygulama
              öncesinde yüzey emiciliği ve desen yönünü ustanla teyit et.
            </p>
          </aside>
        </div>
      </section>

      <MimarAiCalculator />

      <section className="section-wrap pb-20 pt-6 md:pb-28">
        <div className="grid gap-5 border-t hairline pt-10 md:grid-cols-3">
          <div className="border hairline bg-[color:var(--surface)] p-6">
            <Layers size={18} className="text-[#769d32]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl">Kesim ve fire payı</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Düz döşemede genelde %8–10, çapraz/balıksırtı seramik ve parke döşemelerinde %12–15 kesim payı ayrılır.
            </p>
          </div>
          <div className="border hairline bg-[color:var(--surface)] p-6">
            <ShieldCheck size={18} className="text-[#769d32]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl">Ambalaj verisi esas alınır</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Her boyanın 1 litre kaplama alanı ve her seramik kutusunun m² değeri farklıdır; kutu etiketindeki rakamı
              girerek kesin sonuca ulaş.
            </p>
          </div>
          <Link
            href="/uretir-ai#ilk-adim"
            className="group flex flex-col justify-between border hairline bg-[#171916] p-6 text-[#f1f2eb] transition hover:border-[#c8f560]"
          >
            <div>
              <p className="eyebrow text-[#848b80]">UretirAI Köprüsü</p>
              <h2 className="mt-4 font-display text-2xl">Başka bir tadilat veya tasarım sorun mu var?</h2>
              <p className="mt-2 text-xs leading-6 text-[#a9ada2]">
                UretirAI Görev Dönüştürücü ile saniyede net bir Türkçe brif oluştur.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#c8f560]">
              UretirAI&apos;ye geç <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
