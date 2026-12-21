"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, RotateCcw, Share2, Sparkles } from "lucide-react";
import { AI_QUIZ_QUESTIONS, evaluateAiQuiz } from "@/lib/ai-literacy/quiz-and-safety";

export function AiQuizClient() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = AI_QUIZ_QUESTIONS.length;
  const allAnswered = answeredCount === totalQuestions;

  const result = useMemo(() => {
    if (!submitted) return null;
    return evaluateAiQuiz(answers);
  }, [answers, submitted]);

  function selectOption(questionId: string, optionId: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    if (submitted) setSubmitted(false);
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  const whatsappUrl = result
    ? `https://wa.me/?text=${encodeURIComponent(result.shareText)}`
    : "#";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-y hairline py-4 text-xs">
        <span className="font-mono font-bold text-[#769d32]">
          İlerleme: {answeredCount} / {totalQuestions} soru
        </span>
        <div className="h-2 w-48 overflow-hidden rounded-full bg-[var(--line)]">
          <div
            className="h-full bg-[#769d32] transition-all duration-300"
            style={{ width: `${Math.round((answeredCount / totalQuestions) * 100)}%` }}
          />
        </div>
      </div>

      <div className="space-y-6">
        {AI_QUIZ_QUESTIONS.map((q, index) => {
          const chosen = answers[q.id];
          return (
            <fieldset key={q.id} className="border hairline bg-[var(--surface)] p-6">
              <legend className="sr-only">{q.question}</legend>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
                    Soru {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1 font-display text-2xl leading-snug">{q.question}</h2>
                  <p className="mt-1 text-xs text-muted">{q.hint}</p>
                </div>
                {chosen && <CheckCircle2 size={18} className="shrink-0 text-[#769d32]" aria-hidden="true" />}
              </div>

              <div className="mt-5 grid gap-2.5">
                {q.options.map((opt) => {
                  const active = chosen === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectOption(q.id, opt.id)}
                      className={`min-h-12 border px-4 py-3 text-left text-sm transition ${
                        active
                          ? "border-[var(--foreground)] bg-[var(--foreground)] font-semibold text-[var(--background)]"
                          : "hairline bg-[var(--background)] hover:border-[var(--foreground)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!allAnswered}
          onClick={() => setSubmitted(true)}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--foreground)] px-6 text-xs font-bold uppercase tracking-[.1em] text-[var(--background)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles size={15} aria-hidden="true" /> Sonucumu ve Rotamı Çıkar
        </button>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={resetQuiz}
            className="inline-flex min-h-12 items-center gap-1.5 rounded-full border hairline px-5 text-xs font-bold text-muted transition hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
          >
            <RotateCcw size={14} aria-hidden="true" /> Sıfırla
          </button>
        )}
      </div>

      {result && (
        <section className="border-2 border-[#769d32] bg-[var(--surface)] p-6 md:p-8" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-[#c8f560] px-3 py-1 text-[11px] font-bold uppercase tracking-[.1em] text-[#172013]">
              {result.badge}
            </span>
            <span className="font-mono text-sm font-bold">
              Puanın: {result.score} / {result.maxScore}
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl md:text-4xl">{result.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{result.summary}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {result.threeSteps.map((step, idx) => (
              <Link
                key={step.title}
                href={step.href}
                className="group flex flex-col justify-between border hairline bg-[var(--background)] p-5 transition hover:border-[var(--foreground)]"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
                    Adım 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl">{step.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted">{step.detail}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold group-hover:text-[#6e9630]">
                  {step.cta} <ArrowUpRight size={13} />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t hairline pt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-bold text-[#0b1f12] transition hover:opacity-90"
            >
              <Share2 size={14} aria-hidden="true" /> Sonucu WhatsApp&apos;ta Paylaş
            </a>
            <Link
              href="/uretir-ai#ilk-adim"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border hairline px-5 text-xs font-bold transition hover:border-[var(--foreground)]"
            >
              UretirAI Görev Dönüştürücüye Geç <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
