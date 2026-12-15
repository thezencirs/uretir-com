import Link from "next/link";
import { Trip } from "@/components/daily-tools";
export const metadata = {
  title: "Yol durumu ve çıkış saati hesaplama | TrafikAI",
  description: "Varış saatinden tahmini yol süresini ve park gibi ek süreleri çıkararak ne zaman yola çıkacağını planla.",
  alternates: {canonical:"/trafik-ai"},
  openGraph: {title:"Yol durumu ve çıkış saati hesaplama | TrafikAI",description:"Varış saatinden tahmini yol süresini ve park gibi ek süreleri çıkararak ne zaman yola çıkacağını planla.",url:"/trafik-ai",type:"website"}
};
export default function Page(){
  return <div className="py-10">
    <div className="section-wrap">
      <p className="eyebrow">Üretir · TrafikAI</p>
      <h1 className="my-4 font-display text-4xl md:text-5xl">Yol durumu ve çıkış saati hesaplama</h1>
      <p className="max-w-2xl leading-7">Varış saatinden tahmini yol süresini ve park gibi ek süreleri çıkararak ne zaman yola çıkacağını planla.</p>
    </div>
    <Trip />
    <div className="section-wrap space-y-4">
      <h2 className="font-display text-2xl">Sonucu nasıl okumalıyım?</h2>
      <p className="max-w-3xl leading-7">Saat 09.00’da varmak için yol 40 dakika, park 15 dakika sürüyorsa 08.05’te çıkman gerekir. Yoğunluk değişebilir. Bu sayfa canlı trafik verisi çekmez. Yola çıkmadan önce haritayı ve KGM yol durumu bültenini kontrol et.</p>
      <h2 className="font-display text-2xl">Gece yarısından sonra varacaksam hangi gün çıkmalıyım?</h2>
      <p className="max-w-3xl leading-7">Salı 00.10’da varman gerekiyorsa 30 dakika yol ve 15 dakika ek süre için pazartesi 23.25’te çık. Planlayıcı bu durumda “önceki gün” uyarısı gösterir.</p>
      <a className="inline-block underline" href="https://yol.kgm.gov.tr/" target="_blank" rel="noreferrer">KGM kapalı yollar ve yol durumu bülteni ↗</a>
      <div className="flex flex-wrap gap-6 font-bold"><Link href="/#benim-uretir">Araçlarımı düzenle</Link><Link href="/haber-ai">Şehir gündemi →</Link></div>
    </div>
  </div>
}
