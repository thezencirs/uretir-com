"use client";

import Link from "next/link";
import {useEffect,useState} from "react";

type Entry={id:string;title:string;summary:string;topic:string;date:string;handle:string;name:string;replies:number};
const key="uretir:discussions:v1";
const views={all:"Son tartışmalar",open:"Yanıt bekleyenler",saved:"Takip ettiklerim"};

export function Discussions({items,view,q,topic}:{items:Entry[];view:keyof typeof views;q:string;topic:string}){
  const [ids,setIds]=useState<string[]>([]);
  const [ready,setReady]=useState(false);
  const [error,setError]=useState(false);
  useEffect(()=>{
    function read(){
      try{
        const raw=JSON.parse(localStorage.getItem(key)||"[]");
        if(Array.isArray(raw))setIds(raw.filter(x=>typeof x==="string"));
      }catch{setError(true)}
      setReady(true);
    }
    const timer=setTimeout(read,0);
    window.addEventListener("storage",read);
    return ()=>{clearTimeout(timer);window.removeEventListener("storage",read)};
  },[]);
  function toggle(id:string){
    const next=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];
    setIds(next);
    try{localStorage.setItem(key,JSON.stringify(next));setError(false)}catch{setError(true)}
  }
  const visible=items.filter(item=>view==="open"?item.replies===0:view==="saved"?ids.includes(item.id):true);
  return <section>
    <nav aria-label="Tartışmaları süz" className="flex flex-wrap gap-2">
      {Object.entries(views).map(([id,title])=><Link key={id} aria-current={view===id?"page":undefined}
        className={"rounded-full border px-4 py-2 text-sm "+(view===id?"bg-[#c8f560] text-black":"border-current/20")}
        href={"/kaynaklar/topluluk?"+new URLSearchParams({view:id,...(q?{q}:{}),...(topic?{topic}:{})})}>{title}</Link>)}
    </nav>
    <p className="my-4 text-xs" role="status">{error?"Takip listen bu oturumda geçerli.":"Takip listen bu tarayıcıda saklanır. Son 500 yayımlanmış yazı içinde arama yapabilirsin."}</p>
    {view==="saved"&&!ready?<p>Takip listen açılıyor…</p>:<>
      <div className="community-list-title"><h2>{views[view]}</h2><span>{visible.length} yazı</span></div>
      {visible.map(p=><article className="community-row" key={p.id}>
        <div><small>{p.topic} · {p.date}</small><h2><Link href={"/topluluk/"+p.id}>{p.title}</Link></h2>
        <p>{p.summary}</p><Link href={"/uye/"+p.handle}>{p.name} · @{p.handle}</Link>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <button disabled={!ready} type="button" aria-pressed={ids.includes(p.id)} onClick={()=>toggle(p.id)}>{ids.includes(p.id)?"✓ Takibi bırak":"＋ Takip et"}</button>
          <Link href={"/topluluk/"+p.id+"#tartisma"}>{p.replies?"Tartışmaya katıl":"İlk yanıtı yaz"} →</Link>
        </div></div>
        <Link className="community-replies" href={"/topluluk/"+p.id+"#tartisma"}><strong>{p.replies}</strong><span>yorum</span></Link>
      </article>)}
      {!visible.length&&<div className="member-next">
        <h3>{q||topic?"Filtreye uyan yazı yok.":view==="saved"?"Takip ettiğin güncel bir yazı yok.":view==="open"?"Şu anda yanıt bekleyen yazı yok.":"İlk konuyu sen aç."}</h3>
        <p>{view==="saved"?"Bir tartışmada Takip et düğmesine dokun.":"Bir soruyla başla. Hangi aracı kullandın, nerede takıldın?"}</p>
        <Link href="/kaynaklar/topluluk">Tüm yazılar</Link> · <Link href="/uretir-id">Yazı oluştur →</Link>
      </div>}
    </>}
  </section>
}
