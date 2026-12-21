"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { analyticsAttributes } from "@/lib/analytics";

const PACKAGES = [
  "Kategori & Hesaplayıcı Sponsorluğu (Finans / Emlak / Sigorta / Otomotiv)",
  "Üretir Map — Öne Çıkan Girişim Vitrini (81 İl Keşif Haritası)",
  "Haftalık Veri Raporu & Bülten Sponsorluğu",
  "Affiliate / Resmî Karşılaştırma İş Ortaklığı (PuanAI · İndirimAI · ArabaAI)",
] as const;

const VERTICALS = [
  "Finans, Bankacılık & Fintek",
  "Sigorta (DASK / Kasko / Sağlık / BES)",
  "Emlak, İnşaat & Yapı Malzemeleri",
  "Otomotiv & Elektrikli Şarj Ağları",
  "Yazılım, SaaS & Yapay Zekâ Ürünleri",
  "E-Ticaret & Perakende",
  "Eğitim, Kariyer & Kurumsal",
] as const;

const DURATIONS = ["1 Hafta Pilot", "1 Ay", "3 Ay Çeyreklik", "6+ Ay Stratejik"] as const;

export function SponsorBriefForm() {
  const [brand, setBrand] = useState("");
  const [pkg, setPkg] = useState<string>(PACKAGES[0]);
  const [vertical, setVertical] = useState<string>(VERTICALS[0]);
  const [duration, setDuration] = useState<string>(DURATIONS[1]);
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const briefText = useMemo(() => {
    const cleanBrand = brand.trim() || "[Marka / Şirket Adı]";
    const cleanNote = note.trim() || "Hedef sayfalar, yayın takvimi ve güncel medya kiti detaylarını rica ederiz.";
    return [
      `Marka / Kurum: ${cleanBrand}`,
      `İlgilenilen Paket: ${pkg}`,
      `Sektör / Dikey: ${vertical}`,
      `Planlanan Süre: ${duration}`,
      `Notlar: ${cleanNote}`,
      "",
      "Not: Tüm iş birlikleri 6502 sayılı Kanun ve Reklam Kurulu şeffaflık ilkeleriyle (Sponsorlu İş Birliği / rel=sponsored) yayımlanır.",
    ].join("\n");
  }, [brand, pkg, vertical, duration, note]);

  const mailtoHref = useMemo(() => {
    const subject = `Üretir.com Sponsorluk & Reklam Talebi — ${brand.trim() || vertical}`;
    return `mailto:merhaba@uretir.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
  }, [brand, vertical, briefText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section
      aria-labelledby="sponsor-brief-title"
      className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8"
    >
      <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
        HIZLI SPONSORLUK BRİEFİ · VERİ SAKLAMAZ
      </p>
      <h2 id="sponsor-brief-title" className="mt-2 font-display text-2xl font-bold md:text-3xl">
        1 dakikada iş birliği talebi oluşturun
      </h2>
      <p className="mt-2 text-xs leading-6 text-muted">
        Seçimleriniz doğrudan kendi e-posta istemcinizde hazır taslak oluşturur; tarayıcı dışına kişisel veri
        kaydedilmez.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="sponsor-brand" className="block text-xs font-bold text-[var(--foreground)]">
            Marka veya Kurum Adı
          </label>
          <input
            id="sponsor-brand"
            type="text"
            placeholder="Örn. Anadolu Fintek A.Ş."
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[#c8f560]"
          />
        </div>

        <div>
          <label htmlFor="sponsor-vertical" className="block text-xs font-bold text-[var(--foreground)]">
            Sektör / Hedef Dikey
          </label>
          <select
            id="sponsor-vertical"
            value={vertical}
            onChange={(e) => setVertical(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-medium text-[var(--foreground)]"
          >
            {VERTICALS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sponsor-package" className="block text-xs font-bold text-[var(--foreground)]">
            Tercih Edilen Paket
          </label>
          <select
            id="sponsor-package"
            value={pkg}
            onChange={(e) => setPkg(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-medium text-[var(--foreground)]"
          >
            {PACKAGES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sponsor-duration" className="block text-xs font-bold text-[var(--foreground)]">
            Yayın Süresi
          </label>
          <select
            id="sponsor-duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-medium text-[var(--foreground)]"
          >
            {DURATIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="sponsor-note" className="block text-xs font-bold text-[var(--foreground)]">
            Hedef Sayfa veya Kampanya Notu (İsteğe bağlı)
          </label>
          <textarea
            id="sponsor-note"
            rows={3}
            placeholder="Örn. Ocak 2027 MTV ve kredi hesaplayıcı sayfalarında sponsor kartı yerleştirmek istiyoruz..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[#c8f560]"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={mailtoHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c8f560] px-6 text-xs font-extrabold text-[#172013] transition hover:opacity-90"
          {...analyticsAttributes({ event: "sponsor_cta_click", surface: "sponsorluk", target: "brief-mailto" })}
        >
          <Mail size={14} /> E-posta Taslağını Aç (merhaba@uretir.com) <ArrowUpRight size={14} />
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--background)] px-5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
          {...analyticsAttributes({ event: "sponsor_cta_click", surface: "sponsorluk", target: "brief-copy" })}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Brief Kopyalandı" : "Brief Metnini Kopyala"}
        </button>
      </div>
    </section>
  );
}
