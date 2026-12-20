"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Lightbulb,
  MessageCircle,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buildTask, getQuickExamples, getRoadmap } from "@/lib/ai-bridge/engine";
import { AI_BRIDGE_ROADMAPS } from "@/lib/ai-bridge/roadmaps";
import { AI_BRIDGE_INTENTS } from "@/lib/ai-bridge/templates";
import type { AiBridgeIntent, AiBridgeProfileId } from "@/lib/ai-bridge/types";

const STORAGE_PROGRESS_KEY = "uretir_ai_bridge_progress_v1";

export function AiBridgeStudio() {
  const [activeTab, setActiveTab] = useState<"builder" | "roadmap">("builder");
  const [selectedIntent, setSelectedIntent] = useState<AiBridgeIntent>("hesaplamak");
  const [selectedProfile, setSelectedProfile] = useState<AiBridgeProfileId>("gunluk");
  const [userInput, setUserInput] = useState("");
  const [submittedInput, setSubmittedInput] = useState("");
  const [editedTask, setEditedTask] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const taskTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCompletedSteps(parsed.filter((item): item is string => typeof item === "string"));
        }
      }
    } catch {
      // localStorage blocked
    }
  }, []);

  const quickExamples = useMemo(() => getQuickExamples(selectedProfile), [selectedProfile]);
  const activeRoadmap = useMemo(() => getRoadmap(selectedProfile), [selectedProfile]);

  const result = useMemo(() => {
    if (!submittedInput.trim()) return null;
    return buildTask(submittedInput, selectedProfile, selectedIntent);
  }, [submittedInput, selectedProfile, selectedIntent]);

  useEffect(() => {
    if (result) {
      setEditedTask(result.task);
    }
  }, [result]);

  function handleBuild(customText?: string, customIntent?: AiBridgeIntent) {
    const intentToUse = customIntent ?? selectedIntent;
    const textToUse = (customText ?? userInput).trim();
    if (!textToUse) {
      const intentMeta = AI_BRIDGE_INTENTS.find((item) => item.id === intentToUse);
      const fallbackText = intentMeta?.sampleInput ?? "Günlük işlerimi daha hızlı planlamak istiyorum";
      setUserInput(fallbackText);
      setSubmittedInput(fallbackText);
      return;
    }
    if (customIntent) setSelectedIntent(customIntent);
    if (customText !== undefined) setUserInput(customText);
    setSubmittedInput(textToUse);
  }

  async function copyText(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      if (id === "main-task" && taskTextareaRef.current) {
        taskTextareaRef.current.focus();
        taskTextareaRef.current.select();
      }
    }
  }

  function appendMissingField(field: string) {
    setEditedTask((prev) => {
      const addition = `\n- ${field}: [buraya kendi bilgini yaz]`;
      if (prev.includes(field)) return prev;
      return `${prev.trim()}${addition}`;
    });
  }

  function toggleStepCompleted(stepId: string) {
    setCompletedSteps((prev) => {
      const next = prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId];
      try {
        window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  const completedInProfile = activeRoadmap.steps.filter((s) => completedSteps.includes(s.id)).length;

  return (
    <section id="ilk-adim" className="section-wrap scroll-mt-24 pb-16 pt-2 md:pb-24">
      <div className="border hairline bg-[color:var(--surface)] p-5 sm:p-7 md:p-10">
        {/* Üst Başlık ve Mod Seçici */}
        <div className="flex flex-col justify-between gap-6 border-b hairline pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="rule-label">Yapay Zekâya İlk Adım · Üyelik Gerektirmez</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.02] sm:text-4xl md:text-5xl">
              Yapay zekâyı kullanmayı <span className="italic text-[#769d32]">bilmen gerekmiyor.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Ne yapmak istediğini kendi cümlenle anlat. Üretir bunu senin için açık, düzenli ve kopyalayıp hemen
              kullanabileceğin bir göreve dönüştürsün — ya da 3 küçük adımda kendi yolunu seç.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="UretirAI başlangıç modları">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "builder"}
              onClick={() => setActiveTab("builder")}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold tracking-[.05em] transition ${
                activeTab === "builder"
                  ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                  : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
              }`}
            >
              <Sparkles size={14} aria-hidden="true" />
              Görev Dönüştürücü
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "roadmap"}
              onClick={() => setActiveTab("roadmap")}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold tracking-[.05em] transition ${
                activeTab === "roadmap"
                  ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                  : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
              }`}
            >
              <Compass size={14} aria-hidden="true" />
              Kişisel AI Yol Haritası
            </button>
          </div>
        </div>

        {/* TAB 1: TÜRKÇE GÖREV DÖNÜŞTÜRÜCÜ */}
        {activeTab === "builder" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
            {/* Sol: 3 Sade Adım */}
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                  1 · Bugün ne yapmak istiyorsun?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {AI_BRIDGE_INTENTS.map((item) => {
                    const active = selectedIntent === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIntent(item.id)}
                        className={`min-h-10 rounded-full border px-3.5 text-xs font-semibold transition ${
                          active
                            ? "border-[#769d32] bg-[#c8f560] text-[#172013]"
                            : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ai-bridge-input"
                  className="block text-[11px] font-bold uppercase tracking-[.14em] text-muted"
                >
                  2 · İhtiyacını kendi cümlenle yaz
                </label>
                <textarea
                  id="ai-bridge-input"
                  rows={3}
                  maxLength={500}
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                      e.preventDefault();
                      handleBuild();
                    }
                  }}
                  placeholder={
                    AI_BRIDGE_INTENTS.find((item) => item.id === selectedIntent)?.sampleInput ??
                    "Örn. Evimi boyatacağım ne kadar boya gider?"
                  }
                  className="mt-3 w-full border hairline bg-[color:var(--background)] p-4 text-sm leading-6 text-[color:var(--foreground)] placeholder:text-muted/70 focus:border-[color:var(--foreground)] focus:outline-none"
                />

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBuild()}
                    className="inline-flex min-h-11 items-center gap-2 bg-[color:var(--foreground)] px-5 text-xs font-bold uppercase tracking-[.1em] text-[color:var(--background)] transition hover:opacity-90"
                  >
                    Bana yardımcı ol <ArrowRight size={14} aria-hidden="true" />
                  </button>
                  {(userInput || submittedInput) && (
                    <button
                      type="button"
                      onClick={() => {
                        setUserInput("");
                        setSubmittedInput("");
                        setEditedTask("");
                      }}
                      className="inline-flex min-h-11 items-center gap-1.5 border hairline bg-[color:var(--background)] px-3.5 text-xs font-semibold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      Temizle
                    </button>
                  )}
                </div>
              </div>

              {/* Hızlı Günlük Hayat Örnekleri */}
              <div className="border-t hairline pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                  Veya tek tıkla bir örnek dene
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {quickExamples.map((example) => (
                    <button
                      key={example.label}
                      type="button"
                      onClick={() => handleBuild(example.input, example.intent)}
                      className="border hairline bg-[color:var(--background)] px-3 py-2 text-left text-xs text-[color:var(--foreground)] transition hover:border-[#769d32] hover:bg-[#c8f560]/15"
                    >
                      {example.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sağ: Hazırlanan Görev & Eğitim Notu */}
            <div className="flex flex-col justify-between border hairline bg-[color:var(--background)] p-5 sm:p-6">
              {!result ? (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <p className="eyebrow">3 · Senin için hazırlanan açık görev</p>
                    <h3 className="mt-4 font-display text-2xl leading-tight">
                      Soldan bir cümle yaz veya örnek seç; saniyesinde hazır olsun.
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      Çoğu kişi yapay zekâdan verimsiz cevap alır çünkü neyi soracağını netleştiremez. Üretir, kısa
                      isteğini net adımlara böler ve uydurma cevapları engelleyen kontrol cümlesini ekler.
                    </p>
                  </div>

                  <div className="grid gap-3 border-t hairline pt-5 text-xs text-muted sm:grid-cols-3">
                    <div>
                      <strong className="block text-[color:var(--foreground)]">01 · Sade dil</strong>
                      Teknik terim yok, günlük Türkçe.
                    </div>
                    <div>
                      <strong className="block text-[color:var(--foreground)]">02 · Sıfır uydurma</strong>
                      Eksik bilgiyi önce sana sorar.
                    </div>
                    <div>
                      <strong className="block text-[color:var(--foreground)]">03 · %100 gizli</strong>
                      Metnin cihazından dışarı çıkmaz.
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="eyebrow text-[#769d32]">Hazır Türkçe Görev</p>
                      <h3 className="mt-1.5 font-display text-2xl leading-tight">{result.title}</h3>
                    </div>
                    <span className="rounded-full bg-[#c8f560]/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.08em] text-[#4e6a1d] dark:text-[#c8f560]">
                      Düzenlenebilir
                    </span>
                  </div>

                  <div>
                    <label htmlFor="ai-bridge-output" className="sr-only">
                      Hazırlanan görev metni
                    </label>
                    <textarea
                      id="ai-bridge-output"
                      ref={taskTextareaRef}
                      rows={6}
                      value={editedTask}
                      onChange={(e) => setEditedTask(e.target.value)}
                      className="w-full border hairline bg-[color:var(--surface)] p-3.5 text-sm leading-6 text-[color:var(--foreground)] focus:border-[color:var(--foreground)] focus:outline-none"
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void copyText(editedTask, "main-task")}
                        className="inline-flex min-h-10 items-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
                      >
                        {copiedId === "main-task" ? (
                          <>
                            <Check size={14} aria-hidden="true" />
                            Kopyalandı
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            Görevi Kopyala
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          taskTextareaRef.current?.focus();
                          taskTextareaRef.current?.select();
                        }}
                        className="inline-flex min-h-10 items-center gap-1.5 border hairline px-3 text-xs font-semibold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                      >
                        Tümünü Seç
                      </button>

                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                          `${editedTask}\n\n— ÜretirAI ile hazırlandı: https://www.uretir.com/uretir-ai`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 border hairline px-3 text-xs font-semibold text-muted transition hover:border-[#769d32] hover:text-[color:var(--foreground)]"
                      >
                        <MessageCircle size={13} aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* Eksik detay çipleri */}
                  {result.missingFields.length > 0 && (
                    <div className="border-t hairline pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">
                        Tıklayıp göreve ekleyebileceğin detaylar:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {result.missingFields.map((field) => (
                          <button
                            key={field}
                            type="button"
                            onClick={() => appendMissingField(field)}
                            className="inline-flex items-center gap-1 rounded-full border hairline bg-[color:var(--surface)] px-2.5 py-1 text-[11px] font-medium transition hover:border-[#769d32]"
                          >
                            <Plus size={11} aria-hidden="true" />
                            {field}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Neden böyle sorduk? */}
                  <div className="flex items-start gap-2.5 border hairline bg-[color:var(--surface)] p-3.5 text-xs leading-6 text-muted">
                    <Lightbulb size={15} className="mt-0.5 shrink-0 text-[#769d32]" aria-hidden="true" />
                    <div>
                      <strong className="text-[color:var(--foreground)]">Neden bu şekilde hazırladık? </strong>
                      {result.explanation}
                    </div>
                  </div>

                  {/* Önerilen Üretir Kanalları */}
                  {result.suggestedChannels.length > 0 && (
                    <div className="border-t hairline pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">
                        Bu konu için Üretir&apos;de doğrudan kullanabileceğin araçlar:
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {result.suggestedChannels.map((channel) => (
                          <Link
                            key={channel.href}
                            href={channel.href}
                            className="inline-flex min-h-9 items-center gap-1.5 border hairline bg-[color:var(--surface)] px-3 text-xs font-semibold transition hover:border-[color:var(--foreground)]"
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: channel.accent }}
                              aria-hidden="true"
                            />
                            {channel.name}
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: KİŞİSEL AI YOL HARİTASI */}
        {activeTab === "roadmap" && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kullanıcı profilleri">
                {AI_BRIDGE_ROADMAPS.map((profile) => {
                  const active = selectedProfile === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedProfile(profile.id)}
                      className={`min-h-10 rounded-full border px-4 text-xs font-bold transition ${
                        active
                          ? "border-[#769d32] bg-[#c8f560] text-[#172013]"
                          : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <CheckCircle2 size={14} className="text-[#769d32]" aria-hidden="true" />
                Bu yolda ilerlemen:{" "}
                <strong className="font-mono text-[color:var(--foreground)]">
                  {completedInProfile}/{activeRoadmap.steps.length}
                </strong>
              </span>
            </div>

            <div className="border-t hairline pt-5">
              <p className="eyebrow">{activeRoadmap.tagline}</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{activeRoadmap.description}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {activeRoadmap.steps.map((step) => {
                const done = completedSteps.includes(step.id);
                return (
                  <article
                    key={step.id}
                    className={`flex flex-col justify-between border p-5 transition ${
                      done
                        ? "border-[#769d32] bg-[#c8f560]/10"
                        : "hairline bg-[color:var(--background)] hover:border-[color:var(--foreground)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-3xl leading-none text-muted/35">
                          0{step.stepNumber}
                        </span>
                        <span className="rounded-full border hairline px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.08em] text-muted">
                          {step.durationLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl leading-tight">{step.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-muted">{step.summary}</p>

                      <div className="mt-4 border hairline bg-[color:var(--surface)] p-3 text-xs leading-5 text-[color:var(--foreground)]/90">
                        {step.sampleTask}
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 border-t hairline pt-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => void copyText(step.sampleTask, step.id)}
                          className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 bg-[color:var(--foreground)] px-3 text-[11px] font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
                        >
                          {copiedId === step.id ? (
                            <>
                              <Check size={13} aria-hidden="true" />
                              Kopyalandı
                            </>
                          ) : (
                            <>
                              <Copy size={13} aria-hidden="true" />
                              Görevi Kopyala
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleStepCompleted(step.id)}
                          className={`inline-flex min-h-9 items-center justify-center gap-1 border px-3 text-[11px] font-semibold transition ${
                            done
                              ? "border-[#769d32] bg-[#c8f560] text-[#172013]"
                              : "hairline text-muted hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                          }`}
                        >
                          <Check size={12} aria-hidden="true" />
                          {done ? "Yapıldı" : "İşaretle"}
                        </button>
                      </div>

                      {step.targetHref && step.targetLabel && (
                        <Link
                          href={step.targetHref}
                          className="inline-flex min-h-9 w-full items-center justify-between border hairline px-3 text-[11px] font-semibold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                        >
                          <span>{step.targetLabel}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Şeffaflık Alt Şeridi */}
        <div className="mt-8 flex items-start gap-2.5 border-t hairline pt-5 text-xs leading-6 text-muted">
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#769d32]" aria-hidden="true" />
          <p>
            <strong className="text-[color:var(--foreground)]">Şeffaf ve yerel köprü:</strong> Bu başlangıç modülü
            doğrudan tarayıcında çalışır; yazdığın cümleler hiçbir sunucuya gönderilmez. Hazırlanan görevi istediğin
            yapay zekâ asistanına yapıştırıp adım adım kullanabilirsin.
          </p>
        </div>
      </div>
    </section>
  );
}
