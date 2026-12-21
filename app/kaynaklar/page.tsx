import type { Metadata } from "next";
import { CategoryHub } from "@/components/category-hub";

const data = {
  path: "/kaynaklar",
  title: "Kaynaklar",
  kicker: "ÜRETİR / YAPAY ZEKÂ OKURYAZARLIĞI & ÖĞRENME",
  description:
    "Yapay zekâyı teknik terimlere boğulmadan anlamak, mesleğine uygulamak ve güvenle kullanmak için tüm ücretsiz Türkçe kaynaklar.",
  items: [
    { label: "Teknik Terimsiz AI Sözlüğü", href: "/ai-sozlugu", description: "36 temel yapay zekâ kavramını 1 cümlede ve günlük hayat benzetmesiyle öğren.", status: "36 TERİM" },
    { label: "Mesleklere Göre AI Rehberi", href: "/meslekler", description: "20 meslek için 5'er kopyalanabilir günlük Türkçe görev ve hata kalkanı.", status: "20 MESLEK" },
    { label: "45 Saniyede AI Testi", href: "/ai-testi", description: "6 kısa soruda AI seviyeni ölç ve kendine özel 3 adımlı rota çıkar.", status: "İNTERAKTİF" },
    { label: "Gerçek mi, Yapay Zekâ mı?", href: "/ai-guvenligi", description: "Ses klonlama, sahte indirim ve veri gizliliği için 6 pratik senaryo.", status: "GÜVENLİK" },
    { label: "Ücretsiz AI El Kitapçıkları", href: "/kaynaklar/e-kitaplar", description: "3 tam okunabilir ve PDF yazdırılabilir Türkçe başlangıç kitapçığı.", status: "3 KİTAPÇIK" },
    { label: "Blog & Araştırmalar", href: "/blog", description: "Üretim, teknoloji ve yapay zekâ üzerine kaynaklı dosyalar." },
    { label: "Topluluk", href: "/kaynaklar/topluluk", description: "Günlük AI kullanım deneyimleri, sorular ve geri bildirimler." },
    { label: "Destek", href: "/kaynaklar/destek", description: "Üretir ekibine ulaşın, öneri veya hata iletin." },
  ],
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
