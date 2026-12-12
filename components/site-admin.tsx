"use client";

import Link from "next/link";
import { FormEvent, type ReactNode, useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileEdit,
  Globe,
  LayoutDashboard,
  LogOut,
  MapPin,
  Monitor,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Tablet,
  TrendingUp,
  X,
} from "lucide-react";
import type { TrafficSummary } from "@/lib/traffic-store";
import { HaberEditor } from "./haber-editor";
import { MarketplaceReview } from "./marketplace-review";
import { MemberReview } from "./member-review";
import { SiteEditor, type EditorSection } from "./site-editor";

type AdminTab = "traffic" | "editor" | "haber-ai" | "apps" | "moderation" | "puan-ai" | "seo-revenue";

type ProductRecord = {
  id: string;
  name: string;
  slug: string;
  makerName: string;
  city: string;
  category: string;
  platform: "WEB" | "MOBILE";
  task: string;
  description: string;
  url: string;
  makerUrl: string;
  locationSourceUrl: string;
  color: string;
  status: "DRAFT" | "PUBLISHED";
};

const blank: Omit<ProductRecord, "id"> = {
  name: "",
  slug: "",
  makerName: "",
  city: "İstanbul",
  category: "Mobil uygulama",
  platform: "MOBILE",
  task: "",
  description: "",
  url: "https://",
  makerUrl: "https://",
  locationSourceUrl: "https://",
  color: "#769d32",
  status: "DRAFT",
};

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function deviceLabel(device: string) {
  if (device === "mobile") return "Mobil";
  if (device === "tablet") return "Tablet";
  return "Masaüstü";
}

function DeviceIcon({ device }: { device: string }) {
  if (device === "mobile") return <Smartphone size={14} />;
  if (device === "tablet") return <Tablet size={14} />;
  return <Monitor size={14} />;
}

