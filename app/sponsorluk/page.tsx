import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3, CheckCircle2, Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SponsorBriefForm } from "@/components/sponsor-brief-form";
import { CALCULATOR_CATALOG } from "@/lib/calculators/catalog";
import { SOCIAL_AI_CHANNELS } from "@/lib/social-channels";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Sponsorluk, Reklam & Medya Kiti",
  description:
    "Üretir.com B2B sponsorluk paketleri, yüksek niyetli finans/emlak/sigorta/vergi hesaplayıcı yerleşimleri, Üretir Map öne çıkan girişim vitrini ve şeffaf iş birliği ilkeleri.",
  alternates: { canonical: "/sponsorluk" },
  openGraph: {
    title: "Üretir.com Sponsorluk, Reklam & Medya Kiti",
    description:
      "81 il kapsama alanı, 18 finans/emlak/sigorta hesaplayıcı, 24 AI kanalı ve 8 dikey AI profiliyle yüksek niyetli Türkiye kitlesine şeffaf biçimde ulaşın.",
    url: `${SITE_URL}/sponsorluk`,
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

const METRICS = [
  { value: "367+", label: "İndekslenen temiz URL", sub: "Google Search Console doğrulanmış" },
  { value: "81 İl", label: "Türkiye üretim & gündem ağı", sub: "/81-il · /haber-ai · /uretir-map" },
  { value: `${CALCULATOR_CATALOG.length}`, label: "Yüksek niyetli hesaplayıcı", sub: "Maaş, BES, kredi, MTV, DASK, tapu" },
  { value: `24 + ${SOCIAL_AI_CHANNELS.length}`, label: "AI kanalı & dikey profil", sub: "Günlük karar anında aktif erişim" },
];

const PACKAGES = [
  {
    code: "PAKET 01",
    title: "Kategori & Hesaplayıcı Sponsorluğu",
    audience: "Bankalar, Fintekler, Sigorta Şirketleri, Emlak/İnşaat ve Otomotiv Markaları",
    placements: [
      "Hedef yüksek niyetli sayfalarda (ör. /hesapla/kredi-taksit-hesaplama, /hesapla/dask-ve-konut-sigortasi-tahmini, /emlak-ai, /finans-ai) sonuç kartının hemen altında tekil sponsor bandı",
      "Tam şeffaf 'Sponsorlu İş Birliği' etiketi ve rel=\"sponsored noopener noreferrer\" bağlantısı",
      "Aylık GA4 tıklama ve gösterim özet raporu",
    ],
    idealFor: "Satın alma ve karşılaştırma kararının tam anında marka görünürlüğü",
  },
  {
    code: "PAKET 02",
    title: "Üretir Map — Öne Çıkan Girişim Vitrini",
    audience: "Yerli SaaS, Yapay Zekâ Girişimleri, Teknopark Şirketleri ve KOBİ Ürünleri",
    placements: [
      "/uretir-map 81 İl Türkiye Girişim Haritası'nda doğrulama rozetli öne çıkan konum",
      "İlgili ilin /81-il/[sehir] atlas sayfasında ve haftalık /raporlar bülteninde editöryal tanıtım",
      "Doğrudan ürün sayfasına yönlendiren temiz UTM bağlantısı",
    ],
    idealFor: "İlk 1.000 kurumsal kullanıcıya ve erken benimseyicilere ulaşmak isteyen girişimler",
  },
  {
    code: "PAKET 03",
    title: "Haftalık Veri Raporu & AI Okuryazarlık Sponsorluğu",
    audience: "Eğitim Platformları, Bulut/Yazılım Sağlayıcıları ve Kurumsal İK Markaları",
    placements: [
      "/raporlar haftalık otomatik veri gazeteciliği sayısı + e-posta bülteni üst sponsorluk",
      "/ai-sozlugu, /meslekler ve /kaynaklar/e-kitaplar öğrenme merkezinde marka destek bandı",
      "8 dikey AI profiliyle uyumlu bilgilendirici kart sponsorluğu",
    ],
    idealFor: "Türkiye'de yapay zekâyı işine adapte eden karar vericilere marka otoritesi kurmak",
  },
  {
    code: "PAKET 04",
    title: "Performans / Affiliate Karşılaştırma İş Ortaklığı",
    audience: "E-Ticaret Pazar Yerleri, Kredi/Sigorta Karşılaştırma Ağları ve Finansal Ürünler",
    placements: [
      "/indirim-ai gerçek dip fiyat radarı ve /puan-ai resmî kampanya eşleştirmelerinde temiz /go/ yönlendirmesi",
      "Yalnızca kullanıcının lehine doğrulanmış fiyat ve koşulların listelenmesi",
      "CPA / CPS / CPL performans odaklı uzun vadeli gelir paylaşımı",
    ],
    idealFor: "Ölçülebilir dönüşüm ve şeffaf karşılaştırma odaklı performans kampanyaları",
  },
];

export default function SponsorlukPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Üretir.com Sponsorluk, Reklam & Medya Kiti",
    url: `${SITE_URL}/sponsorluk`,
    description:
      "Üretir.com B2B sponsorluk paketleri, yüksek niyetli hesaplayıcı yerleşimleri ve şeffaf reklam iş birlikleri.",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className="page-reveal">
      <JsonLd data={schema} />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Kurumsal", href: "/hakkimizda" }, { label: "Sponsorluk & Medya Kiti" }]} />

        <header className="mt-10 border-b hairline pb-12">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Sparkles size={13} /> ÜRETİR / SPONSORLUK &amp; MEDYA KİTİ
          </p>
          <h1 className="mt-4 display-lg">
            Karar anında <span className="italic text-[#769d32]">şeffaf erişim.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Üretir.com ziyaretçileri pasif haber okuyucusu değildir; kredi taksiti, 2027 maaş, BES, MTV, DASK, tapu
            harcı, tadilat metrajı ve işinde kullanacağı yapay zekâ aracını araştıran{" "}
            <strong className="text-[var(--foreground)]">yüksek niyetli karar vericilerdir</strong>.
          </p>
        </header>

        {/* Verified Platform Metrics */}
        <section aria-label="Platform kapsama göstergeleri" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-display text-3xl font-bold text-[#769d32]">{m.value}</p>
              <p className="mt-1.5 text-sm font-bold text-[var(--foreground)]">{m.label}</p>
              <p className="mt-1 text-xs text-muted">{m.sub}</p>
            </div>
          ))}
        </section>

        {/* High-Intent Verticals Strip */}
        <section className="mt-12 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                <BarChart3 size={13} /> EN YÜKSEK DÖNÜŞÜMLÜ DİKEYLERİMİZ
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold">Kullanıcının tam hesap yaptığı sayfalar</h2>
            </div>
            <Link
              href="/hesapla"
              className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4 hover:text-[#769d32]"
            >
              18 Hesaplayıcıyı Gör <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Finans, Mevduat, Kredi & BES", href: "/finans-ai", note: "Mevduat, kredi taksiti, BES %30 katkı, kart puanları" },
              { title: "Emlak, DASK, Tapu & İnşaat", href: "/emlak-ai", note: "DASK, tapu harcı, TÜFE kira, inşaat & tadilat metrajı" },
              { title: "Maaş, Vergi, Şirket & Kariyer", href: "/hesapla/brutten-nete-maas-hesaplama", note: "2027 brüt-net maaş, kıdem, şahıs vs limited şirket" },
              { title: "Otomotiv, MTV & Elektrikli Araç", href: "/araba-ai", note: "2027 MTV, kasko/trafik bütçesi, EV şarj maliyeti" },
              { title: "81 İl Girişim & Üretim Haritası", href: "/uretir-map", note: "Türkiye girişimleri, 81 il üretim ve canlı gündem" },
              { title: "AI Okuryazarlık & 8 Dikey Profil", href: "/uretir-ai", note: "İlk kez AI kullanan profesyoneller, KOBİ'ler ve gençler" },
            ].map((v) => (
              <Link
                key={v.title}
                href={v.href}
                className="group rounded-2xl border border-[var(--line)] bg-[var(--background)] p-4 transition hover:border-[#c8f560]"
              >
                <p className="text-sm font-bold text-[var(--foreground)] group-hover:text-[#769d32]">{v.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{v.note}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 4 B2B Packages */}
        <section className="mt-14">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Layers size={13} /> İŞ BİRLİĞİ MODELLERİ
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">4 şeffaf sponsorluk paketi</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.code}
                className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <div>
                  <span className="rounded-full bg-[#c8f560]/20 px-2.5 py-1 font-mono text-[10px] font-bold text-[#769d32]">
                    {pkg.code}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--foreground)]">{pkg.title}</h3>
                  <p className="mt-1.5 text-xs font-semibold text-muted">{pkg.audience}</p>
                  <ul className="mt-4 space-y-2.5 text-xs leading-6 text-muted">
                    {pkg.placements.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="mt-1 shrink-0 text-[#769d32]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-t border-[var(--line)] pt-4 text-[11px] font-semibold text-[var(--foreground)]">
                  <Compass size={12} className="mr-1 inline text-[#769d32]" />
                  {pkg.idealFor}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Editorial Independence & Legal Transparency */}
        <section className="mt-12 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-5 text-xs leading-6 text-muted">
          <p className="flex items-start gap-2.5">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" />
            <span>
              <strong className="text-[var(--foreground)]">Editoryal Bağımsızlık &amp; 6502 Şeffaflık İlkesi:</strong>{" "}
              Üretir.com&apos;da tüm sponsorlu yerleşimler açıkça &ldquo;Sponsorlu İş Birliği&rdquo; veya
              &ldquo;Reklam&rdquo; etiketiyle ayrılır ve{" "}
              <code className="font-mono text-[11px]">rel=&quot;sponsored&quot;</code> özniteliği taşır. Hesaplayıcı
              formülleri, PuanAI kampanya sıralamaları ve İndirimAI dip fiyat filtreleri sponsorluk ilişkilerinden
              bağımsız çalışır.
            </span>
          </p>
        </section>

        {/* Interactive Zero-PII Brief Builder */}
        <div className="mt-12">
          <SponsorBriefForm />
        </div>
      </div>
    </div>
  );
}
