"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";

const PROMPTS_BY_CHANNEL: Record<
  string,
  {
    headline: string;
    prompt: string;
    profileName: string;
    profileHref: string;
  }
> = {
  "haber-ai": {
    headline: "Bu şehir gündemini yapay zekâya 3 maddede özetlet",
    prompt:
      "Aşağıdaki yerel/ekonomi haberini günlük hayatıma ve bütçeme etkisi açısından 3 sade maddede özetle; teyit edilmesi gereken resmî kurumu belirt: [HABER METNİ]",
    profileName: "HukukAI",
    profileHref: "/hukuk-ai",
  },
  "finans-ai": {
    headline: "Piyasa verilerini bütçe planına nasıl çevirirsin?",
    prompt:
      "Güncel kur ve altın seviyelerine bakarak aylık sabit giderlerimi korumak için yatırım tavsiyesi vermeden 5 maddelik bütçe ve tasarruf kontrol listesi çıkar.",
    profileName: "VergiAI",
    profileHref: "/vergi-ai",
  },
  "puan-ai": {
    headline: "Aylık harcaman için en verimli kart kombinasyonunu kur",
    prompt:
      "Bu ay market, akaryakıt ve e-ticarette toplam [TUTAR] TL harcama yapacağım. Borca girmeden ve sadece resmî kampanya şartlarını kontrol ederek harcama planı tablosu oluştur.",
    profileName: "TüketiciAI",
    profileHref: "/tuketici-ai",
  },
  "indirim-ai": {
    headline: "Gerçek indirim mi, tuzak mı? Satın alma öncesi sor",
    prompt:
      "[ÜRÜN] için 30/90 günlük fiyat geçmişi ve alternatif modelleri kıyaslamak istiyorum. Almadan önce garanti, iade ve gizli masraflar için kontrol edeceğim 5 maddeyi yaz.",
    profileName: "TüketiciAI",
    profileHref: "/tuketici-ai",
  },
  "araba-ai": {
    headline: "Araç alımında ekspertiz ve toplam maliyet brifi çıkar",
    prompt:
      "[MARKA/MODEL] aracın sıfır ve ikinci el fiyatlarını kıyaslıyorum. Ekspertiz, tramer, yakıt/şarj, MTV ve kasko kalemlerini içeren 1 yıllık sahip olma kontrol listesi hazırla.",
    profileName: "TüketiciAI",
    profileHref: "/tuketici-ai",
  },
  "ev-ai": {
    headline: "Konut veya arsa incelemesinde risk kontrol listesi al",
    prompt:
      "[İL/İLÇE] bölgesinde [M2] m² konut inceliyorum. İskân, tapu şerhi, bina yaşı, deprem yönetmeliği ve kira çarpanı için satıcıya soracağım 7 kritik soruyu listele.",
    profileName: "HukukAI",
    profileHref: "/hukuk-ai",
  },
  "spor-ai": {
    headline: "Maç istatistiklerini ve xG farkını sade analiz ettir",
    prompt:
      "İki takımın son 5 maçlık xG (gol beklentisi) ve şut verilerini taraftar yorumuna kaçmadan nesnel 4 maddede karşılaştır.",
    profileName: "SağlıkAI",
    profileHref: "/saglik-ai",
  },
  "oyun-ai": {
    headline: "Oyun ve İngilizce kelime pratiğini günlük rutine çevir",
    prompt:
      "Oyun oynarken öğrendiğim 10 İngilizce kelimeyi günlük konuşmada kullanabileceğim kısa diyaloglara dönüştür ve 5 soruluk mini test yap.",
    profileName: "EğitimAI",
    profileHref: "/egitim-ai",
  },
  harita: {
    headline: "Kendi girişim fikrin için ilk pazar doğrulama planı çıkar",
    prompt:
      "[ŞEHİR] merkezli şu ürün/girişim fikrim için ilk 30 günde 10 potansiyel kullanıcıyla yapacağım görüşme sorularını hazırla: [FİKİR]",
    profileName: "VergiAI",
    profileHref: "/vergi-ai",
  },
  kesfet: {
    headline: "İhtiyacına uygun yazılım veya AI aracını netleştir",
    prompt:
      "Günlük işimde [SORUN] için zaman kaybediyorum. Ücretsiz ve sade Türkçe seçenekleri seçerken hangi 5 kritere bakmalıyım?",
    profileName: "KariyerAI",
    profileHref: "/kariyer-ai",
  },
};

export function ContextualAiStrip({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const item = PROMPTS_BY_CHANNEL[slug];
  if (!item) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="my-8 rounded-2xl border border-[#c8f560]/40 bg-[#171916] p-5 text-[#f1f2eb] md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#c8f560]">
            <Sparkles size={12} aria-hidden="true" /> BUNU YAPAY ZEKÂYA NASIL SORARIM? · ÜRETİR KÖPRÜSÜ
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-white md:text-2xl">{item.headline}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Görev Kopyalandı" : "Görevi Kopyala"}
          </button>
          <Link
            href={item.profileHref}
            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-white/20 px-3.5 text-xs font-bold text-white transition hover:border-[#c8f560]"
          >
            {item.profileName} Ajanı <ArrowUpRight size={12} />
          </Link>
          <Link
            href="/uretir-ai#ilk-adim"
            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-white/15 px-3.5 text-xs font-semibold text-[#cbd5e1] transition hover:text-white"
          >
            UretirAI <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
      <p className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 font-mono text-xs leading-relaxed text-[#e2e8f0]">
        {item.prompt}
      </p>
    </div>
  );
}
