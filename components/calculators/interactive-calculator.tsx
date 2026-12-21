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
      case "brutten-nete-maas-hesaplama": return 65000;
      case "bes-devlet-katkisi-hesaplama": return 4000;
      case "mtv-ve-yillik-arac-gideri": return 9500;
      case "dask-ve-konut-sigortasi-tahmini": return 110;
      case "altin-doviz-reel-getiri": return 100000;
      case "sahis-vs-limited-sirket-maliyeti": return 1200000;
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
      case "brutten-nete-maas-hesaplama": return 20;
      case "bes-devlet-katkisi-hesaplama": return 10;
      case "mtv-ve-yillik-arac-gideri": return 26000;
      case "dask-ve-konut-sigortasi-tahmini": return 9500;
      case "altin-doviz-reel-getiri": return 155000;
      case "sahis-vs-limited-sirket-maliyeti": return 0; // 0 = Hayır, 1 = Evet (Genç Girişimci)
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
      case "brutten-nete-maas-hesaplama": return 30000;
      case "bes-devlet-katkisi-hesaplama": return 38;
      case "mtv-ve-yillik-arac-gideri": return 14000;
      case "dask-ve-konut-sigortasi-tahmini": return 1; // 1..5 risk bölgesi
      case "altin-doviz-reel-getiri": return 42;
      case "sahis-vs-limited-sirket-maliyeti": return 3500;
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
      case "brutten-nete-maas-hesaplama": return 1; // 1 = 5 puan teşvikli, 0 = teşviksiz
      case "bes-devlet-katkisi-hesaplama": return 10;
      case "mtv-ve-yillik-arac-gideri": return 65000;
      case "dask-ve-konut-sigortasi-tahmini": return 600000;
      case "altin-doviz-reel-getiri": return 3;
      case "sahis-vs-limited-sirket-maliyeti": return 9500;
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
      case "brutten-nete-maas-hesaplama": {
        const sgkWorker = a * 0.14;
        const unempWorker = a * 0.01;
        const taxBase = Math.max(0, a - sgkWorker - unempWorker);
        const minWageTaxBase = Math.max(0, c * 0.85);
        const incomeTaxExemption = minWageTaxBase * 0.15;
        const stampTaxExemption = c * 0.00759;
        const incomeTax = Math.max(0, taxBase * (b / 100) - incomeTaxExemption);
        const stampTax = Math.max(0, a * 0.00759 - stampTaxExemption);
        const netSalary = Math.max(0, a - sgkWorker - unempWorker - incomeTax - stampTax);
        const employerRate = d === 1 ? 0.175 : 0.225;
        const employerTotal = a * (1 + employerRate);
        return {
          fields: [
            { label: "Aylık Brüt Maaş (TL)", value: a, onChange: setA, step: 2500 },
            {
              label: "Bulunulan Gelir Vergisi Dilimi",
              value: b,
              onChange: setB,
              options: [
                { label: "%15 (1. Dilim — Yıl Başı)", value: 15 },
                { label: "%20 (2. Dilim)", value: 20 },
                { label: "%27 (3. Dilim)", value: 27 },
                { label: "%35 (4. Dilim)", value: 35 },
                { label: "%40 (5. Dilim)", value: 40 },
              ],
            },
            { label: "Güncel Brüt Asgari Ücret İstisna Bazı (TL)", value: c, onChange: setC, step: 1000 },
            {
              label: "İşveren SGK Teşviki",
              value: d,
              onChange: setD,
              options: [
                { label: "5 Puanlık Düzenli Ödeme Teşviki (%17,5)", value: 1 },
                { label: "Teşviksiz Standart İşveren Payı (%22,5)", value: 0 },
              ],
            },
          ],
          results: [
            { label: "Tahmini Aylık Net Maaş", value: fmtTRY(netSalary), accent: true },
            { label: "Toplam İşveren Maliyeti", value: fmtTRY(employerTotal) },
            { label: "SGK + İşsizlik İşçi Kesintisi (%15)", value: fmtTRY(sgkWorker + unempWorker) },
            { label: "Net Gelir + Damga Vergisi (İstisna Sonrası)", value: fmtTRY(incomeTax + stampTax) },
          ],
          formulaNote: "Net = Brüt − %15 SGK/İşsizlik − (Gelir Vergisi − İstisna) − (Damga − İstisna).",
        };
      }
      case "bes-devlet-katkisi-hesaplama": {
        const years = Math.max(1, Math.min(40, b));
        const months = years * 12;
        const monthlyRate = Math.pow(1 + Math.max(0, c) / 100, 1 / 12) - 1;
        const stateMonthly = a * 0.3;
        const fv = (pmt: number, r: number, n: number) =>
          r > 0 ? pmt * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : pmt * n;
        const ownPrincipal = a * months;
        const statePrincipal = stateMonthly * months;
        const ownFuture = fv(a, monthlyRate, months);
        const stateFuture = fv(stateMonthly, monthlyRate * 0.85, months);
        const vestRate = years >= 10 ? 1 : years >= 6 ? 0.35 : years >= 3 ? 0.15 : 0;
        const vestedState = stateFuture * vestRate;
        return {
          fields: [
            { label: "Aylık Katkı Payı (TL)", value: a, onChange: setA, step: 500 },
            { label: "Birikim Süresi (Yıl)", value: b, onChange: setB, step: 1 },
            { label: "Tahmini Yıllık Fon Getirisi (%)", value: c, onChange: setC, step: 2 },
            {
              label: "Emeklilik Hak Ediş Senaryosu",
              value: d,
              onChange: setD,
              options: [
                { label: "10 Yıl + 56 Yaş (%100 Devlet Katkısı)", value: 10 },
                { label: "10 Yıl Öncesi Çıkış (Kademeli Hak Ediş)", value: 6 },
              ],
            },
          ],
          results: [
            {
              label: "Vade Sonu Toplam Tahmini Birikim",
              value: fmtTRY(ownFuture + (d === 10 && years >= 10 ? stateFuture : vestedState)),
              accent: true,
            },
            { label: "Kendi Ödediğiniz Toplam Ana Para", value: fmtTRY(ownPrincipal) },
            { label: "Toplam %30 Devlet Katkısı Ana Parası", value: fmtTRY(statePrincipal) },
            { label: "Kendi Fonlarınızın Tahmini Değeri", value: fmtTRY(ownFuture) },
          ],
          formulaNote: "Aylık bileşik değerleme + %30 devlet katkısı (10 yıl & 56 yaşta %100 hak ediş).",
        };
      }
      case "mtv-ve-yillik-arac-gideri": {
        const yearlyTotal = a + b + c + d;
        const monthlyTotal = yearlyTotal / 12;
        const mtvInstallment = a / 2;
        return {
          fields: [
            { label: "Yıllık Toplam MTV Tutarı (TL)", value: a, onChange: setA, step: 500 },
            { label: "Yıllık Kasko + Trafik Sigortası (TL)", value: b, onChange: setB, step: 1000 },
            { label: "Yıllık Bakım + Muayene + Lastik (TL)", value: c, onChange: setC, step: 1000 },
            { label: "Yıllık Yakıt / Elektrik Şarj Tutarı (TL)", value: d, onChange: setD, step: 2500 },
          ],
          results: [
            { label: "Aylık Gerçek Araç Bütçesi", value: fmtTRY(monthlyTotal), accent: true },
            { label: "Yıllık Toplam Sahip Olma Gideri", value: fmtTRY(yearlyTotal) },
            { label: "Ocak / Temmuz MTV Taksiti (×2)", value: fmtTRY(mtvInstallment) },
            { label: "Günlük Sabit Maliyet (365 Gün)", value: fmtTRY(yearlyTotal / 365) },
          ],
          formulaNote: "Yıllık Gider = MTV + Sigorta + Bakım + Yakıt · MTV = 2 Eşit Taksit (Ocak & Temmuz).",
        };
      }
      case "dask-ve-konut-sigortasi-tahmini": {
        const daskCap = 1750000;
        const daskCoverage = Math.min(a * b, daskCap);
        const zoneFactor = c === 1 ? 0.0024 : c === 2 ? 0.0019 : c === 3 ? 0.0014 : c === 4 ? 0.001 : 0.00075;
        const estDaskPremium = Math.max(350, daskCoverage * zoneFactor);
        const realRebuildCost = a * Math.max(b * 2.2, 22000);
        const coverageGap = Math.max(0, realRebuildCost - daskCoverage);
        const estHomeInsurance = (coverageGap + d) * 0.0018;
        return {
          fields: [
            { label: "Konut Brüt Alanı (m²)", value: a, onChange: setA, step: 5 },
            { label: "DASK m² Birim Teminat Bedeli (TL)", value: b, onChange: setB, step: 500 },
            {
              label: "Deprem Risk Bölgesi (1 En Yüksek)",
              value: c,
              onChange: setC,
              options: [
                { label: "1. Bölge (Yüksek Deprem Riski)", value: 1 },
                { label: "2. Bölge", value: 2 },
                { label: "3. Bölge (Orta Risk)", value: 3 },
                { label: "4. Bölge", value: 4 },
                { label: "5. Bölge (Düşük Risk)", value: 5 },
              ],
            },
            { label: "Tamamlayıcı Eşya Bedeli (TL)", value: d, onChange: setD, step: 50000 },
          ],
          results: [
            { label: "DASK Azami Bina Teminatı", value: fmtTRY(daskCoverage), accent: true },
            { label: "Tahmini Yıllık DASK Primi", value: fmtTRY(estDaskPremium) },
            { label: "Önerilen Tamamlayıcı Konut Teminat Açığı", value: fmtTRY(coverageGap) },
            { label: "Tahmini Tamamlayıcı Konut+Eşya Primi", value: fmtTRY(estHomeInsurance) },
          ],
          formulaNote: "DASK Teminatı = min(Brüt m² × m² Birim Bedeli, Azami Tavan) · Kesin teklif UAVT koduna göre verilir.",
        };
      }
      case "altin-doviz-reel-getiri": {
        const startVal = Math.max(1, a);
        const spreadNetEnd = b * (1 - Math.max(0, d) / 100);
        const nominalPct = ((spreadNetEnd - startVal) / startVal) * 100;
        const realPct = ((1 + nominalPct / 100) / (1 + Math.max(0, c) / 100) - 1) * 100;
        const inflationAdjustedTarget = startVal * (1 + Math.max(0, c) / 100);
        return {
          fields: [
            { label: "Başlangıç Yatırım Tutarı (TL)", value: a, onChange: setA, step: 10000 },
            { label: "Dönem Sonu Brüt Değer (TL)", value: b, onChange: setB, step: 10000 },
            { label: "Aynı Dönem Enflasyon Oranı (%)", value: c, onChange: setC, step: 1 },
            { label: "Alım-Satım Makas / Masraf Payı (%)", value: d, onChange: setD, step: 0.5 },
          ],
          results: [
            { label: "Enflasyon Arındırılmış Reel Getiri", value: `${realPct >= 0 ? "+" : ""}${fmtNum(realPct, "%")}`, accent: true },
            { label: "Nominal Net Getiri (Makas Sonrası)", value: `${nominalPct >= 0 ? "+" : ""}${fmtNum(nominalPct, "%")}` },
            { label: "Alım Gücünü Koruyan Başabaş Tutar", value: fmtTRY(inflationAdjustedTarget) },
            { label: "Reel Alım Gücü Farkı (TL)", value: fmtTRY(spreadNetEnd - inflationAdjustedTarget) },
          ],
          formulaNote: "Fisher Formülü: Reel Getiri = ((1 + Nominal) / (1 + Enflasyon)) − 1.",
        };
      }
      case "sahis-vs-limited-sirket-maliyeti": {
        const profit = Math.max(0, a);
        const youngExemption = b === 1 ? 330000 : 0;
        const soleTaxable = Math.max(0, profit - youngExemption);
        // Progressive TR income tax brackets approximation
        const calcProgressive = (p: number) => {
          const brackets = [
            { limit: 158000, rate: 0.15 },
            { limit: 330000, rate: 0.2 },
            { limit: 800000, rate: 0.27 },
            { limit: 4300000, rate: 0.35 },
            { limit: Infinity, rate: 0.4 },
          ];
          let prev = 0;
          let tax = 0;
          for (const br of brackets) {
            if (p <= prev) break;
            const slice = Math.min(p, br.limit) - prev;
            tax += slice * br.rate;
            prev = br.limit;
          }
          return tax;
        };
        const soleTax = calcProgressive(soleTaxable);
        const soleFixedAnnual = c * 12 + (b === 1 ? 0 : d * 12);
        const soleTotal = soleTax + soleFixedAnnual;

        const ltdCorpTax = profit * 0.25;
        const ltdFixedAnnual = c * 2.2 * 12 + d * 12 + 25000;
        const ltdTotal = ltdCorpTax + ltdFixedAnnual;
        const winner = soleTotal <= ltdTotal ? "Şahıs Şirketi" : "Limited Şirket";
        return {
          fields: [
            { label: "Yıllık Tahmini Net Kâr (TL)", value: a, onChange: setA, step: 100000 },
            {
              label: "Genç Girişimci İstisnası (18–29 Yaş)",
              value: b,
              onChange: setB,
              options: [
                { label: "Hayır (Standart Kurulum)", value: 0 },
                { label: "Evet (Gelir Vergisi + 1 Yıl Bağ-Kur Desteği)", value: 1 },
              ],
            },
            { label: "Aylık Şahıs SMMM Ücreti (TL · Ltd ≈ 2,2×)", value: c, onChange: setC, step: 500 },
            { label: "Aylık Bağ-Kur Primi (TL)", value: d, onChange: setD, step: 500 },
          ],
          results: [
            { label: "Maliyet Avantajlı Görünen Yapı", value: `${winner} (${fmtTRY(Math.abs(soleTotal - ltdTotal))} fark)`, accent: true },
            { label: "Şahıs Şirketi Yıllık Toplam Yük", value: fmtTRY(soleTotal) },
            { label: "Limited Şirket Yıllık Yük (Kâr Dağıtımı Hariç)", value: fmtTRY(ltdTotal) },
            { label: "Şahıs Gelir Vergisi / Ltd Kurumlar Vergisi", value: `${fmtTRY(soleTax)} / ${fmtTRY(ltdCorpTax)}` },
          ],
          formulaNote: "Limited'de nakit kâr payı dağıtımı yapılırsa ek kâr dağıtım stopajı oluşur; kesin karar için SMMM ile değerlendirin.",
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
