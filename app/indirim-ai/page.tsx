import { CompareCost } from "@/components/daily-tools";
import type { Metadata } from "next";
import { ChannelToolNavigation } from "@/components/channel-tool-navigation";
import { ToolExplorer } from "@/components/tool-explorer";
import { IndirimDealCalculator } from "@/components/viral-calculators";
import { getPriceLowReport } from "@/lib/indirim-ai/analysis";
import { discountExplorer, unavailableExplorer } from "@/lib/tool-explorer-data";
import { SeoExplainer } from "@/components/seo-explainer";
import { SITE_URL } from "@/lib/seo";

const ogImage = `${SITE_URL}/api/visual-card?tool=indirim-ai&format=png&title=Kargo+Dahil+Fiyat+Karşılaştırma`;

export const metadata: Metadata = {
  title: "Kargo dahil fiyat karşılaştırma ve indirim hesabı | İndirimAI",
  description: "İki mağazanın kupon sonrası fiyatını ve kargosunu karşılaştır. Hangi sepetin daha ucuz olduğunu ve bütçenden ne kadar kalacağını gör.",
  alternates: { canonical: "/indirim-ai" },
  openGraph: {
    title: "İndirimAI · Kargo dahil sepet karşılaştırma",
    description: "İki sepetin toplam maliyetini hesapla ve mevcut fiyat gözlemlerini incele.",
    url: `${SITE_URL}/indirim-ai`,
    type: "website",
    images: [{ url: ogImage, width: 1200, height: 675, alt: "İndirimAI Fiyat Geçmişi Radarı" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "İndirimAI · Kargo dahil sepet karşılaştırma",
    description: "İki sepetin toplam maliyetini hesapla ve mevcut fiyat gözlemlerini incele.",
    images: [ogImage],
  },
};

export const dynamic = "force-dynamic";

export default async function Page() {
  let data = unavailableExplorer;
  try {
    data = discountExplorer(await getPriceLowReport());
  } catch {
    /* The workspace and retry remain available. */
  }
  return (
    <>
      <ChannelToolNavigation active="indirim-ai" />
      <CompareCost />
      <IndirimDealCalculator />
      <ToolExplorer slug="indirim-ai" data={data} />
      <SeoExplainer slug="indirim-ai" />
    </>
  );
}
