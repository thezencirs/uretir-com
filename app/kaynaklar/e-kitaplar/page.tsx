import type { Metadata } from "next";
import { BookletsReader } from "@/components/ai-literacy/booklets-reader";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Ücretsiz AI Başlangıç El Kitapçıkları (Okuma & PDF Yazdırma)",
  description:
    "10 Dakikada Sıfırdan Yapay Zekâ, Esnaf ve KOBİ İçin 25 Günlük Senaryo ve Öğrenci-Aileler İçin Güvenli AI Rehberi — kayıt olmadan hemen oku veya PDF kaydet.",
  alternates: { canonical: "/kaynaklar/e-kitaplar" },
  openGraph: {
    title: "Ücretsiz AI Başlangıç El Kitapçıkları — Üretir",
    description: "Herkesin anlayacağı dille hazırlanmış 3 ücretsiz Türkçe yapay zekâ başlangıç el kitapçığı.",
    url: "/kaynaklar/e-kitaplar",
    type: "website",
  },
};

export default function BookletsPage() {
  return (
    <div className="page-reveal">
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Ücretsiz AI Başlangıç El Kitapçıkları",
            description: "3 ücretsiz okunabilir ve PDF yazdırılabilir Türkçe AI başlangıç kitapçığı.",
            path: "/kaynaklar/e-kitaplar",
          }),
          breadcrumbSchema([
            { name: "Ana sayfa", path: "/" },
            { name: "Kaynaklar", path: "/kaynaklar" },
            { name: "El Kitapçıkları", path: "/kaynaklar/e-kitaplar" },
          ]),
        ]}
      />
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Kaynaklar", href: "/kaynaklar" }, { label: "El Kitapçıkları" }]} />
        <div className="mt-10 max-w-3xl border-b hairline pb-12">
          <p className="rule-label">Üretir / Ücretsiz Dijital Yayınlar</p>
          <h1 className="mt-5 display-lg">
            AI başlangıç<br />
            <span className="italic text-[#769d32]">el kitapçıkları.</span>
          </h1>
          <p className="mt-6 text-base leading-7 text-muted">
            Üyelik, form veya reklam olmadan hemen tarayıcıdan okuyabileceğin ve tek tıkla PDF olarak kaydedebileceğin
            3 sade Türkçe yapay zekâ başlangıç rehberi.
          </p>
        </div>

        <div className="mt-10 pb-20">
          <BookletsReader />
        </div>
      </div>
    </div>
  );
}
