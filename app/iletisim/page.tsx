import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "İletişim & İş Birlikleri",
  description: "Üretir ekibine ulaşın. Sponsorluk, medya kiti, veri kaynakları, girişim vitrini ve geri bildirimler için iletişim kanallarımız.",
  alternates: { canonical: "/iletisim" },
  openGraph: {
    title: "İletişim & İş Birlikleri — Üretir",
    description: "Üretir ekibine ulaşın. Sponsorluk, medya kiti, veri kaynakları ve geri bildirimler için iletişim kanallarımız.",
    url: "/iletisim",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <div className="page-reveal section-wrap py-14 md:py-24">
      <div className="grid gap-12 border-b hairline pb-14 md:grid-cols-[1.1fr_.9fr] md:items-end md:pb-20">
        <div>
          <p className="rule-label">Üretir / İletişim</p>
          <h1 className="mt-7 display-lg">
            Bir fikrin
            <br />
            <span className="italic text-[#769d32]">var mı?</span>
          </h1>
        </div>
        <p className="max-w-sm text-base leading-7 text-muted">
          Bir hikâye paylaşmak, markanızla sponsor olmak, girişiminizi öne çıkarmak ya da sadece merhaba demek
          isterseniz bize yazın.
        </p>
      </div>
      <div className="mt-14 grid gap-12 md:grid-cols-[.7fr_1.3fr] md:gap-20">
        <div className="grid content-start gap-9">
          <div className="contact-detail">
            <p className="eyebrow">E-posta</p>
            <a href="mailto:merhaba@uretir.com" className="mt-3 block text-lg transition hover:text-[#6e9630]">
              merhaba@uretir.com
            </a>
          </div>
          <div className="contact-detail">
            <p className="eyebrow">Yanıt kanalı</p>
            <p className="mt-3 text-lg leading-7">Şu anda e-posta üzerinden iletişim kuruyoruz.</p>
          </div>
          <div className="rounded-2xl border border-[#c8f560]/40 bg-[#c8f560]/[0.08] p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
              <Sparkles size={12} /> MARKALAR &amp; AJANSLAR
            </p>
            <p className="mt-2 text-sm font-bold text-[var(--foreground)]">Sponsorluk &amp; Medya Kiti</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              18 yüksek niyetli hesaplayıcı, Üretir Map öne çıkan girişim vitrini ve haftalık veri raporu paketlerini
              inceleyin.
            </p>
            <Link
              href="/sponsorluk"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#c8f560] px-4 py-2 text-xs font-extrabold text-[#172013]"
            >
              Medya Kitini İncele <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="mt-1 flex items-center gap-3 text-xs text-muted">
            <Mail size={16} />
            <span>Genel sorular ve iş birlikleri</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
