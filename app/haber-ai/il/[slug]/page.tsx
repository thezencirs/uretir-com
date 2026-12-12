import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/google-monetization";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppGrowthBanner } from "@/components/whatsapp-growth-banner";
import provinces from "@/lib/haber-ai/provinces.json";
import { getNewsSnapshot } from "@/lib/haber-ai/store";
import { SITE_URL } from "@/lib/seo";

type Province = { code: string; name: string; slug: string };
type PageProps = { params: Promise<{ slug: string }> };

const allProvinces = provinces as Province[];

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return allProvinces.map((p) => ({ slug: p.slug }));
}

function findProvince(slug: string): Province | undefined {
  return allProvinces.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const province = findProvince(slug);
  if (!province) {
    return { title: "İl sayfası bulunamadı", robots: { index: false, follow: false } };
  }
  const canonical = `/haber-ai/il/${province.slug}`;
  const title = `${province.name} (${province.code}) Son Dakika Haberleri, Kamu İlanları ve Konut Rehberi — HaberAI`;
  const description = `${province.name} güncel haberleri, yerel ekonomi ve üretim gelişmeleri, ${province.name} İŞKUR/belediye personel alımları, konut kira zammı ve inşaat maliyeti rehberi.`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function ProvinceSeoPage({ params }: PageProps) {
  const { slug } = await params;
  const province = findProvince(slug);
  if (!province) notFound();

  const snapshot = await getNewsSnapshot();
  const cityArticles = snapshot.articles.filter((a) => a.provinceCodes.includes(province.code));
  const displayArticles = (cityArticles.length > 0 ? cityArticles : snapshot.articles).slice(0, 12);

  const canonicalUrl = `${SITE_URL}/haber-ai/il/${province.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Üretir", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "HaberAI · 81 İl Haritası", item: `${SITE_URL}/haber-ai` },
      { "@type": "ListItem", position: 3, name: `${province.name} (${province.code})`, item: canonicalUrl },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonicalUrl}#collection`,
    name: `${province.name} Güncel Haberler, Ekonomi ve Kamu Rehberi`,
    url: canonicalUrl,
    inLanguage: "tr-TR",
    about: {
      "@type": "AdministrativeArea",
      name: province.name,
    },
    description: `${province.name} iline ait doğrulanmış kaynaklı haberler, kamu iş ilanları ve emlak/inşaat hesaplama araçları.`,
  };

  const localTools = [
    {
      badge: "KAMU İLAN & İŞKUR",
      title: `${province.name} KPSS Şartsız Kamu İşçisi & Belediye Alımları`,
      desc: `${province.name} İŞKUR e-Şube temizlik, güvenlik, şoför, hastane ve belediye personel alımı başvuru şartlarını inceleyin.`,
      href: "/memur-ai/kpss-sartsiz-kamu-isci-alimi-ve-iskur-iup",
    },
    {
      badge: "AİLE & SOSYAL YARDIM",
      title: `${province.name} e-Devlet Aile, Doğum ve Kira Destekleri`,
      desc: "Hane gelirinize göre 5.000 TL doğum yardımı, SED çocuk desteği, 150.000 TL evlilik kredisi ve fatura yardımlarını hesaplayın.",
      href: "/tesvik-ai",
    },
    {
      badge: "EMLAK & KİRA HESABI",
      title: `${province.name} TÜFE Kira Zammı, Tapu Harcı & Konut Kredisi`,
      desc: `${province.name} konut ve iş yeri yasal TÜFE kira artış oranını, %4 tapu harcını ve konut kredisi taksitlerini hesaplayın.`,
      href: "/emlak-ai",
    },
    {
      badge: "İNŞAAT & KENTSEL DÖNÜŞÜM",
      title: `${province.name} Müstakil Ev İnşaat Maliyeti & Yarısı Bizden`,
      desc: "Betonarme, çelik ve prefabrik ev m² anahtar teslim yapım maliyetini ve 1,5 milyon TL kentsel dönüşüm desteğini hesaplayın.",
      href: "/insaat-ai",
    },
  ];

  return (
    <div className="section-wrap py-10 md:py-16">
      <JsonLd data={[breadcrumbSchema, collectionSchema]} />
      <Breadcrumbs
        items={[
          { label: "HaberAI 81 İl Haritası", href: "/haber-ai" },
          { label: `${province.name} (${province.code})` },
        ]}
      />

      <header className="mt-6 rounded-3xl border hairline bg-[color:var(--surface)] p-6 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8f560]/25 px-3.5 py-1 text-xs font-extrabold text-black dark:bg-[#c8f560]/20 dark:text-[#c8f560]">
            <MapPin size={14} /> PLAKA KODU {province.code} · DOĞRULANMIŞ YEREL GÜNDEM
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
            <ShieldCheck size={15} className="text-emerald-500" /> TRT Haber &amp; Anadolu Ajansı Kaynaklı
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {province.name} Güncel Haberler, Kamu İlanları ve Konut / Ekonomi Rehberi
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
          <strong>{province.name} ({province.code})</strong> iline ilişkin birincil kaynaklarla doğrulanmış son dakika gelişmelerini, yerel ekonomi ve üretim haberlerini takip edin; {province.name} vatandaşları için kamu iş ilanları, sosyal yardımlar, kira/tapu ve inşaat maliyeti robotlarına tek ekrandan ulaşın.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/haber-ai"
            className="inline-flex items-center gap-2 rounded-xl bg-[color:var(--foreground)] px-4 py-2.5 text-xs font-extrabold text-[color:var(--background)]"
          >
            <ArrowLeft size={14} /> 81 İl İnteraktif Haritasına Dön
          </Link>
          <Link href="/finans-ai" className="inline-flex items-center gap-1.5 rounded-xl border hairline px-4 py-2.5 text-xs font-bold">
            Canlı Döviz &amp; Altın <ArrowUpRight size={14} />
          </Link>
          <Link href="/puan-ai" className="inline-flex items-center gap-1.5 rounded-xl border hairline px-4 py-2.5 text-xs font-bold">
            Banka &amp; Kart Kampanyaları <ArrowUpRight size={14} />
          </Link>
        </div>
      </header>

      <div className="my-6">
        <AdSlot slot={`province-top-${province.code}`} />
      </div>

      {/* İl Gündemi & Doğrulanmış Haberler */}
      <section className="mt-8" aria-labelledby="province-news-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">{province.name} Haber Akışı</p>
            <h2 id="province-news-heading" className="mt-1 font-display text-2xl font-bold md:text-3xl">
              {province.name} İçin Öne Çıkan Doğrulanmış Gelişmeler
            </h2>
          </div>
          <span className="text-xs text-muted">{displayArticles.length} kaynaklı kayıt</span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {displayArticles.map((article) => (
            <article key={article.id} className="flex flex-col justify-between rounded-2xl border hairline bg-[color:var(--surface)] p-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <span>{article.category}</span>
                  <span>{article.source}</span>
                </div>
                <h3 className="mt-2.5 text-base font-bold leading-snug">{article.title}</h3>
                {article.summary && <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{article.summary}</p>}
              </div>
              <div className="mt-4 flex items-center justify-between border-t hairline pt-3 text-xs">
                <time dateTime={article.publishedAt} className="text-muted">
                  {new Date(article.publishedAt).toLocaleDateString("tr-TR")}
                </time>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-extrabold hover:underline"
                >
                  Kaynağa Git <ExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Şehir Karar & Hesaplama Araçları */}
      <section className="mt-12" aria-labelledby="province-tools-heading">
        <p className="eyebrow">{province.name} Vatandaş &amp; Yatırımcı Araçları</p>
        <h2 id="province-tools-heading" className="mt-1 font-display text-2xl font-bold md:text-3xl">
          {province.name} İçin En Çok Kullanılan Hesaplama Robotları
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {localTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border hairline bg-[color:var(--surface)] p-6 transition hover:border-current"
            >
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-[#c8f560]">
                  {tool.badge}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">{tool.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tool.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold">
                Hesaplama Aracını Aç <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <WhatsAppGrowthBanner
          toolSlug="haber-ai"
          pagePath={`/haber-ai/il/${province.slug}`}
          customHeading={`${province.name} ve 81 İl Son Dakika Bültenini WhatsApp'tan Takip Edin`}
        />
      </div>

      {/* 81 İl İç Linkleme Dizini */}
      <section className="mt-12 rounded-3xl border hairline bg-[color:var(--surface)] p-6 md:p-8" aria-labelledby="all-provinces-heading">
        <h2 id="all-provinces-heading" className="font-display text-xl font-bold">
          Türkiye 81 İl Yerel Gündem ve Ekonomi Sayfaları
        </h2>
        <p className="mt-1 text-xs text-muted">Plaka koduna göre diğer illerin doğrulanmış haber ve hesaplama rehberlerine geçiş yapın.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {allProvinces.map((p) => {
            const current = p.slug === province.slug;
            return (
              <Link
                key={p.code}
                href={`/haber-ai/il/${p.slug}`}
                aria-current={current ? "page" : undefined}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  current
                    ? "border-transparent bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "hairline hover:border-current"
                }`}
              >
                {p.code} {p.name}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
