import type { Metadata } from "next";
import { ProfilGuideClient } from "@/components/profil-guide-client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "3B Avatarla Instagram Profilini Süsleme Rehberi (Ücretsiz Prompt Paketi)",
  description:
    "Ücretli botlara para ödemeden kendi Instagram profilini yapay zekâ ile 3 perdede (Profilden Atlama + Yılbaşı Süsleme + Geri Dönüş) canlandırmanın 0 TL rehberi, Gemini / ChatGPT / Claude karşılaştırması ve 1 tıkla kopyalanabilir promptlar.",
  alternates: { canonical: "/profil" },
  openGraph: {
    title: "3B Avatarla Instagram Profilini Süsleme Rehberi — Üretir",
    description:
      "Profil avatarını 3B dijital karaktere çevir, 1080×1920 piksel kilidiyle Türkçe yazılar bozulmadan profilinden atlayıp sayfanı süslet. Tüm hazır promptlar ücretsiz.",
    url: "/profil",
    type: "article",
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Yapay Zekâ ile Kendi Instagram Profilini 3B Karakterle Süsleme",
  description:
    "Gemini, ChatGPT ve Google Flow (Veo 3.1) kullanarak profil fotoğrafındaki avatarı 3B karaktere dönüştürme ve 3 perdeli 1080p Reels videosu üretme rehberi.",
  totalTime: "PT5M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "TRY", value: "0" },
  url: `${SITE_URL}/profil`,
  step: [
    { "@type": "HowToStep", position: 1, name: "Profil avatarını 3B dijital karaktere dönüştür" },
    { "@type": "HowToStep", position: 2, name: "Piksel kilitli 1080×1920 İlk Kare ve Son Kare görsellerini üret" },
    { "@type": "HowToStep", position: 3, name: "Google Flow Veo 3.1 (İlk Kare → Son Kare) ile 3 perdeyi canlandır" },
    { "@type": "HowToStep", position: 4, name: "1080p 60 FPS birleştirip çelenk anına kıvılcım SFX ekle" },
  ],
};

export default function ProfilSuslemeRehberiPage() {
  return (
    <div className="page-reveal overflow-x-clip">
      <JsonLd data={howToSchema} />
      <div className="section-wrap min-w-0 py-8 md:py-14">
        <div className="max-w-full overflow-hidden">
          <Breadcrumbs
            items={[
              { label: "UretirAI", href: "/uretir-ai" },
              { label: "3B Profil Süsleme Rehberi" },
            ]}
          />
        </div>
        <div className="mt-6 min-w-0 md:mt-8">
          <ProfilGuideClient />
        </div>
      </div>
    </div>
  );
}
