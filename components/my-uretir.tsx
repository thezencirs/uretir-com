"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {tools} from "@/lib/intent-tools";

const key="uretir:panel:1";
export function MyUretir(){
  const [pins,setPins]=useState<string[]>([]);
  const [expand,show]=useState(false);
  const [edit,setEdit]=useState(false);
  const [error,setError]=useState(false);
  useEffect(()=>{
    const timer=setTimeout(()=>{
      try{
        const ids=JSON.parse(localStorage.getItem(key)||"[]");
        if(Array.isArray(ids)) setPins(ids.filter(id=>tools.some(t=>t[0]===id)));
      }catch{setError(true)}
    },0);
    return ()=>clearTimeout(timer);
  },[]);
  function save(ids:string[]){
    setPins(ids);
    try{localStorage.setItem(key,JSON.stringify(ids));setError(false)}catch{setError(true)}
  }
  const ordered=[...tools].sort((a,b)=>(pins.includes(a[0])?pins.indexOf(a[0]):99)-(pins.includes(b[0])?pins.indexOf(b[0]):99));
  return <section id="benim-uretir" className="section-wrap my-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-3xl">Benim Üretir’im</h2>
      <button type="button" aria-expanded={edit} onClick={()=>setEdit(!edit)} className="rounded-full bg-[#c8f560] px-5 py-3 text-sm font-bold text-black">{edit?"Bitir":"Araçları düzenle"}</button>
    </div>
    <p role="status" className="my-3 text-sm">{error?"Tercihler kalıcı olarak saklanamadı.":edit?"Sık kullandıklarını seç. Seçim sıran bu tarayıcıda saklanır.":pins.length?"Seçtiğin araçlar en başta.":"Sık kullandığın araçları en başa sabitle."}</p>
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      {ordered.slice(0,edit||expand?ordered.length:Math.max(6,pins.length)).map(([id,name,desc])=>{
        const active=pins.includes(id);
        const style="rounded-2xl border p-4 text-left text-sm transition hover:border-lime-500 "+(active?"border-lime-500":"border-current/20");
        const body=<><strong className="block mb-1">{active?"★ ":""}{name}</strong>{desc}</>;
        return edit?<button type="button" key={id} aria-pressed={active} className={style} onClick={()=>save(active?pins.filter(x=>x!==id):[...pins,id])}>{body}</button>:<Link className={style} key={id} href={"/"+id+"-ai"}>{body}</Link>
      })}
    </div>
    {!edit && pins.length<tools.length && <button type="button" className="mt-3 py-2 text-sm underline" aria-expanded={expand} onClick={()=>show(!expand)}>{expand?"Daha az göster":"Tüm araçları göster ("+tools.length+")"}</button>}
    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-current/20 pt-5 text-sm">
      <Link className="font-bold underline" href="/kaynaklar/topluluk">Üretir Topluluğu →</Link>
      <Link href="/kaynaklar/topluluk?view=open">Yanıt bekleyenler</Link>
      <Link href="/kaynaklar/topluluk?view=saved">Takip ettiğim tartışmalar</Link>
    </div>
  </section>
}
