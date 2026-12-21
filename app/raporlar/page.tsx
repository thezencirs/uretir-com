import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3, ExternalLink, Radar } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { getMarketQuotes } from "@/lib/haber-ai/markets";
import { fetchAllSectorsPulse, type SectorPulseKey } from "@/lib/live-ai-pulse";
import { SOCIAL_AI_CHANNELS } from "@/lib/social-channels";
import { computeProvinceCounts, URETIR_MAP_STARTUPS } from "@/lib/uretir-map/startups";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Haftalık Veri Gazeteciliği & Canlı Türkiye Raporu",
  description:
    "Üretir otonom veri ağından haftalık canlı Türkiye özeti: piyasa göstergeleri, 6 sektör gündem nabzı, 81 il girişim yoğunluğu ve haftanın hesaplayıcı gündemi.",
  alternates: { canonical: "/raporlar" },
  openGraph: {
    title: "Haftalık Veri Gazeteciliği Raporu — Üretir",
    description:
      "Canlı piyasa göstergeleri, 6 sektör haber nabzı ve 81 il Türkiye girişim istatistiklerinden derlenen haftalık açık rapor.",
    url: `${SITE_URL}/raporlar`,
    type: "article",
  },
};

const SECTORS: Array<{ key: SectorPulseKey; label: string }> = [
  { key: "yapay-zeka", label: "Yapay Zekâ" },
  { key: "teknoloji-girisim", label: "Teknoloji & Girişim" },
  { key: "tesvik-ai", label: "Teşvik & Destek" },
  { key: "memur-ai", label: "Kamu & Maaş" },
  { key: "insaat-ai", label: "İnşaat & TOKİ" },
  { key: "emlak-ai", label: "Emlak & Kira" },
];

export default async function WeeklyReportsPage() {
  const [markets, pulse] = await Promise.all([
    getMarketQuotes().catch(() => ({ quotes: [] })),
    fetchAllSectorsPulse(3).catch(() => ({
      checkedAt: null,
      bySector: {} as Record<SectorPulseKey, Array<{ id: string; title: string; sourceUrl: string; sourceName: string }>>,
      combined: [],
    })),
  ]);

  const counts = computeProvinceCounts(URETIR_MAP_STARTUPS);
  const topCities = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const nowTr = new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  }).format(new Date());

  const schema = {
    "@context": "https://schema.org",
    "@type": "Report",
    name: "Üretir Haftalık Canlı Veri Gazeteciliği Raporu",
    url: `${SITE_URL}/raporlar`,
    dateModified: new Date().toISOString(),
    publisher: { "@type": "Organization", name: "Üretir", url: SITE_URL },
  };

  return (
    <div className="page-reveal">
      <JsonLd data={schema} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Gelişmeler", href: "/gelismeler" }, { label: "Veri Raporları" }]} />

        <header className="mt-10 border-b hairline pb-12">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <BarChart3 size={13} /> OTOMATİK VERİ GAZETECİLİĞİ · SON GÜNCELLEME: {nowTr} TSİ
          </p>
          <h1 className="mt-4 display-lg">
            Haftalık <span className="italic text-[#769d32]">canlı Türkiye raporu.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Üretir&apos;in saatlik ve haftalık çalışan açık veri kaynaklarından otomatik derlenen özet: piyasa
            göstergeleri, 6 sektör nabzı, Üretir Map şehir yoğunluğu ve en sık kullanılan karar araçları.
          </p>
        </header>

        {/* Live Market Snapshot */}
        {markets.quotes.length > 0 && (
          <section className="mt-10">
            <div className="flex items-end justify-between gap-3">
              <h2 className="font-display text-2xl font-bold md:text-3xl">1. Piyasa Gösterge Özeti</h2>
              <Link href="/finans-ai" className="text-xs font-bold underline underline-offset-4 hover:text-[#769d32]">
                FinansAI tam ekran →
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {markets.quotes.map((q) => (
                <div key={q.label} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-muted">{q.label}</p>
                  <p className="mt-2 font-display text-2xl font-bold">
                    {q.value !== null
                      ? `${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(q.value)} ${q.unit}`
                      : "Güncelleniyor"}
                  </p>
                  <p className="mt-1 text-[11px] text-muted">{q.source}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Ecosystem & Startup Map Pulse */}
        <section className="mt-12 border-t border-[var(--line)] pt-10">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-bold md:text-3xl">2. Üretir Map &amp; AI Ekosistem Özeti</h2>
            <Link href="/uretir-map" className="text-xs font-bold underline underline-offset-4 hover:text-[#769d32]">
              81 il haritasını aç →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[10px] font-bold uppercase text-[#769d32]">ÜRETİR MAP</p>
              <p className="mt-2 font-display text-4xl font-bold">{URETIR_MAP_STARTUPS.length}</p>
              <p className="mt-1 text-xs text-muted">
                {Object.keys(counts).length}/81 ilde doğrulanmış girişim ve teknopark ({topCities.length} lider il)
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[10px] font-bold uppercase text-[#769d32]">DİKEY AI PROFİLLERİ</p>
              <p className="mt-2 font-display text-4xl font-bold">{SOCIAL_AI_CHANNELS.length}</p>
              <p className="mt-1 text-xs text-muted">
                24 adet 4:5 post, 24 adet 9:16 Reels ve 48 araştırma ajanı senaryosu
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[10px] font-bold uppercase text-[#769d32]">HESAPLAMA &amp; 81 İL</p>
              <p className="mt-2 font-display text-4xl font-bold">93</p>
              <p className="mt-1 text-xs text-muted">81 il üretim atlası + 12 ücretsiz yüksek talep hesaplama robotu</p>
            </div>
          </div>
        </section>

        {/* 6-Sector Live Editorial Pulse */}
        <section className="mt-12 border-t border-[var(--line)] pt-10">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                <Radar size={12} /> CANLI SEKTÖR DERLEMESİ
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">3. Haftanın 6 Sektör Başlıkları</h2>
            </div>
            <Link href="/trendler" className="text-xs font-bold underline underline-offset-4 hover:text-[#769d32]">
              Canlı Trendler →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sec) => {
              const items = pulse.bySector[sec.key] ?? [];
              return (
                <div key={sec.key} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#769d32]">{sec.label}</p>
                  {items.length > 0 ? (
                    <ul className="mt-3 space-y-3">
                      {items.map((item) => (
                        <li key={item.id} className="border-b border-[var(--line)] pb-2.5 last:border-b-0 last:pb-0">
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-start justify-between gap-2 text-xs font-semibold leading-5 hover:text-[#769d32]"
                          >
                            <span>{item.title}</span>
                            <ExternalLink size={12} className="mt-0.5 shrink-0 text-muted" />
                          </a>
                          <p className="mt-1 text-[10px] text-muted">{item.sourceName}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-xs text-muted">Sektör akışı bir sonraki senkronizasyonda güncellenecek.</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap gap-3 border-t border-[var(--line)] pt-8">
          <Link
            href="/hesapla"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013]"
          >
            12 Hesaplama Robotu <ArrowUpRight size={13} />
          </Link>
          <Link
            href="/81-il"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] px-5 text-xs font-bold"
          >
            81 İl Üretim Atlası
          </Link>
          <Link
            href="/blog"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] px-5 text-xs font-bold text-muted hover:text-[var(--foreground)]"
          >
            Blog Arşivi
          </Link>
        </div>
      </div>
    </div>
  );
}
