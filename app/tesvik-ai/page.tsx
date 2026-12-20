import type { Metadata } from "next";
import { TesvikAiPlanner } from "@/components/calculators/tesvik-ai-planner";
import { ContentHubPage } from "@/components/content-hub-page";

export const metadata: Metadata = {
  title: "TeşvikAI — KOSGEB, TÜBİTAK ve Destek Başvuru Hazırlık Merkezi",
  description:
    "İşletme profilinize göre teşvik ve destek başvurusu hazırlık kontrol listesi, eksik belge analizi, resmî kurum bağlantıları ve hazır AI hazırlık görevi.",
  alternates: { canonical: "/tesvik-ai" },
  openGraph: {
    title: "TeşvikAI — Destek ve Teşvik Hazırlık Kontrol Listesi",
    description: "KOSGEB, TÜBİTAK ve Ticaret Bakanlığı resmî kaynaklarıyla destek başvurusu hazırlık aracı.",
    url: "/tesvik-ai",
    type: "website",
  },
};

export default function TesvikAIPage() {
  return <ContentHubPage hubId="tesvik-ai" interactiveTool={<TesvikAiPlanner />} />;
}
