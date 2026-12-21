import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Building2, ExternalLink, MapPin, Newspaper, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { getNewsSnapshot } from "@/lib/haber-ai/store";
import {
  ALL_81_PROVINCES,
  getProvinceProfileBySlug,
  getSameRegionProvinces,
} from "@/lib/provinces-atlas/data";
import { URETIR_MAP_STARTUPS } from "@/lib/uretir-map/startups";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 1800;

export function generateStaticParams() {
  return ALL_81_PROVINCES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prov = getProvinceProfileBySlug(slug);
  if (!prov) return {};
  return {
    title: `${prov.name} Ne Üretir? (${prov.code}) — Üretim, Girişimler ve Canlı Gündem`,
    description: `${prov.summary} ${prov.name} şehrindeki teknoloji girişimleri, canlı HaberAI gündemi ve ücretsiz Üretir AI araçları.`,
    alternates: { canonical: `/81-il/${prov.slug}` },
    openGraph: {
      title: `${prov.name} (${prov.code}) — 81 İl Üretim ve Girişim Atlası`,
      description: prov.summary,
      url: `${SITE_URL}/81-il/${prov.slug}`,
      type: "article",
    },
  };
}

export default async function ProvinceAtlasDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prov = getProvinceProfileBySlug(slug);
  if (!prov) notFound();

  const provinceStartups = URETIR_MAP_STARTUPS.filter((s) => s.cityCode === prov.code);
  const neighbors = getSameRegionProvinces(prov, 8);

  let cityArticles: Array<{ id: string; title: string; source: string; url: string; category: string }> = [];
  try {
    const snap = await getNewsSnapshot();
    const matched = snap.articles.filter(
      (a) =>
        a.provinceCodes.includes(prov.code) ||
        a.title.toLocaleLowerCase("tr-TR").includes(prov.name.toLocaleLowerCase("tr-TR"))
    );
    cityArticles = (matched.length > 0 ? matched : snap.articles).slice(0, 6).map((a) => ({
      id: a.id,
      title: a.title,
      source: a.source,
      url: a.url,
      category: a.category,
    }));
  } catch {
    cityArticles = [];
  }

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: `${prov.name}, Türkiye`,
    description: prov.summary,
    url: `${SITE_URL}/81-il/${prov.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `${prov.name} ne üretir ve hangi sektörlerle öne çıkar?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${prov.summary} Öne çıkan başlıca üretim alanları: ${prov.sectors.join(", ")}.`,
        },
      },
      {
        "@type": "Question",
        name: `${prov.name} şehrindeki girişimleri ve haberleri nasıl takip edebilirim?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Üretir Map (/uretir-map?city=${prov.code}) üzerinden ${prov.name} merkezli girişimleri görebilir, HaberAI (/haber-ai?city=${prov.code}) üzerinden şehrin güncel haber akışını kaynaklı izleyebilirsiniz.`,
        },
      },
    ],
  };

  return (
    <div className="page-reveal">
      <JsonLd data={[placeSchema, faqSchema]} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs
          items={[
            { label: "81 İl Atlası", href: "/81-il" },
            { label: `${prov.code} · ${prov.name}` },
          ]}
        />

        <header className="mt-8 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-10">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <MapPin size={13} /> {prov.code} · {prov.region} · 81 İL ÜRETİM ATLASI
          </p>
          <h1 className="mt-4 display-lg">
            {prov.name} <span className="italic text-[#769d32]">ne üretir?</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">{prov.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {prov.sectors.map((sec) => (
              <span
                key={sec}
                className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3.5 py-1.5 text-xs font-bold text-[var(--foreground)]"
              >
                {sec}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--line)] pt-6">
            <Link
              href={`/uretir-map?city=${prov.code}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013]"
            >
              Üretir Map&apos;te {prov.name} <ArrowUpRight size={14} />
            </Link>
            <Link
              href={`/haber-ai?city=${prov.code}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 text-xs font-bold text-[var(--foreground)]"
            >
              {prov.name} HaberAI Haritası
            </Link>
            <Link
              href="/tarim-ai"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 text-xs font-bold text-muted hover:text-[var(--foreground)]"
            >
              TarımAI &amp; ÇKS
            </Link>
            <Link
              href="/tesvik-ai"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 text-xs font-bold text-muted hover:text-[var(--foreground)]"
            >
              TeşvikAI Destekleri
            </Link>
          </div>
        </header>

        {/* Verified Startups in This Province */}
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                <Building2 size={13} /> ÜRETİR MAP · {prov.name.toLocaleUpperCase("tr-TR")} GİRİŞİMLERİ
              </p>
              <h2 className="mt-1 font-display text-2xl md:text-3xl">
                {prov.name} merkezli doğrulanmış girişim ve teknoloji merkezleri
              </h2>
            </div>
            <Link
              href={`/uretir-map?city=${prov.code}`}
              className="text-xs font-bold underline underline-offset-4 hover:text-[#769d32]"
            >
              Haritada oyla veya girişim ekle →
            </Link>
          </div>

          {provinceStartups.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {provinceStartups.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase text-[#769d32]">
                        {item.category} · {item.stage}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-muted">▲ {item.baseVotes}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold">{item.name}</h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--foreground)]">{item.tagline}</p>
                    <p className="mt-2 text-xs leading-6 text-muted">{item.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs">
                    <span className="text-muted">Kaynak: {item.verifiedSource}</span>
                    {item.internalHref ? (
                      <Link href={item.internalHref} className="font-bold text-[#769d32] hover:underline">
                        İncele →
                      </Link>
                    ) : (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#769d32] hover:underline"
                      >
                        Resmî site <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-[#c8f560]/60 bg-[var(--surface)] p-6">
              <p className="font-display text-xl font-bold">
                {prov.name} ({prov.code}) Üretir Map&apos;te ilk girişimini bekliyor!
              </p>
              <p className="mt-2 text-xs leading-6 text-muted">
                {prov.name} şehrinde geliştirdiğin yazılım, AI ürünü, oyun, tarım teknolojisi veya yerel girişim varsa
                ücretsiz olarak haritaya ekleyip öncü rozetini alabilirsin.
              </p>
              <Link
                href={`/uretir-map?city=${prov.code}`}
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013]"
              >
                {prov.name} İçin İlk Girişimi Ekle <ArrowUpRight size={13} />
              </Link>
            </div>
          )}
        </section>

        {/* Live HaberAI Province Feed */}
        {cityArticles.length > 0 && (
          <section className="mt-12 border-t border-[var(--line)] pt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                  <Newspaper size={13} /> CANLI GÜNDEM AKIŞI · HABERAİ
                </p>
                <h2 className="mt-1 font-display text-2xl md:text-3xl">{prov.name} &amp; Türkiye gündem başlıkları</h2>
              </div>
              <Link
                href={`/haber-ai?city=${prov.code}`}
                className="text-xs font-bold underline underline-offset-4 hover:text-[#769d32]"
              >
                Tüm 81 il haritası →
              </Link>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {cityArticles.map((art) => (
                <a
                  key={art.id}
                  href={art.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition hover:border-[#c8f560]"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-muted">{art.category}</span>
                    <h3 className="mt-1.5 text-sm font-semibold leading-6 group-hover:text-[#769d32]">{art.title}</h3>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-2.5 text-[11px] text-muted">
                    <span>{art.source}</span>
                    <ExternalLink size={12} />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Useful Calculators & AI Profiles Strip */}
        <section className="mt-12 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Sparkles size={13} /> {prov.name} İÇİN EN SIK KULLANILAN ÜRETİR ARAÇLARI
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/hesapla/tufe-kira-artisi" className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold hover:border-[#c8f560]">
              TÜFE Kira Artışı Hesapla
            </Link>
            <Link href="/hesapla/mevduat-faizi-getirisi" className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold hover:border-[#c8f560]">
              Mevduat Faizi Getirisi
            </Link>
            <Link href="/hesapla/ev-boyama-maliyeti" className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold hover:border-[#c8f560]">
              Ev Boyama Maliyeti
            </Link>
            <Link href="/hukuk-ai" className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold hover:border-[#c8f560]">
              HukukAI Ajanı
            </Link>
            <Link href="/saglik-ai" className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold hover:border-[#c8f560]">
              SağlıkAI Rehberi
            </Link>
            <Link href="/tuketici-ai" className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold hover:border-[#c8f560]">
              TüketiciAI Kalkanı
            </Link>
          </div>
        </section>

        {/* Same Region Neighboring Cities */}
        <section className="mt-12 border-t border-[var(--line)] pt-8">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-muted">
            {prov.region.toLocaleUpperCase("tr-TR")} BÖLGESİNDEKİ DİĞER İLLER
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {neighbors.map((nb) => (
              <Link
                key={nb.code}
                href={`/81-il/${nb.slug}`}
                className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-bold transition hover:border-[#c8f560]"
              >
                {nb.code} · {nb.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
