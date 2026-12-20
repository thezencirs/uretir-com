"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle, Plus, Scale, Trash2 } from "lucide-react";
import { compareUnitPrices } from "@/lib/ai-bridge/calculators";
import type { UnitPriceItemInput } from "@/lib/ai-bridge/types";

const INITIAL_ITEMS: UnitPriceItemInput[] = [
  { id: "a", label: "A Paketi (Küçük)", price: 149.9, quantity: 500, unit: "g", packCount: 1 },
  { id: "b", label: "B Paketi (Ekonomik)", price: 269.9, quantity: 1000, unit: "g", packCount: 1 },
  { id: "c", label: "C Paketi (2'li Kampanya)", price: 289.9, quantity: 500, unit: "g", packCount: 2 },
];

export function FiyatAiCalculator() {
  const [items, setItems] = useState<UnitPriceItemInput[]>(INITIAL_ITEMS);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => compareUnitPrices(items), [items]);

  function updateItem(id: string, patch: Partial<UnitPriceItemInput>) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addItem() {
    if (items.length >= 6) return;
    const baseUnit = items[0]?.unit ?? "g";
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        label: `Seçenek ${prev.length + 1}`,
        price: 100,
        quantity: baseUnit === "adet" ? 10 : 500,
        unit: baseUnit,
        packCount: 1,
      },
    ]);
  }

  function removeItem(id: string) {
    if (items.length <= 2) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  async function copyTask() {
    try {
      await navigator.clipboard.writeText(result.aiTask);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard block
    }
  }

  return (
    <section id="birim-fiyat-hesaplayici" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-6">
          <div>
            <p className="rule-label">FiyatAI · Anında Birim Fiyat Karşılaştırıcı</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">
              Etikete değil, <span className="italic text-[#d97835]">gerçek birim fiyata</span> bak.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Farklı gramaj, litre veya çoklu paketleri tek ölçüye (1 kg, 1 L veya 1 adet) indirge; hangisinin
              gerçekten daha hesaplı olduğunu saniyede gör.
            </p>
          </div>

          <button
            type="button"
            onClick={addItem}
            disabled={items.length >= 6}
            className="inline-flex min-h-10 items-center gap-1.5 border hairline bg-[color:var(--background)] px-4 text-xs font-bold transition hover:border-[color:var(--foreground)] disabled:opacity-40"
          >
            <Plus size={14} aria-hidden="true" />
            Seçenek Ekle
          </button>
        </div>

        <div className="mt-7 grid gap-4">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="grid gap-3 border hairline bg-[color:var(--background)] p-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_.9fr_.8fr_auto] lg:items-end"
            >
              <label className="grid gap-1.5 text-xs font-semibold">
                Ürün / Paket Adı
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateItem(item.id, { label: e.target.value })}
                  placeholder={`Seçenek ${idx + 1}`}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Toplam Fiyat (₺)
                <input
                  type="number"
                  min={0.01}
                  step="0.01"
                  value={item.price}
                  onChange={(e) => updateItem(item.id, { price: Number(e.target.value) })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Tek Paket Miktarı
                <input
                  type="number"
                  min={0.01}
                  step="0.01"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Birim
                <select
                  value={item.unit}
                  onChange={(e) => updateItem(item.id, { unit: e.target.value as UnitPriceItemInput["unit"] })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 text-sm font-normal"
                >
                  <option value="g">Gram (g)</option>
                  <option value="kg">Kilogram (kg)</option>
                  <option value="ml">Mililitre (ml)</option>
                  <option value="L">Litre (L)</option>
                  <option value="adet">Adet</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Paket Adedi
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={item.packCount ?? 1}
                  onChange={(e) => updateItem(item.id, { packCount: Math.max(1, Number(e.target.value) || 1) })}
                  className="min-h-10 border hairline bg-[color:var(--surface)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <button
                type="button"
                aria-label="Seçeneği kaldır"
                disabled={items.length <= 2}
                onClick={() => removeItem(item.id)}
                className="inline-flex min-h-10 items-center justify-center border hairline px-3 text-muted transition hover:border-red-400 hover:text-red-500 disabled:opacity-30"
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Sonuç Alanı */}
        <div className="mt-7 border hairline bg-[color:var(--background)] p-5 md:p-6">
          {!result.valid ? (
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">{result.error}</p>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5">
                <div className="flex items-center gap-3">
                  <Scale size={22} className="text-[#769d32]" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-[#769d32]">En Avantajlı Seçenek</p>
                    <p className="mt-1 font-display text-2xl sm:text-3xl">{result.bestLabel}</p>
                  </div>
                </div>
                {result.savingsPercent > 0 && (
                  <span className="rounded-full bg-[#c8f560] px-3.5 py-1.5 text-xs font-bold text-[#172013]">
                    En pahalıya göre %{result.savingsPercent.toFixed(1).replace(".", ",")} daha ekonomik
                  </span>
                )}
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {result.rows.map((row) => (
                  <div
                    key={row.id}
                    className={`border p-4 ${
                      row.isBestValue ? "border-[#769d32] bg-[#c8f560]/12" : "hairline bg-[color:var(--surface)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-sm">{row.label}</strong>
                      {row.isBestValue && (
                        <span className="rounded-full bg-[#c8f560] px-2 py-0.5 text-[10px] font-bold text-[#172013]">
                          En Ekonomik
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-mono text-2xl font-bold">
                      {row.unitPrice.toFixed(2).replace(".", ",")} ₺
                      <span className="text-xs font-normal text-muted"> / {row.baseUnitLabel}</span>
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {row.isBestValue
                        ? "Referans en düşük birim maliyet"
                        : `En avantajlıdan +%${row.percentMoreExpensive.toFixed(1).replace(".", ",")} pahalı`}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-6 text-muted">
                <strong className="text-[color:var(--foreground)]">Nasıl hesaplandı?</strong> {result.formulaNote}
              </p>

              <div className="flex flex-wrap gap-2.5 border-t hairline pt-5">
                <button
                  type="button"
                  onClick={() => void copyTask()}
                  className="inline-flex min-h-10 items-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? "AI Görevi Kopyalandı" : "Bu Karşılaştırmayı AI Görevi Olarak Kopyala"}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `FiyatAI birim fiyat sonucum: En ekonomik seçenek "${result.bestLabel}" (en pahalıya göre %${result.savingsPercent.toFixed(1)} avantaj). https://www.uretir.com/fiyat-ai`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border hairline px-4 text-xs font-semibold text-muted transition hover:border-[#769d32] hover:text-[color:var(--foreground)]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  Sonucu WhatsApp&apos;ta Paylaş
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
