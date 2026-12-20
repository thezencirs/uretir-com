import type { Metadata } from "next";
import { FiyatAiCalculator } from "@/components/calculators/fiyat-ai-calculator";
import { ContentHubPage } from "@/components/content-hub-page";

export const metadata: Metadata = {
  title: "FiyatAI — Birim Fiyat Hesaplayıcı ve Maliyet Karşılaştırma",
  description:
    "Farklı gramaj, litre veya çoklu paket ürünlerin gerçek birim fiyatını (1 kg, 1 L, 1 adet) anında karşılaştırın, tasarruf oranını hesaplayın ve hazır AI görevi oluşturun.",
  alternates: { canonical: "/fiyat-ai" },
  openGraph: {
    title: "FiyatAI — Birim Fiyat ve Maliyet Karşılaştırma",
    description: "Gerçek birim fiyat hesaplayıcı, çoklu paket kıyası ve maliyet okuryazarlığı rehberleri.",
    url: "/fiyat-ai",
    type: "website",
  },
};

export default function FiyatAIPage() {
  return <ContentHubPage hubId="fiyat-ai" interactiveTool={<FiyatAiCalculator />} />;
}
