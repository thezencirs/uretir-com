"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Plus, ShieldCheck, Sparkles, Trash2 } from "lucide-react";

type CareProduct = {
  id: string;
  name: string;
  slot: "Sabah" | "Akşam" | "Sabah + Akşam" | "Haftalık";
  price: number;
  monthsLasting: number;
};

const DEFAULT_PRODUCTS: CareProduct[] = [
  { id: "c1", name: "Yüz Temizleyici", slot: "Sabah + Akşam", price: 320, monthsLasting: 3 },
  { id: "c2", name: "Nemlendirici", slot: "Sabah + Akşam", price: 450, monthsLasting: 2.5 },
  { id: "c3", name: "Güneş Koruyucu (SPF 50+)", slot: "Sabah", price: 580, monthsLasting: 2 },
];

export function GuzelAiPlanner() {
  const [skinGoal, setSkinGoal] = useState("Sade ve düzenli günlük bakım");
  const [products, setProducts] = useState<CareProduct[]>(DEFAULT_PRODUCTS);
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => {
    const monthlyCost = products.reduce(
      (sum, item) => sum + (item.monthsLasting > 0 ? item.price / item.monthsLasting : 0),
      0
    );
    const totalShelfCost = products.reduce((sum, item) => sum + Math.max(0, item.price), 0);
    const lines = products
      .map((p) => `- ${p.name} (${p.slot}, ${p.price} TL, yaklaşık ${p.monthsLasting} ay gidiyor)`)
      .join("\n");

    const aiTask = [
      `Elimdeki mevcut kişisel bakım ürünleriyle sade, çakışmayan bir sabah-akşam sırası oluşturmak istiyorum. Hedefim: ${skinGoal}.`,
      "Elimdeki ürünler:",
      lines || "- (Ürün listesi boş)",
      "Lütfen önce eksik bilgi varsa (cilt tipi, hassasiyet veya kullandığım ilaç/aktif içerik) bana sor. Tıbbi teşhis veya tedavi önerisi verme; yalnızca ürünlerin hangi sırayla ve hangi sıklıkla kullanılabileceğini ve gereksiz tekrar olup olmadığını sade Türkçe ile açıkla.",
    ].join("\n\n");

    return { monthlyCost, totalShelfCost, aiTask };
  }, [products, skinGoal]);

  function updateProduct(id: string, patch: Partial<CareProduct>) {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addProduct() {
    if (products.length >= 8) return;
    setProducts((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, name: "Yeni Ürün", slot: "Akşam", price: 300, monthsLasting: 3 },
    ]);
  }

  function removeProduct(id: string) {
    if (products.length <= 1) return;
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }

  async function copyTask() {
    try {
      await navigator.clipboard.writeText(summary.aiTask);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section id="bakim-planlayici" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-6">
          <div>
            <p className="rule-label">GüzelAI · Kişisel Bakım Takvimi ve Bütçe Planlayıcı</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">
              Yeni ürün almadan önce <span className="italic text-[#769d32]">elindekini düzenle.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Evindeki ürünleri, fiyatlarını ve kaç ay gittiğini gir; aylık gerçek bakım bütçeni gör ve çakışmayan
              sabah-akşam sırası için hazır AI görevini tek tıkla kopyala.
            </p>
          </div>

          <button
            type="button"
            onClick={addProduct}
            disabled={products.length >= 8}
            className="inline-flex min-h-10 items-center gap-1.5 border hairline bg-[color:var(--background)] px-4 text-xs font-bold transition hover:border-[color:var(--foreground)] disabled:opacity-40"
          >
            <Plus size={14} aria-hidden="true" />
            Ürün Ekle
          </button>
        </div>

        <div className="mt-6">
          <label className="grid max-w-md gap-1.5 text-xs font-semibold">
            Öncelikli Hedefin
            <select
              value={skinGoal}
              onChange={(e) => setSkinGoal(e.target.value)}
              className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
            >
              <option value="Sade ve düzenli günlük bakım">Sade ve düzenli günlük bakım</option>
              <option value="Bütçeyi koruyarak gereksiz ürünleri azaltmak">Bütçeyi koruyarak gereksiz ürünleri azaltmak</option>
              <option value="Güneş koruması ve nem dengesini oturtmak">Güneş koruması ve nem dengesini oturtmak</option>
              <option value="Sabah-akşam sırasını netleştirmek">Sabah-akşam sırasını netleştirmek</option>
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-3">
          {products.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 border hairline bg-[color:var(--background)] p-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.1fr_.9fr_.9fr_auto] lg:items-end"
            >
              <label className="grid gap-1.5 text-xs font-semibold">
                Ürün Adı / Türü
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateProduct(item.id, { name: e.target.value })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Kullanım Zamanı
                <select
                  value={item.slot}
                  onChange={(e) => updateProduct(item.id, { slot: e.target.value as CareProduct["slot"] })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 text-sm font-normal"
                >
                  <option value="Sabah">Sabah</option>
                  <option value="Akşam">Akşam</option>
                  <option value="Sabah + Akşam">Sabah + Akşam</option>
                  <option value="Haftalık">Haftalık</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Fiyat (₺)
                <input
                  type="number"
                  min={0}
                  value={item.price}
                  onChange={(e) => updateProduct(item.id, { price: Math.max(0, Number(e.target.value) || 0) })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Kullanım Süresi (Ay)
                <input
                  type="number"
                  min={0.5}
                  step="0.5"
                  value={item.monthsLasting}
                  onChange={(e) => updateProduct(item.id, { monthsLasting: Math.max(0.5, Number(e.target.value) || 0.5) })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <button
                type="button"
                aria-label="Ürünü kaldır"
                disabled={products.length <= 1}
                onClick={() => removeProduct(item.id)}
                className="inline-flex min-h-10 items-center justify-center border hairline px-3 text-muted transition hover:border-red-400 hover:text-red-500 disabled:opacity-30"
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-7 grid gap-4 border hairline bg-[color:var(--background)] p-5 sm:grid-cols-3">
          <div className="border hairline bg-[color:var(--surface)] p-4">
            <p className="eyebrow">Aylık Ortalama Bütçe</p>
            <p className="mt-2 font-mono text-3xl font-bold">{summary.monthlyCost.toFixed(0)} ₺</p>
          </div>
          <div className="border hairline bg-[color:var(--surface)] p-4">
            <p className="eyebrow">Toplam Raf Değeri</p>
            <p className="mt-2 font-mono text-3xl font-bold">{summary.totalShelfCost.toFixed(0)} ₺</p>
          </div>
          <div className="border hairline bg-[color:var(--surface)] p-4">
            <p className="eyebrow">Aktif Ürün Sayısı</p>
            <p className="mt-2 font-mono text-3xl font-bold">{products.length}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5">
          <button
            type="button"
            onClick={() => void copyTask()}
            className="inline-flex min-h-11 items-center gap-2 bg-[color:var(--foreground)] px-5 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? "Bakım AI Görevi Kopyalandı" : "Sabah-Akşam Sırası İçin AI Görevini Kopyala"}
          </button>

          <p className="flex items-center gap-2 text-xs text-muted">
            <ShieldCheck size={15} className="shrink-0 text-[#769d32]" aria-hidden="true" />
            <Sparkles size={13} className="hidden shrink-0 sm:inline" aria-hidden="true" />
            Tıbbi tavsiye vermez; cilt rahatsızlıkları için mutlaka dermatoloji uzmanına danışın.
          </p>
        </div>
      </div>
    </section>
  );
}
