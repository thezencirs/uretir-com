import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink, Flame, Radar, ShieldCheck, TrendingUp } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { getMarketQuotes } from "@/lib/haber-ai/markets";
import { fetchAllSectorsPulse, type SectorPulseKey } from "@/lib/live-ai-pulse";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/structured-data";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Canlı Trendler — Yapay Zekâ, Ekonomi ve Türkiye Gündem Nabzı",
  description:
    "Saatlik güncellenen canlı yapay zekâ, yerli teknoloji, devlet teşviki, memur/maaş, inşaat, emlak gündemi ve TCMB piyasa göstergeleri tek ekranda.",
  alternates: { canonical: "/trendler" },
  openGraph: {
    title: "Canlı Trendler — Türkiye & Yapay Zekâ Gündem Nabzı",
    description: "6 sektörden saatlik otomatik güncellenen kaynaklı haber ve piyasa nabzı.",
    url: "/trendler",
    type: "website",
  },
};

const SECTOR_ORDER: Array<{ key: SectorPulseKey; title: string; subtitle: string; href: string; cta: string }> = [
  {
    key: "yapay-zeka",
    title: "Yapay Zekâ & Otonom Gelişmeler",
    subtitle: "Küresel ve yerel AI haberlerinin sade Türkçe kaynağı",
    href: "/uretir-ai",
    cta: "UretirAI ile dene",
  },
  {
    key: "teknoloji-girisim",
    title: "Türkiye Teknoloji & Ar-Ge",
    subtitle: "TÜBİTAK, teknoparklar ve yerli mühendislik gündemi",
    href: "/gelismeler",
    cta: "Tüm gelişmeler",
  },
  {
    key: "tesvik-ai",
    title: "Teşvik, Aile Yardımı & KOSGEB",
    subtitle: "Yeni destek duyuruları ve başvuru güncellemeleri",
    href: "/tesvik-ai",
    cta: "TeşvikAI robotu",
  },
  {
    key: "memur-ai",
    title: "KPSS, Memur Alımı & Maaşlar",
    subtitle: "Kamu ilanları, emekli promosyonu ve maaş gündemi",
    href: "/memur-ai",
    cta: "MemurAI hesaplayıcı",
  },
  {
    key: "insaat-ai",
    title: "İnşaat, TOKİ & Kentsel Dönüşüm",
    subtitle: "Maliyet endeksi, Yarısı Bizden ve sosyal konut haberleri",
    href: "/insaat-ai",
    cta: "İnşaatAI metraj",
  },
  {
    key: "emlak-ai",
    title: "Kira, Tapu & Konut Piyasası",
    subtitle: "TÜFE kira artışı, konut kredisi ve Milli Emlak",
    href: "/emlak-ai",
    cta: "EmlakAI & EvAI",
  },
];

