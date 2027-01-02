import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GrafikMatrisStudyo } from "@/components/grafik-matris-studyo";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Uretir Grafik · İsviçre Editoryal 2×2 Matris ve Bilgi Grafiği Stüdyosu",
  description:
    "Karmaşık fikirleri 3 saniyede anlatan İsviçre editoryal 2×2 matris ve kadran görsellerini tarayıcıda oluşturun. Sürükle bırak yerleşim, çakışma önleyici, 3 tema, 2K PNG ve masaüstü JSON dışa aktarımı ücretsiz.",
  alternates: { canonical: "/grafik-ai" },
  openGraph: {
    title: "Uretir Grafik · 2×2 Editoryal Matris & Bilgi Grafiği Stüdyosu",
    description:
      "Sosyal medya, sunum ve bültenler için temiz tipografili 2×2 matris kartları üretin. 1:1 (2048×2048) ve 4:5 (1440×1800) yüksek çözünürlüklü PNG çıktısı anında cihazınızda.",
    url: "/grafik-ai",
    type: "website",
  },
};

const FAQ_ITEMS = [
  {
    q: "İsviçre editoryal 2×2 matris neden sosyal medyada bu kadar çok kaydedilir?",
    a: "Uzun bir paragrafı okumak zaman ister; ama iki zıt eksene dizilmiş net bir 2×2 matris bütün fikri üç saniyede göz önüne serer. Süs yerine temiz tipografi, sakin boşluk ve tek bir noktalı vurgu kadranı gözü yormaz.",
  },
  {
    q: "Etiketler birbirinin ya da eksen çizgisinin üstüne biner mi?",
    a: "Hayır. Yerleşim motoru her noktanın yazı genişliğini ölçer, çakışan etiketleri birbirinden ayırır ve eksen yakınında arka plan renginde temiz bir nefes alanı bırakır. Yine de her noktayı tuval üstünde tutup istediğin yere kaydırabilirsin.",
  },
  {
    q: "Sol alttaki 'yerleşim anlatıma göre, ölçüm değil' notu neden var?",
    a: "Dürüst yayıncılık için. Kavramsal bir fikir matrisini bilimsel anket gibi sunmak güveni zedeler. Gerçek bir istatistik çiziyorsan sol alt dipnota TÜİK, TCMB ya da BDDK gibi asıl kaynağını yazabilirsin.",
  },
  {
    q: "Burada hazırladığım matrisi masaüstü Uretir Grafik uygulamasına taşıyabilir miyim?",
    a: "Evet. JSON Kopyala ya da JSON İndir ile aldığın dosya masaüstü Uretir Grafik (UretirGrafik.exe) şemasıyla birebir uyumludur. İstersen masaüstündeki bir JSON dosyasını da buraya yükleyip tarayıcıdan düzenleyebilirsin.",
  },
];

export default function GrafikAiPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Uretir Grafik",
    url: `${SITE_URL}/grafik-ai`,
    applicationCategory: "DesignApplication",
    operatingSystem: "Web, Windows 10, Windows 11",
    inLanguage: "tr-TR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
    description:
      "Tarayıcıda çalışan İsviçre editoryal 2×2 matris ve bilgi grafiği stüdyosu. Sürükle bırak noktalar, çakışma önleyici, 3 tema ve 2K PNG dışa aktarımı.",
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
            { name: "Uretir Grafik", path: "/grafik-ai" },
          ]),
          webAppSchema,
          faqSchema,
        ]}
      />

      <div className="section-wrap py-10 md:py-14">
        <Breadcrumbs items={[{ label: "UretirAI", href: "/uretir-ai" }, { label: "Uretir Grafik" }]} />

        <div className="mt-8 grid gap-6 border-b hairline pb-8 md:grid-cols-[1.3fr_.7fr] md:items-end">
          <div>
            <p className="rule-label">Üretir / Uretir Grafik · Tarayıcı Stüdyosu · Ücretsiz</p>
            <h1 className="mt-4 display-lg">
              Tek bakışta okunan<br />
              <span className="italic text-[#769d32]">2×2 editoryal matris.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
              Uzun açıklamaları üç saniyede anlaşılan temiz bilgi grafiklerine çevir. Hazır şablonlardan birini seç,
              etiketleri tuval üstünde sürükle, <strong>2048×2048</strong> kare ya da <strong>1440×1800</strong> dikey
              PNG olarak anında indir.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 md:justify-end">
            <Link
              href="/uretir-ai"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border hairline bg-[color:var(--surface)] px-4 text-xs font-bold transition hover:border-[#c8f560]"
            >
              Masaüstü Uretir Grafik &amp; Paket <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/aile-ai"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border hairline bg-[color:var(--surface)] px-4 text-xs font-bold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
            >
              AileAI Özel Müze <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <GrafikMatrisStudyo />
        </div>

        <section className="mt-16 border-t hairline pt-12">
          <p className="rule-label">Sık Sorulan Sorular</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">Uretir Grafik hakkında merak edilenler</h2>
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
