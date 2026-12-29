import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Layers, Radar, Scale, Sparkles } from "lucide-react";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hakkımızda & Vizyon — Yapay Zekâ ile İnsan Arasındaki Köprü",
  description:
    "Üretir'in vizyonu: yapay zekâyı ilk kez kullanacak herkes için sade Türkçe köprü, her konuda dikey AI profilleri, canlı veri kanalları ve 81 il Türkiye Girişim Haritası (Üretir Map).",
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    title: "Hakkımızda & Vizyon — Üretir",
    description:
      "Yapay zekâ ile insan arasındaki köprü: dikey AI profilleri, 20+ canlı veri kanalı ve 81 il Türkiye Girişim Haritası.",
    url: "/hakkimizda",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

const PILLARS = [
  {
    icon: Sparkles,
    step: "01 · AI İle İlk Temas",
    title: "Her Konuda Bir Sosyal AI Profili & Ajanı",
    body: "Yapay zekâya yabancı olan milyonlarca insan için karmaşık komut ekranları yerine alışık oldukları dikey sosyal medya deneyimi: 4:5 kaydırmalı gönderiler, 9:16 kısa videolar (Reels) ve sorulara yasal sınırlar içinde yanıt veren araştırma ajanları (HukukAI, SağlıkAI, TüketiciAI, EğitimAI, KariyerAI, AileAI, VergiAI, TarımAI).",
    href: "/kanallar",
    cta: "8 Dikey AI Profilini Keşfet",
  },
  {
    icon: Radar,
    step: "02 · Canlı Veri & Sade Araçlar",
    title: "20+ Doğrulanmış Günlük Kanal & 7 Ücretsiz Ürün",
    body: "81 il haber haritası (HaberAI), canlı piyasalar (FinansAI), banka kartı kampanyaları (PuanAI), 360 gün dip fiyat radarı (İndirimAI), konut ve araç kıyaslama (EvAI, ArabaAI), teşvik/memur/emlak/inşaat robotları ve 7 reklamsız Üretir yazılımı tek çatı altında.",
    href: "/uretir-ai",
    cta: "UretirAI Merkezini Aç",
  },
  {
    icon: Compass,
    step: "03 · Türkiye'nin Üretim Haritası",
    title: "Üretir Map — 81 İl Girişim & Ürün Keşif Haritası",
    body: "Sadece İstanbul değil; Kahramanmaraş'tan Ankara'ya, İzmir'den Konya'ya, Adana'dan Van'a Türkiye'nin her ilindeki girişimleri, yapay zekâ ürünlerini, oyun stüdyolarını ve teknoparkları tek haritada görünür kılıyor ve topluluk desteğiyle büyütüyoruz.",
    href: "/uretir-map",
    cta: "Üretir Map'i Aç",
  },
];

