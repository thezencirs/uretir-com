"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import {
  GLOSSARY_CATEGORIES,
  searchGlossary,
  type GlossaryCategory,
  type GlossaryTerm,
} from "@/lib/ai-literacy/glossary";

export function GlossaryBrowser({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GlossaryCategory | "Tümü">("Tümü");

  const filtered = useMemo(() => {
    if (!query.trim() && category === "Tümü") return terms;
    return searchGlossary(query, category);
  }, [query, category, terms]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y hairline py-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sözlük kategorileri">
          {(["Tümü", ...GLOSSARY_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-10 rounded-full border px-4 text-xs font-bold transition ${
                  active
                    ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                    : "hairline bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center md:w-72">
          <Search size={15} className="pointer-events-none absolute left-3.5 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kavram veya örnek ara..."
            aria-label="Sözlükte ara"
            className="min-h-11 w-full rounded-full border hairline bg-[var(--background)] pl-10 pr-4 text-sm"
          />
        </label>
      </div>

      <p className="mt-6 text-xs text-muted">
        <strong>{filtered.length}</strong> terim gösteriliyor. Her terimin içinde 1 cümlelik anlam, günlük hayat benzetmesi ve hemen deneyebileceğin örnek bulunur.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/ai-sozlugu/${item.slug}`}
            className="group flex flex-col justify-between border hairline bg-[var(--surface)] p-6 transition hover:border-[var(--foreground)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border hairline bg-[var(--background)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.08em] text-muted">
                  {item.category}
                </span>
                <BookOpen size={14} className="text-muted group-hover:text-[#769d32]" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl leading-tight group-hover:text-[#6e9630]">{item.term}</h2>
              <p className="mt-1 text-xs font-semibold text-[#769d32]">{item.plainTitle}</p>
              <p className="mt-3 text-xs leading-6 text-muted">{item.shortAnswer}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t hairline pt-3 text-xs font-bold">
              <span>Benzetme &amp; örneği gör</span>
              <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 border hairline bg-[var(--surface)] p-10 text-center">
          <p className="font-display text-2xl">Aramanıza uyan terim bulunamadı.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Tümü");
            }}
            className="mt-4 rounded-full bg-[var(--foreground)] px-5 py-2.5 text-xs font-bold text-[var(--background)]"
          >
            Tüm terimleri göster
          </button>
        </div>
      )}
    </div>
  );
}
