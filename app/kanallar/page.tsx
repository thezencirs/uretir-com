import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Scale, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ChannelsDirectoryClient } from "@/components/social-channels/channels-directory-client";
import { SOCIAL_AI_CHANNELS } from "@/lib/social-channels";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AI Kanalları & Profilleri — Dikey Postlar, Reels ve Araştırma Ajanları",
  description:
    "HukukAI, SağlıkAI, TüketiciAI, EğitimAI, KariyerAI, AileAI, VergiAI ve TarımAI: her konuda dikey 4:5 kaydırmalı gönderiler, 9:16 kısa videolar ve yasal sınırlı ön araştırma ajanları.",
  alternates: { canonical: "/kanallar" },
  openGraph: {
    title: "Üretir AI Profilleri — Dikey Akış & Araştırma Ajanları",
    description:
      "Sosyal medya alışkanlığıyla yapay zekâyı ilk kez kullanan herkes için 8 dikey AI profili: 4:5 kaydırmalı postlar, 9:16 Reels ve interaktif araştırma ajanları.",
    url: `${SITE_URL}/kanallar`,
    type: "website",
  },
};

export default function KanallarPage() {
  const totalPosts = SOCIAL_AI_CHANNELS.reduce((sum, ch) => sum + ch.carousels.length, 0);
  const totalReels = SOCIAL_AI_CHANNELS.reduce((sum, ch) => sum + ch.reels.length, 0);
  const totalPlaybooks = SOCIAL_AI_CHANNELS.reduce((sum, ch) => sum + ch.playbooks.length, 0);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Üretir AI Kanalları ve Sosyal Profilleri",
    url: `${SITE_URL}/kanallar`,
    hasPart: SOCIAL_AI_CHANNELS.map((ch) => ({
      "@type": "WebPage",
      name: `${ch.name} (${ch.handle})`,
      url: `${SITE_URL}/${ch.slug}`,
      description: ch.bio,
    })),
  };

  return (
    <div className="page-reveal">
      <JsonLd data={collectionSchema} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Çözümler", href: "/cozumler" }, { label: "AI Kanalları" }]} />

        <header className="mt-10 grid gap-8 border-b hairline pb-12 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
              <Sparkles size={13} aria-hidden="true" /> Üretir / Sosyal AI Profilleri · İnsan ile AI Arasındaki Köprü
            </p>
            <h1 className="mt-4 display-lg">
              Her konuda bir <span className="italic text-[#769d32]">AI profili.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
              Yapay zekâyı ilk kez kullanacak biri için karmaşık ekranlar yerine tanıdık bir sosyal medya deneyimi:
              her kanalın kendi profili, <strong>4:5 dikey kaydırmalı postları</strong>,{" "}
              <strong>9:16 dikey kısa videoları (Reels)</strong> ve{" "}
              <strong>sorularını yanıtlayan araştırma ajanı</strong> var.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/hukuk-ai"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
              >
                HukukAI Profilini Aç <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/saglik-ai"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                SağlıkAI Profilini Aç
              </Link>
              <Link
                href="/uretir-ai"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold text-muted transition hover:text-[var(--foreground)]"
              >
                UretirAI Başlangıç Merkezi
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">{String(SOCIAL_AI_CHANNELS.length).padStart(2, "0")}</p>
              <p className="mt-1.5 text-xs text-muted">AI Profili</p>
            </div>
            <div>
              <p className="font-display text-4xl">{totalPosts + totalReels}</p>
              <p className="mt-1.5 text-xs text-muted">Dikey Post &amp; Reels</p>
            </div>
            <div>
              <p className="font-display text-4xl">{totalPlaybooks}</p>
              <p className="mt-1.5 text-xs text-muted">Araştırma Senaryosu</p>
            </div>
          </div>
        </header>

        {/* Global Legal Shield Reminder */}
        <div className="mt-8 flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-4 text-xs leading-relaxed">
          <div className="flex items-start gap-2.5 max-w-3xl">
            <Scale size={16} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
            <p className="text-muted">
              <strong className="text-[var(--foreground)]">Profesyonel Yasal Zemin:</strong> Tüm AI profilleri genel ön
              bilgilendirme ve resmî kurumlara hazırlık amaçlıdır; avukat, hekim, mali müşavir, psikolog veya ziraat
              mühendisi tavsiyesi yerine geçmez. Somut karar ve acil durumlarda daima yetkili uzman ve resmî kurumlara
              başvurun.
            </p>
          </div>
          <Link
            href="/kullanim-kosullari#ai-kanallari-yasal-uyari"
            className="shrink-0 font-bold text-[var(--foreground)] underline underline-offset-4"
          >
            Sorumluluk Sınırlarını Oku →
          </Link>
        </div>

        <div className="mt-8">
          <ChannelsDirectoryClient channels={SOCIAL_AI_CHANNELS} />
        </div>
      </div>
    </div>
  );
}
