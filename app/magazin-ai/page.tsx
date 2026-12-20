import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MagazinAiHelper } from "@/components/calculators/magazin-ai-helper";

export const metadata: Metadata = {
  title: "MagazinAI — İddia, Kaynak Kontrolü ve Sade Gündem Özeti",
  description:
    "Kültür, medya ve dijital gündem başlıklarını 5 soruda doğrula; söylenti ile olguyu ayıran hazır Türkçe AI özetleme görevini tek tıkla kopyala.",
  alternates: { canonical: "/magazin-ai" },
  openGraph: {
    title: "MagazinAI — Kaynak Kontrolü ve Sade Gündem Özeti",
    description: "Paylaşmadan önce 5 soruda kaynak doğrula ve sade gündem özeti AI görevi oluştur.",
    url: "/magazin-ai",
    type: "website",
  },
};

const PRINCIPLES = [
  "Söylenti, doğrulanmamış dedikodu ve özel hayat ihlali içeren içerikler üretilmez.",
  "Her haber veya kültürel gündem başlığı birincil açıklama ve tarih bağlamıyla okunur.",
  "Yapay zekâdan özet istenirken olgu ile yorum birbirinden ayrı yazdırılır.",
];

export default function MagazinAIPage() {
  return (
    <div className="page-reveal">
      <section className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Araçlar", href: "/araclar" }, { label: "MagazinAI" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / MagazinAI · Kültür ve Gündem Doğrulama</p>
            <h1 className="mt-6 display-lg">
              MagazinAI:<br />
              <span className="italic text-[#b15c89]">söylentiyi ayır.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Hızı doğruluğun önüne koymadan; kültür, ekran, müzik ve dijital gündem başlıklarını kaynak, tarih ve
              bağlam filtresinden geçir.
            </p>
          </div>
          <aside className="border hairline bg-[color:var(--surface)] p-6">
            <p className="eyebrow flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#b15c89]" aria-hidden="true" />
              Editoryal Güvenlik
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              MagazinAI kişilik haklarına ve özel hayata saygılıdır; kesinleşmemiş iddiaları gerçek gibi sunmaz.
            </p>
          </aside>
        </div>
      </section>

      <MagazinAiHelper />

      <section className="section-wrap pb-20 pt-4 md:pb-28">
        <div className="grid gap-5 border-t hairline pt-10 md:grid-cols-3">
          {PRINCIPLES.map((text, idx) => (
            <div key={text} className="border hairline bg-[color:var(--surface)] p-6">
              <span className="font-display text-3xl text-muted/30">0{idx + 1}</span>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-muted">
                <CheckCircle2 size={16} className="mt-1 shrink-0 text-[#b15c89]" aria-hidden="true" />
                <span>{text}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/haber-ai"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[color:var(--foreground)] px-5 text-xs font-bold text-[color:var(--background)]"
          >
            81 İl HaberAI Haritası <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link
            href="/uretir-ai#ilk-adim"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border hairline px-5 text-xs font-bold"
          >
            UretirAI Başlangıç Merkezi <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
