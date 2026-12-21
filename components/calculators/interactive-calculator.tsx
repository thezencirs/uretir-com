"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import type { CalculatorSpec } from "@/lib/calculators/catalog";

function fmtTRY(n: number) {
  return `${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(Number.isFinite(n) ? n : 0)} ₺`;
}

function fmtNum(n: number, suffix = "") {
  return `${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(Number.isFinite(n) ? n : 0)}${suffix}`;
}

type ResultRow = { label: string; value: string; accent?: boolean };

export function InteractiveCalculator({ spec }: { spec: CalculatorSpec }) {
  const [a, setA] = useState<number>(() => {
    switch (spec.slug) {
      case "mevduat-faizi-getirisi": return 500000;
      case "kredi-taksit-hesaplama": return 1000000;
      case "ev-boyama-maliyeti": return 100;
      case "banyo-seramik-metraj": return 24;
      case "laminat-parke-hesaplama": return 5;
      case "birim-fiyat-karsilastirma": return 240;
      case "kidem-ve-ihbar-tazminati": return 45000;
      case "tufe-kira-artisi": return 22000;
      case "tapu-harci-hesaplama": return 4500000;
      case "elektrikli-arac-sarj-maliyeti": return 17;
      case "kdv-dahil-haric-hesaplama": return 10000;
      case "ihracat-fob-cif-maliyet": return 1000;
    }
  });
  const [b, setB] = useState<number>(() => {
    switch (spec.slug) {
      case "mevduat-faizi-getirisi": return 46;
      case "kredi-taksit-hesaplama": return 3.2;
      case "ev-boyama-maliyeti": return 2;
      case "banyo-seramik-metraj": return 12;
      case "laminat-parke-hesaplama": return 4;
      case "birim-fiyat-karsilastirma": return 750;
      case "kidem-ve-ihbar-tazminati": return 4;
      case "tufe-kira-artisi": return 45;
      case "tapu-harci-hesaplama": return 11000;
      case "elektrikli-arac-sarj-maliyeti": return 5.5;
      case "kdv-dahil-haric-hesaplama": return 20;
      case "ihracat-fob-cif-maliyet": return 12;
    }
  });
  const [c, setC] = useState<number>(() => {
    switch (spec.slug) {
      case "mevduat-faizi-getirisi": return 32;
      case "kredi-taksit-hesaplama": return 60;
      case "ev-boyama-maliyeti": return 2200;
      case "banyo-seramik-metraj": return 1.44;
      case "laminat-parke-hesaplama": return 10;
      case "birim-fiyat-karsilastirma": return 380;
      case "kidem-ve-ihbar-tazminati": return 50000;
      case "tufe-kira-artisi": return 12;
      case "tapu-harci-hesaplama": return 2;
      case "elektrikli-arac-sarj-maliyeti": return 7;
      case "kdv-dahil-haric-hesaplama": return 1; // 1 = hariçten dahile, 2 = dahilden harice
      case "ihracat-fob-cif-maliyet": return 25;
    }
  });
  const [d, setD] = useState<number>(() => {
    switch (spec.slug) {
      case "mevduat-faizi-getirisi": return 15;
      case "kredi-taksit-hesaplama": return 0; // 0 = Konut vergisiz, 30 = İhtiyaç/Taşıt (%15+%15)
      case "ev-boyama-maliyeti": return 18000;
      case "banyo-seramik-metraj": return 650;
      case "laminat-parke-hesaplama": return 2.2;
      case "birim-fiyat-karsilastirma": return 1250;
      case "kidem-ve-ihbar-tazminati": return 0;
      case "tufe-kira-artisi": return 0;
      case "tapu-harci-hesaplama": return 0;
      case "elektrikli-arac-sarj-maliyeti": return 46;
      case "kdv-dahil-haric-hesaplama": return 0;
      case "ihracat-fob-cif-maliyet": return 2400;
    }
  });

  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const { fields, results, formulaNote } = useMemo((): {
    fields: Array<{ label: string; value: number; onChange: (n: number) => void; step?: number; options?: Array<{ label: string; value: number }> }>;
    results: ResultRow[];
    formulaNote: string;
  } => {
    switch (spec.slug) {
      case "mevduat-faizi-getirisi": {
        const gross = (a * (b / 100) * c) / 365;
        const tax = gross * (d / 100);
        const net = gross - tax;
        return {
          fields: [
            { label: "Ana Para (TL)", value: a, onChange: setA, step: 10000 },
            { label: "Yıllık Faiz Oranı (%)", value: b, onChange: setB, step: 0.5 },
            { label: "Vade (Gün)", value: c, onChange: setC, step: 1 },
            { label: "Stopaj Oranı (%)", value: d, onChange: setD, step: 0.5 },
          ],
          results: [
            { label: `${c} Günlük Net Kazanç`, value: fmtTRY(net), accent: true },
            { label: "Vade Sonu Toplam Bakiye", value: fmtTRY(a + net) },
            { label: "Brüt Faiz Getirisi", value: fmtTRY(gross) },
            { label: "Stopaj Kesintisi", value: fmtTRY(tax) },
          ],
          formulaNote: "Brüt = Ana Para × (Oran/100) × (Gün/365) · Net = Brüt × (1 − Stopaj/100)",
        };
      }
      case "kredi-taksit-hesaplama": {
        const effMonthly = (b / 100) * (1 + d / 100);
        const months = Math.max(1, c);
        const pmt =
          effMonthly > 0
            ? (a * (effMonthly * Math.pow(1 + effMonthly, months))) / (Math.pow(1 + effMonthly, months) - 1)
            : a / months;
        const total = pmt * months;
        return {
          fields: [
            { label: "Kredi Tutarı (TL)", value: a, onChange: setA, step: 50000 },
            { label: "Aylık Faiz Oranı (%)", value: b, onChange: setB, step: 0.1 },
            { label: "Vade (Ay)", value: c, onChange: setC, step: 6 },
            {
              label: "Kredi Türü (Vergi)",
              value: d,
              onChange: setD,
              options: [
                { label: "Konut Kredisi (KKDF/BSMV %0)", value: 0 },
                { label: "İhtiyaç / Taşıt (%15 KKDF + %15 BSMV)", value: 30 },
              ],
            },
          ],
          results: [
            { label: "Aylık Taksit", value: fmtTRY(pmt), accent: true },
            { label: "Toplam Geri Ödeme", value: fmtTRY(total) },
            { label: "Toplam Faiz & Vergi Yükü", value: fmtTRY(total - a) },
            { label: "Efektif Aylık Maliyet", value: fmtNum(effMonthly * 100, "%") },
          ],
          formulaNote: "Anüite formülü: Taksit = P × [r(1+r)^n] / [(1+r)^n − 1]",
        };
      }
      case "ev-boyama-maliyeti": {
        const wallArea = a * 2.85;
        const liters = (wallArea * b) / 13.5 * 1.1;
        const buckets = Math.max(1, Math.ceil(liters / 15));
        const paintCost = buckets * c;
        return {
          fields: [
            { label: "Daire Taban Alanı (m²)", value: a, onChange: setA, step: 5 },
            { label: "Uygulama Kat Sayısı", value: b, onChange: setB, step: 1 },
            { label: "15 L Boya Kova Fiyatı (TL)", value: c, onChange: setC, step: 100 },
            { label: "Tahmini İşçilik + Sarf (TL)", value: d, onChange: setD, step: 1000 },
          ],
          results: [
            { label: "Tahmini Toplam Bütçe", value: fmtTRY(paintCost + d), accent: true },
            { label: "Gereken Boya (Fireli)", value: fmtNum(liters, " Litre") },
            { label: "15 L Kova Adedi", value: `${buckets} Kova (${fmtTRY(paintCost)})` },
            { label: "Tahmini Duvar Yüzeyi", value: fmtNum(wallArea, " m²") },
          ],
          formulaNote: "Tahmini duvar yüzeyi ≈ Zemin m² × 2,85 · 1 L tek kat ortalama 13,5 m² (+%10 yedek pay).",
        };
      }
      case "banyo-seramik-metraj": {
        const withWaste = a * (1 + b / 100);
        const boxes = Math.max(1, Math.ceil(withWaste / Math.max(0.2, c)));
        const adhesiveBags = Math.max(1, Math.ceil(withWaste / 4.5));
        return {
          fields: [
            { label: "Net Kaplanacak Alan (m²)", value: a, onChange: setA, step: 1 },
            { label: "Fire Payı (%10–15)", value: b, onChange: setB, step: 1 },
            { label: "1 Kutu İçindeki Alan (m²)", value: c, onChange: setC, step: 0.04 },
            { label: "Seramik m² Fiyatı (TL)", value: d, onChange: setD, step: 25 },
          ],
          results: [
            { label: "Sipariş Edilecek Kutu", value: `${boxes} Kutu`, accent: true },
            { label: "Fireli Sipariş Metrajı", value: fmtNum(boxes * c, " m²") },
            { label: "Tahmini Seramik Tutarı", value: fmtTRY(boxes * c * d) },
            { label: "Yapıştırıcı (25 kg Çuval)", value: `≈ ${adhesiveBags} Çuval` },
          ],
          formulaNote: "Kutu = YukarıYuvarla((Net Alan × (1 + Fire%)) / Kutu m²) · Yapıştırıcı ≈ 4,5 m²/çuval.",
        };
      }
      case "laminat-parke-hesaplama": {
        const area = a * b;
        const withWaste = area * (1 + c / 100);
        const packs = Math.max(1, Math.ceil(withWaste / Math.max(0.5, d)));
        const skirtingCount = Math.max(1, Math.ceil(((2 * (a + b) - 0.9) * 1.1) / 2.4));
        return {
          fields: [
            { label: "Oda Uzunluğu (m)", value: a, onChange: setA, step: 0.5 },
            { label: "Oda Genişliği (m)", value: b, onChange: setB, step: 0.5 },
            { label: "Fire Oranı (%)", value: c, onChange: setC, step: 1 },
            { label: "1 Paket Parke Alanı (m²)", value: d, onChange: setD, step: 0.1 },
          ],
          results: [
            { label: "Gereken Parke Paketi", value: `${packs} Paket`, accent: true },
            { label: "Net Oda / Fireli Alan", value: `${fmtNum(area, " m²")} / ${fmtNum(withWaste, " m²")}` },
            { label: "Şilte İhtiyacı", value: fmtNum(Math.ceil(withWaste), " m²") },
            { label: "Süpürgelik (2,40 m Boy)", value: `${skirtingCount} Boy` },
          ],
          formulaNote: "Net Alan = En × Boy · Süpürgelik = (Çevre − 0,9 m kapı) × 1,10 / 2,40 m.",
        };
      }
      case "birim-fiyat-karsilastirma": {
        const unitA = (a / Math.max(1, b)) * 1000;
        const unitB = (c / Math.max(1, d)) * 1000;
        const cheaper = unitA <= unitB ? "Paket A" : "Paket B";
        const diffPct = Math.abs(unitA - unitB) / Math.max(0.01, Math.max(unitA, unitB)) * 100;
        return {
          fields: [
            { label: "Paket A Fiyatı (TL)", value: a, onChange: setA, step: 5 },
            { label: "Paket A Miktarı (g veya ml)", value: b, onChange: setB, step: 50 },
            { label: "Paket B Fiyatı (TL)", value: c, onChange: setC, step: 5 },
            { label: "Paket B Miktarı (g veya ml)", value: d, onChange: setD, step: 50 },
          ],
          results: [
            { label: "Daha Avantajlı Seçenek", value: `${cheaper} (%${fmtNum(diffPct)} daha ucuz)`, accent: true },
            { label: "Paket A Birim Fiyatı (kg / L)", value: fmtTRY(unitA) },
            { label: "Paket B Birim Fiyatı (kg / L)", value: fmtTRY(unitB) },
            { label: "1 kg / 1 L Farkı", value: fmtTRY(Math.abs(unitA - unitB)) },
          ],
          formulaNote: "Birim Fiyat (1 kg / 1 L) = (Paket Fiyatı / Gram veya ml) × 1.000.",
        };
      }
      case "kidem-ve-ihbar-tazminati": {
        const cappedBase = Math.min(a, Math.max(1, c));
        const kidemGross = cappedBase * b;
        const kidemNet = kidemGross * (1 - 0.00759);
        const ihbarWeeks = b < 0.5 ? 2 : b < 1.5 ? 4 : b < 3 ? 6 : 8;
        const ihbarGross = (a / 30) * (ihbarWeeks * 7);
        return {
          fields: [
            { label: "Giydirilmiş Brüt Maaş (TL)", value: a, onChange: setA, step: 1000 },
            { label: "Toplam Çalışma Süresi (Yıl)", value: b, onChange: setB, step: 0.5 },
            { label: "Güncel Kıdem Tavanı (TL)", value: c, onChange: setC, step: 1000 },
          ],
          results: [
            { label: "Tahmini Net Kıdem (Damga Sonrası)", value: fmtTRY(kidemNet), accent: true },
            { label: "Brüt Kıdem Tutarı", value: fmtTRY(kidemGross) },
            { label: "İhbar Süresi", value: `${ihbarWeeks} Hafta (${ihbarWeeks * 7} Gün)` },
            { label: "Brüt İhbar Tutarı (Vergi Öncesi)", value: fmtTRY(ihbarGross) },
          ],
          formulaNote: "Kıdem tazminatı binde 7,59 damga vergisine tabidir; ihbar tazminatında gelir vergisi dilimi ayrıca düşülür.",
        };
      }
      case "tufe-kira-artisi": {
        const inc = a * (b / 100);
        const nextRent = a + inc;
        return {
          fields: [
            { label: "Mevcut Aylık Kira (TL)", value: a, onChange: setA, step: 500 },
            { label: "12 Aylık TÜFE Oranı (%)", value: b, onChange: setB, step: 0.5 },
          ],
          results: [
            { label: "Yeni Aylık Kira Bedeli", value: fmtTRY(nextRent), accent: true },
            { label: "Aylık Artış Tutarı", value: fmtTRY(inc) },
            { label: "12 Aylık Toplam Kira", value: fmtTRY(nextRent * 12) },
            { label: "Yıllık Toplam Fark", value: fmtTRY(inc * 12) },
          ],
          formulaNote: "TBK m. 344: Yeni Kira = Mevcut Kira × (1 + 12 Aylık TÜFE / 100).",
        };
      }
      case "tapu-harci-hesaplama": {
        const buyer = a * 0.02;
        const seller = a * 0.02;
        const total = buyer + seller + b;
        return {
          fields: [
            { label: "Beyan Edilen Satış Bedeli (TL)", value: a, onChange: setA, step: 100000 },
            { label: "Tahmini Döner Sermaye (TL)", value: b, onChange: setB, step: 500 },
          ],
          results: [
            { label: "Alıcı Tapu Harcı (%2)", value: fmtTRY(buyer), accent: true },
            { label: "Satıcı Tapu Harcı (%2)", value: fmtTRY(seller) },
            { label: "Toplam Harç (%4) + Döner Sermaye", value: fmtTRY(total) },
            { label: "Döner Sermaye Payı", value: fmtTRY(b) },
          ],
          formulaNote: "492 sayılı Harçlar Kanunu: Alıcı %2 + Satıcı %2 = Toplam %4 + yıllık döner sermaye bedeli.",
        };
      }
      case "elektrikli-arac-sarj-maliyeti": {
        const ev100 = a * b;
        const gas100 = c * d;
        const save100 = gas100 - ev100;
        return {
          fields: [
            { label: "Elektrikli Tüketim (kWh / 100 km)", value: a, onChange: setA, step: 0.5 },
            { label: "Elektrik Birim Fiyatı (TL / kWh)", value: b, onChange: setB, step: 0.5 },
            { label: "Benzinli Muadil (L / 100 km)", value: c, onChange: setC, step: 0.5 },
            { label: "Benzin Litre Fiyatı (TL / L)", value: d, onChange: setD, step: 0.5 },
          ],
          results: [
            { label: "Elektrikli 100 km Maliyeti", value: fmtTRY(ev100), accent: true },
            { label: "Benzinli 100 km Maliyeti", value: fmtTRY(gas100) },
            { label: "100 km Tasarruf Farkı", value: fmtTRY(save100) },
            { label: "10.000 km Tahmini Fark", value: fmtTRY(save100 * 100) },
          ],
          formulaNote: "Elektrikli 100 km = kWh × Birim Fiyat · Benzinli 100 km = Litre × Pompa Fiyatı.",
        };
      }
      case "kdv-dahil-haric-hesaplama": {
        const rate = b / 100;
        const isFromExcl = c === 1;
        const base = isFromExcl ? a : a / (1 + rate);
        const vat = isFromExcl ? a * rate : a - base;
        const total = isFromExcl ? a + vat : a;
        return {
          fields: [
            { label: isFromExcl ? "KDV Hariç Tutar (TL)" : "KDV Dahil Tutar (TL)", value: a, onChange: setA, step: 100 },
            {
              label: "KDV Oranı",
              value: b,
              onChange: setB,
              options: [
                { label: "%1 KDV", value: 1 },
                { label: "%10 KDV", value: 10 },
                { label: "%20 KDV", value: 20 },
              ],
            },
            {
              label: "Hesaplama Yönü",
              value: c,
              onChange: setC,
              options: [
                { label: "KDV Hariç → KDV Dahil", value: 1 },
                { label: "KDV Dahil → KDV Hariç", value: 2 },
              ],
            },
          ],
          results: [
            { label: isFromExcl ? "KDV Dahil Toplam" : "KDV Hariç Matrah", value: fmtTRY(isFromExcl ? total : base), accent: true },
            { label: `KDV Tutarı (%${b})`, value: fmtTRY(vat) },
            { label: "KDV Hariç Matrah", value: fmtTRY(base) },
            { label: "KDV Dahil Toplam", value: fmtTRY(total) },
          ],
          formulaNote: "Dahil = Hariç × (1 + Oran) · Hariç = Dahil / (1 + Oran).",
        };
      }
      case "ihracat-fob-cif-maliyet": {
        const qty = Math.max(1, a);
        const exwTotal = qty * b;
        const fobTotal = exwTotal * (1 + c / 100);
        const cifTotal = fobTotal + d;
        return {
          fields: [
            { label: "Sipariş Adedi", value: a, onChange: setA, step: 100 },
            { label: "Birim Üretim + Paket Maliyeti ($)", value: b, onChange: setB, step: 0.5 },
            { label: "Hedef Kâr + İç Lojistik Marjı (%)", value: c, onChange: setC, step: 1 },
            { label: "Uluslararası Navlun + Sigorta ($)", value: d, onChange: setD, step: 100 },
          ],
          results: [
            { label: "Birim FOB Fiyatı", value: `$${fmtNum(fobTotal / qty)}`, accent: true },
            { label: "Birim CIF Fiyatı", value: `$${fmtNum(cifTotal / qty)}` },
            { label: "Toplam FOB Teklif", value: `$${fmtNum(fobTotal)}` },
            { label: "Toplam CIF Teklif", value: `$${fmtNum(cifTotal)}` },
          ],
          formulaNote: "FOB = EXW × (1 + Marj%) · CIF = FOB + Uluslararası Navlun & Sigorta.",
        };
      }
    }
  }, [spec.slug, a, b, c, d]);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(spec.aiPromptTemplate);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 md:grid-cols-2 md:p-8">
        {/* Inputs */}
        <div className="space-y-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            DEĞERLERİ GİR — ANINDA HESAPLA
          </p>
          {fields.map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-bold text-[var(--foreground)]">{f.label}</label>
              {f.options ? (
                <select
                  value={f.value}
                  onChange={(e) => f.onChange(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-semibold text-[var(--foreground)]"
                >
                  {f.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="number"
                  step={f.step ?? 1}
                  min={0}
                  value={f.value}
                  onChange={(e) => f.onChange(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-semibold text-[var(--foreground)] outline-none focus:border-[#c8f560]"
                />
              )}
            </div>
          ))}
        </div>

        {/* Outputs */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--background)] p-5">
          <div className="space-y-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-muted">
              HESAPLAMA SONUCU
            </p>
            {results.map((r) => (
              <div
                key={r.label}
                className={`rounded-xl border p-3.5 ${
                  r.accent
                    ? "border-[#c8f560]/60 bg-[#c8f560]/12"
                    : "border-[var(--line)] bg-[var(--surface)]"
                }`}
              >
                <p className="text-[11px] font-semibold text-muted">{r.label}</p>
                <p className="mt-0.5 font-display text-2xl font-bold text-[var(--foreground)]">{r.value}</p>
              </div>
            ))}
          </div>
          <p className="border-t border-[var(--line)] pt-3 font-mono text-[11px] text-muted">{formulaNote}</p>
        </div>
      </div>

      {/* Contextual "Bunu AI'a Nasıl Sorarım?" Box */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Sparkles size={13} /> BUNU YAPAY ZEKÂYA NASIL SORARIM?
          </p>
          <button
            type="button"
            onClick={copyPrompt}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#c8f560] px-3.5 py-1.5 text-[11px] font-bold text-[#172013]"
          >
            {copiedPrompt ? <Check size={12} /> : <Copy size={12} />}
            {copiedPrompt ? "Görev Kopyalandı" : "Hazır Görevi Kopyala"}
          </button>
        </div>
        <p className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--background)] p-3.5 font-mono text-xs leading-relaxed text-[var(--foreground)]">
          {spec.aiPromptTemplate}
        </p>
      </div>
    </div>
  );
}
