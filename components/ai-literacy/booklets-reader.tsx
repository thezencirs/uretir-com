"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, Clock, Printer } from "lucide-react";
import { STARTER_BOOKLETS } from "@/lib/ai-literacy/quiz-and-safety";

export function BookletsReader() {
  const [activeId, setActiveId] = useState(STARTER_BOOKLETS[0]?.id ?? "");
  const active = STARTER_BOOKLETS.find((b) => b.id === activeId) ?? STARTER_BOOKLETS[0];

  if (!active) return null;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        {STARTER_BOOKLETS.map((booklet) => {
          const selected = booklet.id === active.id;
          return (
            <button
              key={booklet.id}
              type="button"
              onClick={() => setActiveId(booklet.id)}
              aria-pressed={selected}
              className={`flex flex-col justify-between border p-6 text-left transition ${
                selected
                  ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                  : "hairline bg-[var(--surface)] hover:border-[var(--foreground)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold opacity-75">KİTAPÇIK {booklet.number}</span>
                  <span className="inline-flex items-center gap-1 opacity-75">
                    <Clock size={12} aria-hidden="true" /> {booklet.readMinutes} dk
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl leading-tight">{booklet.title}</h2>
                <p className="mt-2 text-xs leading-6 opacity-80">{booklet.subtitle}</p>
              </div>
              <span className="mt-4 text-[11px] font-bold uppercase tracking-[.1em]">
                {selected ? "Şu an okunuyor" : "Okumaya başla →"}
              </span>
            </button>
          );
        })}
      </div>

      <article className="border hairline bg-[var(--surface)] p-6 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b hairline pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.12em] text-[#769d32]">
              <BookOpen size={14} aria-hidden="true" /> {active.audience}
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">{active.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{active.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border hairline bg-[var(--background)] px-4 text-xs font-bold transition hover:border-[var(--foreground)]"
          >
            <Printer size={14} aria-hidden="true" /> PDF Olarak Yazdır / Kaydet
          </button>
        </div>

        <div className="mt-8 space-y-8">
          {active.chapters.map((chapter, idx) => (
            <section key={chapter.heading} className="border-b hairline pb-6 last:border-b-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                Bölüm 0{idx + 1}
              </span>
              <h3 className="mt-1 font-display text-2xl">{chapter.heading}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
                {chapter.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <Check size={14} className="mt-1.5 shrink-0 text-[#769d32]" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-[#769d32] bg-[var(--background)] px-4 py-3 text-xs leading-6">
                <strong>Pratik not:</strong> {chapter.tip}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-8 border hairline bg-[var(--background)] p-6">
          <h3 className="font-display text-2xl">Hızlı kontrol listesi</h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            {active.quickChecklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={14} className="mt-1 shrink-0 text-[#769d32]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Link
              href={active.relatedHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--foreground)] px-5 py-2.5 text-xs font-bold text-[var(--background)]"
            >
              {active.relatedLabel} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
