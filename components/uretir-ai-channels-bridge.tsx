import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, Layers } from "lucide-react";
import { galaxyPlanets } from "@/components/galaxy/galaxy-data";

export function UretirAiChannelsBridge() {
  const aiChannelGroups = galaxyPlanets
    .map((group) => {
      const tools = group.tools.filter((tool) => tool.id !== "uretir-ai");
      return {
        ...group,
        tools,
        tagline: `${tools.length} AI Kanalı`,
      };
    })
    .filter((group) => group.tools.length > 0);

  return (
    <section id="ai-kanallari" className="mt-16 scroll-mt-24 border-b hairline pb-16">
      <div className="grid gap-6 md:grid-cols-[1.15fr_.85fr] md:items-end">
        <div>
          <p className="rule-label">AI ile Günlük Hayatın Köprüsü</p>
          <h2 className="mt-5 font-display text-4xl leading-[.95] md:text-6xl">
            Kategorize edilmiş<br />
            <span className="italic text-[#769d32]">AI kanalları.</span>
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-7 text-muted">
          Yapay zekâyı karmaşık komutların arkasından çıkarıp herkesin anladığı günlük kararlara bağlıyoruz: haber,
          piyasa, kart puanı, gerçek dip fiyat, ev, araba, teşvik, spor ve oyun kendi sade kanalında.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {aiChannelGroups.map((group, idx) => (
          <div
            key={group.id}
            className="flex flex-col justify-between border hairline bg-[color:var(--surface)] p-6 transition hover:border-[color:var(--foreground)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-2xl leading-none text-muted/35">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border hairline bg-[color:var(--background)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-muted">
                  {group.tagline}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl leading-tight">{group.title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted">{group.description}</p>

              <div className="mt-5 divide-y divide-[color:var(--line)] border-t hairline">
                {group.tools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    className="group/item flex items-center justify-between gap-3 py-3 text-sm transition hover:text-[#6e9630]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: tool.accent }}
                        aria-hidden="true"
                      />
                      <span className="truncate font-semibold">{tool.name}</span>
                      <span className="hidden truncate text-xs text-muted sm:inline">· {tool.tagline}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {tool.badge && (
                        <span className="rounded-full bg-[#c8f560]/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[.08em] text-[#4e6a1d] dark:text-[#c8f560]">
                          {tool.badge}
                        </span>
                      )}
                      <ArrowUpRight
                        size={14}
                        className="text-muted transition group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[color:var(--foreground)]"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Kaynaklı Araştırma & Ekosistem Kartı */}
        <div className="flex flex-col justify-between border hairline bg-[#171916] p-6 text-[#f1f2eb]">
          <div>
            <div className="flex items-center justify-between gap-3">
              <Compass size={20} className="text-[#c8f560]" aria-hidden="true" />
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-[#a9ada2]">
                Açık Rehber
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight">Kaynaklı AI okuryazarlığı</h3>
            <p className="mt-2 text-xs leading-6 text-[#a9ada2]">
              Doğrulanmamış veriyi canlı sonuç gibi sunmayan şeffaf yayın ilkemiz ve araştırma rehberlerimiz.
            </p>
            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
              <Link
                href="/rehber/uretim-sorusu-nasil-arastirilir"
                className="flex items-center justify-between gap-2 text-[#d8ddd2] transition hover:text-[#c8f560]"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={13} aria-hidden="true" />
                  Bir üretim sorusu nasıl araştırılır?
                </span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <Link
                href="/rehber/ai-cevabinda-kaynak-nasil-degerlendirilir"
                className="flex items-center justify-between gap-2 text-[#d8ddd2] transition hover:text-[#c8f560]"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={13} aria-hidden="true" />
                  AI cevabında kaynak nasıl değerlendirilir?
                </span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Link
            href="/araclar"
            className="mt-6 inline-flex min-h-10 items-center justify-between border border-white/15 px-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#c8f560] transition hover:border-[#c8f560] hover:bg-white/5"
          >
            <span className="inline-flex items-center gap-2">
              <Layers size={13} aria-hidden="true" />
              Tüm Araçlar Dizini
            </span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
