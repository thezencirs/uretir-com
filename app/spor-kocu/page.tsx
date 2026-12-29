import type { Metadata } from "next";
import { SporKocuClient } from "@/components/spor-kocu-client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Gemini Spor Koçu Rehberi — Tek Sohbette 10'arlı Makine Fotosu & Bölgesel Program",
  description:
    "PT tutmadan tek bir Gemini sohbetini kişisel spor koçuna çevir: başlangıç fotoğrafı, hedef kilo görseli, salondaki makineleri 10'arlı fotoğraflarla tanıtma, 2 hafta tüm vücut sonrası bölgesel geçiş ve canlı antrenman takibi promptları (0 TL).",
  alternates: { canonical: "/spor-kocu" },
  openGraph: {
    title: "Tek Gemini Sohbetinden Kişisel Spor Koçu Kurmak — Üretir",
    description:
      "110 kilodan 90 kiloya 8 aylık gerçek deney: 27 makineyi 10'arlı fotoğraflarla tanıt, tüm antrenman ve kardiyo ekranı takibini tek bir Gemini sohbetinde yürüt. Kendi kilona göre özelleştirilebilir ücretsiz promptlar.",
    url: "/spor-kocu",
    type: "article",
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Tek Bir Gemini Sohbetini Kişisel Spor Koçuna Dönüştürme",
  description:
    "Başlangıç ve hedef form fotoğrafı, 10'arlı salon makinesi fotoğraf paketleri, tüm vücuttan bölgesel (split) programa geçiş ve canlı set/kardiyo takibi için 5 adımlı ücretsiz Gemini prompt rehberi.",
  totalTime: "PT10M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "TRY", value: "0" },
  url: `${SITE_URL}/spor-kocu`,
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Tek bir Gemini sohbeti açıp sabitle, başlangıç fotoğrafı ve ideal hedef görselini üret",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Salondaki makineleri 10'arlı fotoğraf paketleri halinde fiziksel konum ipuçlarıyla tanıt",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "2 haftalık tüm vücut geçmişini bildirip 60 dakikalık bölgesel (split) programa geç",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Salonda set-set dinlenme ve koşu bandı ekran fotoğrafıyla günlük karne tut",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Haftalık kilo ve form fotoğrafıyla aynı sohbette ağırlık artışı planla",
    },
  ],
};

export default function SporKocuRehberiPage() {
  return (
    <div className="page-reveal overflow-x-clip">
      <JsonLd data={howToSchema} />
      <div className="section-wrap min-w-0 py-8 md:py-14">
        <div className="max-w-full overflow-hidden">
          <Breadcrumbs
            items={[
              { label: "UretirAI", href: "/uretir-ai" },
              { label: "Gemini Spor Koçu Rehberi" },
            ]}
          />
        </div>
        <div className="mt-6 min-w-0 md:mt-8">
          <SporKocuClient />
        </div>
      </div>
    </div>
  );
}