export function SiteAdmin() {
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<AdminTab>("traffic");
  const [editorSection, setEditorSection] = useState<EditorSection>("news");

  const [traffic, setTraffic] = useState<TrafficSummary | null>(null);
  const [trafficBusy, setTrafficBusy] = useState(false);

  const [records, setRecords] = useState<ProductRecord[]>([]);
  const [form, setForm] = useState({ ...blank });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadProducts = useCallback(async () => {
    const response = await fetch("/api/yonetim/urunler", { cache: "no-store" });
    const body = (await response.json()) as { data?: ProductRecord[]; error?: string };
    if (!response.ok) throw new Error(body.error ?? "Kayıtlar yüklenemedi.");
    setRecords(body.data ?? []);
  }, []);

  const loadTraffic = useCallback(async () => {
    setTrafficBusy(true);
    try {
      const response = await fetch("/api/traffic", { cache: "no-store" });
      if (!response.ok) return;
      const body = (await response.json()) as TrafficSummary;
      setTraffic(body);
    } finally {
      setTrafficBusy(false);
    }
  }, []);

  useEffect(() => {
    void fetch("/api/yonetim/oturum", { cache: "no-store" })
      .then((response) => response.json())
      .then(async (body: { configured?: boolean; authenticated?: boolean }) => {
        setConfigured(Boolean(body.configured));
        setAuthenticated(Boolean(body.authenticated));
        if (body.authenticated) {
          await Promise.all([
            loadTraffic(),
            loadProducts().catch((reason) => setError(reason instanceof Error ? reason.message : "Kayıtlar yüklenemedi.")),
          ]);
        }
      })
      .catch(() => {
        setConfigured(false);
        setAuthenticated(false);
      });
  }, [loadProducts, loadTraffic]);

  function change<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function login(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/yonetim/oturum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(body.error ?? "Giriş yapılamadı.");
      setAuthenticated(true);
      setPassword("");
      await Promise.all([loadTraffic(), loadProducts()]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Giriş yapılamadı.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/yonetim/oturum", { method: "DELETE" });
    setAuthenticated(false);
    setRecords([]);
    setTraffic(null);
  }

  function edit(record: ProductRecord) {
    const { id, ...values } = record;
    setEditingId(id);
    setForm(values);
    setSlugTouched(true);
    setError("");
    setNotice("");
  }

  function reset() {
    setEditingId(null);
    setForm({ ...blank });
    setSlugTouched(false);
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/yonetim/urunler${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(body.error ?? "Kayıt kaydedilemedi.");
      setNotice(form.status === "PUBLISHED" ? "Uygulama yayımlandı." : "Uygulama taslak olarak saklandı.");
      reset();
      await loadProducts();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Kayıt kaydedilemedi.");
    } finally {
      setBusy(false);
    }
  }

  async function moveToDraft(record: ProductRecord) {
    if (!window.confirm(`“${record.name}” yayından kaldırılıp taslağa alınsın mı?`)) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/yonetim/urunler/${record.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Kayıt taslağa alınamadı.");
      await loadProducts();
      setNotice("Kayıt taslağa alındı.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "İşlem tamamlanamadı.");
    } finally {
      setBusy(false);
    }
  }

  function openEditorSection(nextSection: EditorSection) {
    setEditorSection(nextSection);
    setTab("editor");
  }

  if (authenticated === null) {
    return (
      <div className="section-wrap py-24">
        <h1>Yönetim paneli hazırlanıyor…</h1>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="section-wrap py-16 md:py-24">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted">
          <ArrowLeft size={14} /> Siteye dön
        </Link>
        <div className="mt-10 max-w-lg border hairline bg-[color:var(--surface)] p-7 md:p-10">
          <LayoutDashboard size={26} />
          <p className="mt-6 eyebrow">Üretir Yönetim Merkezi</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">
            Sitenizi tek ekrandan
            <br />
            <em>yönetin.</em>
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted">
            Canlı ziyaretçi trafiğini izleyin, ana sayfa ve menü metinlerini düzenleyin, haber yayımlayın, 81 il gündem haritasını ve ürün vitrinini kod yazmadan yönetin.
          </p>
          {configured ? (
            <form onSubmit={login} className="mt-8 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold">
                Yönetici parolası
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  className="min-h-12 border hairline bg-[color:var(--background)] px-4 font-normal"
                />
              </label>
              <button disabled={busy} className="min-h-12 bg-[color:var(--foreground)] px-5 text-sm font-bold text-[color:var(--background)]">
                {busy ? "Doğrulanıyor…" : "Yönetim Paneline Giriş Yap"}
              </button>
            </form>
          ) : (
            <div className="mt-8 flex gap-3 border hairline p-4 text-sm">
              <ShieldAlert size={18} className="shrink-0" />
              <p>Yönetim erişimi henüz etkinleştirilmemiş. Sunucu ortam değişkenlerinde parola tanımlanmalıdır.</p>
            </div>
          )}
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </div>
      </div>
    );
  }

  const maxDailyViews = Math.max(1, ...(traffic?.dailySeries.map((d) => d.views) ?? [1]));

  const menuItems: Array<{ id: AdminTab; label: string; sub: string; icon: ReactNode }> = [
    { id: "traffic", label: "Genel Bakış & Trafik", sub: "Canlı ziyaretçi sayacı", icon: <BarChart3 size={17} /> },
    { id: "editor", label: "Sayfalar & Haberler", sub: "Menü, ana sayfa, yazılar", icon: <FileEdit size={17} /> },
    { id: "haber-ai", label: "HaberAI 81 İl Harita", sub: "Bülten & şehir haberleri", icon: <MapPin size={17} /> },
    { id: "apps", label: "Uygulama Vitrini", sub: `${records.length} kayıtlı ürün`, icon: <Globe size={17} /> },
    { id: "moderation", label: "İlan & Üye Onayları", sub: "EvAI, ArabaAI, Üretir ID", icon: <ShieldCheck size={17} /> },
    { id: "puan-ai", label: "PuanAI & Modüller", sub: "Kampanya ve otomasyon", icon: <CreditCard size={17} /> },
    { id: "seo-revenue", label: "SEO & Gelir Merkezi", sub: "İndeks, AdSense & sponsor", icon: <TrendingUp size={17} /> },
  ];

  return (
    <div className="section-wrap py-8 md:py-12">
      {/* Üst WordPress tarzı yönetim çubuğu */}
      <header className="flex flex-wrap items-center justify-between gap-4 border hairline bg-[color:var(--surface)] px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center bg-[color:var(--foreground)] text-sm font-black text-[color:var(--background)]">
            Ü
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold tracking-tight">Üretir Yönetim Paneli</h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                ● Canlı
              </span>
            </div>
            <p className="text-xs text-muted">Sıfır maliyetli dahili CMS · PostgreSQL &amp; Vercel</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openEditorSection("news")}
            className="inline-flex min-h-10 items-center gap-1.5 bg-[#c8f560] px-3.5 text-xs font-extrabold text-black"
          >
            <Plus size={14} /> Yeni Yazı / Haber
          </button>
          <Link href="/" target="_blank" className="inline-flex min-h-10 items-center gap-1.5 border hairline px-3.5 text-xs font-bold">
            Siteyi Gör <ExternalLink size={13} />
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex min-h-10 items-center gap-1.5 border hairline px-3.5 text-xs font-bold"
          >
            <LogOut size={13} /> Çıkış
          </button>
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[250px_1fr]">
        {/* Sol WordPress tarzı menü */}
        <aside className="border hairline bg-[color:var(--surface)] p-3 lg:self-start">
          <nav aria-label="Yönetim bölümleri" className="grid gap-1">
            {menuItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex w-full items-center gap-3 px-3.5 py-3 text-left transition ${
                    active
                      ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                      : "hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-extrabold">{item.label}</span>
                    <span className={`block truncate text-[11px] ${active ? "opacity-80" : "text-muted"}`}>{item.sub}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 border-t hairline pt-3 text-xs">
            <p className="px-3 font-bold uppercase tracking-wider text-muted">Hızlı Geçiş</p>
            <div className="mt-2 grid gap-1">
              <Link href="/puan-ai/admin" className="flex items-center justify-between px-3 py-2 hover:underline">
                <span>PuanAI Kampanyalar</span>
                <ArrowUpRight size={13} />
              </Link>
              <Link href="/gelismeler" target="_blank" className="flex items-center justify-between px-3 py-2 hover:underline">
                <span>Gelişmeler Akışı</span>
                <ArrowUpRight size={13} />
              </Link>
              <Link href="/haber-ai" target="_blank" className="flex items-center justify-between px-3 py-2 hover:underline">
                <span>81 İl Haber Haritası</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </aside>

        {/* Sağ çalışma alanı */}
        <div className="min-w-0">
          {tab === "traffic" && (
            <div className="grid gap-6">
              {/* Hızlı aksiyon kutuları */}
              <section className="border hairline bg-[color:var(--surface)] p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow">Hızlı İçerik Yönetimi</p>
                    <h2 className="mt-1 font-display text-2xl">Bugün sitede ne yapmak istersiniz?</h2>
                  </div>
                  <button
                    type="button"
                    disabled={trafficBusy}
                    onClick={() => void loadTraffic()}
                    className="inline-flex min-h-10 items-center gap-2 border hairline px-3.5 text-xs font-bold"
                  >
                    <RefreshCw size={13} className={trafficBusy ? "animate-spin" : ""} /> Trafiği Yenile
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => openEditorSection("news")}
                    className="border hairline bg-[color:var(--background)] p-4 text-left transition hover:border-current"
                  >
                    <p className="text-xs font-extrabold">📝 Haber / Yazı Ekle</p>
                    <p className="mt-1 text-xs text-muted">5 kategoride yeni içerik oluştur ve yayımla</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditorSection("home")}
                    className="border hairline bg-[color:var(--background)] p-4 text-left transition hover:border-current"
                  >
                    <p className="text-xs font-extrabold">🏠 Ana Sayfa Başlığı</p>
                    <p className="mt-1 text-xs text-muted">Karşılama başlığını ve açıklamayı değiştir</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("haber-ai")}
                    className="border hairline bg-[color:var(--background)] p-4 text-left transition hover:border-current"
                  >
                    <p className="text-xs font-extrabold">🗺️ 81 İl Harita &amp; WhatsApp</p>
                    <p className="mt-1 text-xs text-muted">Canlı haber taraması ve bülten kopyalama</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("apps")}
                    className="border hairline bg-[color:var(--background)] p-4 text-left transition hover:border-current"
                  >
                    <p className="text-xs font-extrabold">🚀 Uygulama Vitrinine Ekle</p>
                    <p className="mt-1 text-xs text-muted">Yeni web veya mobil ürün kaydı gir</p>
                  </button>
                </div>
              </section>

              {/* 4 Canlı Trafik KPI Kartı */}
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    title: "Bugün (TSİ)",
                    views: traffic?.totals.todayViews ?? 0,
                    visitors: traffic?.totals.todayVisitors ?? 0,
                  },
                  {
                    title: "Son 24 Saat",
                    views: traffic?.totals.last24hViews ?? 0,
                    visitors: traffic?.totals.last24hVisitors ?? 0,
                  },
                  {
                    title: "Son 7 Gün",
                    views: traffic?.totals.last7dViews ?? 0,
                    visitors: traffic?.totals.last7dVisitors ?? 0,
                  },
                  {
                    title: "Son 30 Gün",
                    views: traffic?.totals.last30dViews ?? 0,
                    visitors: traffic?.totals.last30dVisitors ?? 0,
                  },
                ].map((card) => (
                  <div key={card.title} className="border hairline bg-[color:var(--surface)] p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">{card.title}</p>
                    <p className="mt-2 font-display text-4xl font-bold">{card.views.toLocaleString("tr-TR")}</p>
                    <p className="mt-1 text-xs text-muted">
                      görüntüleme · <strong>{card.visitors.toLocaleString("tr-TR")}</strong> tekil ziyaretçi
                    </p>
                  </div>
                ))}
              </section>

              {/* Son 7 Günlük Grafik */}
              <section className="border hairline bg-[color:var(--surface)] p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">Son 7 Günlük Ziyaretçi Akışı</h3>
                  <span className="text-xs text-muted">Gizlilik uyumlu · çerezsiz gerçek sayfa görüntüleme</span>
                </div>
                {traffic && traffic.dailySeries.length > 0 ? (
                  <div className="mt-5 grid grid-cols-7 gap-2 md:gap-4">
                    {traffic.dailySeries.map((item) => {
                      const heightPct = Math.max(8, Math.round((item.views / maxDailyViews) * 100));
                      return (
                        <div key={item.day} className="flex flex-col items-center gap-2">
                          <span className="text-xs font-bold">{item.views}</span>
                          <div className="flex h-28 w-full items-end bg-black/5 p-1 dark:bg-white/5">
                            <div
                              style={{ height: `${heightPct}%` }}
                              className="w-full bg-[color:var(--foreground)] transition-all"
                              title={`${item.day}: ${item.views} görüntüleme / ${item.visitors} tekil`}
                            />
                          </div>
                          <span className="text-[11px] text-muted">{item.day.slice(5)}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-muted">
                    Canlı sayaç devreye alındı. İlk ziyaretçiler geldikçe günlük grafik burada otomatik dolacak.
                  </p>
                )}
              </section>

              {/* En Çok Okunan Sayfalar & Kaynaklar */}
              <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
                <section className="border hairline bg-[color:var(--surface)] p-5 md:p-6">
                  <h3 className="font-display text-xl font-bold">En Çok Ziyaret Edilen Sayfalar (7 Gün)</h3>
                  <div className="mt-4 divide-y divide-[color:var(--line)]">
                    {(traffic?.topPages ?? []).map((page) => (
                      <div key={page.path} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                        <Link href={page.path} target="_blank" className="truncate font-semibold hover:underline">
                          {page.path}
                        </Link>
                        <span className="shrink-0 text-xs text-muted">
                          <strong>{page.views}</strong> görüntüleme · {page.visitors} tekil
                        </span>
                      </div>
                    ))}
                    {(!traffic || traffic.topPages.length === 0) && (
                      <p className="py-4 text-sm text-muted">Henüz kayıtlı sayfa ziyareti bulunmuyor.</p>
                    )}
                  </div>
                </section>

                <div className="grid gap-6">
                  <section className="border hairline bg-[color:var(--surface)] p-5">
                    <h3 className="font-display text-lg font-bold">Trafik Kaynakları</h3>
                    <div className="mt-3 divide-y divide-[color:var(--line)]">
                      {(traffic?.topReferrers ?? []).map((ref) => (
                        <div key={ref.referrer} className="flex items-center justify-between py-2 text-xs">
                          <span className="truncate font-semibold">{ref.referrer}</span>
                          <span className="font-bold">{ref.views}</span>
                        </div>
                      ))}
                      {(!traffic || traffic.topReferrers.length === 0) && (
                        <p className="py-2 text-xs text-muted">Veri toplanıyor…</p>
                      )}
                    </div>
                  </section>

                  <section className="border hairline bg-[color:var(--surface)] p-5">
                    <h3 className="font-display text-lg font-bold">Cihaz Dağılımı</h3>
                    <div className="mt-3 grid gap-2">
                      {(traffic?.devices ?? []).map((dev) => (
                        <div key={dev.device} className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-2 font-semibold">
                            <DeviceIcon device={dev.device} /> {deviceLabel(dev.device)}
                          </span>
                          <span className="font-bold">{dev.views}</span>
                        </div>
                      ))}
                      {(!traffic || traffic.devices.length === 0) && (
                        <p className="text-xs text-muted">Veri toplanıyor…</p>
                      )}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {tab === "editor" && (
            <section className="border hairline bg-[color:var(--surface)] p-5 md:p-7">
              <SiteEditor embedded initialSection={editorSection} />
            </section>
          )}

          {tab === "haber-ai" && (
            <section className="border hairline bg-[color:var(--surface)] p-5 md:p-7">
              <HaberEditor />
            </section>
          )}

          {tab === "apps" && (
            <div>
              {(error || notice) && (
                <div className={`mb-6 flex items-center gap-2 border p-4 text-sm ${error ? "border-red-300 text-red-700" : "hairline"}`}>
                  {error ? <ShieldAlert size={16} /> : <CheckCircle2 size={16} />}
                  {error || notice}
                </div>
              )}
              <div className="grid gap-6 xl:grid-cols-[.85fr_1.15fr]">
                <section className="border hairline bg-[color:var(--surface)]">
                  <div className="flex items-center justify-between border-b hairline p-5">
                    <div>
                      <h2 className="font-display text-2xl">Kayıtlı Uygulamalar</h2>
                      <p className="text-xs text-muted">
                        {records.length} kayıt · {records.filter((record) => record.status === "PUBLISHED").length} yayında
                      </p>
                    </div>
                    <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-xs font-bold">
                      <Plus size={14} /> Yeni kayıt
                    </button>
                  </div>
                  <div className="divide-y divide-[color:var(--line)]">
                    {records.map((record) => (
                      <article key={record.id} className="grid grid-cols-[1fr_auto] gap-4 p-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold">{record.name}</h3>
                            <span className="rounded-full border hairline px-2 py-0.5 text-[10px] font-bold uppercase">
                              {record.status === "PUBLISHED" ? "Yayında" : "Taslak"}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-muted">
                            {record.makerName} · {record.city} · {record.platform === "WEB" ? "Web" : "Telefon"}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => edit(record)} aria-label={`${record.name} kaydını düzenle`}>
                            <Pencil size={15} />
                          </button>
                          {record.status === "PUBLISHED" && (
                            <button type="button" onClick={() => void moveToDraft(record)} aria-label={`${record.name} kaydını taslağa al`}>
                              <X size={15} />
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                    {records.length === 0 && (
                      <p className="p-6 text-sm text-muted">Henüz yönetilen uygulama kaydı yok. İlk kaydı sağdaki formdan ekleyin.</p>
                    )}
                  </div>
                </section>

                <form onSubmit={save} className="border hairline bg-[color:var(--surface)] p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="eyebrow">{editingId ? "Kaydı düzenle" : "Yeni kayıt"}</p>
                      <h2 className="mt-2 font-display text-2xl">Uygulama bilgileri</h2>
                    </div>
                    {editingId && (
                      <button type="button" onClick={reset} aria-label="Düzenlemeyi kapat">
                        <X size={17} />
                      </button>
                    )}
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-sm">
                      Uygulama adı
                      <input
                        required
                        value={form.name}
                        onChange={(event) => {
                          change("name", event.target.value);
                          if (!slugTouched) change("slug", slugify(event.target.value));
                        }}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Adres adı
                      <input
                        required
                        pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                        value={form.slug}
                        onChange={(event) => {
                          setSlugTouched(true);
                          change("slug", event.target.value);
                        }}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Üretici / ekip
                      <input
                        required
                        value={form.makerName}
                        onChange={(event) => change("makerName", event.target.value)}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Şehir
                      <select
                        value={form.city}
                        onChange={(event) => change("city", event.target.value)}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      >
                        {["İstanbul", "Ankara", "İzmir", "Bursa", "Eskişehir"].map((city) => (
                          <option key={city}>{city}</option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Yayın türü
                      <select
                        value={form.platform}
                        onChange={(event) => change("platform", event.target.value as "WEB" | "MOBILE")}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      >
                        <option value="WEB">Web uygulaması</option>
                        <option value="MOBILE">Telefon uygulaması</option>
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Kategori
                      <select
                        value={form.category}
                        onChange={(event) => change("category", event.target.value)}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      >
                        {["Yapay zekâ", "Oyun", "Mobil uygulama", "İş araçları"].map((category) => (
                          <option key={category}>{category}</option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-sm sm:col-span-2">
                      Çözdüğü ihtiyaç
                      <input
                        required
                        value={form.task}
                        onChange={(event) => change("task", event.target.value)}
                        placeholder="Örn. Tasarım, öğrenme, işimi büyüt"
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm sm:col-span-2">
                      Kısa açıklama
                      <textarea
                        required
                        minLength={10}
                        maxLength={1200}
                        rows={4}
                        value={form.description}
                        onChange={(event) => change("description", event.target.value)}
                        className="border hairline bg-[color:var(--background)] p-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm sm:col-span-2">
                      Ürün bağlantısı
                      <input
                        required
                        type="url"
                        value={form.url}
                        onChange={(event) => change("url", event.target.value)}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Üretici kaynağı
                      <input
                        required
                        type="url"
                        value={form.makerUrl}
                        onChange={(event) => change("makerUrl", event.target.value)}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Konum kaynağı
                      <input
                        required
                        type="url"
                        value={form.locationSourceUrl}
                        onChange={(event) => change("locationSourceUrl", event.target.value)}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Kart rengi
                      <input
                        required
                        type="color"
                        value={form.color}
                        onChange={(event) => change("color", event.target.value)}
                        className="h-11 w-full border hairline bg-[color:var(--background)] p-1"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm">
                      Yayın durumu
                      <select
                        value={form.status}
                        onChange={(event) => change("status", event.target.value as "DRAFT" | "PUBLISHED")}
                        className="min-h-11 border hairline bg-[color:var(--background)] px-3"
                      >
                        <option value="DRAFT">Taslak</option>
                        <option value="PUBLISHED">Yayımla</option>
                      </select>
                    </label>
                  </div>
                  <button
                    disabled={busy}
                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[color:var(--foreground)] px-5 text-sm font-bold text-[color:var(--background)]"
                  >
                    <Save size={15} /> {busy ? "Kaydediliyor…" : "Kaydet"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {tab === "moderation" && (
            <div className="grid gap-6">
              <section className="border hairline bg-[color:var(--surface)] p-5 md:p-7">
                <h2 className="font-display text-2xl font-bold">EvAI &amp; ArabaAI İlan Onayları</h2>
                <p className="mt-1 text-sm text-muted">Kullanıcıların gönderdiği emlak ve araç ilanlarını inceleyip yayımlayın veya geri gönderin.</p>
                <div className="mt-4">
                  <MarketplaceReview />
                </div>
              </section>
              <section className="border hairline bg-[color:var(--surface)] p-5 md:p-7">
                <MemberReview />
              </section>
            </div>
          )}

          {tab === "puan-ai" && (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "PuanAI Banka & Kampanya Yönetimi",
                  desc: "Banka, kredi kartı, resmî kaynak ve doğrulanmış kampanya kayıtlarını düzenleyin.",
                  href: "/puan-ai/admin",
                },
                {
                  title: "PuanAI Tarama Otomasyonu",
                  desc: "Otomatik kampanya tarama geçmişini ve doğrulama günlüklerini inceleyin.",
                  href: "/puan-ai/admin/otomasyon",
                },
                {
                  title: "Tam Ekran Klasik İçerik Editörü",
                  desc: "Yalnızca yazı ve başlık düzenleme ekranını tam sayfa modunda açın.",
                  href: "/yonetici",
                },
                {
                  title: "Uygulama Vitrini (Canlı Sayfa)",
                  desc: "Yayımladığınız web ve mobil ürünlerin ziyaretçilere nasıl göründüğünü inceleyin.",
                  href: "/uygulamalar",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col justify-between border hairline bg-[color:var(--surface)] p-6 transition hover:border-current"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">{item.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold">
                    Modülü Aç <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {tab === "seo-revenue" && (
            <div className="grid gap-6">
              <section className="border hairline bg-[color:var(--surface)] p-6">
                <p className="eyebrow">Arama Motoru Hakimiyeti</p>
                <h2 className="mt-1 font-display text-2xl font-bold">Canlı Teknik SEO &amp; İndeksleme Durumu</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Kanonik Site Haritası", val: "160+ URL", desc: "0 hatalı sorgu parametresi", href: "/sitemap.xml" },
                    { label: "81 İl Yerel SEO Ağı", val: "81 Şehir", desc: "/haber-ai/il/adana .. duzce", href: "/haber-ai/il/istanbul" },
                    { label: "Yüksek CPC Rehberler", val: "43 Rehber", desc: "Teşvik, Memur, İnşaat, Emlak", href: "/tesvik-ai" },
                    { label: "RSS & IndexNow Pini", val: "2 Saatte Bir", desc: "Bing, Yandex & RSS otomatik", href: "/feed.xml" },
                  ].map((box) => (
                    <Link
                      key={box.label}
                      href={box.href}
                      target="_blank"
                      className="border hairline bg-[color:var(--background)] p-4 transition hover:border-current"
                    >
                      <p className="text-xs font-bold text-muted">{box.label}</p>
                      <p className="mt-1 font-display text-2xl font-bold">{box.val}</p>
                      <p className="mt-1 text-[11px] text-emerald-700 dark:text-[#c8f560]">✓ {box.desc}</p>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="border hairline bg-[color:var(--surface)] p-6">
                <p className="eyebrow">Gelir Kanalları</p>
                <h2 className="mt-1 font-display text-2xl font-bold">Para Kazanma ve Reklam Entegrasyonları</h2>
                <div className="mt-4 divide-y divide-[color:var(--line)] text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div>
                      <p className="font-bold">1. Google AdSense Otomatik &amp; Rehber İçi Reklam Alanları (AdSlot)</p>
                      <p className="text-xs text-muted">
                        43 yüksek TBM (finans, konut kredisi, DASK, GES, kıdem tazminatı) rehberde ve 81 il sayfasında reklam yerleşimleri hazır.
                      </p>
                    </div>
                    <a
                      href="https://www.google.com/adsense"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border hairline px-3.5 py-2 text-xs font-bold"
                    >
                      AdSense Kodu Bağla ↗
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div>
                      <p className="font-bold">2. Google Search Console Sitemap Kaydı</p>
                      <p className="text-xs text-muted">
                        Search Console paneline <code>https://www.uretir.com/sitemap.xml</code> adresini eklediğinizde 160+ sayfa hızla taranır.
                      </p>
                    </div>
                    <a
                      href="https://search.google.com/search-console"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border hairline px-3.5 py-2 text-xs font-bold"
                    >
                      Search Console ↗
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div>
                      <p className="font-bold">3. Doğrudan Sponsor &amp; Banka / Sigorta Affiliate Vitrini</p>
                      <p className="text-xs text-muted">
                        AdSense tanımlanana kadar tüm reklam kutuları ziyaretçileri PuanAI ve Emekli Promosyon karşılaştırma sayfalarına + sponsor iletişimine yönlendirir.
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      ● Aktif Dönüşüm
                    </span>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
