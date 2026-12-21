import { Discussions } from "@/components/discussions";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publicContent } from "@/lib/members/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Topluluk · Yapay Zekâ ve Üretim Paylaşımları",
  description: "Günlük AI kullanım deneyimleri, girişim fikirleri, geliştirme günlükleri ve topluluk geri bildirimleri.",
  alternates: { canonical: "/kaynaklar/topluluk" },
};

const transientCodes = new Set(["ECONNRESET", "ETIMEDOUT", "ECONNREFUSED", "EAI_AGAIN", "08001", "08006", "57P03", "CONNECTION_TIMEOUT"]);

const STARTER_PROMPTS = [
  {
    tag: "Haftanın AI Sorusu",
    title: "Günlük hayatında yapay zekâya ilk devrettiğin iş ne oldu?",
    summary: "Mail yazma, ev bütçesi, çocuk dersi veya iş teklifi... İlk başarılı deneyimini toplulukla paylaş, yeni başlayanlara yol aç.",
    href: "/uretir-ai#ilk-adim",
    cta: "Görev Dönüştürücüyü Dene",
  },
  {
    tag: "Meslek Rehberi",
    title: "Hangi meslek için 5 yeni hazır AI görevi ekleyelim?",
    summary: "20 meslek rehberini yayına aldık. Kendi mesleğinde en çok vakit alan tekrarlı işi yaz, birlikte şablonunu çıkaralım.",
    href: "/meslekler",
    cta: "20 Meslek Rehberini Gör",
  },
  {
    tag: "AI Güvenliği",
    title: "Karşılaştığın şüpheli AI içeriğini veya sahte indirimi nasıl anladın?",
    summary: "Ses klonlama, sahte fiyat düşüşü veya uydurulmuş kaynak örneklerini inceleyerek birlikte güvenli alışkanlıklar oluşturuyoruz.",
    href: "/ai-guvenligi",
    cta: "Güvenlik Kalkanını Aç",
  },
];

async function loadDiscussions() {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await publicContent("post");
    } catch (error) {
      const raw = error instanceof Error && "code" in error ? error.code : undefined;
      const code =
        typeof raw === "string" && /^[A-Z0-9_]{3,24}$/.test(raw)
          ? raw
          : error instanceof Error && /timeout exceeded when trying to connect|connection terminated due to connection timeout/i.test(error.message)
            ? "CONNECTION_TIMEOUT"
            : "UNKNOWN";
      const retry = attempt === 1 && transientCodes.has(code);
      console.warn("community.read", { code, attempt, retry });
      if (!retry) return null;
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  return null;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; topic?: string; view?: string }> }) {
  const query = await searchParams;
  const rows = await loadDiscussions();
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 100) : "";
  const topic = typeof query.topic === "string" ? query.topic : "";
  const view = query.view === "open" || query.view === "saved" ? query.view : "all";
  const items = (rows || [])
    .filter(
      (p) =>
        (!topic || p.payload.topic === topic) &&
        (!q || [p.payload.title, p.payload.body].join(" ").toLocaleLowerCase("tr-TR").includes(q.toLocaleLowerCase("tr-TR")))
    )
    .map((p) => ({
      id: p.id,
      title: p.payload.title || "Başlıksız",
      summary: (p.payload.body || "").slice(0, 190),
      topic: p.payload.topic || "",
      date: new Date(p.published_at!).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" }),
      handle: p.handle || "",
      name: p.display_name || "",
      replies: Number(p.replies || 0),
    }));

  return (
    <div className="section-wrap member-shell">
      <header className="community-hero">
        <div>
          <span className="rule-label">TOPLULUK / BİRLİKTE ÖĞREN VE ÜRET</span>
          <h1>
            Bir soru sor.
            <br />
            <em>Birine yol göster.</em>
          </h1>
          <p>Yapay zekâyla denediğin pratik bir çözümü veya üretim fikrini anlat. Aynı soruyla karşılaşanlara ışık tut.</p>
        </div>
        <Link className="member-primary" href="/uretir-id">
          Bir yazı paylaş ↗
        </Link>
      </header>

      {/* Sabit Başlangıç Konuları — Hiçbir zaman boş kalmayan canlı gündem */}
      <section className="mb-10 grid gap-4 md:grid-cols-3" aria-label="Editoryal başlangıç konuları">
        {STARTER_PROMPTS.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group flex flex-col justify-between border hairline bg-[color:var(--surface)] p-5 transition hover:border-[color:var(--foreground)]"
          >
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">{item.tag}</span>
              <h2 className="mt-2 font-display text-xl leading-snug">{item.title}</h2>
              <p className="mt-2 text-xs leading-6 text-muted">{item.summary}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold group-hover:text-[#6e9630]">
              {item.cta} <ArrowUpRight size={13} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>

      <form className="directory-filters">
        <input type="hidden" name="view" value={view} />
        <label>
          Gündemde ara
          <input name="q" defaultValue={q} maxLength={100} placeholder="Fikir, AI kullanımı, soru…" />
        </label>
        <label>
          Konu
          <select name="topic" defaultValue={topic}>
            <option value="">Tüm konular</option>
            {["Ürün fikri", "Geliştirme günlüğü", "Geri bildirim", "Girişimcilik"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <button type="submit">Filtrele</button>
      </form>

      <div className="community-layout">
        {rows ? (
          <Discussions items={items} view={view} q={q} topic={topic} />
        ) : (
          <section role="status">
            <h2>Üye tartışmaları şu anda yenileniyor.</h2>
            <p className="mt-2 text-sm text-muted">Yukarıdaki haftalık AI rehberleri ve araçları kullanmaya devam edebilirsin.</p>
            <Link href="/kaynaklar/topluluk" className="mt-3 inline-block underline">
              Yeniden dene
            </Link>
          </section>
        )}
        <aside className="community-guide">
          <span className="rule-label">NASIL KATKI SAĞLANIR?</span>
          <h2>Bir adım ileri.</h2>
          <p>Denediğini anlat. Varsayımını belirt. Geri bildirim isterken somut bir soru sor.</p>
          <p>Yorumlarda kişiyi değil fikri tartış. Kişisel bilgi paylaşma. Reklam ve kopya içerik yerine gerçek deneyim ekle.</p>
          <div className="mt-4 flex flex-col gap-2">
            <Link href="/ai-testi">45 saniyede AI seviyeni ölç ↗</Link>
            <Link href="/ekosistem/harita">Girişim haritasını keşfet ↗</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
