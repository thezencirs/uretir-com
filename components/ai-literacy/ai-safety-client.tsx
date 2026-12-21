"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Eye, ShieldCheck } from "lucide-react";
import { AI_SAFETY_CHECKLIST, AI_SAFETY_SCENARIOS } from "@/lib/ai-literacy/quiz-and-safety";

export function AiSafetyClient() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  function toggleReveal(id: string) {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleCheck(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-14">
      <section>
        <h2 className="font-display text-3xl md:text-4xl">6 Gerçek Hayat Senaryosu: Sen Ne Yapardın?</h2>
        <p className="mt-2 text-sm text-muted">
          Önce durumu oku ve aklından karar ver, ardından &ldquo;Doğru adımı gör&rdquo; düğmesine basıp uyarı işaretlerini incele.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {AI_SAFETY_SCENARIOS.map((sc, idx) => {
            const open = Boolean(revealed[sc.id]);
            return (
              <article key={sc.id} className="flex flex-col justify-between border hairline bg-[var(--surface)] p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-muted">
                      Senaryo 0{idx + 1} · {sc.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.08em] ${
                        sc.riskLevel === "Yüksek Risk"
                          ? "bg-red-500/15 text-red-700 dark:text-red-300"
                          : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      }`}
                    >
                      {sc.riskLevel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl leading-snug">{sc.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{sc.situation}</p>
                  <p className="mt-3 text-xs font-bold">{sc.question}</p>
                </div>

                <div className="mt-5 border-t hairline pt-4">
                  <button
                    type="button"
                    onClick={() => toggleReveal(sc.id)}
                    aria-expanded={open}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--foreground)] px-4 text-xs font-bold text-[var(--background)] transition hover:opacity-85"
                  >
                    <Eye size={14} aria-hidden="true" /> {open ? "Çözümü Gizle" : "Doğru Adımı Gör"}
                  </button>

                  {open && (
                    <div className="mt-4 space-y-3 border-l-2 border-[#769d32] bg-[var(--background)] p-4 text-xs leading-6">
                      <p>
                        <strong className="text-[#769d32]">Doğru adım:</strong> {sc.correctAction}
                      </p>
                      <div>
                        <p className="font-bold">
                          <AlertTriangle size={12} className="mr-1 inline text-amber-600" aria-hidden="true" />
                          Kırmızı bayraklar:
                        </p>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-muted">
                          {sc.redFlags.map((flag) => (
                            <li key={flag}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                      <p className="font-semibold text-[var(--foreground)]">Altın kural: {sc.safeRule}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border hairline bg-[var(--surface)] p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.12em] text-[#769d32]">
              <ShieldCheck size={15} aria-hidden="true" /> 7 Maddelik Güvenli AI Kontrol Listesi
            </p>
            <h2 className="mt-2 font-display text-3xl">Ailen ve kendin için temel kurallar</h2>
          </div>
          <span className="font-mono text-xs font-bold">
            {checkedCount} / {AI_SAFETY_CHECKLIST.length} işaretlendi
          </span>
        </div>

        <div className="mt-5 grid gap-3">
          {AI_SAFETY_CHECKLIST.map((item) => {
            const isChecked = Boolean(checked[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isChecked}
                onClick={() => toggleCheck(item.id)}
                className={`flex items-start gap-3 border p-4 text-left transition ${
                  isChecked
                    ? "border-[#769d32] bg-[#c8f560]/15"
                    : "hairline bg-[var(--background)] hover:border-[var(--foreground)]"
                }`}
              >
                <CheckCircle2
                  size={18}
                  className={`mt-0.5 shrink-0 ${isChecked ? "text-[#769d32]" : "text-muted/40"}`}
                  aria-hidden="true"
                />
                <span>
                  <strong className="block text-sm">{item.title}</strong>
                  <span className="mt-1 block text-xs leading-6 text-muted">{item.detail}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
