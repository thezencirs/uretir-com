import type { Metadata } from "next";
import { IhracatAiPlanner } from "@/components/calculators/ihracat-ai-planner";
import { ContentHubPage } from "@/components/content-hub-page";

export const metadata: Metadata = {
  title: "İhracatAI — FOB/CIF Maliyet Tablosu ve İlk İhracat Hazırlık Merkezi",
  description:
    "Yurt dışı siparişleriniz için FOB ve CIF birim maliyet/teklif hesabı, ilk ihracat belge kontrol listesi, Ticaret Bakanlığı resmî bağlantıları ve hazır AI teklif görevi.",
  alternates: { canonical: "/ihracat-ai" },
  openGraph: {
    title: "İhracatAI — FOB/CIF Maliyet ve İlk İhracat Hazırlık Aracı",
    description: "Üreticiler için FOB/CIF birim fiyat tablosu, belge kontrol listesi ve resmî destek rehberleri.",
    url: "/ihracat-ai",
    type: "website",
  },
};

export default function IhracatAIPage() {
  return <ContentHubPage hubId="ihracat-ai" interactiveTool={<IhracatAiPlanner />} />;
}
