"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Globe2, MessageCircle, ShieldCheck } from "lucide-react";
import {
  buildIhracatReadinessTask,
  calculateExportCost,
  IHRACAT_CHECKLIST_ITEMS,
  OFFICIAL_SOURCES,
} from "@/lib/ai-bridge/calculators";
import type { ExportCostInput } from "@/lib/ai-bridge/types";

export function IhracatAiPlanner() {
  const [cost, setCost] = useState<ExportCostInput>({
    quantity: 500,
    unitProductionCost: 12,
    packagingTotal: 450,
    domesticLogistics: 300,
    customsAndDocs: 350,
    freightAndInsurance: 900,
    targetMarginPercent: 25,
    currency: "USD",
  });
  const [checkedIds, setCheckedIds] = useState<string[]>([
    IHRACAT_CHECKLIST_ITEMS[0]?.id ?? "",
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const costResult = useMemo(() => calculateExportCost(cost), [cost]);
  const readiness = useMemo(
    () => buildIhracatReadinessTask({ profileLabel: "İlk İhracat Hazırlığı", checkedIds }),
    [checkedIds]
  );

  function toggleItem(id: string) {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  async function copyText(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // ignore
    }
  }

  const tradeLinks = OFFICIAL_SOURCES.filter((src) => src.id.startsWith("ticaret"));

  return (
    <section id="ihracat-planlayici" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="space-y-8">
        {/* 1. FOB / CIF Maliyet & Teklif Tablosu */}
        <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
          <div className="border-b hairline pb-6">
            <p className="rule-label">İhracatAI · FOB / CIF Birim Maliyet ve Teklif Tablosu</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">
              Yurt dışı teklifini <span className="italic text-[#b26959]">zarar etmeden</span> kur.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Üretim, ambalaj, iç nakliye, gümrük ve navlun giderlerini gir; hem FOB hem CIF birim maliyetini ve hedef
              kâr marjına göre önerilen satış fiyatını şeffaf formülle gör.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="grid gap-1.5 text-xs font-semibold">
              Para Birimi
              <select
                value={cost.currency}
                onChange={(e) => setCost((prev) => ({ ...prev, currency: e.target.value as ExportCostInput["currency"] }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="TRY">TRY (₺)</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Sipariş Adedi
              <input
                type="number"
                min={1}
                value={cost.quantity}
                onChange={(e) => setCost((prev) => ({ ...prev, quantity: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Birim Üretim Maliyeti ({cost.currency})
              <input
                type="number"
                min={0.01}
                step="0.1"
                value={cost.unitProductionCost}
                onChange={(e) => setCost((prev) => ({ ...prev, unitProductionCost: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Hedef Kâr Marjı (%)
              <input
                type="number"
                min={0}
                max={300}
                step={1}
                value={cost.targetMarginPercent}
                onChange={(e) => setCost((prev) => ({ ...prev, targetMarginPercent: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Toplam Ambalaj / Palet ({cost.currency})
              <input
                type="number"
                min={0}
                value={cost.packagingTotal}
                onChange={(e) => setCost((prev) => ({ ...prev, packagingTotal: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              İç Nakliye ({cost.currency})
              <input
                type="number"
                min={0}
                value={cost.domesticLogistics}
                onChange={(e) => setCost((prev) => ({ ...prev, domesticLogistics: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Gümrük & Belge ({cost.currency})
              <input
                type="number"
                min={0}
                value={cost.customsAndDocs}
                onChange={(e) => setCost((prev) => ({ ...prev, customsAndDocs: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Navlun & Sigorta ({cost.currency})
              <input
                type="number"
                min={0}
                value={cost.freightAndInsurance}
                onChange={(e) => setCost((prev) => ({ ...prev, freightAndInsurance: Number(e.target.value) }))}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>
          </div>

          <div className="mt-7 border hairline bg-[color:var(--background)] p-5 md:p-6">
            {!costResult.valid ? (
              <p className="text-sm font-semibold text-red-600 dark:text-red-400">{costResult.error}</p>
            ) : (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="border hairline bg-[color:var(--surface)] p-4">
                    <p className="eyebrow">Birim FOB Maliyet</p>
                    <p className="mt-2 font-mono text-2xl font-bold">
                      {costResult.unitFobCost.toFixed(2)} {cost.currency}
                    </p>
                  </div>
                  <div className="border border-[#769d32] bg-[#c8f560]/12 p-4">
                    <p className="eyebrow text-[#769d32]">Önerilen FOB Teklif</p>
                    <p className="mt-2 font-mono text-2xl font-bold">
                      {costResult.suggestedUnitFobPrice.toFixed(2)} {cost.currency}
                    </p>
                  </div>
                  <div className="border hairline bg-[color:var(--surface)] p-4">
                    <p className="eyebrow">Birim CIF Maliyet</p>
                    <p className="mt-2 font-mono text-2xl font-bold">
                      {costResult.unitCifCost.toFixed(2)} {cost.currency}
                    </p>
                  </div>
                  <div className="border border-[#b26959] bg-[#b26959]/10 p-4">
                    <p className="eyebrow">Önerilen CIF Teklif</p>
                    <p className="mt-2 font-mono text-2xl font-bold">
                      {costResult.suggestedUnitCifPrice.toFixed(2)} {cost.currency}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-6 text-muted">
                  <strong className="text-[color:var(--foreground)]">Formül özeti:</strong> {costResult.formulaNote}
                </p>

                <div className="flex flex-wrap gap-2.5 border-t hairline pt-5">
                  <button
                    type="button"
                    onClick={() => void copyText(costResult.aiTask, "cost-task")}
                    className="inline-flex min-h-10 items-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
                  >
                    {copiedId === "cost-task" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    {copiedId === "cost-task" ? "Teklif AI Görevi Kopyalandı" : "Yabancı Alıcı Teklif E-postası İçin AI Görevi Kopyala"}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `İhracatAI birim teklif hesabım: FOB ${costResult.suggestedUnitFobPrice.toFixed(2)} ${cost.currency} · CIF ${costResult.suggestedUnitCifPrice.toFixed(2)} ${cost.currency}. https://www.uretir.com/ihracat-ai`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 border hairline px-4 text-xs font-semibold text-muted transition hover:border-[#769d32] hover:text-[color:var(--foreground)]"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    WhatsApp&apos;ta Paylaş
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 2. İlk İhracat Belge & Süreç Kontrolü */}
        <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5">
            <div className="flex items-center gap-3">
              <Globe2 size={22} className="text-[#b26959]" aria-hidden="true" />
              <div>
                <p className="eyebrow">Belge ve Süreç Hazırlığı</p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl">İlk ihracat kontrol listesi</h3>
              </div>
            </div>
            <span className="font-mono text-sm font-bold">
              %{readiness.readinessPercent} ({readiness.completedCount}/{IHRACAT_CHECKLIST_ITEMS.length})
            </span>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {IHRACAT_CHECKLIST_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3 border p-4 text-left transition ${
                    checked
                      ? "border-[#769d32] bg-[#c8f560]/12"
                      : "hairline bg-[color:var(--background)] hover:border-[color:var(--foreground)]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                      checked ? "border-[#769d32] bg-[#769d32] text-white" : "hairline"
                    }`}
                  >
                    {checked && <Check size={13} aria-hidden="true" />}
                  </span>
                  <span>
                    <strong className="text-sm">{item.title}</strong>
                    <span className="mt-1 block text-xs leading-5 text-muted">{item.detail}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5">
            <button
              type="button"
              onClick={() => void copyText(readiness.aiTask, "readiness-task")}
              className="inline-flex min-h-10 items-center gap-2 border hairline bg-[color:var(--background)] px-4 text-xs font-bold transition hover:border-[color:var(--foreground)]"
            >
              {copiedId === "readiness-task" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copiedId === "readiness-task" ? "Kontrol AI Görevi Kopyalandı" : "Eksik Belgeler İçin AI Kontrol Görevini Kopyala"}
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
              <ShieldCheck size={14} className="text-[#769d32]" aria-hidden="true" />
              {tradeLinks.map((src) => (
                <a
                  key={src.id}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline hover:text-[color:var(--foreground)]"
                >
                  {src.title} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