function formatTrTime(iso: string | null) {
  if (!iso) return "Anlık güncelleniyor";
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "2-digit",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Istanbul",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function TrendsPage() {
  const [pulse, markets] = await Promise.all([
    fetchAllSectorsPulse(4),
    getMarketQuotes().catch(() => ({ quotes: [] })),
  ]);

  const totalLiveItems = pulse.combined.length;

  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Canlı Trendler — Türkiye & Yapay Zekâ Gündem Nabzı",
            description: "Saatlik otomatik güncellenen 6 sektör gündemi ve piyasa göstergeleri.",
            path: "/trendler",
          }),
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "Canlı Trendler", path: "/trendler" },
          ]),
        ]}
      />

      <section className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Gelişmeler", href: "/gelismeler" }, { label: "Canlı Trendler" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / Canlı Otomasyon · 10 Dakikada Bir Güncellenir</p>
            <h1 className="mt-6 display-lg">
              Canlı Türkiye &amp;<br />
              <span className="italic text-[#769d32]">AI gündem nabzı.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Yapay zekâ, yerli teknoloji, teşvikler, kamu alımları, inşaat ve konut piyasasındaki son gelişmeleri
              kaynak adıyla tek ekranda izle; her başlığın yanındaki Üretir aracıyla hemen kendi hesabını yap.
            </p>
          </div>
          <aside className="border hairline bg-[var(--surface)] p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-[#769d32]">
                <Radar size={15} aria-hidden="true" /> 6 Canlı Sektör Akışı Aktif
              </span>
              <span className="font-mono text-xs text-muted">{totalLiveItems} başlık</span>
            </div>
            <p className="mt-3 text-xs leading-6 text-muted">
              Son doğrulama: <strong className="text-[var(--foreground)]">{formatTrTime(pulse.checkedAt)}</strong>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/uretir-ai#ilk-adim" className="rounded-full bg-[var(--foreground)] px-3.5 py-2 text-[11px] font-bold text-[var(--background)]">
                AI&apos;a Sor
              </Link>
              <Link href="/haber-ai" className="rounded-full border hairline px-3.5 py-2 text-[11px] font-bold">
                81 İl Haritası
              </Link>
              <Link href="/finans-ai" className="rounded-full border hairline px-3.5 py-2 text-[11px] font-bold">
                FinansAI
              </Link>
            </div>
          </aside>
        </div>

        {/* Canlı Piyasa Şeridi */}
        {markets.quotes.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {markets.quotes.map((q) => (
              <Link
                key={q.label}
                href="/finans-ai"
                className="group border hairline bg-[var(--surface)] p-5 transition hover:border-[var(--foreground)]"
              >
                <div className="flex items-center justify-between text-[11px] text-muted">
                  <span className="font-semibold uppercase tracking-[.08em]">{q.label}</span>
                  <TrendingUp size={13} className="text-[#769d32]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-3xl">
                  {q.value !== null
                    ? q.value.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    : "—"}
                  <span className="ml-1.5 font-sans text-xs font-normal text-muted">{q.unit}</span>
                </p>
                <p className="mt-2 text-[11px] text-muted">
                  {q.source} {q.asOf ? `· ${q.asOf.slice(0, 10)}` : ""}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 6 Canlı Sektör Akışı */}
      <section className="section-wrap pb-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {SECTOR_ORDER.map((sec, idx) => {
            const items = pulse.bySector[sec.key] ?? [];
            return (
              <div key={sec.key} className="flex flex-col justify-between border hairline bg-[var(--surface)] p-6 md:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-4">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                        {String(idx + 1).padStart(2, "0")} · CANLI AKIŞ
                      </span>
                      <h2 className="mt-1 font-display text-2xl">{sec.title}</h2>
                      <p className="mt-1 text-xs text-muted">{sec.subtitle}</p>
                    </div>
                    <Link
                      href={sec.href}
                      className="inline-flex items-center gap-1 rounded-full border hairline px-3 py-1.5 text-[11px] font-bold transition hover:border-[var(--foreground)]"
                    >
                      {sec.cta} <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="mt-4 divide-y divide-[color:var(--line)]">
                    {items.map((item) => (
                      <a
                        key={item.id}
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block py-3.5 transition hover:text-[#6e9630]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-sm font-semibold leading-6">{item.title}</h3>
                          <ExternalLink size={13} className="mt-1 shrink-0 text-muted group-hover:text-[#6e9630]" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-[11px] text-muted">
                          {item.sourceName}
                          {item.publishedAt ? ` · ${formatTrTime(item.publishedAt)}` : ""}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Yapay Zekâyı Anlama Köprüsü */}
      <section className="section-wrap pb-24">
        <div className="grid gap-6 border hairline bg-[#171916] p-7 text-[#f1f2eb] md:grid-cols-3 md:p-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#c8f560]">
              <Flame size={13} className="mr-1 inline" aria-hidden="true" /> Yapay Zekâyı Anla
            </p>
            <h2 className="mt-3 font-display text-3xl">Gündemi sadece okuma, kendin uygula.</h2>
            <p className="mt-3 text-xs leading-6 text-[#a9ada2]">
              Teknik terimlere boğulmadan yapay zekâyı kavramak için sözlüğümüzü, meslek rehberlerimizi ve 45 saniyelik testimizi kullan.
            </p>
          </div>
          <Link href="/ai-sozlugu" className="flex flex-col justify-between border border-white/15 p-5 transition hover:border-[#c8f560]">
            <div>
              <BookOpen size={18} className="text-[#c8f560]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl">Teknik Terimsiz AI Sözlüğü</h3>
              <p className="mt-2 text-xs leading-6 text-[#a9ada2]">36 temel kavramı günlük hayat benzetmeleri ve hazır örneklerle öğren.</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#c8f560]">Sözlüğü aç <ArrowUpRight size={13} /></span>
          </Link>
          <Link href="/ai-guvenligi" className="flex flex-col justify-between border border-white/15 p-5 transition hover:border-[#c8f560]">
            <div>
              <ShieldCheck size={18} className="text-[#c8f560]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl">Gerçek mi, Yapay Zekâ mı?</h3>
              <p className="mt-2 text-xs leading-6 text-[#a9ada2]">Sahte haber, ses klonlama ve yanlış bilgi risklerine karşı 6 pratik senaryo.</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#c8f560]">Güvenlik kalkanı <ArrowUpRight size={13} /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
