"use client";

import { useState } from "react";
import { Check, Clock, Copy } from "lucide-react";

export function TaskCopyCard({
  title,
  scenario,
  taskText,
  timeSavedMinutes,
}: {
  title: string;
  scenario: string;
  taskText: string;
  timeSavedMinutes?: number;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(taskText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="border hairline bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold">{title}</h3>
          <p className="mt-1 text-xs text-muted">{scenario}</p>
        </div>
        {typeof timeSavedMinutes === "number" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#c8f560]/25 px-2.5 py-1 text-[10px] font-bold text-[#4e6a1d] dark:text-[#c8f560]">
            <Clock size={11} aria-hidden="true" /> ~{timeSavedMinutes} dk tasarruf
          </span>
        )}
      </div>

      <p className="mt-4 border hairline bg-[var(--background)] p-4 text-sm leading-6">{taskText}</p>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--foreground)] px-4 text-xs font-bold text-[var(--background)] transition hover:opacity-85"
        >
          {copied ? (
            <>
              <Check size={13} aria-hidden="true" /> Kopyalandı
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden="true" /> Görevi Kopyala
            </>
          )}
        </button>
      </div>
    </div>
  );
}
