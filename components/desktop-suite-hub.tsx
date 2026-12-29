"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Bug,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Monitor,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { UretirAiChannelsBridge } from "@/components/uretir-ai-channels-bridge";
import type { DesktopAppManifestEntry, DesktopManifestDocument } from "@/lib/masaustu-store";

function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(".", ",")} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
}

function formatDateTr(iso: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function DesktopSuiteHub({
  manifest,
  showAiChannels = false,
}: {
  manifest: DesktopManifestDocument;
  showAiChannels?: boolean;
}) {
  const categories = useMemo(() => {
    const uniq = Array.from(new Set(manifest.apps.map((a) => a.category)));
    return ["Tümü", ...uniq];
  }, [manifest.apps]);

  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [copiedSha, setCopiedSha] = useState<string | null>(null);

  // Hata / öneri bildirim formu durumu
  const [reportApp, setReportApp] = useState(manifest.apps[0]?.slug ?? "uretir-pin");
  const [reportCategory, setReportCategory] = useState("Hata / Çalışmıyor");
  const [reportVersion, setReportVersion] = useState(manifest.releaseTag.replace(/^v/i, ""));
  const [reportSummary, setReportSummary] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [reportEmail, setReportEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ ok: boolean; message: string; ticketId?: string } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("hata")?.trim().toLowerCase();
    if (!requested) return;
    const normalized = requested === "uretir-rar" ? "uretir-arsiv" : requested;
    const matched = manifest.apps.find((a) => a.slug === normalized);
    if (matched) {
      setReportApp(matched.slug);
      setReportVersion(matched.version);
      setTimeout(() => {
        document.getElementById("hata-bildir")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 180);
    }
  }, [manifest.apps]);

  const filteredApps = useMemo(() => {
    if (selectedCategory === "Tümü") return manifest.apps;
    return manifest.apps.filter((a) => a.category === selectedCategory);
  }, [manifest.apps, selectedCategory]);

  async function copySha(sha: string) {
    try {
      await navigator.clipboard.writeText(sha);
      setCopiedSha(sha);
      setTimeout(() => setCopiedSha((prev) => (prev === sha ? null : prev)), 2200);
    } catch {
      // clipboard blocked
    }
  }

  function jumpToBugReport(app: DesktopAppManifestEntry) {
    setReportApp(app.slug);
    setReportVersion(app.version);
    setSubmitResult(null);
    document.getElementById("hata-bildir")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submitBugReport(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);

    const matched = manifest.apps.find((a) => a.slug === reportApp);
    try {
      const response = await fetch("/api/masaustu/hata-bildir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appSlug: reportApp,
          appName: matched?.name ?? reportApp,
          appVersion: reportVersion || manifest.releaseTag.replace(/^v/i, ""),
          osVersion: typeof navigator !== "undefined" ? navigator.userAgent : "Web",
          category: reportCategory,
          summary: reportSummary.trim(),
          details: reportDetails.trim(),
          contactEmail: reportEmail.trim(),
          source: "web",
          website: honeypot,
        }),
      });
      const body = (await response.json()) as { ok?: boolean; ticketId?: string; error?: string };
      if (!response.ok || !body.ok) {
        throw new Error(body.error ?? "Bildirim gönderilemedi.");
      }
      setSubmitResult({
        ok: true,
        ticketId: body.ticketId,
        message: "Bildiriminiz Üretir ekibine kaydedildi.",
      });
      setReportSummary("");
      setReportDetails("");
    } catch (reason) {
      setSubmitResult({
        ok: false,
        message: reason instanceof Error ? reason.message : "Sunucuya bağlanılamadı.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="urunler" className="section-wrap scroll-mt-24 pb-24 md:pb-32">
      {/* Kategori Filtre Şeridi + Sürüm Özeti */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline py-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="UretirAI ürün kategorileri">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-10 rounded-full border px-4 text-xs font-bold tracking-[.06em] transition ${
                  active
                    ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "hairline bg-[color:var(--surface)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border hairline px-3 py-1.5 font-mono text-[11px] text-[color:var(--foreground)]">
            <RefreshCw size={12} className="text-[#769d32]" />
            {manifest.releaseTag}
          </span>
          <span>Güncelleme: {formatDateTr(manifest.updatedAt)}</span>
        </div>
      </div>

      {/* Uygulama Kartları (8 Üretir Masaüstü Ürünü) */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredApps.map((app, index) => {
          const primaryUrl = app.fullDownloadUrl ?? app.downloadUrl;
          const primarySize = app.fullSizeBytes ?? app.sizeBytes;
          const primarySha = app.fullSha256 ?? app.sha256;
          const primaryLabel = app.fullDownloadUrl ? "Tam Paketi İndir" : "Windows İçin İndir";
          const needsDotNet10 = app.runtime.includes(".NET 10");

          return (
            <article
              id={app.slug}
              key={app.slug}
              className="group flex scroll-mt-24 flex-col justify-between border hairline bg-[color:var(--surface)] p-6 transition duration-300 hover:border-[color:var(--foreground)] hover:shadow-[0_14px_40px_rgba(0,0,0,.06)] md:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-3xl leading-none text-muted/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <span className="rounded-full border hairline bg-[color:var(--background)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-muted">
                      {app.category}
                    </span>
                    <span className="rounded-full bg-[#c8f560] px-2.5 py-1 font-mono text-[10px] font-bold text-[#172013]">
                      {app.tag}
                    </span>
                  </div>
                </div>

                <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight">{app.name}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{app.summary}</p>

                <ul className="mt-5 space-y-2 border-t hairline pt-4 text-xs leading-5 text-[color:var(--foreground)]/90">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check size={13} className="mt-0.5 shrink-0 text-[#769d32]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-3 border-t hairline pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Monitor size={12} />
                    {app.runtime}
                  </span>
                  <span className="font-mono font-semibold text-[color:var(--foreground)]">
                    {formatSize(primarySize)}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.1em] text-[color:var(--background)] transition hover:opacity-90"
                  >
                    <Download size={14} />
                    {primaryLabel} ({app.tag})
                  </a>

                  {app.slug === "uretir-ceviri" && (
                    <a
                      href="/ceviri"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 border border-[#769d32]/40 bg-[#c8f560]/15 px-3 text-[11px] font-bold text-[color:var(--foreground)] transition hover:border-[#769d32]"
                    >
                      <ArrowUpRight size={13} />
                      Tarayıcıda Hemen Kullan (uretir.com/ceviri)
                    </a>
                  )}

                  {app.fullDownloadUrl && (
                    <a
                      href={app.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 border hairline bg-[color:var(--background)] px-3 text-[11px] font-semibold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                    >
                      <RefreshCw size={12} />
                      Yalnızca Güncelleme Paketi ({formatSize(app.sizeBytes)})
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-muted">
                  <button
                    type="button"
                    onClick={() => void copySha(primarySha)}
                    className="inline-flex items-center gap-1 font-mono transition hover:text-[color:var(--foreground)]"
                    title={`SHA-256: ${primarySha}`}
                  >
                    {copiedSha === primarySha ? (
                      <>
                        <Check size={12} className="text-[#769d32]" />
                        SHA-256 Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        SHA-256: {primarySha.slice(0, 10)}…
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpToBugReport(app)}
                    className="inline-flex items-center gap-1 font-semibold text-muted transition hover:text-[color:var(--foreground)]"
                  >
                    <Bug size={12} />
                    Hata Bildir
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t hairline pt-3 text-[10px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck size={12} className="text-[#769d32]" />
                    {app.license}
                  </span>
                  {needsDotNet10 && (
                    <a
                      href={manifest.runtimeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline hover:text-[color:var(--foreground)]"
                    >
                      .NET 10 Gerekli
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tek Tık Güncelleme & Telif / Lisans Şeffaflığı */}
      <section className="mt-16 grid gap-6 border-y hairline py-12 md:grid-cols-3">
        <div className="space-y-3">
          <p className="eyebrow">01 · Tek Tıkla Güncelleme</p>
          <h3 className="font-display text-2xl">Kurulumdan sonra otomatik güncel</h3>
          <p className="text-sm leading-6 text-muted">
            Her Üretir uygulamasının üst çubuğundaki veya sistem tepsisindeki <strong>Güncelle</strong> düğmesi doğrudan{" "}
            <code className="font-mono text-xs">/api/masaustu/manifest</code> adresini sorgular, yeni sürümü SHA-256
            imzasıyla doğrulayıp saniyeler içinde kendini yeniler.
          </p>
        </div>

        <div className="space-y-3">
          <p className="eyebrow">02 · Sıfır Telif Riski & Açık Lisans</p>
          <h3 className="font-display text-2xl">Tam lisans uyumu</h3>
          <p className="text-sm leading-6 text-muted">
            UretirPin, UretirLine, UretirRef, Uretir Teleprompter ve Uretir Çeviri %100 özgün MIT kodudur. Uretir Arşiv ve Uretir Studio yalnızca değiştirilmemiş{" "}
            <strong>LGPL</strong> / <strong>Apache 2.0</strong> açık kaynak motorlarını ve sıfırdan sentezlenmiş telifsiz
            ses efektlerini lisans bildirimleriyle birlikte paketler.
          </p>
        </div>

        <div className="space-y-3">
          <p className="eyebrow">03 · .NET 10 Çalışma Zamanı</p>
          <h3 className="font-display text-2xl">Hafif ve temiz kurulum</h3>
          <p className="text-sm leading-6 text-muted">
            İlk 4 uygulama Windows 10/11&apos;de hiçbir ek kurulum olmadan anında açılır. <strong>Uretir Oku</strong>,{" "}
            <strong>Uretir Studio</strong>, <strong>Uretir Teleprompter</strong> ve <strong>Uretir Çeviri</strong> için bilgisayarınızda yoksa tek seferlik{" "}
            <a
              href={manifest.runtimeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[color:var(--foreground)] underline"
            >
              .NET 10 Desktop Runtime <ArrowUpRight size={13} />
            </a>{" "}
            kurulması yeterlidir.
          </p>
        </div>
      </section>

      {showAiChannels && <UretirAiChannelsBridge />}

      {/* Hata & Öneri Bildirim Merkezi */}
      <section id="hata-bildir" className="mt-16 grid scroll-mt-24 gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="rule-label">Doğrudan Geri Bildirim</p>
          <h2 className="mt-5 font-display text-4xl leading-none md:text-5xl">
            Hata veya öneri<br />
            <span className="italic text-[#769d32]">bildirin.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted">
            UretirAI ürünlerinin içindeki <strong>Hata Bildir</strong> düğmesi doğrudan buraya bağlanır. Bir aksaklık
            yaşadıysanız veya yeni bir özellik fikriniz varsa aşağıdan iletebilirsiniz; bildirim anında takip numarasıyla
            kayıt altına alınır.
          </p>
          <div className="mt-8 space-y-2 border-t hairline pt-5 text-xs text-muted">
            <p>
              Canlı Manifest API:{" "}
              <a
                href="/api/masaustu/manifest"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[color:var(--foreground)] underline"
              >
                /api/masaustu/manifest
              </a>
            </p>
            <p>
              Doğrulama Özeti:{" "}
              <a
                href={manifest.apps[0]?.sumsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[color:var(--foreground)] underline"
              >
                SHA256SUMS.txt
              </a>
            </p>
          </div>
        </div>

        <form onSubmit={submitBugReport} className="border hairline bg-[color:var(--surface)] p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-semibold">
              Uygulama
              <select
                value={reportApp}
                onChange={(e) => {
                  setReportApp(e.target.value);
                  const found = manifest.apps.find((a) => a.slug === e.target.value);
                  if (found) setReportVersion(found.version);
                }}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
              >
                {manifest.apps.map((app) => (
                  <option key={app.slug} value={app.slug}>
                    {app.name} ({app.tag})
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-xs font-semibold">
              Bildirim Türü
              <select
                value={reportCategory}
                onChange={(e) => setReportCategory(e.target.value)}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
              >
                <option value="Hata / Çalışmıyor">Hata / Çalışmıyor</option>
                <option value="Çökme / Donma">Çökme / Donma</option>
                <option value="Güncelleme Sorunu">Güncelleme Sorunu</option>
                <option value="Tasarım / Arayüz">Tasarım / Arayüz</option>
                <option value="Özellik Önerisi">Özellik Önerisi</option>
              </select>
            </label>

            <label className="grid gap-1.5 text-xs font-semibold sm:col-span-2">
              Kısa Başlık
              <input
                required
                minLength={3}
                maxLength={200}
                value={reportSummary}
                onChange={(e) => setReportSummary(e.target.value)}
                placeholder="Örn. Çoklu monitörde pencere sabitleme çerçevesi kayıyor"
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold sm:col-span-2">
              Detaylı Açıklama
              <textarea
                rows={4}
                maxLength={6000}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Ne yaparken karşılaştınız? Adım adım yazarsanız çok daha hızlı çözebiliriz."
                className="border hairline bg-[color:var(--background)] p-3 text-sm font-normal"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold">
              Sürüm
              <input
                value={reportVersion}
                onChange={(e) => setReportVersion(e.target.value)}
                maxLength={32}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 font-mono text-sm font-normal"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold">
              E-posta (isteğe bağlı)
              <input
                type="email"
                value={reportEmail}
                onChange={(e) => setReportEmail(e.target.value)}
                placeholder="Geri dönüş isterseniz"
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
              />
            </label>

            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
          </div>

          {submitResult && (
            <div
              className={`mt-5 flex items-start gap-2.5 border p-4 text-sm ${
                submitResult.ok
                  ? "border-[#769d32]/40 bg-[#c8f560]/15 text-[color:var(--foreground)]"
                  : "border-red-400/50 bg-red-500/10 text-red-600 dark:text-red-300"
              }`}
            >
              {submitResult.ok ? (
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#769d32]" />
              ) : (
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
              )}
              <div>
                <p className="font-semibold">{submitResult.message}</p>
                {submitResult.ticketId && (
                  <p className="mt-1 font-mono text-xs text-muted">Takip No: #{submitResult.ticketId}</p>
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[color:var(--foreground)] px-5 text-xs font-bold uppercase tracking-[.12em] text-[color:var(--background)] transition hover:opacity-90 disabled:opacity-50"
          >
            <Bug size={14} />
            {submitting ? "Gönderiliyor…" : "Bildirimi Üretir Ekibine Gönder"}
          </button>
        </form>
      </section>
    </div>
  );
}
