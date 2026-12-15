import type { LivePulseItem } from "./live-ai-pulse";

export const isGuide = (item:LivePulseItem) => item.id.startsWith(item.sector+"-fb-");
export function normalizeTitle(text:string){
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ı","i")
    .replace(/[^a-z0-9]+/g," ").trim();
}
const stop = new Set("icin olan yeni son bir daha ile ne kadar geldi oldu belli aciklandi mi mu var ve bu iste gun bugun".split(" "));
function terms(title:string){
  return new Set(normalizeTitle(title).split(" ").filter(w=>w.length>=3 && !stop.has(w) && !/^\d+$/.test(w)));
}

// Binary TF-IDF cosine similarity against the nearest saved headline.
export function matchNews(items:LivePulseItem[],saved:LivePulseItem[],topics:string[]){
  const articles=items.filter(x=>!isGuide(x));
  const refs=saved.filter(x=>!isGuide(x));
  const vectors=[...articles,...refs].map(x=>terms(x.title));
  const freq=new Map<string,number>();
  for(const words of vectors) for(const w of words) freq.set(w,(freq.get(w)||0)+1);
  const weight=(w:string)=>(1+Math.log((1+vectors.length)/(1+(freq.get(w)||0))))**2;
  const sum=(words:string[])=>words.reduce((s,w)=>s+weight(w),0);
  const norms=vectors.map(words=>Math.sqrt(sum([...words])));
  const matches=new Map<string,string>();
  articles.forEach((article,i)=>{
    const title=normalizeTitle(article.title);
    const topic=topics.find(t=>normalizeTitle(t)&&(" "+title+" ").includes(" "+normalizeTitle(t)+" "));
    if(topic){matches.set(article.id,"Takibinde · "+topic);return}
    if(refs.some(x=>x.sourceUrl===article.sourceUrl||normalizeTitle(x.title)===title))return;
    let best=0.18;
    refs.forEach((_,j)=>{
      const k=articles.length+j;
      const common=[...vectors[i]].filter(w=>vectors[k].has(w));
      if(common.length<2)return;
      const score=sum(common)/(norms[i]*norms[k]);
      if(score>best){
        best=score;
        matches.set(article.id,"Kaydettiklerine benzer · "+common.slice(0,3).join(", "));
      }
    });
  });
  return matches;
}
