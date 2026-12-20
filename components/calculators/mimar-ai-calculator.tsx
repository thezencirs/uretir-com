"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle, Ruler } from "lucide-react";
import { calculateRoomMaterial } from "@/lib/ai-bridge/calculators";
import type { RoomMaterialMode } from "@/lib/ai-bridge/types";

const MODE_PRESETS: Record<
  RoomMaterialMode,
  { label: string; unitLabel: string; defaultCoverage: number; defaultWaste: number; defaultCoats: number }
> = {
  boya: { label: "Duvar Boyası (Litre)", unitLabel: "litre boya", defaultCoverage: 11, defaultWaste: 10, defaultCoats: 2 },
  seramik: { label: "Seramik / Fayans (Kutu)", unitLabel: "kutu seramik", defaultCoverage: 1.44, defaultWaste: 10, defaultCoats: 1 },
  parke: { label: "Laminat / Parke (Paket)", unitLabel: "paket parke", defaultCoverage: 2.13, defaultWaste: 10, defaultCoats: 1 },
};

export function MimarAiCalculator() {
  const [mode, setMode] = useState<RoomMaterialMode>("boya");
  const [widthMeters, setWidthMeters] = useState(4.2);
  const [lengthMeters, setLengthMeters] = useState(5.4);
  const [heightMeters, setHeightMeters] = useState(2.75);
  const [openingsAreaSqm, setOpeningsAreaSqm] = useState(5.2);
  const [coats, setCoats] = useState(2);
  const [coverageSqmPerUnit, setCoverageSqmPerUnit] = useState(11);
  const [wastePercent, setWastePercent] = useState(10);
  const [copied, setCopied] = useState(false);

  function switchMode(next: RoomMaterialMode) {
    setMode(next);
    const preset = MODE_PRESETS[next];
    setCoats(preset.defaultCoats);
    setCoverageSqmPerUnit(preset.defaultCoverage);
    setWastePercent(preset.defaultWaste);
  }

  const result = useMemo(
    () =>
      calculateRoomMaterial({
        mode,
        widthMeters,
        lengthMeters,
        heightMeters,
        openingsAreaSqm,
        coats,
        coverageSqmPerUnit,
        wastePercent,
        unitLabel: MODE_PRESETS[mode].unitLabel,
      }),
    [mode, widthMeters, lengthMeters, heightMeters, openingsAreaSqm, coats, coverageSqmPerUnit, wastePercent]
  );

  async function copyTask() {
    try {
      await navigator.clipboard.writeText(result.aiTask);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section id="metraj-hesaplayici" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-6">
          <div>
            <p className="rule-label">MimarAI · Anında Alan ve Malzeme Metrajı</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">
              Boya, seramik ve parkeyi <span className="italic text-[#769d32]">fire payıyla</span> hesapla.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Odanın enini, boyunu ve seçtiğin ürünün ambalajındaki kaplama değerini gir; eksik veya fazla malzeme
              almadan net ihtiyacı ve hazır AI alışveriş/usta brifini al.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Metraj türü">
            {(Object.keys(MODE_PRESETS) as RoomMaterialMode[]).map((key) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(key)}
                  className={`min-h-10 rounded-full border px-4 text-xs font-bold transition ${
                    active
                      ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                      : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                  }`}
                >
                  {MODE_PRESETS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="grid gap-1.5 text-xs font-semibold">
            Oda Eni (metre)
            <input
              type="number"
              min={0.5}
              step="0.1"
              value={widthMeters}
              onChange={(e) => setWidthMeters(Number(e.target.value))}
              className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            Oda Boyu (metre)
            <input
              type="number"
              min={0.5}
              step="0.1"
              value={lengthMeters}
              onChange={(e) => setLengthMeters(Number(e.target.value))}
              className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
            />
          </label>

          {mode === "boya" && (
            <>
              <label className="grid gap-1.5 text-xs font-semibold">
                Tavan Yüksekliği (metre)
                <input
                  type="number"
                  min={1.5}
                  step="0.05"
                  value={heightMeters}
                  onChange={(e) => setHeightMeters(Number(e.target.value))}
                  className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Kapı + Pencere Boşluğu (m²)
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={openingsAreaSqm}
                  onChange={(e) => setOpeningsAreaSqm(Number(e.target.value))}
                  className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold">
                Kat Sayısı
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={1}
                  value={coats}
                  onChange={(e) => setCoats(Math.max(1, Number(e.target.value) || 1))}
                  className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
                />
              </label>
            </>
          )}

          <label className="grid gap-1.5 text-xs font-semibold">
            {mode === "boya" ? "1 Litre Boya Kaplaması (m²)" : "1 Kutu / Paket Kaplaması (m²)"}
            <input
              type="number"
              min={0.1}
              step="0.01"
              value={coverageSqmPerUnit}
              onChange={(e) => setCoverageSqmPerUnit(Number(e.target.value))}
              className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            Kesim / Fire Payı (%)
            <input
              type="number"
              min={0}
              max={40}
              step={1}
              value={wastePercent}
              onChange={(e) => setWastePercent(Math.max(0, Number(e.target.value) || 0))}
              className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
            />
          </label>
        </div>

        <div className="mt-7 border hairline bg-[color:var(--background)] p-5 md:p-6">
          {!result.valid ? (
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">{result.error}</p>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="border hairline bg-[color:var(--surface)] p-4">
                  <p className="eyebrow">Net Alan</p>
                  <p className="mt-2 font-mono text-3xl font-bold">{result.netAreaSqm.toFixed(1).replace(".", ",")} m²</p>
                </div>
                <div className="border hairline bg-[color:var(--surface)] p-4">
                  <p className="eyebrow">Fire & Kat Dahil Alan</p>
                  <p className="mt-2 font-mono text-3xl font-bold">
                    {result.effectiveAreaSqm.toFixed(1).replace(".", ",")} m²
                  </p>
                </div>
                <div className="border border-[#769d32] bg-[#c8f560]/15 p-4">
                  <p className="eyebrow text-[#769d32]">Önerilen Sipariş Miktarı</p>
                  <p className="mt-2 flex items-baseline gap-2 font-mono text-3xl font-bold">
                    <Ruler size={20} className="text-[#769d32]" aria-hidden="true" />
                    {result.unitsNeeded} <span className="text-sm font-semibold">{result.unitLabel}</span>
                  </p>
                </div>
              </div>

              <p className="text-xs leading-6 text-muted">
                <strong className="text-[color:var(--foreground)]">Hesap mantığı:</strong> {result.formulaNote}
              </p>

              <div className="flex flex-wrap gap-2.5 border-t hairline pt-5">
                <button
                  type="button"
                  onClick={() => void copyTask()}
                  className="inline-flex min-h-10 items-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? "AI Görevi Kopyalandı" : "Usta / Malzeme Brifi İçin AI Görevini Kopyala"}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `MimarAI metraj hesabım: ${result.netAreaSqm.toFixed(1)} m² net alan için ${result.unitsNeeded} ${result.unitLabel} gerekiyor (fire dahil). https://www.uretir.com/mimar-ai`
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
