"use client";

import { matchNews, normalizeTitle } from "@/lib/radar-match";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RefreshCw, Sparkles } from "lucide-react";
import type { LivePulseItem, SectorPulseKey } from "@/lib/live-ai-pulse";

const TABS: Array<{ key: SectorPulseKey; label: string; href: string }> = [
  { key: "yapay-zeka", label: "🤖 Yapay Zeka Gelişmeleri", href: "/haber-ai" },
  { key: "teknoloji-girisim", label: "🚀 Türkiye Teknoloji & Ar-Ge", href: "/gelismeler" },
  { key: "tesvik-ai", label: "🍼 Teşvik & Aile Yardımı", href: "/tesvik-ai" },
  { key: "memur-ai", label: "🎯 KPSS, Memur & Maaş", href: "/memur-ai" },
  { key: "insaat-ai", label: "🏗️ İnşaat & TOKİ", href: "/insaat-ai" },
  { key: "emlak-ai", label: "🏠 Emlak & Kira", href: "/emlak-ai" },
];

const shelfKey = "uretir:radar:v1";
const identity = (item: LivePulseItem) => JSON.stringify([item.sourceUrl, item.title]);
const guide = (item: LivePulseItem) => item.id.startsWith(item.sector + "-fb-");

function readShelf(): LivePulseItem[] {
  try {
    const values = JSON.parse(localStorage.getItem(shelfKey) || "[]");
    return values.filter((v: LivePulseItem) =>
      v && [v.title, v.id, v.sourceUrl, v.sourceName, v.badge, v.publishedAt].every(x => typeof x === "string")
      && /^https?:\/\//i.test(v.sourceUrl)
    ).slice(0, 60);
  } catch { return []; }
}

