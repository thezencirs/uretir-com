// Offline source checks. These do not measure rankings or production HTTP responses.
import {readFileSync} from "node:fs";
const read = path => readFileSync(new URL("../"+path,import.meta.url),"utf8");
const map = read("app/sitemap.ts");
const directory = read("app/araclar/page.tsx");
const channels = read("lib/channel-tools.ts").split("export const categoryHubTools")[1] || "";
const seen = new Set();
let count=0, failures=0;
function test(ok,msg) {
  count++;
  if(!ok){ console.error("HATA",msg); failures++; }
}
test(!/lastModified:\s*(now\b|new Date\(\))/.test(map),"Sitemap üretim zamanı içerik güncellemesi olamaz");
test(!directory.includes('href: "/yakinda"'),"Araç dizininde boş hedef");
for(const id of ["emekli","zam","memur","trafik","indirim","oyun"]){
  const path="/"+id+"-ai";
  const source=read("app"+path+"/page.tsx");
  const title=source.match(/title:\s*"([^"]+)"/)?.[1];
  const desc=source.match(/description:\s*"([^"]+)"/)?.[1];
  test(title && !seen.has(title),path+" başlık eksik veya aynı");
  test(desc && !seen.has(desc),path+" açıklama eksik veya aynı");
  seen.add(title); seen.add(desc);
  test(source.match(/canonical:\s*"([^"]+)"/)?.[1]===path,path+" canonical uyuşmuyor");
  test(!/index:\s*false/.test(source),path+" noindex");
  test(map.split('absoluteUrl("'+path+'")').length===2,path+" sitemap kaydı eksik veya yinelenmiş");
  test(directory.includes('href: "'+path+'"') || (directory.includes("<ToolShortcuts") && channels.includes('slug: "'+path.slice(1)+'"')),path+" dizinde bulunamadı");
}
console.log(count+" kontrol, "+failures+" hata");
if(failures) process.exitCode=1;
