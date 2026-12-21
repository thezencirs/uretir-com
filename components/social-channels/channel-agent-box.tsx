"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Film,
  Images,
  Scale,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import type { ChannelAgentResponse, SocialAiChannel } from "@/lib/social-channels/types";

type Props = {
  channel: SocialAiChannel;
  prefilledQuery: string;
  onPrefillConsumed: () => void;
  onJumpToPost: (postId: string) => void;
  onJumpToReel: (reelId: string) => void;
};

export function ChannelAgentBox({
  channel,
  prefilledQuery,
  onPrefillConsumed,
  onJumpToPost,
  onJumpToReel,
}: Props) {
  const consentKey = `uretir_agent_consent_${channel.slug}`;
  const [acceptedDisclaimer, setAcceptedDisclaimer] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ChannelAgentResponse[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(consentKey) === "1") {
        setAcceptedDisclaimer(true);
      }
    } catch {
      // ignore
    }
  }, [consentKey]);

  useEffect(() => {
    if (!prefilledQuery) return;
    setQuery(prefilledQuery);
    onPrefillConsumed();
  }, [prefilledQuery, onPrefillConsumed]);

  const handleToggleConsent = (checked: boolean) => {
    setAcceptedDisclaimer(checked);
    setError(null);
    try {
      if (checked) window.sessionStorage.setItem(consentKey, "1");
      else window.sessionStorage.removeItem(consentKey);
    } catch {
      // ignore
    }
  };

  const submitQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!acceptedDisclaimer) {
      setError(
        "Devam etmeden önce yukarıdaki yasal bilgilendirme sınırını (yetkili uzman veya resmî kurum tavsiyesi yerine geçmediğini) onaylayın."
      );
      return;
    }
    if (trimmed.length < 4) {
      setError("Lütfen yaşadığınız durumu veya sorunuzu birkaç kelimeyle yazın.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/channel-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channelSlug: channel.slug,
          query: trimmed,
          acceptedDisclaimer: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Ajan yanıtı oluşturulamadı.");
        return;
      }
      setHistory((prev) => [data as ChannelAgentResponse, ...prev]);
      setQuery("");
    } catch {
      setError("Bağlantı hatası oluştu; lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  const copyDraft = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="space-y-6">
      {/* Main Agent Input Card */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
              <Sparkles size={12} aria-hidden="true" /> {channel.name} Etkileşimli Araştırma Ajanı
            </p>
            <h2 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
              Durumunu yaz, haklarını ve güvenli adımlarını araştır.
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-muted">
              Günlük dille sor; {channel.name} ilgili genel mevzuat çerçevesini, kaçınman gereken hataları,
              kopyalanabilir ön hazırlık taslağını ve başvuracağın resmî kurumları saniyeler içinde çıkarsın.
            </p>
          </div>
          <span
            className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[.1em]"
            style={{
              backgroundColor: `${channel.accent}1f`,
              color: channel.accent,
              border: `1px solid ${channel.accent}55`,
            }}
          >
            Ücretsiz · Kayıt Gerektirmez
          </span>
        </div>

        {/* Mandatory Legal Consent Gate */}
        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/[0.08] p-4 text-xs leading-relaxed">
          <input
            type="checkbox"
            checked={acceptedDisclaimer}
            onChange={(e) => handleToggleConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#769d32]"
          />
          <span className="text-[var(--foreground)]">
            <strong className="font-bold">{channel.legalShield.badge}:</strong> {channel.legalShield.consentLabel}{" "}
            <Link href="/kullanim-kosullari#ai-kanallari-yasal-uyari" className="font-bold underline underline-offset-2">
              Yasal Uyarı Metni
            </Link>
          </span>
        </label>

        {/* Quick Everyday Question Chips */}
        <div className="mt-5">
          <p className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">
            En sık sorulan gerçek durumlar (tek tıkla dene):
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {channel.quickQuestions.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setQuery(sample);
                  if (acceptedDisclaimer) {
                    void submitQuestion(sample);
                  }
                }}
                className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3.5 py-1.5 text-left text-xs font-medium text-[var(--foreground)] transition hover:border-[#c8f560]"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        {/* Free-text Form */}
        <form
          className="mt-5 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            void submitQuestion(query);
          }}
        >
          <label htmlFor={`agent-input-${channel.slug}`} className="sr-only">
            {channel.name} ajanına sorunuz
          </label>
          <textarea
            id={`agent-input-${channel.slug}`}
            rows={3}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Örnek: "${channel.quickQuestions[0] || "Yaşadığım durumu araştırmak istiyorum..."}"`}
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--background)] p-4 text-sm text-[var(--foreground)] outline-none transition placeholder:text-muted focus:border-[#c8f560]"
          />

          {error && (
            <p className="flex items-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:text-red-300">
              <AlertTriangle size={14} className="shrink-0" />
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-muted">
              Kişisel T.C. kimlik, kart veya şifre bilgilerinizi yazmayın; yalnızca durumu özetleyin.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c8f560] px-6 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88] disabled:opacity-60"
            >
              <Send size={14} aria-hidden="true" />
              {loading ? "Araştırılıyor..." : `${channel.name} ile Araştır`}
            </button>
          </div>
        </form>
      </div>

      {/* Research Responses Feed */}
      {history.length > 0 && (
        <div className="space-y-6">
          {history.map((item, idx) => {
            const responseKey = `${item.answeredAt}-${idx}`;
            return (
              <article
                key={responseKey}
                className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]"
              >
                {/* Emergency / Deadline Guardrail Alert */}
                {item.emergencyAlert && (
                  <div
                    className={`border-b p-4 md:p-5 ${
                      item.emergencyAlert.severity === "critical"
                        ? "border-red-500/40 bg-red-600/15 text-red-900 dark:text-red-100"
                        : "border-amber-500/40 bg-amber-500/15 text-amber-950 dark:text-amber-100"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <ShieldAlert size={20} className="mt-0.5 shrink-0" />
                      <div className="space-y-2">
                        <p className="text-sm font-extrabold">{item.emergencyAlert.title}</p>
                        <p className="text-xs leading-relaxed">{item.emergencyAlert.message}</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.emergencyAlert.hotlines.map((hotline) =>
                            hotline.url ? (
                              <a
                                key={hotline.label}
                                href={hotline.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-black/15 px-3 py-1 text-xs font-bold underline-offset-2 hover:underline dark:bg-white/15"
                              >
                                {hotline.label}: {hotline.value} <ArrowUpRight size={12} />
                              </a>
                            ) : (
                              <span
                                key={hotline.label}
                                className="inline-flex items-center rounded-full bg-black/15 px-3 py-1 text-xs font-bold dark:bg-white/15"
                              >
                                {hotline.label}: {hotline.value}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Query Header */}
                <div className="border-b border-[var(--line)] bg-[var(--background)] px-5 py-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-muted">
                    SORUNUZ · {item.matchMode === "playbook" ? "DOĞRUDAN VAKA REHBERİ" : "GENEL ÖN ARAŞTIRMA"}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">&ldquo;{item.query}&rdquo;</p>
                  <h3 className="mt-2 font-display text-2xl text-[var(--foreground)]">{item.matchedTitle}</h3>
                </div>

                {/* Structured 5-Part Research Brief */}
                <div className="space-y-6 p-5 md:p-7">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
                        1. Durum Özeti
                      </p>
                      <p className="mt-2 text-xs leading-6 text-[var(--foreground)]">{item.situationSummary}</p>
                    </div>
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
                        2. Hak &amp; Ön Değerlendirme
                      </p>
                      <p className="mt-2 text-xs leading-6 text-[var(--foreground)]">{item.rightsCheck}</p>
                    </div>
                  </div>

                  {item.urgencyNote && (
                    <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.08] px-4 py-3 text-xs font-semibold text-[var(--foreground)]">
                      ⏱ Süre &amp; Öncelik Notu: {item.urgencyNote}
                    </div>
                  )}

                  {/* Legal / Official Basis */}
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-muted">
                      <Scale size={14} /> 3. Genel Mevzuat / Resmî Dayanak Çerçevesi
                    </h4>
                    <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {item.legalOrOfficialBasis.map((basis, i) => (
                        <li
                          key={i}
                          className="rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--foreground)]"
                        >
                          {basis}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Safe Steps & Common Mistakes */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-4">
                      <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.1em] text-[#769d32]">
                        <CheckCircle2 size={14} /> 4. Güvenli Adımlar
                      </h4>
                      <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--foreground)]">
                        {item.safeSteps.map((step, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="font-mono font-bold text-[#769d32]">{i + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-4">
                      <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.1em] text-amber-600 dark:text-amber-300">
                        <AlertTriangle size={14} /> Kaçınman Gereken Hatalar
                      </h4>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--foreground)]">
                        {item.commonMistakes.map((mistake, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="font-bold text-amber-600 dark:text-amber-300">•</span>
                            <span>{mistake}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Expert Prep Checklist & Copyable Draft Template */}
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-4 md:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-[var(--foreground)]">
                        <ClipboardList size={14} /> 5. {item.draftTemplateTitle}
                      </h4>
                      <button
                        type="button"
                        onClick={() => copyDraft(responseKey, item.draftTemplateBody)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#c8f560] px-3.5 py-1.5 text-[11px] font-bold text-[#172013] transition hover:bg-[#d8fa88]"
                      >
                        {copiedId === responseKey ? <Check size={13} /> : <Copy size={13} />}
                        {copiedId === responseKey ? "Taslak Kopyalandı" : "Taslağı Kopyala"}
                      </button>
                    </div>

                    <ul className="mt-3 grid gap-1.5 text-xs text-muted sm:grid-cols-2">
                      {item.expertPrepChecklist.map((checkItem, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-[#769d32]">✓</span>
                          <span>{checkItem}</span>
                        </li>
                      ))}
                    </ul>

                    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--foreground)]">
                      {item.draftTemplateBody}
                    </pre>
                  </div>

                  {/* Related Vertical Content Shortcuts + Official Institutions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                    <div className="flex flex-wrap gap-2">
                      {item.relatedPostId && (
                        <button
                          type="button"
                          onClick={() => onJumpToPost(item.relatedPostId!)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
                        >
                          <Images size={13} /> İlgili 4:5 Kaydırmalı Postu Gör
                        </button>
                      )}
                      {item.relatedReelId && (
                        <button
                          type="button"
                          onClick={() => onJumpToReel(item.relatedReelId!)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#c8f560]"
                        >
                          <Film size={13} /> İlgili 9:16 Reels Videosunu İzle
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.officialInstitutions.slice(0, 3).map((inst) => (
                        <a
                          key={inst.name}
                          href={inst.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-1 text-[11px] font-semibold text-muted transition hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
                        >
                          {inst.name} ({inst.contact}) <ArrowUpRight size={11} />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Mandatory Per-Response Legal Footer */}
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-3.5 text-[11px] leading-relaxed text-muted">
                    <strong className="text-[var(--foreground)]">Zorunlu Yasal Hatırlatma:</strong>{" "}
                    {item.mandatoryDisclaimer}{" "}
                    <Link href={item.legalTermsHref} className="font-bold text-[var(--foreground)] underline">
                      Tüm sorumluluk sınırlarını oku
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
