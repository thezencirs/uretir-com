import type { Metadata } from "next";
import { TesvikAIHub } from "@/components/tesvik-ai-hub";
import { TesvikAiPlanner } from "@/components/calculators/tesvik-ai-planner";

export const metadata: Metadata = {
  title: "TeşvikAI — Aile Yardımları, e-Devlet Sosyal Destekler, KOSGEB ve Devlet Teşvikleri",
  description:
    "Doğum ve çocuk yardımı, SED, 150 bin TL faizsiz evlilik kredisi, evde bakım maaşı gelir kriteri robotu ile KOSGEB/TÜBİTAK başvuru hazırlık kontrol listesi.",
  alternates: { canonical: "/tesvik-ai" },
  openGraph: {
    title: "TeşvikAI — Aile Yardımları ve KOSGEB Devlet Teşvikleri Robotu",
    description:
      "Hane gelirine göre e-Devlet sosyal destek uygunluğunu hesapla ve KOSGEB/TÜBİTAK başvuru hazırlık listeni çıkar.",
    url: "/tesvik-ai",
    type: "website",
  },
};

export default function TesvikAIPage() {
  return (
    <div className="page-reveal">
      <TesvikAIHub />
      <section className="section-wrap pb-20">
        <div className="border-t hairline pt-12">
          <p className="rule-label">KOBİ &amp; Girişimci Hazırlık Modülü</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">
            KOSGEB, TÜBİTAK ve İhracat Desteği Başvuru Kontrol Listesi
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            İşletme veya girişim fikriniz için başvuru öncesi zorunlu belgeleri işaretleyin ve yapay zekâya sorabileceğiniz
            hazırlık metnini tek tıkla kopyalayın.
          </p>
          <div className="mt-8">
            <TesvikAiPlanner />
          </div>
        </div>
      </section>
    </div>
  );
}
