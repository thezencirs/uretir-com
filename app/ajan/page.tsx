import type { Metadata } from "next";
import { AjanGuideClient } from "@/components/ajan-guide-client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "2 Gerçek Ajan + 29 Ücretsiz Skill Kurulum Rehberi (0 TL)",
  description:
    "Ajan ordusu kurmadan kendi bilgisayarında 0 TL maliyetle çalışan 2 odaklanmış ajan (KURGU-01 & RADAR-02), 29 açık kaynak Instagram/Claude skilli, Türkçe voice.md şablonu ve 5 adımlı ücretsiz PDF kurulum rehberi.",
  alternates: { canonical: "/ajan" },
  openGraph: {
    title: "2 Gerçek Ajan + 29 Ücretsiz Skill Kurulum Rehberi — Üretir",
    description:
      "5 doğrulanmış açık kaynak GitHub deposu, yapay zekâya tek mesajda kurduran hazır prompt, tek tıkla kopyalanabilir Windows/Mac komutları ve ücretsiz 6 sayfalık PDF rehber.",
    url: "/ajan",
    type: "article",
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "0 TL Maliyetle 2 Gerçek Yapay Zekâ Ajanı ve 29 Ücretsiz Skill Kurulumu",
  description:
    "Açık kaynak GitHub repolarıyla kendi bilgisayarında sesi ve görevi olan 2 ajan ve 29 ücretsiz içerik/kanca skillini kurma rehberi.",
  totalTime: "PT10M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "TRY", value: "0" },
  url: `${SITE_URL}/ajan`,
  step: [
    { "@type": "HowToStep", position: 1, name: "Açık kaynak 5 GitHub deposunu incele" },
    { "@type": "HowToStep", position: 2, name: "Tek komutla (veya kodsuz ZIP ile) 29 skilli kur" },
    { "@type": "HowToStep", position: 3, name: "voice.md marka sesi ve 2 ajan promptunu ekle" },
    { "@type": "HowToStep", position: 4, name: "0 TL yerel Türkçe ses ve WebGL görsel küreyi bağla" },
    { "@type": "HowToStep", position: 5, name: "Çekim öncesi 8 maddelik 0–3 sn kanca testini uygula" },
  ],
};

export default function AjanKurulumRehberiPage() {
  return (
    <div className="page-reveal overflow-x-clip">
      <JsonLd data={howToSchema} />
      <div className="section-wrap min-w-0 py-8 md:py-14">
        <div className="max-w-full overflow-hidden">
          <Breadcrumbs
            items={[
              { label: "UretirAI", href: "/uretir-ai" },
              { label: "2 Ajan + 29 Skill Kurulum Rehberi" },
            ]}
          />
        </div>
        <div className="mt-6 min-w-0 md:mt-8">
          <AjanGuideClient />
        </div>
      </div>
    </div>
  );
}