export default function AboutPage() {
  return (
    <div className="page-reveal section-wrap py-14 md:py-24">
      {/* Hero Vision Statement */}
      <div className="grid gap-14 md:grid-cols-[.78fr_1.22fr] md:gap-20">
        <div>
          <p className="rule-label">Üretir / Vizyon Manifestosu</p>
          <div className="about-visual noise mt-12 hidden md:block">
            <div className="about-visual__mark">ü.</div>
            <div className="about-visual__label">
              <span>81 İl · Türkiye → Dünya</span>
              <span>2026 →</span>
            </div>
          </div>
        </div>
        <div>
          <h1 className="display-lg">
            Yapay zekâ ile insan
            <br />
            arasındaki <span className="italic text-[#769d32]">en sade köprü.</span>
          </h1>
          <div className="mt-10 grid gap-7 border-t hairline pt-8 text-base leading-7 text-muted md:grid-cols-2">
            <p>
              Üretir; teknik terimlerle insanları korkutan değil,{" "}
              <strong className="text-[var(--foreground)]">ilk yapay zekâ deneyimini güvenli, anlaşılır ve ücretsiz</strong>{" "}
              kılan Türkiye merkezli bağımsız bir ekosistem olarak kuruldu.
            </p>
            <p>
              Amacımız üç parçayı birleştirmek: günlük hayatta en çok soru sorulan alanlarda{" "}
              <strong className="text-[var(--foreground)]">dikey AI profilleri ve araştırma ajanları</strong>, gerçek
              verilerle yaşayan <strong className="text-[var(--foreground)]">otonom karar araçları</strong> ve
              Türkiye&apos;nin 81 ilindeki tüm üreticileri buluşturan{" "}
              <strong className="text-[var(--foreground)]">Üretir Map</strong>.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/kanallar"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
            >
              AI Profillerini Keşfet <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/uretir-map"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
            >
              Üretir Map (81 İl)
            </Link>
            <Link
              href="/iletisim"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-5 text-xs font-bold text-muted transition hover:text-[var(--foreground)]"
            >
              Bizimle konuşun
            </Link>
          </div>
        </div>
      </div>

      {/* 3 Core Vision Pillars */}
      <section className="mt-20 border-t hairline pt-14 md:mt-24">
        <p className="rule-label">Üretir Mimarisi · 3 Ana Sütun</p>
        <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
          Anla, araştır, <span className="italic text-[#769d32]">birlikte üret.</span>
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, step, title, body, href, cta }) => (
            <article
              key={href}
              className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                    {step}
                  </span>
                  <Icon size={18} className="text-muted" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold leading-snug">{title}</h3>
                <p className="mt-3 text-xs leading-6 text-muted">{body}</p>
              </div>
              <Link
                href={href}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--foreground)] hover:text-[#769d32]"
              >
                {cta} <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Operating Principles */}
      <div className="mt-20 grid gap-0 border-y hairline sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b hairline p-6 lg:border-b-0 lg:border-r">
          <p className="font-display text-4xl">01</p>
          <h3 className="mt-6 text-sm font-bold">Sade Türkçe &amp; İlk Adım</h3>
          <p className="mt-2 text-xs leading-6 text-muted">
            Teknik jargon yerine herkesin ilk 30 saniyede anlayıp kullanabileceği net arayüzler tasarlıyoruz.
          </p>
        </div>
        <div className="border-b hairline p-6 lg:border-b-0 lg:border-r">
          <p className="font-display text-4xl">02</p>
          <h3 className="mt-6 text-sm font-bold">Kaynaklı &amp; Canlı Veri</h3>
          <p className="mt-2 text-xs leading-6 text-muted">
            Boş sayfa ve uydurma istatistik yok; resmî kurum bağlantıları ve düzenli güncellenen canlı seriler var.
          </p>
        </div>
        <div className="border-b hairline p-6 sm:border-b-0 lg:border-r">
          <p className="font-display text-4xl">03</p>
          <h3 className="mt-6 flex items-center gap-1.5 text-sm font-bold">
            <Scale size={14} className="text-[#769d32]" /> Profesyonel Yasal Zemin
          </h3>
          <p className="mt-2 text-xs leading-6 text-muted">
            HukukAI avukat, SağlıkAI hekim, VergiAI mali müşavir yerine geçmez; kullanıcıyı daima yetkili mercilere
            hazırlıklı yönlendirir.
          </p>
        </div>
        <div className="p-6">
          <p className="font-display text-4xl">04</p>
          <h3 className="mt-6 flex items-center gap-1.5 text-sm font-bold">
            <Layers size={14} className="text-[#769d32]" /> 81 İl Üretim Dayanışması
          </h3>
          <p className="mt-2 text-xs leading-6 text-muted">
            Üretir Map ile Türkiye&apos;nin her şehrindeki girişimlerin ve genç üreticilerin görünürlüğünü büyütüyoruz.
          </p>
        </div>
      </div>

      {/* Editorial Independence & Legal Transparency */}
      <section className="mt-16 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 md:p-9">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
          YAYIN İLKELERİ, KVKK &amp; HUKUKİ ŞEFFAFLIK
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
          %100 Özgün Türkçe Editöryal Sentez ve 24–48 Saat Uyar-Kaldır Güvencesi
        </h2>
        <p className="mt-3 max-w-3xl text-xs leading-6 text-muted">
          Üretir (<strong>www.uretir.com</strong>); resmî kurum verileri (TCMB, ilan.gov.tr, resmî banka/marka listeleri) ve
          açık kaynaklı rehberlerle çalışan bağımsız bir teknoloji ve bilgi platformudur. Telifli görsel veya haber metni
          kopyalanmaz; kişisel veriler 6698 sayılı KVKK ve Google Consent Mode v2 ile korunur; 5651 / 5846 FSEK kapsamındaki
          tüm bildirimler 24–48 saat içinde sonuçlandırılır.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-bold">
          <Link href="/gizlilik-politikasi" className="underline underline-offset-4 hover:text-[#769d32]">
            6698 KVKK &amp; Gizlilik Politikası
          </Link>
          <Link href="/kullanim-kosullari#uyar-kaldir" className="underline underline-offset-4 hover:text-[#769d32]">
            Kullanım Koşulları &amp; 5651 Uyar-Kaldır
          </Link>
          <a href="mailto:merhaba@uretir.com" className="underline underline-offset-4 hover:text-[#769d32]">
            merhaba@uretir.com
          </a>
        </div>
      </section>
    </div>
  );
}
