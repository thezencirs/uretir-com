import { Discussions } from "@/components/discussions";
import type {Metadata} from "next";
import Link from "next/link";
import {publicContent} from "@/lib/members/store";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Topluluk · Fikirden ürüne",description:"Girişim fikirleri, geliştirme günlükleri ve topluluk geri bildirimleri.",alternates:{canonical:"/kaynaklar/topluluk"}};
const transientCodes = new Set(["ECONNRESET","ETIMEDOUT","ECONNREFUSED","EAI_AGAIN","08001","08006","57P03","CONNECTION_TIMEOUT"]);

async function loadDiscussions() {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await publicContent("post");
    } catch (error) {
      const raw = error instanceof Error && "code" in error ? error.code : undefined;
      const code = typeof raw === "string" && /^[A-Z0-9_]{3,24}$/.test(raw)
        ? raw
        : error instanceof Error && /timeout exceeded when trying to connect|connection terminated due to connection timeout/i.test(error.message)
          ? "CONNECTION_TIMEOUT" : "UNKNOWN";
      const retry = attempt === 1 && transientCodes.has(code);
      console.warn("community.read", { code, attempt, retry });
      if (!retry) return null;
      await new Promise(resolve => setTimeout(resolve, 300));
    }
  }
  return null;
}

export default async function Page({searchParams}:{searchParams:Promise<{q?:string;topic?:string;view?:string}>}){const query=await searchParams;const rows=await loadDiscussions();
const q=typeof query.q==="string"?query.q.trim().slice(0,100):"";
const topic=typeof query.topic==="string"?query.topic:"";
const view=query.view==="open"||query.view==="saved"?query.view:"all";
const items=(rows||[]).filter(p=>(!topic||p.payload.topic===topic)&&(!q||[p.payload.title,p.payload.body].join(" ").toLocaleLowerCase("tr-TR").includes(q.toLocaleLowerCase("tr-TR"))))
.map(p=>({id:p.id,title:p.payload.title||"Başlıksız",summary:(p.payload.body||"").slice(0,190),topic:p.payload.topic||"",date:new Date(p.published_at!).toLocaleDateString("tr-TR",{timeZone:"Europe/Istanbul"}),handle:p.handle||"",name:p.display_name||"",replies:Number(p.replies||0)}));
return <div className="section-wrap member-shell"><header className="community-hero"><div><span className="rule-label">TOPLULUK / BİRLİKTE İNŞA ET</span><h1>Bir soru sor.<br/><em>Birine yol göster.</em></h1><p>Kullandığın aracı ve denediğin çözümü anlat. Aynı soruyla karşılaşanlara yardımcı ol.</p></div><Link className="member-primary" href="/uretir-id">Bir yazı paylaş ↗</Link></header><form className="directory-filters"><input type="hidden" name="view" value={view}/><label>Gündemde ara<input name="q" defaultValue={q} maxLength={100} placeholder="Fikir, girişim, soru…"/></label><label>Konu<select name="topic" defaultValue={topic}><option value="">Tüm konular</option>{["Ürün fikri","Geliştirme günlüğü","Geri bildirim","Girişimcilik"].map(t=><option key={t}>{t}</option>)}</select></label><button type="submit">Filtrele</button></form><div className="community-layout">{rows?<Discussions items={items} view={view} q={q} topic={topic}/>:<section role="status"><h2>Tartışmalar şu anda yüklenemiyor.</h2><Link href="/kaynaklar/topluluk">Yeniden dene</Link></section>}<aside className="community-guide"><span className="rule-label">NASIL KATKI SAĞLANIR?</span><h2>Bir adım ileri.</h2><p>Denediğini anlat. Varsayımını belirt. Geri bildirim isterken somut bir soru sor.</p><p>Yorumlarda kişiyi değil fikri tartış. Kişisel bilgi paylaşma. Reklam ve kopya içerik yerine deneyim ekle.</p><Link href="/ekosistem/harita">Girişim haritasını keşfet ↗</Link></aside></div></div>;}
