import type { Metadata } from "next";
import { CategoryHub } from "@/components/category-hub";

const data = {
  path: "/ekosistem",
  title: "Ekosistem",
  kicker: "TÜRKİYE / ÜRETİCİLER & GİRİŞİMLER",
  description:
    "Şehrinden dünyaya açılan Türk üreticileri, bağımsız teknoloji girişimlerini ve canlı sektör gündemini tek çatı altında keşfedin.",
  items: [
    { label: "Girişim & Üretici Haritası", href: "/ekosistem/harita", description: "81 il üzerinden doğrulanmış üretici ve girişimleri şehir bazında inceleyin." },
    { label: "Marketplace", href: "/ekosistem/marketplace", description: "Yerli üreticiler, bağımsız girişimler ve UretirAI ürün kataloğu." },
    { label: "Ne Üretir? Atlası", href: "/ne-uretir", description: "Türkiye'nin önde gelen sanayi kuruluşlarının tesis ve ürün profilleri." },
    { label: "Canlı Trendler", href: "/trendler", description: "6 sektörden saatlik otomatik güncellenen yapay zekâ ve ekonomi nabzı." },
  ],
  note: "Üretir tarafından geliştirilen AI kanalları Çözümler ve UretirAI merkezinde yer alır. Bağımsız girişiminizi Üretir ID ile ücretsiz haritaya ekleyebilirsiniz.",
};

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: data.path },
  openGraph: { title: data.title + " — Üretir", description: data.description, url: data.path, type: "website" },
};

export default function Page() {
  return <CategoryHub data={data} />;
}
