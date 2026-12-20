"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Copy, MessageCircle, ShieldCheck } from "lucide-react";
import {
  buildTesvikReadinessTask,
  OFFICIAL_SOURCES,
  TESVIK_CHECKLIST_ITEMS,
} from "@/lib/ai-bridge/calculators";

const PROFILES = [
  "Yeni girişimci / şahıs şirketi",
  "KOBİ / üretim işletmesi",
  "Ar-Ge / yazılım projesi",
  "İhracat odaklı işletme",
];

export function TesvikAiPlanner() {
  const [profileLabel, setProfileLabel] = useState(PROFILES[0]);
  const [checkedIds, setCheckedIds] = useState<string[]>([
    TESVIK_CHECKLIST_ITEMS[0]?.id ?? "",
  ]);
  const [copied, setCopied] = useState(false);

  const summary = useMemo(
    () => buildTesvikReadinessTask({ profileLabel, checkedIds }),
    [profileLabel, checkedIds]
  );

  function toggleItem(id: string) {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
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

  const officialGrantLinks = OFFICIAL_SOURCES.filter((src) =>
    ["kosgeb", "tubitak", "ticaret-destek"].includes(src.id)
  );

  return (
    <section id="hazirlik-kontrolu" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
        <div className="grid gap-6 border-b hairline pb-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <p className="rule-label">TeşvikAI · Başvuru Hazırlık Kontrol Listesi</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">
              Program aramadan önce <span className="italic text-[#769d32]">dosyanı hazırla.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              İşletme profilini seç ve hazır olan kalemleri işaretle. TeşvikAI uydurma oran veya kesin kabul vaadi
              vermez; eksiklerini gösterir, resmî kurum sayfalarına yönlendirir ve başvuru taslağın için hazır AI
              görevi üretir.
            </p>
          </div>

          <div className="border hairline bg-[color:var(--background)] p-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Dosya Hazırlık Oranı</span>
              <span className="font-mono font-bold text-[color:var(--foreground)]">
                %{summary.readinessPercent} ({summary.completedCount}/{TESVIK_CHECKLIST_ITEMS.length})
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden bg-[color:var(--surface-strong)]">
              <div
                className="h-full bg-[#769d32] transition-all duration-300"
                style={{ width: `${summary.readinessPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Profil Seçici */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PROFILES.map((p) => {
            const active = profileLabel === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setProfileLabel(p)}
                className={`min-h-10 rounded-full border px-4 text-xs font-bold transition ${
                  active
                    ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>

        {/* Kontrol Listesi */}
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {TESVIK_CHECKLIST_ITEMS.map((item) => {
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
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <strong className="text-sm">{item.title}</strong>
                    <span className="rounded-full border hairline px-2 py-0.5 text-[9px] font-bold uppercase tracking-[.08em] text-muted">
                      {item.group}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">{item.detail}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Aksiyon + Resmî Kaynaklar */}
        <div className="mt-7 grid gap-6 border-t hairline pt-6 lg:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-4">
            <p className="text-xs leading-6 text-muted">
              <CheckCircle2 size={14} className="mr-1.5 inline text-[#769d32]" aria-hidden="true" />
              {summary.missingRequired.length === 0
                ? "Zorunlu hazırlık maddelerinin tamamı işaretli. Şimdi güncel çağrı şartlarını resmî kurumlardan teyit edebilirsin."
                : `Öncelikli eksik madde sayısı: ${summary.missingRequired.length} (${summary.missingRequired
                    .slice(0, 2)
                    .map((i) => i.title)
                    .join(", ")}).`}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => void copyTask()}
                className="inline-flex min-h-10 items-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "AI Görevi Kopyalandı" : "Eksikler İçin AI Hazırlık Görevini Kopyala"}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `TeşvikAI hazırlık kontrolüm (%${summary.readinessPercent} hazır · ${profileLabel}). https://www.uretir.com/tesvik-ai`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 border hairline bg-[color:var(--background)] px-4 text-xs font-semibold text-muted transition hover:border-[#769d32] hover:text-[color:var(--foreground)]"
              >
                <MessageCircle size={14} aria-hidden="true" />
                WhatsApp&apos;ta Paylaş
              </a>
            </div>
          </div>

          <div className="border hairline bg-[color:var(--background)] p-4">
            <p className="eyebrow flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#769d32]" aria-hidden="true" />
              Resmî Doğrulama Bağlantıları
            </p>
            <div className="mt-3 space-y-2 text-xs">
              {officialGrantLinks.map((src) => (
                <a
                  key={src.id}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 border-b hairline pb-2 last:border-b-0 last:pb-0 hover:text-[#6e9630]"
                >
                  <span>
                    <strong>{src.institution}</strong> · {src.title}
                  </span>
                  <ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
