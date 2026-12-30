import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CeviriStudio } from "@/components/ceviri-studio";
import { JsonLd } from "@/components/json-ld";
import { getDesktopManifest } from "@/lib/masaustu-store";
import { SITE_URL } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Uretir Çeviri — Anlık Türkçe Çeviri, Ekran OCR ve Akıllı Kelime Öğretici",
  description:
    "Her uygulamada çift Ctrl+C ve ekran OCR ile anında Türkçe çeviri, IPA telaffuz, tıklanabilir kelime analizi, SM-2 aralıklı tekrar bilgi kartları ve 4 şıklı kelime quizi — web ve Windows masaüstünde ücretsiz.",
  alternates: { canonical: "/ceviri" },
  openGraph: {
    title: "Uretir Çeviri — Anlık Çeviri & Akıllı Kelime Öğretici (Web + Masaüstü)",
    description:
      "Yabancı metinleri anında Türkçeye çevir, cümledeki önemli kelimeleri IPA telaffuz ve SM-2 aralıklı tekrar sistemiyle kalıcı olarak öğren.",
    url: "/ceviri",
    type: "website",
  },
};

const FAQ_ITEMS = [
  {
    q: "Uretir Çeviri sağ tıkta 'Çevir' olmayan masaüstü uygulamalarında nasıl çalışır?",
    a: "Windows için Uretir Çeviri (v2.2.0) masaüstü uygulamasını açtığınızda herhangi bir PDF, tarayıcı, geliştirme aracı, sohbet veya tasarım programında sağ tıkladığınız anda imlecinizin hemen yanında Uretir Çevir çubuğu açılır; tek tıkla (veya uygulamanın kendi menüsünden Kopyala dediğinizde otomatik olarak) Türkçe anlamını görürsünüz. Seçilemeyen yazılarda akıllı yerel OCR otomatik devreye girer.",
  },
  {
    q: "Seçilemeyen resim, video veya hata penceresindeki yazıları çevirebilir miyim?",
    a: "Evet. Masaüstü uygulamasındaki Ctrl+Alt+S (Ekran Bölgesi OCR) kısayoluyla ekranda bir dikdörtgen çizmeniz yeterlidir; Windows'un yerleşik yerel OCR motoru yazıyı okuyup anında Türkçeye çevirir.",
  },
  {
    q: "Kelime öğretici (SM-2 aralıklı tekrar) nasıl çalışır?",
    a: "Çevirdiğiniz her İngilizce cümleden önemli kelimeler IPA okunuşu ve CEFR seviyesiyle (A2–C1) çıkarılır. '+ Öğren' dediğiniz kelimeler bilimsel SM-2 aralıklı tekrar algoritmasıyla tam unutacağınız günde bilgi kartı ve 4 şıklı quiz olarak karşınıza çıkar.",
  },
  {
    q: "Web'de eklediğim kelimeleri masaüstü uygulamasına aktarabilir miyim?",
    a: "Evet. Hem web sürümü hem de Uretir Çeviri masaüstü uygulaması birebir aynı JSON şemasını kullanır. 'JSON Yedekle' ve 'JSON Yükle' ile hesap açmadan tüm kelimelerinizi ve tekrar serinizi cihazlar arasında taşıyabilirsiniz.",
  },
  {
    q: "Çevirdiğim metinler veya kelime defterim sunucuda kaydediliyor mu?",
    a: "Hayır. Üyelik gerekmez; kelime defteriniz, quiz puanlarınız ve çeviri geçmişiniz yalnızca kendi cihazınızda yerel olarak saklanır.",
  },
];

function formatKbMb(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "160 KB";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
}

export default function CeviriPage() {
  const manifest = getDesktopManifest();
  const desktopApp = manifest.apps.find((a) => a.slug === "uretir-ceviri");

  const desktopInfo = {
    version: desktopApp?.version ?? manifest.releaseTag.replace(/^v/i, ""),
    sizeLabel: formatKbMb(desktopApp?.sizeBytes ?? 163000),
    downloadUrl:
      desktopApp?.downloadUrl ??
      "https://github.com/thezencirs/uretir-masaustu/releases/latest",
    sha256: desktopApp?.sha256 ?? "",
  };

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Uretir Çeviri",
    url: `${SITE_URL}/ceviri`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, Windows 10, Windows 11",
    inLanguage: "tr-TR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
    description:
      "Anlık Türkçe çeviri, tıklanabilir kelime analizi, IPA telaffuz, SM-2 aralıklı tekrar kelime öğretici ve Windows masaüstü OCR aracı.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "UretirAI", path: "/uretir-ai" },
            { name: "Uretir Çeviri", path: "/ceviri" },
          ]),
          webAppSchema,
          faqSchema,
        ]}
      />

      <div className="section-wrap py-10 md:py-14">
        <Breadcrumbs items={[{ label: "UretirAI", href: "/uretir-ai" }, { label: "Uretir Çeviri" }]} />

        <div className="mt-8 grid gap-6 border-b hairline pb-8 md:grid-cols-[1.3fr_.7fr] md:items-end">
          <div>
            <p className="rule-label">Üretir / Uretir Çeviri · Web + Windows Masaüstü · Ücretsiz</p>
            <h1 className="mt-4 display-lg">
              Anında çevir,<br />
              <span className="italic text-[#769d32]">çevirirken öğren.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
              Yabancı metinleri ve hata mesajlarını saniyeler içinde doğal Türkçeye çevir; cümledeki önemli kelimeleri
              IPA telaffuz, CEFR seviyesi, <strong>SM-2 bilgi kartları</strong> ve <strong>4 şıklı quiz</strong> ile
              kalıcı hafızana al.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 md:justify-end">
            <Link
              href="/uretir-ai#uretir-ceviri"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border hairline bg-[color:var(--surface)] px-4 text-xs font-bold transition hover:border-[#c8f560]"
            >
              Windows Uygulaması (v{desktopInfo.version}) <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/egitim-ai"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border hairline bg-[color:var(--surface)] px-4 text-xs font-bold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
            >
              EğitimAI Rehberi <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <CeviriStudio desktopInfo={desktopInfo} />
        </div>

        {/* Sık Sorulan Sorular */}
        <section className="mt-16 border-t hairline pt-12">
          <p className="rule-label">Sık Sorulan Sorular</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">Uretir Çeviri hakkında merak edilenler</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="rounded-2xl border hairline bg-[color:var(--surface)] p-5">
                <h3 className="text-sm font-bold leading-6 text-[color:var(--foreground)]">{item.q}</h3>
                <p className="mt-2 text-xs leading-6 text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
