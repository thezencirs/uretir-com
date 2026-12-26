import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { StudioTasarlaClient } from "@/components/studio-tasarla-client";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "0 TL Yayıncı ve Haber Stüdyosu Arka Planı Tasarla (1 Duvar · 2 Stüdyo)",
  description:
    "Klimalı veya boş duvarını yeşil perde, ışık seti ve dekor masrafı olmadan haber spikeri ve yayıncı stüdyosuna çevir. 2 ölçünü seç, mimari promptunu tek tıkla kopyala.",
  alternates: { canonical: "/tasarla" },
  openGraph: {
    title: "0 TL Yayıncı ve Haber Stüdyosu Tasarla — Üretir",
    description:
      "Canlı önce/sonra karşılaştırması, 2 ölçülü mimari stüdyo prompt üreticisi ve piksel-kilitli çift mod kurulum rehberi.",
    url: "/tasarla",
    type: "website",
    images: [{ url: "/images/tasarla/haber.jpg", width: 720, height: 1280, alt: "1 Duvar 2 Stüdyo" }],
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Klimalı Boş Duvarı 0 TL'ye Haber ve Yayıncı Stüdyosuna Çevirme",
  description:
    "Sabit kamera noktası, iki duvar ölçüsü ve mimari prompt kurallarıyla yeşil perdesiz kalıcı yayıncı arka planı kurulum rehberi.",
  totalTime: "PT5M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "TRY", value: "0" },
  url: `${SITE_URL}/tasarla`,
  step: [
    { "@type": "HowToStep", position: 1, name: "Sabit kamera noktasını kilitle ve boş duvarı çek" },
    { "@type": "HowToStep", position: 2, name: "İki ölçünü girip mimari stüdyo promptunu üret" },
    { "@type": "HowToStep", position: 3, name: "Aynı kamera açısıyla kalıcı arka planını her videoda kullan" },
  ],
};

export default function TasarlaPage() {
  return (
    <div className="page-reveal overflow-x-clip">
      <JsonLd data={howToSchema} />
      <div className="section-wrap min-w-0 py-8 md:py-14">
        <div className="max-w-full overflow-hidden">
          <Breadcrumbs
            items={[
              { label: "UretirAI", href: "/uretir-ai" },
              { label: "0 TL Stüdyo Tasarla" },
            ]}
          />
        </div>
        <div className="mt-6 min-w-0 md:mt-8">
          <StudioTasarlaClient />
        </div>
      </div>
    </div>
  );
}
