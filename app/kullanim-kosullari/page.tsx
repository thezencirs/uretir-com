import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kullanım Koşulları, Yasal Uyarı ve Künye",
  description:
    "Üretir (uretir.com) kullanım koşulları, finansal ve yatırım tavsiyesi içermeme beyanı, çerez/reklam politikası ve kurumsal künye bilgileri.",
  alternates: { canonical: "/kullanim-kosullari" },
  openGraph: {
    title: "Kullanım Koşulları, Yasal Uyarı ve Künye — Üretir",
    description:
      "Üretir (uretir.com) kullanım koşulları, finansal ve yatırım tavsiyesi içermeme beyanı, çerez/reklam politikası ve kurumsal künye bilgileri.",
    url: `${SITE_URL}/kullanim-kosullari`,
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <article className="section-wrap py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="border-b border-black/10 pb-8 dark:border-white/10">
          <p className="eyebrow text-muted">KURUMSAL &amp; YASAL BİLGİLENDİRME</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Kullanım Koşulları, Yasal Uyarı ve Künye
          </h1>
          <p className="mt-3 text-sm text-muted">Son güncelleme: 21 Aralık 2026 · Yürürlük alanı: www.uretir.com</p>
        </header>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">1. Hizmetin Kapsamı ve Veri Metodolojisi</h2>
          <p className="text-sm leading-relaxed text-muted">
            Üretir (<strong>uretir.com</strong>); Türkiye&apos;deki resmî banka kampanyalarını (PuanAI), piyasa göstergelerini (FinansAI),
            e-ticaret fiyat gözlemlerini (İndirimAI), konut ve kamu ihale taşınmaz ilanlarını (EvAI), otomobil liste/piyasa verilerini (ArabaAI),
            81 il gündemini (HaberAI), spor istatistiklerini (SporAI), oyun ekosistemini (OyunAI), yapay zekâ okuryazarlığı rehberlerini (UretirAI)
            ve dikey sosyal AI profillerini (HukukAI, SağlıkAI, TüketiciAI, EğitimAI, KariyerAI, AileAI, VergiAI, TarımAI) birincil kaynak
            bağlantılarıyla derleyen bağımsız bir bilgilendirme ve araştırma platformudur.
          </p>
        </section>

        <section
          id="ai-kanallari-yasal-uyari"
          className="scroll-mt-24 space-y-4 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-6"
        >
          <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-amber-700 dark:text-amber-300">
            ZORUNLU SORUMLULUK SINIRI · AI KANALLARI VE ARAŞTIRMA AJANLARI
          </p>
          <h2 className="font-display text-2xl font-bold">
            2. HukukAI, SağlıkAI ve Tüm AI Profilleri İçin Mesleki Tavsiye İçermeme Beyanı
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Üretir bünyesindeki dikey kaydırmalı gönderiler, kısa videolar (Reels) ve etkileşimli araştırma ajanları{" "}
            <strong>yalnızca genel ön bilgilendirme, kavram okuryazarlığı ve resmî kurumlara hazırlık</strong> amacı taşır.
            Hiçbir kanal, gönderi, video veya ajan çıktısı profesyonel mesleki hizmet, bağlayıcı görüş ya da kişiye özel karar yerine geçmez:
          </p>
          <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              <strong>HukukAI (1136 Sayılı Avukatlık Kanunu m. 35 Uyarısı):</strong> HukukAI bir avukat, hukuk bürosu veya adli danışmanlık
              kurumu değildir. Yanıtlar <strong>hukuki mütalaa, dava dilekçesi veya dava/takip tavsiyesi yerine geçmez</strong>. Somut olayınız
              ve hak düşürücü süreler için mutlaka <strong>baroya kayıtlı bir avukata</strong>, maddi imkânınız kısıtlıysa{" "}
              <strong>il barosu Adli Yardım Bürosuna</strong> veya resmî mercilere (UYAP Vatandaş, e-Devlet, CİMER) başvurmanız gerekir.
            </li>
            <li>
              <strong>SağlıkAI (1219 Sayılı Kanun ve Sağlık Mevzuatı Uyarısı):</strong> SağlıkAI bir hekim, sağlık kuruluşu veya tıbbi tanı
              aracı değildir. Sunulan hiçbir bilgi <strong>tıbbi teşhis, tedavi veya ilaç önerisi değildir</strong>. Acil belirtilerde derhal{" "}
              <strong>112 Acil</strong> hattını arayın; tüm sağlık kararları için <strong>yetkili bir hekime</strong> ve Sağlık Bakanlığı
              kuruluşlarına (<strong>MHRS / ALO 182</strong>) başvurun.
            </li>
            <li>
              <strong>VergiAI (3568 Sayılı Kanun Uyarısı):</strong> VergiAI bir Serbest Muhasebeci Mali Müşavir (SMMM) veya YMM değildir.
              Beyanname, şirket kuruluşu ve vergi yükümlülükleri için mutlaka <strong>yetkili bir Mali Müşavire</strong> ve{" "}
              <strong>Gelir İdaresi Başkanlığına (GİB / VİMER 189)</strong> başvurun.
            </li>
            <li>
              <strong>TüketiciAI, AileAI, EğitimAI, KariyerAI ve TarımAI:</strong> Sırasıyla bağlayıcı hakem heyeti/hukuk kararı, psikolojik
              terapi veya pedagojik tanı, resmî sınav/mevzuat duyurusu, bağlayıcı iş hukuku görüşü veya ziraat mühendisliği/veteriner hekimliği
              reçetesi yerine geçmez. Resmî işlemler için <strong>TÜBİS / ALO 175, ALO 183, MEB / ÖSYM / YÖK, İŞKUR / ALO 170 ve Tarım ve Orman
              Müdürlükleri</strong> esas alınmalıdır.
            </li>
          </ul>
          <p className="text-xs leading-relaxed text-muted">
            Kullanıcı, araştırma ajanlarını kullanmadan önce bu sınırları kabul eder. Platformdaki genel bilgilendirmelere dayanarak uzman
            görüşü almadan tek başına işlem yapılması sonucu doğabilecek hak kaybı, süre kaçırma veya doğrudan/dolaylı zararlardan Üretir
            sorumlu tutulamaz.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">3. Yatırım, Kredi ve Finansal Tavsiye İçermeme Beyanı (SPK &amp; BDDK Uyarısı)</h2>
          <p className="text-sm leading-relaxed text-muted">
            Bu sitede yer alan döviz kurları, altın fiyatları, Borsa İstanbul verileri, mevduat faizi hesaplamaları, kredi kartı kampanya
            karşılaştırmaları, kira çarpanı analizleri ve 2. el araç değerlemeleri <strong>yalnızca genel bilgilendirme ve hesaplama simülasyonu</strong>
            niteliğindedir. Sermaye Piyasası Kurulu (SPK) veya Bankacılık Düzenleme ve Denetleme Kurumu (BDDK) kapsamında
            <strong> yatırım danışmanlığı, kredi aracılığı veya finansal tavsiye değildir.</strong> Kullanıcılar işlem yapmadan önce ilgili
            bankanın, kurumun veya satıcının resmî sayfasındaki güncel şartları doğrulamakla yükümlüdür.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">4. Reklam, Google AdSense ve Çerez (Cookie) Kullanımı</h2>
          <p className="text-sm leading-relaxed text-muted">
            Üretir, platformun ücretsiz sürdürülebilirliğini sağlamak amacıyla Google AdSense ve doğrudan kurumsal sponsorluklar aracılığıyla
            reklam gösterebilir. Google ve üçüncü taraf reklam sağlayıcıları, kullanıcıların bu siteye ve internetteki diğer sitelere yaptığı
            önceki ziyaretlere dayalı reklamlar sunmak için çerezleri (DoubleClick DART çerezi dahil) kullanabilir. Kullanıcılar,
            <Link href="/gizlilik-politikasi" className="ml-1 font-semibold underline">
              Gizlilik Politikası
            </Link>{" "}
            sayfamızda açıklandığı üzere Google Reklam Ayarları üzerinden kişiselleştirilmiş reklamcılığı diledikleri zaman devre dışı bırakabilir.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">5. Fikri Mülkiyet ve Kaynak Gösterimi</h2>
          <p className="text-sm leading-relaxed text-muted">
            Platformda yer alan banka, mağaza ve otomobil markaları ilgili hak sahiplerinin tescilli markalarıdır; Üretir üzerinde yalnızca
            tüketici karşılaştırması ve haber/bilgi verme hakkı kapsamında kaynak gösterilerek referans verilir.
          </p>
        </section>

        <section className="rounded-2xl border border-black/10 bg-black/[0.02] p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <h2 className="font-display text-xl font-bold">6. Kurumsal Künye &amp; İletişim</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><strong>Yayın Adı:</strong> Üretir — Otonom Veri ve Araştırma Platformu (www.uretir.com)</li>
            <li><strong>E-posta &amp; Hukuki Bildirim:</strong> <a href="mailto:merhaba@uretir.com" className="underline">merhaba@uretir.com</a></li>
            <li><strong>İletişim &amp; Reklam Masası:</strong> <Link href="/iletisim" className="underline">uretir.com/iletisim</Link></li>
          </ul>
        </section>
      </div>
    </article>
  );
}