export function LiveSectorNews({
  defaultSector = "yapay-zeka",
  showTabs = false,
  title = "Canlı Yapay Zeka & Sektör Gelişmeleri",
  subtitle = "Yayıncı başlıkları ve kaynak bağlantıları.",
  limit = 6,
  sectionId = "canli-yapay-zeka-akisi",
}: {
  defaultSector?: SectorPulseKey;
  showTabs?: boolean;
  title?: string;
  subtitle?: string;
  limit?: number;
  sectionId?: string;
}) {
  const [sector, setSector] = useState<SectorPulseKey>(defaultSector);
  const [items, setItems] = useState<LivePulseItem[]>([]);
  const [checkedAt, setCheckedAt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const [references,setReferences]=useState<Array<{sourceUrl:string;sourceName:string}>>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [personal, setPersonal] = useState(false);
  const topicKey="uretir:topics:v1";
  function updateTopics(next:string[]){
    setTopics(next);
    setNotice("");
    try{localStorage.setItem(topicKey,JSON.stringify(next))}
    catch{setNotice("Konu tercihi yalnız bu oturumda geçerli.")}
  }
  const [ready, setReady] = useState(!showTabs);
  const [preferred, setPreferred] = useState("");
  const [saved, setSaved] = useState<LivePulseItem[]>([]);
  const [library, setLibrary] = useState(false);
  const [failed, setFailed] = useState(false);
  const [notice, setNotice] = useState("");
  const [fresh, setFresh] = useState<string[]>([]);

  useEffect(() => {
    function sync() { setSaved(readShelf()); }
    const timer = window.setTimeout(() => {
      sync();
      try{
        const raw=JSON.parse(localStorage.getItem(topicKey)||"[]");
        if(Array.isArray(raw))setTopics(raw.filter(t=>typeof t==="string"&&t.length<=48).slice(0,10));
      }catch{ /* optional */ }
      setReady(true);
      if (!showTabs) return;
      try {
        const key = localStorage.getItem("uretir:first-sector");
        const tab = TABS.find(t => t.key === key);
        if (tab) {
          setPreferred(tab.key);
          if (tab.key !== defaultSector) {
            setSector(tab.key);
            setItems([]);
            setReferences([]);
            setCheckedAt("");
          }
        }
      } catch { /* Preferences are optional */ }
    }, 0);
    window.addEventListener("storage", sync);
    return () => { clearTimeout(timer); window.removeEventListener("storage", sync); };
  }, [showTabs, defaultSector]);

  function toggle(item: LivePulseItem) {
    const exists = saved.some(x => identity(x) === identity(item));
    if (!exists && saved.length >= 60) {
      setNotice("60 kayıt sınırına ulaştın. Yeni kayıt için birini kaldır.");
      return;
    }
    const next = exists ? saved.filter(x => identity(x) !== identity(item)) : [item, ...saved];
    setSaved(next);
    try {
      localStorage.setItem(shelfKey, JSON.stringify(next));
      setNotice(exists ? "Kayıt kaldırıldı." : "Bu tarayıcıya kaydedildi.");
    } catch { setNotice("Tarayıcı depolaması kapalı. Değişiklik geçici."); }
  }

  async function share(item: LivePulseItem) {
    if(guide(item)) item={...item,title:item.sourceName+" yayınlarını incele"};
    try {
      if (navigator.share) {
        await navigator.share({ title: item.title, url: item.sourceUrl });
      } else {
        await navigator.clipboard.writeText(item.title + "\n" + item.sourceUrl);
        setNotice("Başlık ve kaynak bağlantısı kopyalandı.");
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError"))
        setNotice("Paylaşım açılamadı. Kaynağa Git bağlantısını kopyalayabilirsin.");
    }
  }

  useEffect(() => {
    if (!ready || library) return;
    let active = true;
    const key = "uretir:seen:" + sector;
    let previous: string[] | null = null;
    try {
      const ids = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(ids)) previous = ids;
    } catch { /* Optional browser storage */ }
    let busy = false;
    const load = async () => {
      if (busy) return;
      busy = true;
      setLoading(true);
      try {
        const res = await fetch(`/api/sector-pulse?sector=${encodeURIComponent(sector)}&limit=${limit}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("HTTP error");
        const data = await res.json();
        if (!Array.isArray(data?.items) || data.sector !== sector) throw new Error("Invalid feed");
        if (active) {
          setFailed(false);
          const ids = (data.items as LivePulseItem[]).filter(i => !guide(i)).map(identity);
          const baseline = previous;
          setFresh(old => baseline ? ids.filter(id => old.includes(id) || !baseline.includes(id)) : []);
          if (ids.length) {
            previous = [...new Set([...ids, ...(previous || [])])].slice(0, 100);
            try { localStorage.setItem(key, JSON.stringify(previous)); } catch { /* Memory only */ }
          }
          setItems(data.items);
          setReferences(data.references || []);
          setCheckedAt(data.checkedAt || new Date().toISOString());
        }
      } catch {
        if (active) setFailed(true);
      } finally {
        busy = false;
        if (active) setLoading(false);
      }
    };
    void load();
    const timer = setInterval(load, 5 * 60_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [sector, limit, ready, library]);

  const matches=matchNews(items,saved,topics);
  const visible=library?saved:personal?items.filter(x=>matches.has(x.id)):items;
  const activeTab = TABS.find((t) => t.key === sector) || TABS[0];

  return (
    <section
      id={sectionId}
      className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-[#0d1914] via-[#0b1318] to-[#111522] p-6 md:p-8 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {library ? "Kaydettiklerim" : "Haber ve Duyuru Radarı"}
          </div>
          <h2 className="mt-2.5 text-xl md:text-2xl font-extrabold text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-400 shrink-0" />
            <span>{title}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          {!library && checkedAt && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
              <RefreshCw className={`h-3.5 w-3.5 text-emerald-400 ${loading ? "animate-spin" : ""}`} />
              Akış kontrolü · 
              {new Date(checkedAt).toLocaleString("tr-TR", { day:"numeric", month:"short", timeZone:"Europe/Istanbul",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
          <Link
            href={activeTab.href}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30 transition"
          >
            İlgili aracı aç
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {showTabs && (
        <div className="mt-4 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const isSelected = tab.key === sector;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={isSelected && !library}
                onClick={() => {
                  setLibrary(false);
                  setPersonal(false);
                  setNotice("");
                  if (!isSelected) {
                    setItems([]);
                    setReferences([]);
                    setCheckedAt("");
                    setFailed(false);
                    setLoading(true);
                    setFresh([]);
                    setSector(tab.key);
                  }
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isSelected && !library
                    ? "bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20"
                    : "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
        <button type="button" aria-pressed={library} onClick={() => { setLibrary(!library); setNotice(""); }}
          className="rounded-xl bg-[#c8f560] px-4 py-2 font-bold text-slate-950 hover:bg-white">
          {library ? "← Akışa dön" : "Kaydettiklerim · " + saved.length}
        </button>
        {showTabs && !library && (
          <button type="button" aria-pressed={preferred === sector}
            className="rounded-xl border border-white/20 px-3 py-2 text-white"
            onClick={() => {
              const next = preferred === sector ? "" : sector;
              try {
                localStorage.setItem("uretir:first-sector", next);
                setPreferred(next);
                setNotice(next ? "Bu bölüm bir sonraki ziyaretinde önce açılacak." : "Varsayılan sıralamaya döndün.");
              } catch { setNotice("Tercih bu tarayıcıda saklanamadı."); }
            }}>
            {preferred === sector ? "★ Önceliği kaldır" : "☆ Önce bu konuyu göster"}
          </button>
        )}
        <span role="status">{notice || (library ? "Bu tarayıcıdaki kayıtların" : failed ? "Akış yenilenemedi. Sonraki kontrolde tekrar denenecek." : fresh.length ? fresh.length + " yeni başlık" : "Daha sonra okumak için kaydet.")}</span>
      </div>
      {!library && <div className="mt-5 rounded-2xl border border-white/15 bg-black/15 p-4 text-sm text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <strong>Konularım</strong>
          <button type="button" aria-pressed={personal} className="rounded-xl bg-emerald-200 px-4 py-2 font-bold text-black" onClick={()=>setPersonal(!personal)}>
            {personal?"Tüm başlıkları göster":"Bana özel · "+matches.size}
          </button>
        </div>
        <p className="my-2 text-xs leading-5 text-slate-300">Bu sekmedeki başlıklar, takip ettiğin ifadeler ve kaydettiğin haberlerle ortak kelimelerine göre bu tarayıcıda eşleştirilir. En fazla 10 konu ekleyebilirsin.</p>
        <form className="flex flex-wrap gap-2" onSubmit={e=>{
          e.preventDefault();
          const input=String(new FormData(e.currentTarget).get("keyword")||"").trim();
          const key=normalizeTitle(input);
          if(!key || input.length>48){setNotice("Bir konu yaz.");return}
          if(topics.some(t=>normalizeTitle(t)===key)){setNotice("Bu konuyu zaten takip ediyorsun.");return}
          if(topics.length>=10){setNotice("Önce bir konu kaldır.");return}
          updateTopics([...topics,input]);
          e.currentTarget.reset();
        }}>
          <input className="min-w-0 flex-1 rounded-xl border border-white/20 bg-black/25 px-3 py-2" aria-label="Takip edilecek ifade" placeholder="Örn. KPSS, TOKİ veya kira" name="keyword" maxLength={48} required/>
          <button className="rounded-xl border border-white/30 px-3 py-2">＋ Takip et</button>
        </form>
        {topics.map(t=><button type="button" key={t} className="mr-2 mt-2 max-w-full break-words rounded-xl bg-white/10 px-3 py-2" aria-label={t+" takibini bırak"} onClick={()=>updateTopics(topics.filter(x=>x!==t))}>{t} ×</button>)}
        <p className="mt-3 text-xs text-slate-300">{items.some(guide)&&!personal?"Güncel haber alınamadı. Kaynak rehberi gösteriliyor.":"Google Haberler RSS üzerinden yayıncı başlıkları. İddialar ayrıca doğrulanmadı."}</p>
        {references.length>0&&<div className="mt-2 flex flex-wrap gap-3 text-xs">Kaynağından kontrol et
          {references.map(ref=><a className="text-emerald-200 underline" key={ref.sourceUrl} href={ref.sourceUrl} target="_blank" rel="noreferrer">{ref.sourceName} ↗</a>)}
        </div>}
        {topics.length>0&&<details className="mt-4">
          <summary className="cursor-pointer">Toplulukta ve sosyal ağlarda ara</summary>
          <p className="my-2 text-xs">Dış bağlantılar seçtiğin ifadeyi Google’da ilgili siteyle sınırlandırarak arar. Sonuçlar kişisel görüş içerebilir.</p>
          {topics.map(t=><div key={t} className="mt-3 flex flex-wrap gap-3 text-xs">
            <b>{t}</b>
            <Link className="underline" href={"/kaynaklar/topluluk?q="+encodeURIComponent(t)}>Üretir</Link>
            {[["X","x.com"],["Threads","threads.com"],["Ekşi Sözlük","eksisozluk.com"]].map(([name,domain])=>
              <a key={name} className="underline" target="_blank" rel="noreferrer" href={"https://www.google.com/search?q="+encodeURIComponent("site:"+domain+" "+t)}>{name} ↗</a>)}
          </div>)}
        </details>}
      </div>}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <article
            key={identity(item)}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:border-emerald-400/40 hover:bg-white/[0.07] transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-300">
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5">{guide(item) ? "Kaynak rehberi" : (!library && fresh.includes(identity(item)) ? "Yeni · " : "") + item.badge}</span>
                <span className="text-slate-300 break-words max-w-[50%]">{item.sourceName}</span>
              </div>
              <h3 className="mt-2.5 text-sm font-bold text-white leading-snug line-clamp-3">
                {guide(item) ? item.sourceName+" yayınlarını incele" : item.title}
              </h3>
              {!library&&matches.has(item.id)&&<p className="mt-2 text-xs text-[#c8f560]">{matches.get(item.id)}</p>}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
              <span className="text-slate-400">
                {guide(item) ? "Kaynak bağlantısı" : new Date(item.publishedAt).toLocaleDateString("tr-TR", {
                  timeZone:"Europe/Istanbul", year:"numeric", day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-emerald-300 hover:text-emerald-200"
              >
                Kaynağa Git
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-3 flex gap-4 text-xs font-bold text-emerald-200">
              <button type="button" className="py-2" onClick={() => toggle(item)}
                aria-pressed={saved.some(x => identity(x) === identity(item))}>
                {saved.some(x => identity(x) === identity(item)) ? "✓ Kaydı kaldır" : "＋ Kaydet"}
              </button>
              <button type="button" className="py-2" onClick={() => share(item)}>Paylaş ↗</button>
            </div>
          </article>
        ))}

        {!visible.length && (
          <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 p-5 text-center text-sm text-slate-300">
            {library ? "Henüz kaydın yok. Akışta Kaydet’e dokun." : loading ? "Gelişmeler yükleniyor…" : failed ? "Kaynağa ulaşılamadı." : personal ? "Bu sekmede eşleşme yok. Başka bir konu seç veya tüm başlıkları göster." : "Bu konuda henüz içerik yok."}
          </div>
        )}
      </div>
    </section>
  );
}
