"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ShieldAlert } from "lucide-react";

const VERIFICATION_CHECKS = [
  { id: "source", label: "Haberi veren ilk resmî kurum veya güvenilir yayıncı belli mi?" },
  { id: "date", label: "Tarih güncel mi, yoksa eski bir olay yeniden mi dolaşıma sokuldu?" },
  { id: "quote", label: "Başlıktaki iddia ile metindeki gerçek açıklama birbiriyle örtüşüyor mu?" },
  { id: "second", label: "En az bir bağımsız ikinci kaynak aynı olayı doğruluyor mu?" },
  { id: "privacy", label: "Söylenti veya özel hayat ihlali yerine doğrulanabilir kamu bilgisi mi içeriyor?" },
];

export function MagazinAiHelper() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [headline, setHeadline] = useState("");
  const [copied, setCopied] = useState(false);

  const score = Math.round((checkedIds.length / VERIFICATION_CHECKS.length) * 100);

  const aiTask = useMemo(() => {
    const topic = headline.trim() || "[okuduğun haber başlığını veya kısa metni buraya yapıştır]";
    return [
      `Aşağıdaki gündem/kültür metnini söylentiden ayırarak sade Türkçe ile özetlemeni istiyorum:`,
      `"${topic}"`,
      `Lütfen:\n1) Metindeki doğrulanabilir olgular ile yorum/iddia cümlelerini ayrı iki liste hâlinde yaz.\n2) Eksik olan kaynak, tarih veya bağlam bilgisini açıkça belirt.\n3) Kesinleşmemiş iddiaları gerçek gibi sunma; hangi birincil kaynaktan teyit etmem gerektiğini söyle.`,
    ].join("\n\n");
  }, [headline]);

  function toggle(id: string) {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  async function copyTask() {
    try {
      await navigator.clipboard.writeText(aiTask);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section id="kaynak-kontrol" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-6">
          <div>
            <p className="rule-label">MagazinAI · İddia ve Kaynak Kontrol Yardımcısı</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">
              Paylaşmadan önce <span className="italic text-[#b15c89]">5 soruda doğrula.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Sosyal medyada karşına çıkan bir haberi veya kültürel gündem başlığını 5 adımda tart, ardından sade
              özetleme ve iddia ayrıştırma için hazır AI görevini kopyala.
            </p>
          </div>
          <div className="border hairline bg-[color:var(--background)] px-4 py-3 text-right">
            <p className="eyebrow">Doğrulama Puanı</p>
            <p className="mt-1 font-mono text-2xl font-bold">%{score}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-2.5">
            {VERIFICATION_CHECKS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item.id)}
                  className={`flex w-full items-start gap-3 border p-3.5 text-left text-xs leading-5 transition ${
                    checked
                      ? "border-[#769d32] bg-[#c8f560]/12"
                      : "hairline bg-[color:var(--background)] hover:border-[color:var(--foreground)]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                      checked ? "border-[#769d32] bg-[#769d32] text-white" : "hairline"
                    }`}
                  >
                    {checked && <Check size={11} aria-hidden="true" />}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
            <p className="flex items-start gap-2 pt-2 text-xs text-muted">
              <ShieldAlert size={14} className="mt-0.5 shrink-0 text-[#b15c89]" aria-hidden="true" />
              {score >= 80
                ? "Temel kaynak kontrolleri güçlü görünüyor; yine de birincil açıklamayı esas al."
                : "Kontrol puanı düşük: kaynağı ve tarihi netleşmeden paylaşmaman en güvenlisi."}
            </p>
          </div>

          <div className="flex flex-col justify-between border hairline bg-[color:var(--background)] p-5">
            <div>
              <label className="grid gap-1.5 text-xs font-semibold">
                İncelemek İstediğin Başlık veya Kısa Metin
                <textarea
                  rows={3}
                  maxLength={400}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Örn. Sosyal medyada dolaşan bir kültür/medya haberi başlığı..."
                  className="border hairline bg-[color:var(--surface)] p-3 text-sm font-normal"
                />
              </label>
              <pre className="mt-4 whitespace-pre-wrap border-t hairline pt-4 font-sans text-xs leading-6 text-muted">
                {aiTask}
              </pre>
            </div>
            <button
              type="button"
              onClick={() => void copyTask()}
              className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? "Doğrulama Görevi Kopyalandı" : "İddia Ayrıştırma AI Görevini Kopyala"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
