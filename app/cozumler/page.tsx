import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CategoryHub } from "@/components/category-hub";

const data = {
  path: "/cozumler",
  title: "Çözümler",
  kicker: "ÜRETİR / AI KANALLARI VE ÜRÜNLER",
  description:
    "Yapay zekâ ile günlük hayatın köprüsü: nereden başlayacağını bilmiyorsan UretirAI ile ilk adımını at, ya da ihtiyacına uygun kategorize AI kanalını doğrudan aç.",
  items: [
    {
      label: "UretirAI",
      href: "/uretir-ai",
      description:
        "Türkçe görev dönüştürücü, kişisel başlangıç yol haritası ve 6 ücretsiz, tek tıkla güncellenen Üretir ürünü.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "HaberAI",
      href: "/haber-ai",
      description: "81 il interaktif Türkiye haber haritası ve resmî kaynaklı canlı şehir gündemi.",
      status: "CANLI VERİ",
    },
    {
      label: "FinansAI",
      href: "/finans-ai",
      description: "Canlı döviz, gram altın, BIST 100, kripto ve emtia piyasalarını tek ekranda izleyin.",
      status: "CANLI VERİ",
    },
    {
      label: "PuanAI",
      href: "/puan-ai",
      description: "Kaynaklı banka ve kredi kartı kampanyalarını net ödül ve taksit koşullarıyla karşılaştırın.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "İndirimAI",
      href: "/indirim-ai",
      description: "Güvenilir mağazalarda 30, 90 ve 360 günlük dip fiyat analizi ve sahte indirim filtresi.",
      status: "CANLI VERİ",
    },
    {
      label: "FiyatAI",
      href: "/fiyat-ai",
      description: "Farklı gramaj, litre ve çoklu paketleri tek ölçüye indirgeyen anında birim fiyat hesaplayıcı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "MimarAI",
      href: "/mimar-ai",
      description: "Oda ölçüsüne göre boya, seramik ve parke fire/metraj hesaplayıcı ve usta brifi aracı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "TeşvikAI",
      href: "/tesvik-ai",
      description: "Aile yardımları, doğum parası, SED gelir kriteri robotu ve KOSGEB/TÜBİTAK başvuru hazırlık kontrol listesi.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "MemurAI",
      href: "/memur-ai",
      description: "KPSS memur alımı, kamu işçisi, kıdem tazminatı ve emekli maaş/promosyon hesaplayıcı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "İnşaatAI",
      href: "/insaat-ai",
      description: "Müstakil ev inşaat maliyeti, TAKS/KAKS emsal hesabı ve Yarısı Bizden destek hesaplayıcı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "EmlakAI",
      href: "/emlak-ai",
      description: "TÜFE kira artış oranı, tapu harcı ve konut kredisi ödeme planı hesaplayıcı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "EmekliAI · ZamAI · TrafikAI",
      href: "/emekli-ai",
      description: "Emekli promosyon/maaş, zam oranı ve trafik/araç günlük hesaplama yardımcıları.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "FitnessAI & BeslenmeAI",
      href: "/fitness-ai",
      description: "Spora yeni başlayanlar için haftalık antrenman programı ve pratik öğün önerileri.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "İhracatAI",
      href: "/ihracat-ai",
      description: "FOB/CIF birim maliyet ve teklif tablosu ile ilk ihracat belge hazırlık kontrol aracı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "ArabaAI",
      href: "/araba-ai",
      description: "Resmî sıfır araç liste fiyatları ve haritalı ikinci el otomobil karşılaştırması.",
      status: "CANLI VERİ",
    },
    {
      label: "EvAI",
      href: "/ev-ai",
      description: "Haritalı konut, arsa ve kamu/icra taşınmazlarını m² fiyat bağlamıyla karşılaştırın.",
      status: "CANLI VERİ",
    },
    {
      label: "SporAI",
      href: "/spor-ai",
      description: "Süper Lig xG gol beklentisi, UEFA ülke puanı ve canlı spor ekonomisi ekranı.",
      status: "CANLI VERİ",
    },
    {
      label: "OyunAI",
      href: "/oyun-ai",
      description: "Oyun indirim radarı ve reklamsız İngilizce kelime hafıza oyunu Memo.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "GüzelAI",
      href: "/guzel-ai",
      description: "Elindeki kişisel bakım ürünleriyle aylık bütçe hesabı ve çakışmayan sabah-akşam sırası planlayıcısı.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "İnsanAI",
      href: "/insan-ai",
      description: "İş görüşmesi provası, zor konuşma hazırlığı, özgeçmiş sadeleştirme ve üreten insanlar arşivi.",
      status: "KULLANIMA AÇIK",
    },
    {
      label: "MagazinAI",
      href: "/magazin-ai",
      description: "Sosyal medya ve gündem başlıklarını 5 soruda doğrulama ve sade özetleme yardımcısı.",
      status: "KULLANIMA AÇIK",
    },
  ],
};

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: data.path },
  openGraph: {
    title: `${data.title} — Üretir`,
    description: data.description,
    url: data.path,
    type: "website",
  },
};

export default function Page() {
  return (
    <div>
      <div className="section-wrap pt-8">
        <Link
          href="/uretir-ai#ilk-adim"
          className="flex flex-wrap items-center justify-between gap-4 border hairline bg-[#171916] px-6 py-5 text-[#f1f2eb] transition hover:border-[#c8f560]"
        >
          <div className="flex items-start gap-3">
            <Sparkles size={18} className="mt-0.5 shrink-0 text-[#c8f560]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[.14em] text-[#c8f560]">
                Hangi aracı seçeceğinden emin değil misin?
              </p>
              <p className="mt-1 text-sm text-[#d8ddd2]">
                Ne yapmak istediğini günlük dille yaz; UretirAI seni doğru kanala yönlendirip hazır Türkçe görevini
                çıkarsın.
              </p>
            </div>
          </div>
          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013]">
            İlk Adıma Geç <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </Link>
      </div>
      <CategoryHub data={data} />
    </div>
  );
}
