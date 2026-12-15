import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolShortcuts } from "@/components/tool-shortcuts";
import { categoryHubTools } from "@/lib/channel-tools";

export const metadata: Metadata = {
  title: "Hesaplama ve karşılaştırma araçları",
  description: "Emekli ve asgari ücret zammını hesapla, KPSS başvurularını planla, yol süreni belirle ve alışveriş fiyatlarını karşılaştır.",
  alternates: { canonical: "/araclar" },
  openGraph: { title: "Araçlar — Üretir", description: "Emekli ve asgari ücret zammını hesapla, KPSS başvurularını planla, yol süreni belirle ve alışveriş fiyatlarını karşılaştır.", url: "/araclar", type: "website" },
};

const tools = [
  { name: "EmekliAI", description: "Kök aylık üzerinden iki emekli zammı senaryosunu karşılaştır.", href: "/emekli-ai", color: "#789e32", status: "Hesaplama" },
  { name: "ZamAI", description: "Asgari ücret zammını veya iki maaş arasındaki yüzde farkı hesapla.", href: "/zam-ai", color: "#40958e", status: "Hesaplama" },
  { name: "MemurAI", description: "Memur alımı ve KPSS başvuru kanallarını incele, başvuru günlerini kaydet.", href: "/memur-ai", color: "#8b80c2", status: "Takvim" },
  { name: "TrafikAI", description: "Haritadaki yol süresine göre kaçta çıkman gerektiğini bul.", href: "/trafik-ai", color: "#d97835", status: "Planlama" },
  { name: "İnşaatAI", description: "Yapı tipine ve alana göre yaklaşık inşaat maliyetini hesapla.", href: "/insaat-ai", color: "#40958e", status: "Hesaplama" },
  { name: "EmlakAI", description: "Kira artışını ve tapu giderini hesapla.", href: "/emlak-ai", color: "#789e32", status: "Hesaplama" },
  { name: "UretirAI", description: "Üretim sorularını kaynaklar ve bağlantılı varlıklarla araştırın.", href: "/uretir-ai", color: "#78a5b6", status: "Bilgi temeli" },
  { name: "TesvikAI", description: "Teşvik hazırlığını resmî kaynaklar ve kontrol listeleriyle yönetin.", href: "/tesvik-ai", color: "#8b80c2", status: "Editoryal temel" },
  { name: "FiyatAI", description: "Hammadde tekliflerini ve fiyat serilerini doğru karşılaştırmayı öğrenin.", href: "/fiyat-ai", color: "#d97835", status: "Entegrasyon gelecek" },
  { name: "IhracatAI", description: "İhracat hazırlığını ve resmî destek kaynaklarını tek rotada inceleyin.", href: "/ihracat-ai", color: "#b26959", status: "Bilgi temeli" },
  { name: "InsanAI", description: "Üreten insanların katkılarını güvenilir kaynaklar ve ilişkilerle araştırın.", href: "/insan-ai", color: "#78a5b6", status: "Mimari hazır" },
  { name: "Trend Merkezi", description: "Doğrulanmış arama ve sektör sinyallerinden içerik fırsatları üretin.", href: "/trendler", color: "#d97835", status: "Kaynak bekliyor" },
];

export default function AraclarPage() {
  return <div className="page-reveal">
    <div className="section-wrap py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Araçlar" }]} />
      <div className="mt-12 grid gap-12 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-20">
        <div>
          <p className="rule-label">Üretir / Araçlar</p>
          <h1 className="mt-7 display-lg">Yapay zekâ<br /><span className="italic text-[#769d32]">araçları.</span></h1>
          <p className="mt-8 max-w-lg text-base leading-7 text-muted">İşinizi kolaylaştıran, kararlarınızı güçlendiren ve size zaman kazandıran akıllı araçlar.</p>
        </div>
        <div className="grid max-w-sm grid-cols-2 border-t hairline pt-5 text-sm">
          <div>
            <p className="font-display text-4xl">{String(tools.length + categoryHubTools.length).padStart(2, "0")}</p>
            <p className="mt-2 text-xs text-muted">Araç ve rehber</p>
          </div>
          <div>
            <p className="font-display text-4xl">{categoryHubTools.length}</p>
            <p className="mt-2 text-xs text-muted">Gündem kategorisi</p>
          </div>
        </div>
      </div>
    </div>

    <ToolShortcuts />
    <div className="section-wrap pb-20 md:pb-32">
      <h2 className="font-display text-3xl mb-8">Üretim ve keşif araçları</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool, index) => (
          <Link href={tool.href} key={tool.name} className="group border hairline p-6 transition duration-300 hover:border-[color:var(--foreground)] hover:shadow-[0_12px_40px_rgba(0,0,0,.06)] md:p-8">
            <div className="flex items-start justify-between">
              <span className="font-display text-3xl text-muted/20">{String(index + 1).padStart(2, "0")}</span>
              <span className="rounded-full border hairline px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-muted">{tool.status}</span>
            </div>
            <h2 className="mt-10 font-display text-2xl leading-none transition group-hover:text-[#6e9630]">{tool.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{tool.description}</p>
            <div className="mt-8 h-[2px] w-8 transition-all duration-500 group-hover:w-full" style={{ backgroundColor: tool.color }} />
          </Link>
        ))}
      </div>

      <div className="mt-16 border-t hairline pt-10">
        <p className="eyebrow">Öneri</p>
        <p className="mt-4 max-w-lg text-sm leading-7 text-muted">Bir araç fikriniz mi var? Bizimle paylaşın ve platformun geleceğini birlikte şekillendirelim.</p>
        <Link href="/iletisim" className="link-arrow mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em]">İletişime geçin <ArrowUpRight size={14} /></Link>
      </div>
    </div>
  </div>;
}
