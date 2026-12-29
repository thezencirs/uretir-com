import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BookOpen, Briefcase, ExternalLink, Radar, ShieldCheck, Sparkles } from "lucide-react";
import { AiBridgeStudio } from "@/components/ai-bridge/ai-bridge-studio";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DesktopSuiteHub } from "@/components/desktop-suite-hub";
import { galaxyPlanets } from "@/components/galaxy/galaxy-data";
import { SOCIAL_AI_CHANNELS } from "@/lib/social-channels";
import { fetchSectorPulse } from "@/lib/live-ai-pulse";
import { getDesktopManifest } from "@/lib/masaustu-store";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "UretirAI — Herkes İçin Yapay Zekâ Köprüsü, Öğrenme Merkezi ve Üretir Ürünleri",
  description:
    "Yapay zekâ ile günlük hayatın köprüsü: teknik terim olmadan Türkçe görev dönüştürücü, AI sözlüğü, meslek rehberleri, 45 saniyelik test, canlı AI gündemi ve 8 ücretsiz Üretir ürünü.",
  alternates: { canonical: "/uretir-ai" },
  openGraph: {
    title: "UretirAI — Herkes İçin Yapay Zekâ ve Üretir Ürünleri",
    description:
      "Yapay zekâyı bilmeden ilk adımını at: Türkçe görev dönüştürücü, kişisel AI yol haritası, AI sözlüğü, meslek rehberleri ve 8 ücretsiz Üretir yazılımı tek merkezde.",
    url: "/uretir-ai",
    type: "website",
  },
};

const LEARNING_CARDS = [
  {
    icon: BookOpen,
    eyebrow: "01 · Anla",
    title: "Teknik Terimsiz AI Sözlüğü",
    description: "36 yapay zekâ kavramını 1 cümlelik sade Türkçe anlamı ve günlük hayat benzetmesiyle öğren.",
    href: "/ai-sozlugu",
    cta: "Sözlüğü incele",
  },
  {
    icon: Briefcase,
    eyebrow: "02 · Uygula",
    title: "20 Meslek İçin AI Rehberi",
    description: "Öğretmen, esnaf, mimar, öğrenci, muhasebeci ve daha fazlası için 5'er kopyalanabilir günlük görev.",
    href: "/meslekler",
    cta: "Mesleğini seç",
  },
  {
    icon: Sparkles,
    eyebrow: "03 · Seviyeni Gör",
    title: "45 Saniyede AI Testi",
    description: "6 kısa soruda seviyeni öğren, kendine özel 3 adımlı başlangıç rotası ve paylaşılabilir sonuç kartı al.",
    href: "/ai-testi",
    cta: "Testi başlat",
  },
  {
    icon: ShieldCheck,
    eyebrow: "04 · Korun",
    title: "Gerçek mi, Yapay Zekâ mı?",
    description: "Ses klonlama, sahte indirim, uydurulmuş kaynak ve veri gizliliği risklerine karşı pratik kalkan.",
    href: "/ai-guvenligi",
    cta: "Senaryoları dene",
  },
];

