import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
  description:
    "Üretir 6698 sayılı KVKK aydınlatma metni, çerez tercihleri (Google Consent Mode v2), tarayıcı içi sıfır-veri araçları ve Google AdSense / GA4 bilgilendirmesi.",
  alternates: { canonical: "/gizlilik-politikasi" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Gizlilik Politikası ve KVKK Aydınlatma Metni — Üretir",
    description:
      "Üretir 6698 sayılı KVKK aydınlatma metni, çerez tercihleri, tarayıcı içi sıfır-veri araçları ve haklarınız.",
    url: "/gizlilik-politikasi",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function PrivacyPage() {
  return (
    <div className="page-reveal section-wrap max-w-5xl py-14 md:py-24">
      <p className="rule-label">Üretir / 6698 Sayılı KVKK &amp; Çerez Aydınlatma Metni</p>
      <h1 className="mt-7 display-lg">
        Gizlilik &amp;{" "}
        <span className="italic text-[#769d32]">KVKK.</span>
      </h1>
      <div className="mt-14 grid gap-10 border-t hairline pt-8 md:grid-cols-[.42fr_1fr]">
        <div>
          <p className="eyebrow">Kısa, şeffaf ve açık</p>
          <p className="mt-5 text-xs leading-5 text-muted">
            Son güncelleme
            <br />29 Aralık 2026
          </p>
          <div className="mt-6 rounded-xl border hairline bg-surface p-4 text-xs leading-5 text-muted">
            <p className="font-bold text-[color:var(--foreground)]">Veri Sorumlusu</p>
            <p className="mt-1">Üretir (uretir.com) · Bağımsız Yayın ve Teknoloji Platformu</p>
            <p className="mt-1">
              İletişim:{" "}
              <a href="mailto:merhaba@uretir.com" className="underline">
                merhaba@uretir.com
              </a>
            </p>
          </div>
        </div>
        <div className="grid gap-10 text-[16px] leading-8 text-muted">
          <section>
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">
              1. Veri Sorumlusu ve Sıfır-Veri İlkesi (KVKK m. 10)
            </h2>
            <p className="mt-4">
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) kapsamında veri sorumlusu sıfatıyla{" "}
              <strong>Üretir (uretir.com)</strong>, ziyaretçilerinden zorunlu üyelik, ad-soyad, telefon, T.C. kimlik
              numarası veya sağlık/finansal özel nitelikli veri talep etmez. Bülten ve iletişim sayfaları veritabanına
              e-posta veya form kaydı yapmaz.
            </p>
            <p className="mt-4">
              <strong>Tarayıcı İçi Prompt ve Hesaplama Araçları (Örn. /profil, /ajan, /tasarla, /hesapla):</strong>{" "}
              Bu sayfalarda yazdığınız kilo, boy, hedef, sağlık/hassasiyet notu veya prompt parametreleri{" "}
              <strong>yalnızca kendi tarayıcınızın belleğinde (client-side)</strong> işlenir; sunucularımıza
              gönderilmez, kaydedilmez ve üçüncü taraflarla paylaşılmaz.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">
              2. İşlenen Sınırlı Teknik Veriler ve Hukuki Sebepler (KVKK m. 5/2)
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>
                <strong>Anonim Trafik Sayacı:</strong> Sayfa görüntüleme istatistiği için açık IP adresi saklanmaz;
                IP ve tarayıcı bilgisi günlük tuzla tek yönlü <strong>SHA-256 hash</strong> özetine dönüştürülerek
                anonimleştirilir (KVKK m. 5/2-f meşru menfaat).
              </li>
              <li>
                <strong>Zorunlu Teknik Çerezler / Yerel Depolama:</strong> Tema tercihi (koyu/açık mod), çerez onay
                tercihiniz ve PuanAI anonim sohbet oturum anahtarı (<code className="text-sm">SameSite=Strict</code>)
                yalnızca hizmetin teknik olarak çalışması için kullanılır.
              </li>
              <li>
                <strong>İsteğe Bağlı Topluluk Alanı (Üretir ID):</strong> Kullanılması hâlinde yalnızca seçilen rumuz ve
                tek yönlü özetlenmiş şifre saklanır; e-posta istenmez ve kullanıcı hesabını dilediği an silebilir.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">
              3. Çerez Tercihleri, GA4, Google AdSense ve Yurt Dışı Aktarım (KVKK m. 9)
            </h2>
            <p className="mt-4">
              Zorunlu teknik çerezler dışındaki performans (Google Analytics 4) ve reklam (Google AdSense) çerezleri{" "}
              <strong>Google Consent Mode v2</strong> ile varsayılan olarak kapalı (<code>denied</code>) başlar;
              yalnızca çerez penceresinde <strong>&ldquo;Tümünü Kabul Et&rdquo;</strong> seçeneğini onaylamanız
              hâlinde (açık rıza) etkinleşir. <strong>&ldquo;Yalnızca Zorunlu&rdquo;</strong> seçeneğini tıklayarak
              analiz/reklam çerezlerini tek tıkla reddedebilirsiniz.
            </p>
            <p className="mt-4">
              Altyapı barındırma (Vercel) ve onay vermeniz hâlinde Google servisleri (GA4 / AdSense) yurt dışı merkezli
              bulut sunucuları kullanabilir. Kişiselleştirilmiş reklamları dilediğiniz an{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[color:var(--foreground)] underline underline-offset-4"
              >
                Google Reklam Ayarları (adssettings.google.com)
              </a>{" "}
              üzerinden kapatabilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">
              4. KVKK Madde 11 Kapsamındaki Haklarınız ve Başvuru
            </h2>
            <p className="mt-4">
              KVKK&apos;nın 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme,
              işlenme amacını öğrenme, yurt içi/yurt dışı aktarılan üçüncü kişileri bilme, eksik/yanlış işlenmişse
              düzeltilmesini ve silinmesini/yok edilmesini isteme haklarına sahipsiniz.
            </p>
            <p className="mt-4">
              Tüm KVKK başvurularınızı, veri silme veya 5651/FSEK{" "}
              <a
                href="/kullanim-kosullari#uyar-kaldir"
                className="text-[color:var(--foreground)] underline underline-offset-4"
              >
                Uyar-Kaldır
              </a>{" "}
              taleplerinizi{" "}
              <a
                href="mailto:merhaba@uretir.com"
                className="text-[color:var(--foreground)] underline underline-offset-4"
              >
                merhaba@uretir.com
              </a>{" "}
              adresine iletebilirsiniz; başvurular en geç 30 gün (uyar-kaldır talepleri 24–48 saat) içinde yanıtlanır.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
