import Link from "next/link";
import { Raise } from "@/components/daily-tools";
export const metadata = {
  title: "Asgari ücret zammı hesaplama | ZamAI",
  description: "İki zam oranını karşılaştır veya eski ve yeni net ücretini girerek maaşına yüzde kaç zam geldiğini hesapla.",
  alternates: {canonical:"/zam-ai"},
  openGraph: {title:"Asgari ücret zammı hesaplama | ZamAI",description:"İki zam oranını karşılaştır veya eski ve yeni net ücretini girerek maaşına yüzde kaç zam geldiğini hesapla.",url:"/zam-ai",type:"website"}
};
export default function Page(){
  return <div className="py-10">
    <div className="section-wrap">
      <p className="eyebrow">Üretir · ZamAI</p>
      <h1 className="my-4 font-display text-4xl md:text-5xl">Asgari ücret zammı hesaplama</h1>
      <p className="max-w-2xl leading-7">İki zam oranını karşılaştır veya eski ve yeni net ücretini girerek maaşına yüzde kaç zam geldiğini hesapla.</p>
    </div>
    <Raise />
    <div className="section-wrap space-y-4">
      <h2 className="font-display text-2xl">Sonucu nasıl okumalıyım?</h2>
      <p className="max-w-3xl leading-7">Çalışma ve Sosyal Güvenlik Bakanlığının 1 Ocak–31 Aralık 2026 için yayımladığı net asgari ücret 28.075,50 TL. Bu tutar üzerinden her 1 puanlık artış yaklaşık 280,76 TL fark yaratır. Farklı bir dönem için başlangıç tutarını değiştir. Oranlar kullanıcı senaryosudur. Brüt ücret ve vergi hesabı yapılmaz.</p>
      <h2 className="font-display text-2xl">Zam oranı hangi tutar üzerinden bulunur?</h2>
      <p className="max-w-3xl leading-7">Örneğin ücretin 30.000 TL’den 36.000 TL’ye çıkarsa fark 6.000 TL olur. Bu farkı eski ücretine böldüğünde %20 artış bulursun. İki ayı karşılaştırırken ikramiye ve mesai gibi tek seferlik ödemeleri iki tutardan da çıkar.</p>
      <a className="inline-block underline" href="https://csgb.gov.tr/tr/poco-pages/asgari-ucret/" target="_blank" rel="noreferrer">Bakanlığın asgari ücret tablosu ↗</a>
      <div className="flex flex-wrap gap-6 font-bold"><Link href="/#benim-uretir">Araçlarımı düzenle</Link><Link href="/emekli-ai">Emekli zammı →</Link></div>
    </div>
  </div>
}