export default async function UretirAIPage() {
  const manifest = getDesktopManifest();
  const totalAiChannels = galaxyPlanets.reduce(
    (sum, group) => sum + group.tools.filter((tool) => tool.id !== "uretir-ai").length,
    0
  );
  const [aiNews, techNews] = await Promise.all([
    fetchSectorPulse("yapay-zeka", 4),
    fetchSectorPulse("teknoloji-girisim", 2),
  ]);
  const liveFeed = [...aiNews, ...techNews].slice(0, 6);

  return (
    <div className="page-reveal">
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Araçlar", href: "/araclar" }, { label: "UretirAI" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.18fr_.82fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / UretirAI · AI ile Günlük Hayatın Köprüsü</p>
            <h1 className="mt-6 display-lg">
              UretirAI:<br />
              <span className="italic text-[#769d32]">herkes için üretir.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted">
              Yapay zekâyla yeni tanışan herkes için sakin, sade ve ücretsiz başlangıç noktası: önce{" "}
              <strong>Türkçe görev dönüştürücü</strong> ile ilk adımını at, ardından{" "}
              <strong>AI öğrenme merkezi</strong>, <strong>{manifest.apps.length} ücretsiz Üretir ürünü</strong> ve{" "}
              <strong>{totalAiChannels} kategorize AI kanalı</strong> ile işini hızlandır.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#ilk-adim"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
              >
                AI&apos;a İlk Adımı At <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a
                href="#ogrenme-merkezi"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                AI&apos;ı Anla (Sözlük &amp; Test)
              </a>
              <Link
                href="/kanallar"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                AI Profilleri ({SOCIAL_AI_CHANNELS.length})
              </Link>
              <Link
                href="/uretir-map"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                Üretir Map (81 İl)
              </Link>
              <Link
                href="/ceviri"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                Uretir Çeviri (Web + OCR)
              </Link>
              <a
                href="#urunler"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                Üretir Ürünleri ({manifest.apps.length})
              </a>
              <a
                href="#ai-kanallari"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-5 text-xs font-bold text-muted transition hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
              >
                AI Kanalları ({totalAiChannels})
              </a>
            </div>
          </div>

          <div className="grid max-w-sm grid-cols-3 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">{String(manifest.apps.length).padStart(2, "0")}</p>
              <p className="mt-2 text-xs text-muted">Üretir ürünü</p>
            </div>
            <div>
              <p className="font-display text-4xl">{String(totalAiChannels).padStart(2, "0")}</p>
              <p className="mt-2 text-xs text-muted">AI kanalı</p>
            </div>
            <div>
              <p className="font-display text-4xl">%0</p>
              <p className="mt-2 text-xs text-muted">Reklam &amp; takip</p>
            </div>
          </div>
        </div>
      </div>

      <AiBridgeStudio />

      {/* Yapay Zekâyı Anla — 4 Adımlı Öğrenme Merkezi */}
      <section id="ogrenme-merkezi" className="section-wrap scroll-mt-24 border-b hairline py-14 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="rule-label">Yapay Zekâ Okuryazarlığı</p>
            <h2 className="mt-4 font-display text-4xl leading-none md:text-5xl">
              Yapay zekâyı <span className="italic text-[#769d32]">sade Türkçe</span> anla.
            </h2>
          </div>
          <Link
            href="/kaynaklar/e-kitaplar"
            className="inline-flex items-center gap-1.5 rounded-full border hairline px-4 py-2 text-xs font-bold transition hover:border-[var(--foreground)]"
          >
            3 Ücretsiz El Kitapçığı <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_CARDS.map(({ icon: Icon, eyebrow, title, description, href, cta }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between border hairline bg-[var(--surface)] p-6 transition hover:border-[var(--foreground)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">{eyebrow}</span>
                  <Icon size={17} className="text-muted transition group-hover:text-[var(--foreground)]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl leading-tight">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted">{description}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[var(--foreground)] group-hover:text-[#6e9630]">
                {cta} <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Her Konuda Bir AI Profili — Dikey Post, Reels & Araştırma Ajanları */}
      <section className="section-wrap border-b hairline py-14 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="rule-label">Sosyal Medya Formatlı Dikey AI Kanalları</p>
            <h2 className="mt-4 font-display text-4xl leading-none md:text-5xl">
              Her konuda bir <span className="italic text-[#769d32]">AI profili ve ajanı.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              HukukAI, SağlıkAI, TüketiciAI ve daha fazlası: her birinin kendi profili, 4:5 kaydırmalı postları, 9:16
              kısa videoları (Reels) ve yasal sınırlı soru-cevap araştırma ajanı var.
            </p>
          </div>
          <Link
            href="/kanallar"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
          >
            Tüm AI Profilleri &amp; Akış <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_AI_CHANNELS.map((ch) => (
            <Link
              key={ch.slug}
              href={`/${ch.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[#c8f560]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-black"
                    style={{
                      backgroundColor: ch.avatarBg,
                      color: ch.accent,
                      border: `2px solid ${ch.accent}`,
                    }}
                  >
                    {ch.monogram}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-xl font-bold group-hover:text-[#769d32]">{ch.name}</p>
                    <p className="truncate font-mono text-[10px] text-muted">{ch.handle}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-5 text-muted">{ch.shortTagline}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3 text-[11px] font-bold">
                <span className="text-muted">4:5 · 9:16 · Ajan</span>
                <span className="inline-flex items-center gap-1 text-[#769d32]">
                  Profili aç <ArrowUpRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bugün Yapay Zekâ Dünyasında Ne Oldu? — Canlı Otomatik Akış */}
      {liveFeed.length > 0 && (
        <section className="section-wrap border-b hairline py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                <Radar size={13} aria-hidden="true" /> Otomatik Canlı AI Akışı
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">Bugün yapay zekâ dünyasında öne çıkanlar</h2>
            </div>
            <Link
              href="/trendler"
              className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:text-[#6e9630]"
            >
              6 Sektör Canlı Trend Nabzı <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {liveFeed.map((item) => (
              <a
                key={item.id}
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border hairline bg-[var(--surface)] p-5 transition hover:border-[var(--foreground)]"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-muted">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold leading-6 group-hover:text-[#6e9630]">{item.title}</h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t hairline pt-3 text-[11px] text-muted">
                  <span>{item.sourceName}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <DesktopSuiteHub manifest={manifest} showAiChannels />
    </div>
  );
}
