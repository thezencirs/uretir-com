import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AiSafetyClient } from "@/components/ai-literacy/ai-safety-client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Gerçek mi, Yapay Zekâ mı? — Dijital Güvenlik ve Doğrulama Kalkanı",
  description:
    "Ses klonlama dolandırıcılığı, sahte indirimler, uydurulmuş kaynaklar ve veri gizliliği risklerine karşı 6 gerçek hayat senaryosu ve 7 maddelik güvenli AI kontrol listesi.",
  alternates: { canonical: "/ai-guvenligi" },
  openGraph: {
    title: "Gerçek mi, Yapay Zekâ mı? — AI Güvenlik Kalkanı — Üretir",
    description: "Aileler, öğrenciler ve çalışanlar için pratik yapay zekâ güvenlik senaryoları ve kontrol listesi.",
    url: "/ai-guvenligi",
    type: "website",
  },
};

export default function AiSafetyPage() {
  return (
    <div className="page-reveal">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana sayfa", path: "/" },
          { name: "UretirAI", path: "/uretir-ai" },
          { name: "AI Güvenliği", path: "/ai-guvenligi" },
        ])}
      />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "UretirAI", href: "/uretir-ai" }, { label: "AI Güvenliği" }]} />
        <div className="mt-10 grid gap-8 border-b hairline pb-12 md:grid-cols-[1.15fr_.85fr] md:items-end">
          <div>
            <p className="rule-label">Üretir / Güvenli Yapay Zekâ Kullanımı</p>
            <h1 className="mt-5 display-lg">
              Gerçek mi,<br />
              <span className="italic text-[#769d32]">yapay zekâ mı?</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
              Yapay zekâ işimizi kolaylaştırırken sahte ses aramaları, uydurulmuş kaynaklar ve sahte kampanyalar da
              artıyor. Korku yerine bilinçli kontrol alışkanlığı kazan.
            </p>
          </div>
          <div className="border hairline bg-[var(--surface)] p-5 text-xs leading-6 text-muted">
            <strong className="block text-sm text-[var(--foreground)]">Aileler ve okullar için ücretsiz</strong>
            Bu sayfadaki 6 senaryo ve 7 maddelik kontrol listesi kayıt gerektirmeden paylaşılabilir ve yazdırılabilir.
            <div className="mt-3">
              <Link href="/kaynaklar/e-kitaplar" className="inline-flex items-center gap-1 font-bold text-[var(--foreground)] underline">
                Aileler İçin Güvenli AI El Kitapçığını Aç <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pb-20">
          <AiSafetyClient />
        </div>
      </div>
    </div>
  );
}
