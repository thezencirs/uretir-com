"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Developments } from "@/components/developments";
import { siteNavigation } from "@/lib/site-navigation";
import { todayInTurkey, type NewsItem, type SiteContent } from "@/lib/site-content-model";
import { HaberEditor } from "./haber-editor";
import { MarketplaceReview } from "./marketplace-review";
import { MemberReview } from "./member-review";

type EditorData = { content: SiteContent; revision: number; canRestore: boolean };
export type EditorSection = "headings" | "home" | "news" | "preview";

const sessionUrl = "/api/puan-ai/admin/session";

async function call<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "İşlem tamamlanamadı.");
  return data;
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  maxLength = 500,
  required = true,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  maxLength?: number;
  required?: boolean;
}) {
  return (
    <label className="editor-field">
      <span>{label}</span>
      {multiline ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} maxLength={maxLength} required={required} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} maxLength={maxLength} required={required} />
      )}
    </label>
  );
}

export function SiteEditor({
  embedded = false,
  initialSection = "headings",
}: {
  embedded?: boolean;
  initialSection?: EditorSection;
} = {}) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(embedded);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [password, setPassword] = useState("");
  const [data, setData] = useState<EditorData | null>(null);
  const [section, setSection] = useState<EditorSection>(initialSection);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  async function load() {
    const next = await call<EditorData>("/api/site-editor");
    setData(next);
    setDirty(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        if (embedded) {
          const next = await call<EditorData>("/api/site-editor");
          if (active) {
            setAuthenticated(true);
            setData(next);
          }
          return;
        }
        const session = await call<{ configured: boolean; authenticated: boolean }>(sessionUrl);
        if (!active) return;
        setConfigured(session.configured);
        setAuthenticated(session.authenticated);
        if (session.authenticated) {
          const next = await call<EditorData>("/api/site-editor");
          if (active) setData(next);
        }
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [embedded]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(content: SiteContent) {
    if (!data) return;
    setData({ ...data, content });
    setDirty(true);
    setMessage("");
  }

  async function login(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await call(sessionUrl, { method: "POST", body: JSON.stringify({ password }) });
      setPassword("");
      setAuthenticated(true);
      await load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    if (dirty && !window.confirm("Kaydedilmemiş değişiklikler var. Çıkılsın mı?")) return;
    setBusy(true);
    setError("");
    try {
      await call(sessionUrl, { method: "DELETE" });
      setAuthenticated(false);
      setData(null);
      setDirty(false);
      setMessage("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function save(action: "draft" | "publish" | "restore") {
    if (!data) return;
    if (action === "restore" && !window.confirm("Önceki yayına dönülsün mü? Mevcut taslak da bu sürümle değiştirilecek.")) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const next = await call<EditorData>("/api/site-editor", {
        method: "PUT",
        body: JSON.stringify({ content: data.content, revision: data.revision, action }),
      });
      setData(next);
      setDirty(false);
      setMessage(
        action === "draft"
          ? "Taslak kaydedildi. Ziyaretçilere gösterilmez."
          : action === "restore"
            ? "Önceki yayın geri yüklendi."
            : "Değişiklikler canlı siteye yayımlandı.",
      );
      if (action !== "draft") router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const wrapClass = embedded ? "editor-wrap !my-0 !max-w-none !px-0" : "editor-wrap";

  if (loading) {
    return (
      <div className={wrapClass} role="status">
        Editör yükleniyor…
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className={wrapClass}>
        <div className="editor-login">
          <p className="editor-kicker">ÜRETİR / YÖNETİM</p>
          <h1>Editör girişi</h1>
          <p>Menü isimlerini, ana sayfa başlıklarını ve haberleri buradan yönetin.</p>
          {!configured ? (
            <p role="alert">Yönetici girişi henüz kurulmamış. Sunucuda yönetici parolası ve oturum anahtarı tanımlanmalı.</p>
          ) : (
            <form onSubmit={login}>
              <label className="editor-field">
                <span>Yönetici parolası</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  maxLength={256}
                />
              </label>
              <button className="editor-primary" disabled={busy}>
                {busy ? "Giriş yapılıyor…" : "Giriş yap"}
              </button>
              <p className="editor-help">
                Tam yönetim merkezine geçmek için <Link href="/yonetim" className="underline">/yonetim</Link> adresini açabilirsiniz.
              </p>
            </form>
          )}
          {error && (
            <p role="alert" className="editor-error">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={wrapClass}>
      {!embedded && (
        <div className="editor-top">
          <div>
            <p className="editor-kicker">ÜRETİR / YÖNETİM</p>
            <h1>
              Site editörü<span>.</span>
            </h1>
            <p>İsmi değiştirin. Önizleyin. Yayımlayın.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/yonetim" className="border border-current px-4 py-2.5 text-sm font-bold">
              ← Tüm Yönetim Paneli
            </Link>
            <button disabled={busy} onClick={logout}>
              Çıkış yap
            </button>
          </div>
        </div>
      )}

      <div className="editor-toolbar">
        <div className="editor-sections" aria-label="Editör bölümleri">
          {(
            [
              ["headings", "Menü & Kategoriler"],
              ["home", "Ana Sayfa Metinleri"],
              ["news", "Haberler & Yazılar"],
              ["preview", "Canlı Önizleme"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" onClick={() => setSection(id)} aria-pressed={section === id}>
              {label}
            </button>
          ))}
        </div>
        <span>{dirty ? "● Kaydedilmemiş değişiklikler var" : "✓ Kayıtlı taslak"}</span>
      </div>

      {error && (
        <p role="alert" className="editor-error">
          {error}{" "}
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              if (dirty && !window.confirm("Değişiklikleriniz bırakılıp kayıtlı taslak yüklensin mi?")) return;
              try {
                await load();
                setError("");
              } catch (err) {
                setError((err as Error).message);
              }
            }}
          >
            Kayıtlı taslağı yeniden yükle
          </button>
        </p>
      )}
      {message && (
        <p role="status" className="editor-success">
          {message}
        </p>
      )}

      {!embedded && (
        <>
          <details className="editor-news">
            <summary>Üretir ID · Girişim, yazı ve yorum incelemesi</summary>
            <MemberReview />
          </details>
          <details className="editor-news">
            <summary>HaberAI · Harita haberlerini düzenle</summary>
            <HaberEditor />
          </details>
          <details className="editor-news">
            <summary>EvAI + ArabaAI · İlan inceleme</summary>
            <MarketplaceReview />
          </details>
        </>
      )}

      {data && (
        <>
          <fieldset disabled={busy} className="editor-content">
            {section === "headings" && (
              <>
                <h2>Ana Menü İsimleri</h2>
                <p>Sitenin temel bağlantı başlıklarını ve haber kategori sekmelerini aşağıdan güncelleyebilirsiniz.</p>
                <div className="editor-grid">
                  {data.content.nav.map((navItem, idx) => (
                    <Field
                      key={navItem.href}
                      label={`Menü (${navItem.href})`}
                      maxLength={50}
                      value={navItem.label}
                      onChange={(value) =>
                        change({
                          ...data.content,
                          nav: data.content.nav.map((n, i) => (i === idx ? { ...n, label: value } : n)),
                        })
                      }
                    />
                  ))}
                </div>
                <h2>Gelişmeler Sayfası & Kategori Sekmeleri</h2>
                <Field
                  label="Gelişmeler Sayfası Ana Başlığı"
                  value={data.content.developmentsTitle}
                  maxLength={100}
                  onChange={(value) => change({ ...data.content, developmentsTitle: value })}
                />
                <div className="editor-grid">
                  {data.content.categories.map((item, index) => (
                    <Field
                      key={item.id}
                      label={`Kategori (${item.id})`}
                      maxLength={50}
                      value={item.label}
                      onChange={(value) =>
                        change({
                          ...data.content,
                          categories: data.content.categories.map((c, i) => (i === index ? { ...c, label: value } : c)),
                        })
                      }
                    />
                  ))}
                </div>
              </>
            )}

            {section === "home" && (
              <>
                <h2>Ana sayfa vitrin metinleri</h2>
                <p>Yayımladığınızda uretir.com ana sayfa karşılama başlığı ve açıklaması anında güncellenir.</p>
                {(
                  [
                    ["eyebrow", "Üst rozet / açıklama", 100],
                    ["title", "Ana başlık (H1)", 120],
                    ["description", "Giriş açıklaması", 500],
                    ["ecosystemTitle", "Ekosistem başlığı", 100],
                    ["manifesto", "Manifesto cümlesi", 240],
                  ] as const
                ).map(([key, label, limit]) => (
                  <Field
                    key={key}
                    label={label}
                    value={data.content.home[key]}
                    multiline={key === "title" || key === "description"}
                    maxLength={limit}
                    onChange={(value) => change({ ...data.content, home: { ...data.content.home, [key]: value } })}
                  />
                ))}
              </>
            )}

            {section === "news" && (
              <>
                <div className="editor-top">
                  <div>
                    <h2>
                      Haberler & Yazılar <span>({data.content.news.length})</span>
                    </h2>
                    <p>Yeni içerik ekleyin, kaynağını ve tarihini girin, yayında görünecek yazıları işaretleyin.</p>
                  </div>
                  <button
                    type="button"
                    className="editor-primary"
                    onClick={() => {
                      const item: NewsItem = {
                        id: `haber-${Date.now()}`,
                        title: "Yeni haber başlığı",
                        category: "haberler",
                        summary: "Kısa haber özeti buraya girilir.",
                        body: "Detaylı haber veya duyuru metnini buraya yazın.",
                        sourceName: "Üretir",
                        sourceUrl: "https://www.uretir.com",
                        publishedAt: todayInTurkey(),
                        checkedAt: todayInTurkey(),
                        eventStart: null,
                        eventEnd: null,
                        deadline: null,
                        location: "Türkiye",
                        visible: true,
                      };
                      change({ ...data.content, news: [item, ...data.content.news] });
                    }}
                  >
                    + Yeni Haber / Yazı Ekle
                  </button>
                </div>
                {data.content.news.map((item, index) => {
                  const update = (patch: Partial<NewsItem>) =>
                    change({ ...data.content, news: data.content.news.map((n, i) => (i === index ? { ...n, ...patch } : n)) });
                  return (
                    <details className="editor-news" key={item.id} open={index === 0 && item.title === "Yeni haber başlığı"}>
                      <summary>
                        {item.title}
                        <span>{item.visible ? "🟢 Yayına dahil" : "⚪ Gizli"}</span>
                      </summary>
                      <div className="editor-news-fields">
                        <Field label="Haber başlığı" value={item.title} maxLength={180} onChange={(title) => update({ title })} />
                        <label className="editor-field">
                          <span>Kategori</span>
                          <select value={item.category} onChange={(e) => update({ category: e.target.value as NewsItem["category"] })}>
                            {data.content.categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.label}
                              </option>
                            ))}
                          </select>
                        </label>
                        <Field label="Kısa özet" value={item.summary} multiline maxLength={700} onChange={(summary) => update({ summary })} />
                        <Field label="Haber metni" value={item.body} multiline maxLength={6000} onChange={(body) => update({ body })} />
                        <div className="editor-grid">
                          <Field label="Kaynak adı" value={item.sourceName} maxLength={100} onChange={(sourceName) => update({ sourceName })} />
                          <Field
                            label="Kaynak bağlantısı (https://)"
                            value={item.sourceUrl}
                            type="url"
                            maxLength={2000}
                            onChange={(sourceUrl) => update({ sourceUrl })}
                          />
                          <Field
                            label="Konum"
                            value={item.location}
                            maxLength={150}
                            required={false}
                            onChange={(location) => update({ location })}
                          />
                          {(
                            [
                              ["publishedAt", "Kaynak yayın tarihi (isteğe bağlı)"],
                              ["checkedAt", "Kaynağı kontrol ettiğiniz tarih"],
                              ["eventStart", "Etkinlik başlangıcı (isteğe bağlı)"],
                              ["eventEnd", "Etkinlik bitişi (isteğe bağlı)"],
                              ["deadline", "Son başvuru günü (isteğe bağlı)"],
                            ] as const
                          ).map(([key, label]) => (
                            <Field
                              key={key}
                              label={label}
                              type="date"
                              value={item[key] ?? ""}
                              required={key === "checkedAt"}
                              onChange={(value) => update({ [key]: value || (key === "checkedAt" ? "" : null) })}
                            />
                          ))}
                        </div>
                        <label className="editor-check">
                          <input type="checkbox" checked={item.visible} onChange={(e) => update({ visible: e.target.checked })} /> Yayımlanan haberler
                          arasında göster
                        </label>
                        <button
                          type="button"
                          className="editor-danger"
                          onClick={() => {
                            if (window.confirm("Bu haber taslaktan kaldırılsın mı? Yayından kalkması için değişiklikleri yayımlayın.")) {
                              change({ ...data.content, news: data.content.news.filter((n) => n.id !== item.id) });
                            }
                          }}
                        >
                          Haberi kaldır
                        </button>
                      </div>
                    </details>
                  );
                })}
              </>
            )}

            {section === "preview" && (
              <>
                <h2>Taslak önizleme</h2>
                <p>Bu önizleme yalnızca size görünür. &ldquo;Değişiklikleri yayımla&rdquo; düğmesiyle tüm ziyaretçilere açılır.</p>
                <div className="editor-nav-preview">
                  {siteNavigation.map((item) => (
                    <span key={item.href}>{item.label}</span>
                  ))}
                </div>
                <div className="editor-home-preview">
                  <p>{data.content.home.eyebrow}</p>
                  <h2>{data.content.home.title}</h2>
                  <p>{data.content.home.description}</p>
                  <h3>{data.content.home.ecosystemTitle}</h3>
                  <p>{data.content.home.manifesto}</p>
                </div>
                <Developments content={data.content} preview />
              </>
            )}
          </fieldset>

          <div className="editor-actions">
            <button type="button" disabled={busy} onClick={() => void save("draft")}>
              Taslağı kaydet
            </button>
            <button type="button" className="editor-primary" disabled={busy} onClick={() => void save("publish")}>
              {busy ? "İşleniyor…" : "Değişiklikleri yayımla"}
            </button>
            <button type="button" disabled={busy || !data.canRestore} onClick={() => void save("restore")}>
              Önceki yayına dön
            </button>
            <a href="/gelismeler" target="_blank" rel="noopener noreferrer">
              Gelişmeler sayfasını aç ↗
            </a>
            <a href="/" target="_blank" rel="noopener noreferrer">
              Ana sayfayı aç ↗
            </a>
          </div>
        </>
      )}
    </div>
  );
}
