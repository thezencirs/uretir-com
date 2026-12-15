"use client";
import {useState,useEffect} from "react";
const field="mt-1 w-full rounded-xl border border-white/25 bg-[#121b27] p-3 text-white";
const box="section-wrap my-6 rounded-3xl bg-[#09101b] p-6 text-white";
const accent="mt-4 inline-block rounded-xl bg-[#c8f560] px-4 py-3 font-bold text-black";
const cash=(n:number)=>n.toLocaleString("tr-TR",{style:"currency",currency:"TRY"});
function Amount({title,v,set,max=1e10}:{title:string;v:string;set:(v:string)=>void;max?:number}){
  return <label className="block text-sm">{title}<input type="number" min="0" max={max} step="any" inputMode="decimal" className={field} value={v} onChange={e=>set(e.target.value)}/></label>
}
function valid(v:string,max=1e10){return v!=="" && Number.isFinite(+v) && +v>=0 && +v<=max}
export function Raise({pension=false}:{pension?:boolean}){
  const [base,b]=useState(pension?"":"28075.50");
  const [rate,r]=useState("");
  const [other,o]=useState("");
  const [target,setTarget]=useState("");
  const ok=valid(base)&&+base>0;
  return <div className={box}>
    <div className="grid gap-4 md:grid-cols-3">
      <Amount title={pension?"Mevcut kök aylık (TL)":"Mevcut net ücret (TL)"} v={base} set={b}/>
      <Amount title="Artış senaryosu (%)" v={rate} set={r} max={1000}/>
      <Amount title="İkinci oran (%) · isteğe bağlı" v={other} set={o} max={1000}/>
    </div>
    <div aria-live="polite">{[rate,other].map((v,i)=>!v&&i?null:<div key={i} className="mt-5 rounded-xl bg-white/5 p-4">
      {ok&&valid(v,1000)?<><p>{i+1}. senaryo · %{v} artış</p><strong className="text-2xl text-[#c8f560]">{cash(+base*(1 + +v/100))}</strong><p>Aylık fark {cash(+base * +v/100)} · Aynı tutar 12 ay sürerse {cash(12 * +base * +v/100)} ek gelir</p></>:"Pozitif tutar ve 0–1000 arasında artış oranı gir."}
    </div>)}
    {ok&&valid(rate,1000)&&valid(other,1000)&&<p className="mt-4">İki senaryo arasındaki aylık fark {cash(+base*Math.abs(+rate - +other)/100)}</p>}</div>
    <section className="mt-6 border-t border-white/20 pt-5">
      <h2 className="text-lg font-bold">{pension?"Kök aylığım yüzde kaç değişti?":"Maaşıma yüzde kaç zam geldi?"}</h2>
      <p className="my-3 text-sm">Yukarıdaki mevcut tutarı eski değer olarak kullan. Yüzde değişim, yeni ve eski tutarın farkının eski tutara bölünüp 100 ile çarpılmasıyla bulunur.</p>
      <Amount title={pension?"Yeni kök aylık (TL)":"Yeni net ücret (TL)"} v={target} set={setTarget}/>
      <p role="status" className="mt-3 text-lg text-[#c8f560]">
        {target && (ok && valid(target) ? (
          <>{+target > +base ? "Artış" : +target < +base ? "Azalış" : "Değişim"} %{(Math.abs(+target - +base) / +base * 100).toLocaleString("tr-TR",{maximumFractionDigits:2})} · Aylık fark {cash(+target - +base)}</>
        ) : "Mevcut tutar sıfırdan büyük, yeni tutar sıfır veya üzeri olmalı.")}
      </p>
    </section>
  </div>
}
export function Trip(){
  const [from,F]=useState(""),[to,T]=useState(""),[time,H]=useState(""),[minutes,M]=useState(""),[buffer,B]=useState("15");
  const [h,m]=time.split(":").map(Number);
  const start=h*60+m-Math.ceil(+minutes + +buffer);
  const fmt=(x:number)=>String(x).padStart(2,"0");
  const clock=(start+1440)%1440;
  const url="https://www.google.com/maps/dir/?"+new URLSearchParams({api:"1",destination:to.trim(),travelmode:"driving",...(from.trim()?{origin:from.trim()}:{})});
  return <div className={box}>
    <div className="grid gap-4 md:grid-cols-2">
      <label>Başlangıç · isteğe bağlı<input className={field} value={from} onChange={e=>F(e.target.value)} placeholder="İlçe veya adres"/></label>
      <label>Varış noktası<input className={field} value={to} onChange={e=>T(e.target.value)} placeholder="Şehir ve adres"/></label>
    </div>
    {to.trim()&&<a className={accent} href={url} target="_blank" rel="noreferrer">Google Haritalar’da süreyi kontrol et ↗</a>}
    <p className="my-4 text-sm">Bağlantıyı açtığında adresler Google Haritalar’a gider. Haritada gördüğün süreyi aşağıya gir.</p>
    <div className="grid gap-4 md:grid-cols-3">
      <label>Varış saati<input className={field} type="time" value={time} onChange={e=>H(e.target.value)}/></label>
      <Amount title="Tahmini yol (dk)" v={minutes} set={M}/><Amount title="Ek süre (dk)" v={buffer} set={B}/>
    </div>
    <p className="mt-4 text-xl text-[#c8f560]" aria-live="polite">{time&&valid(minutes)&&+minutes>0&&valid(buffer)&&+minutes + +buffer<=1440?
      "Planlanan çıkış "+(start<0?"önceki gün ":"")+fmt(Math.floor(clock/60))+":"+fmt(clock%60):"Varış saati ve toplamda en fazla 24 saatlik süre gir."}</p>
  </div>
}
export function CompareCost({game=false}:{game?:boolean}){
  const [a,A]=useState(""),[b,B]=useState(""),[fee,F]=useState("0"),[extra,E]=useState("0"),[limit,L]=useState("");
  const left=+a + +fee,right=+b + +extra;
  const ok=[a,b,fee,extra].every(x=>valid(x))&&(!limit||valid(limit));
  return <section className={box}>
    <h2 className="text-xl font-bold">{game?"Oyun bütçem · İki mağazayı karşılaştır":"Kargo dahil hangi sepet ucuz?"}</h2>
    <p className="my-3 text-sm">{game?"Aynı oyun sürümünün TL karşılığını ve ek ücretleri gir. Platform ve bölge uyumunu kontrol et.":"Aynı miktarda ürün için kupon sonrası tutarları ve kargoyu gir."}</p>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <Amount title="A fiyatı (TL)" v={a} set={A}/><Amount title={game?"A ek ücret (TL)":"A kargo (TL)"} v={fee} set={F}/>
      <Amount title="B fiyatı (TL)" v={b} set={B}/><Amount title={game?"B ek ücret (TL)":"B kargo (TL)"} v={extra} set={E}/>
      <Amount title="Bütçe (TL) · isteğe bağlı" v={limit} set={L}/>
    </div>
    <div className="mt-4 text-[#c8f560]" aria-live="polite">{ok?<><p>A {cash(left)} · B {cash(right)}</p>
    <strong>{Math.abs(left-right)<0.005?"Tutarlar aynı":(left<right?"A":"B")+" seçeneği "+cash(Math.abs(left-right))+" daha ucuz"}</strong>
    {limit&&<p>{Math.min(left,right)>+limit?"Bütçe aşımı ":"Kalan bütçe "}{cash(Math.abs(+limit-Math.min(left,right)))}</p>}</>:"İki fiyatı da gir. Tutarlar sıfır veya üzeri olmalı."}</div>
  </section>
}
export function JobList(){
  const [jobs,set]=useState<string[][]>([]),[warn,W]=useState("");
  const key="uretir:jobs:v1";
  useEffect(()=>{const t=setTimeout(()=>{try{
    const rows=JSON.parse(localStorage.getItem(key)||"[]");
    if(Array.isArray(rows))set(rows.filter(x=>Array.isArray(x)&&x.length===2&&x.every(y=>typeof y==="string")));
  }catch{W("Kayıtlar okunamadı.")}},0);return ()=>clearTimeout(t)},[]);
  function save(rows:string[][]){
    set(rows);
    try{localStorage.setItem(key,JSON.stringify(rows));W("")}catch{W("Kayıt bu oturumda geçerli.")}
  }
  return <section className={box}>
    <h2 className="text-xl font-bold">Memur alımı ve KPSS · Başvuru takvimim</h2>
    <p className="my-3">Açık ilanı resmî kaynaktan bul. Puan türü, mezuniyet kodu ve başvuru saatini ilandan doğrula. Aşağıdaki filtreler başvuru kanallarını gösterir.</p>
    <div className="flex flex-wrap gap-4 text-[#c8f560]"><a target="_blank" rel="noreferrer" href="https://kariyerkapisi.gov.tr/isealim">Kariyer Kapısı ↗</a><a target="_blank" rel="noreferrer" href="https://www.osym.gov.tr/">ÖSYM duyuruları ↗</a></div>
    <form className="mt-4 flex flex-wrap items-end gap-3" onSubmit={e=>{
      e.preventDefault();const f=new FormData(e.currentTarget);const name=String(f.get("job")).trim(),date=String(f.get("date"));
      if(!name)return;
      save([...jobs.filter(x=>x[0]!==name||x[1]!==date),[name,date]].sort((a,b)=>a[1].localeCompare(b[1])));
      e.currentTarget.reset()
    }}>
      <label>Kurum ve kadro<input name="job" required maxLength={100} className={field}/></label>
      <label>Son başvuru günü<input type="date" name="date" className={field} required/></label>
      <button className={accent}>Takvime ekle</button>
    </form>
    <p className="my-3 text-sm">{warn||"Bu tarayıcıda saklanır. Otomatik başvuru veya bildirim yapılmaz."}</p>
    {jobs.map(([name,date],i)=><p key={i} className="py-2 break-words">{date.split("-").reverse().join(".")} · {name} <button className="underline" onClick={()=>save(jobs.filter((_,j)=>j!==i))}>Kaldır</button></p>)}
  </section>
}
