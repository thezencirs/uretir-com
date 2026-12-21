import type { Metadata } from "next";
import { AiQuizClient } from "@/components/ai-literacy/ai-quiz-client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "45 Saniyede AI Okuryazarlık Testi — Kişisel Başlangıç Rotanı Çıkar",
  description:
    "Teknik bilgi gerekmeden 6 günlük soruyla yapay zekâ seviyeni ölç, kendine özel 3 adımlı başlangıç rotası ve paylaşılabilir sonuç kartı al.",
  alternates: { canonical: "/ai-testi" },
  openGraph: {
    title: "45 Saniyede AI Okuryazarlık Testi — Üretir",
    description: "6 kısa soruda yapay zekâ kullanım seviyeni gör ve sana uygun 3 adımlı başlangıç planını al.",
    url: "/ai-testi",
    type: "website",
  },
};

export default function AiQuizPage() {
  return (
    <div className="page-reveal">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana sayfa", path: "/" },
          { name: "UretirAI", path: "/uretir-ai" },
          { name: "45 Sn AI Testi", path: "/ai-testi" },
        ])}
      />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "UretirAI", href: "/uretir-ai" }, { label: "45 Sn AI Testi" }]} />
        <div className="mt-10 max-w-3xl">
          <p className="rule-label">Üretir / Kişisel AI Seviye Testi · Ücretsiz &amp; Kayıt Gerektirmez</p>
          <h1 className="mt-5 display-lg">
            45 saniyede<br />
            <span className="italic text-[#769d32]">AI seviyeni ölç.</span>
          </h1>
          <p className="mt-6 text-base leading-7 text-muted">
            Doğru ya da yanlış cevap yok. Günlük alışkanlıklarına en yakın seçeneği işaretle; Üretir tamamen tarayıcında
            sana özel 3 adımlı başlangıç rotanı çıkarsın.
          </p>
        </div>

        <div className="mt-10 max-w-3xl pb-20">
          <AiQuizClient />
        </div>
      </div>
    </div>
  );
}
