import Link from "next/link";
import { Raise } from "@/components/daily-tools";
export const metadata = {
  title: "Asgari ücret zammı hesaplama | ZamAI",
  description: "Net ücretini gir, iki zam oranını karşılaştır ve aylık bütçene etkisini hesapla.",
  alternates: {canonical:"/zam-ai"},
  openGraph: {title:"Asgari ücret zammı hesaplama | ZamAI",description:"Net ücretini gir, iki zam oranını karşılaştır ve aylık bütçene etkisini hesapla.",url:"/zam-ai",type:"website"}
};
export default function Page(){
  return <div className="py-10">
    <div className="section-wrap">
      <p className="eyebrow">Üretir · ZamAI</p>
      <h1 className="my-4 font-display text-4xl md:text-5xl">Asgari ücret zammı hesaplama</h1>
      <p className="max-w-2xl leading-7">Net ücretini gir, iki zam oranını karşılaştır ve aylık bütçene etkisini hesapla.</p>
    </div>
    <Raise />
    <div className="section-wrap space-y-4">
      <h2 className="font-display text-2xl">Sonucu nasıl okumalıyım?</h2>
      <p className="max-w-3xl leading-7">Çalışma ve Sosyal Güvenlik Bakanlığının 1 Ocak–31 Aralık 2026 için yayımladığı net asgari ücret 28.075,50 TL. Bu tutar üzerinden her 1 puanlık artış yaklaşık 280,76 TL fark yaratır. Farklı bir dönem için başlangıç tutarını değiştir. Oranlar kullanıcı senaryosudur. Brüt ücret ve vergi hesabı yapılmaz.</p>
      <a className="inline-block underline" href="https://csgb.gov.tr/tr/poco-pages/asgari-ucret/" target="_blank" rel="noreferrer">Bakanlığın asgari ücret tablosu ↗</a>
      <div className="flex flex-wrap gap-6 font-bold"><Link href="/#benim-uretir">Araçlarımı düzenle</Link><Link href="/emekli-ai">Emekli zammı →</Link></div>
    </div>
  </div>
}
