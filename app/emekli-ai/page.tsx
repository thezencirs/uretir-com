import Link from "next/link";
import { Raise } from "@/components/daily-tools";
export const metadata = {
  title: "Emekli zammı hesaplama | EmekliAI",
  description: "Kök aylığın için iki farklı artış oranını karşılaştır. Aylık farkı ve oran 12 ay boyunca değişmezse oluşacak toplam farkı gör.",
  alternates: {canonical:"/emekli-ai"},
  openGraph: {title:"Emekli zammı hesaplama | EmekliAI",description:"Kök aylığın için iki farklı artış oranını karşılaştır. Aylık farkı ve oran 12 ay boyunca değişmezse oluşacak toplam farkı gör.",url:"/emekli-ai",type:"website"}
};
export default function Page(){
  return <div className="py-10">
    <div className="section-wrap">
      <p className="eyebrow">Üretir · EmekliAI</p>
      <h1 className="my-4 font-display text-4xl md:text-5xl">Emekli zammı hesaplama</h1>
      <p className="max-w-2xl leading-7">Kök aylığın için iki farklı artış oranını karşılaştır. Aylık farkı ve oran 12 ay boyunca değişmezse oluşacak toplam farkı gör.</p>
    </div>
    <Raise pension />
    <div className="section-wrap space-y-4">
      <h2 className="font-display text-2xl">Sonucu nasıl okumalıyım?</h2>
      <p className="max-w-3xl leading-7">Örneğin 20.000 TL kök aylığa %10 artış uygulandığında sonuç 22.000 TL olur. Bu örnek bir zam duyurusu değildir. Bankaya yatan tutar, ek ödemeler, kesintiler ve alt sınır uygulaması nedeniyle farklı olabilir. Hesaplama bunları içermez.</p>
      <a className="inline-block underline" href="https://www.turkiye.gov.tr/arama?aranan=emekli+ayl%C4%B1k+bilgisi" target="_blank" rel="noreferrer">e-Devlet’te emekli aylık bilgilerini kontrol et ↗</a>
      <div className="flex flex-wrap gap-6 font-bold"><Link href="/#benim-uretir">Araçlarımı düzenle</Link><Link href="/zam-ai">Ücret zammı →</Link></div>
    </div>
  </div>
}
