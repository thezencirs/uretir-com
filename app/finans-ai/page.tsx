import type { Metadata } from "next";
import { FinanceDashboard } from "@/components/finance-dashboard";
import { ChannelToolNavigation } from "@/components/channel-tool-navigation";
import { SeoExplainer } from "@/components/seo-explainer";
import { SITE_URL } from "@/lib/seo";

const ogImage = `${SITE_URL}/api/visual-card?tool=finans-ai&format=png&title=Resm%C3%AE+TCMB+D%C3%B6viz%2C+Alt%C4%B1n%2C+G%C3%BCm%C3%BC%C5%9F+ve+Mevduat+Ekran%C4%B1`;

export const metadata: Metadata = {
  alternates: { canonical: "/finans-ai" },
  title: "FinansAI · Resmî TCMB Döviz, Gram Altın, Gümüş, Kripto ve Mevduat Hesaplayıcı",
  description:
    "TCMB resmî döviz kurları (Dolar, Euro, Sterlin), teorik gram altın/gümüş, açık kripto-emtia referansları ve 32 günlük mevduat getirisi hesaplayıcısı.",
  keywords: [
    "TCMB canlı döviz kuru",
    "gram altın fiyatı",
    "gram gümüş fiyatı",
    "dolar euro TL",
    "32 günlük mevduat faizi hesaplama",
    "Bitcoin USD referans",
    "FinansAI",
  ],
  openGraph: {
    title: "FinansAI · Resmî TCMB Döviz, Altın ve Mevduat Hesaplayıcı — Üretir",
    description: "TCMB gösterge döviz kurları, kıymetli madenler ve mevduat karşılaştırma hesaplayıcısı.",
    url: `${SITE_URL}/finans-ai`,
    type: "website",
    images: [{ url: ogImage, width: 1200, height: 675, alt: "FinansAI Piyasa ve Mevduat Ekranı" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FinansAI · TCMB Döviz, Gram Altın ve Mevduat Ekranı",
    description: "TCMB döviz kurları, gram altın, gümüş ve 32 günlük mevduat getirisi tek ekranda.",
    images: [ogImage],
  },
};

export default function Page() {
  return (
    <>
      <ChannelToolNavigation active="finans-ai" />
      <FinanceDashboard />
      <SeoExplainer slug="finans-ai" />
    </>
  );
}
