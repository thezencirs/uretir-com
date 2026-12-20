import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolShortcuts } from "@/components/tool-shortcuts";
import { channelTools } from "@/lib/channel-tools";

export const metadata: Metadata = {
  title: "Araçlar",
  description: "Haber, finans, kart kampanyaları, fiyat geçmişi, otomobil ve konut araştırması: Üretir araçları ve WhatsApp kanalları.",
  alternates: { canonical: "/araclar" },
  openGraph: { title: "Araçlar — Üretir", description: "Haber, finans, kart kampanyaları, fiyat geçmişi, otomobil ve konut araştırması: Üretir araçları ve WhatsApp kanalları.", url: "/araclar", type: "website" },
};

const tools = [
  { name: "OyunAI", description: "Oyun indirimlerini izleyin ve reklamsız Memo hafıza oyununu oynayın.", href: "/oyun-ai", color: "#4f46e5", status: "Kullanıma açık" },
  { name: "FiyatAI", description: "Farklı gramaj ve paketlerin gerçek birim fiyatını anında hesaplayın.", href: "/fiyat-ai", color: "#d97835", status: "Kullanıma açık" },
  { name: "MimarAI", description: "Oda ölçüsüne göre boya, seramik ve parke fire hesabını çıkarın.", href: "/mimar-ai", color: "#c8a97e", status: "Kullanıma açık" },
  { name: "TeşvikAI", description: "KOSGEB ve TÜBİTAK hazırlığını resmî kaynaklar ve kontrol listesiyle yönetin.", href: "/tesvik-ai", color: "#8b80c2", status: "Kullanıma açık" },
  { name: "İhracatAI", description: "FOB/CIF birim maliyet tablosu ve ilk ihracat belge hazırlığını tamamlayın.", href: "/ihracat-ai", color: "#b26959", status: "Kullanıma açık" },
  { name: "GüzelAI", description: "Elindeki bakım ürünleriyle aylık bütçe ve sabah-akşam sırasını planlayın.", href: "/guzel-ai", color: "#e07a9a", status: "Kullanıma açık" },
  { name: "İnsanAI", description: "Mülakat provası, zor konuşma hazırlığı ve üreten insanlar arşivi.", href: "/insan-ai", color: "#78a5b6", status: "Kullanıma açık" },
  { name: "MagazinAI", description: "Gündem başlıklarını 5 soruda kaynak kontrolünden geçirip sadeleştirin.", href: "/magazin-ai", color: "#b15c89", status: "Kullanıma açık" },
  { name: "Trend Merkezi", description: "Doğrulanmış arama ve sektör sinyallerinden içerik fırsatları üretin.", href: "/trendler", color: "#d97835", status: "Bilgi mimarisi" },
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
            <p className="font-display text-4xl">{String(tools.length + channelTools.length).padStart(2, "0")}</p>
            <p className="mt-2 text-xs text-muted">Toplam araç</p>
          </div>
          <div>
            <p className="font-display text-4xl">07</p>
            <p className="mt-2 text-xs text-muted">Bilgi merkezi</p>
          </div>
        </div>
      </div>
    </div>

    <ToolShortcuts />
    <div className="section-wrap pb-20 md:pb-32">
      <Link
        href="/uretir-ai"
        className="mb-12 flex flex-wrap items-center justify-between gap-6 border hairline bg-[color:var(--surface)] p-6 transition hover:border-[color:var(--foreground)] md:p-8"
      >
        <div>
          <p className="eyebrow">UretirAI · 6 Üretir Ürünü &amp; AI Köprüsü</p>
          <h2 className="mt-3 font-display text-3xl leading-none">
            UretirAI <span className="italic text-[#769d32]">Ürünleri (6 Uygulama)</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            UretirPin, UretirLine, UretirRef, Uretir Arşiv, Uretir Oku ve Uretir Studio — SHA-256 doğrulamalı, reklamsız, tek tıkla güncellenen Üretir ürünleri ve tüm AI kanalları tek merkezde.
          </p>
        </div>
        <span className="inline-flex min-h-11 items-center gap-2 bg-[color:var(--foreground)] px-5 text-xs font-bold uppercase tracking-[.12em] text-[color:var(--background)]">
          UretirAI&apos;yi Aç <ArrowUpRight size={14} />
        </span>
      </Link>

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
