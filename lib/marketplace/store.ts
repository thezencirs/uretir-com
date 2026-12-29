import {createHash} from "node:crypto";
import {db} from "@/lib/members/store";
import {cityCenters} from "./city-centers";
import type {MarketplaceDashboard,MarketplaceKind,MarketplaceListing,TrustBadge} from "./types";
import {getEvAIReport} from "@/lib/ev-ai/analysis";
import {getAutomotiveSnapshot} from "@/lib/araba-ai/analysis";

type ListingRow={
 id:string;kind:MarketplaceKind;title:string;description:string;price:unknown;currency:string;city:string;district:string;neighborhood:string|null;
 latitude:unknown;longitude:unknown;location_precision:"exact"|"approximate";seller_role:"owner"|"dealer"|"agent";
 images:unknown;verification_image:unknown;attributes:unknown;updated_at:Date|string;published_at:Date|string|null;expires_at:Date|string|null;
 last_verified_at:Date|string|null;price_reference:unknown;price_anomaly_pct:unknown;report_count:unknown;display_name?:string|null;handle?:string|null;account_created_at?:Date|string|null;seller_published_count?:unknown;
};
const num=(v:unknown)=>v===null||v===undefined?null:Number(v);
const strings=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"):[];
const object=(v:unknown)=>v&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,string|number|null>:{};
const median=(values:number[])=>{const a=values.filter(Number.isFinite).sort((x,y)=>x-y);if(!a.length)return null;const m=Math.floor(a.length/2);return a.length%2?a[m]:(a[m-1]+a[m])/2;};

function buildVisualCardUrl(tool:"ev-ai"|"araba-ai",opts:{title:string;subtitle:string;price?:number|null;badge?:string;s1l?:string;s1v?:string;s2l?:string;s2v?:string}){
 const priceStr=opts.price&&opts.price>0?new Intl.NumberFormat("tr-TR",{maximumFractionDigits:0}).format(opts.price)+" TL":"Kaynağı İncele";
 const params=new URLSearchParams({
  tool,
  title:opts.title.slice(0,80),
  subtitle:opts.subtitle.slice(0,100),
  price:priceStr,
  badge:opts.badge||(tool==="ev-ai"?"EVAI DOĞRULANMIŞ KAYIT":"ARABAAI FİYAT REFERANSI"),
  s1l:opts.s1l||"Konum / Marka",
  s1v:opts.s1v||"Türkiye",
  s2l:opts.s2l||"Kaynak",
  s2v:opts.s2v||"Resmî Kaynak"
 });
 return `/api/visual-card?${params.toString()}`;
}

function foldTr(text:string):string{
 return String(text||"").toLocaleLowerCase("tr-TR")
  .replace(/ı/g,"i").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ş/g,"s").replace(/ö/g,"o").replace(/ç/g,"c");
}

const DISTRICT_TO_CITY:Record<string,string>={
 dortyol:"Hatay",iskenderun:"Hatay",antakya:"Hatay",
 bagcilar:"İstanbul",esenyurt:"İstanbul",kadikoy:"İstanbul",basaksehir:"İstanbul",pendik:"İstanbul",umraniye:"İstanbul",maltepe:"İstanbul",cekmekoy:"İstanbul",beylikduzu:"İstanbul",sariyer:"İstanbul",besiktas:"İstanbul",sisli:"İstanbul",kartal:"İstanbul",tuzla:"İstanbul",
 cankaya:"Ankara",kecioren:"Ankara",mamak:"Ankara",yenimahalle:"Ankara",etimesgut:"Ankara",sincan:"Ankara",golbasi:"Ankara",
 karsiyaka:"İzmir",bornova:"İzmir",buca:"İzmir",konak:"İzmir",cigli:"İzmir",cesme:"İzmir",urla:"İzmir",torbali:"İzmir",
 inegol:"Bursa",nilufer:"Bursa",osmangazi:"Bursa",yildirim:"Bursa",gemlik:"Bursa",mudanya:"Bursa",
 konyaalti:"Antalya",muratpasa:"Antalya",kepez:"Antalya",alanya:"Antalya",manavgat:"Antalya",kas:"Antalya",
 duzici:"Osmaniye",kadirli:"Osmaniye",
 tatvan:"Bitlis",ahlat:"Bitlis",
 sehitkamil:"Gaziantep",sahinbey:"Gaziantep",
 selcuklu:"Konya",meram:"Konya",karatay:"Konya",
 ortahisar:"Trabzon",akcaabat:"Trabzon",
 atakum:"Samsun",ilkadim:"Samsun",
 gebze:"Kocaeli",izmit:"Kocaeli",darica:"Kocaeli",
 bodrum:"Muğla",fethiye:"Muğla",marmaris:"Muğla",mentese:"Muğla",milas:"Muğla",
 kusadasi:"Aydın",efeler:"Aydın",didim:"Aydın",
 corlu:"Tekirdağ",suleymanpasa:"Tekirdağ",cerkezkoy:"Tekirdağ",
 elbistan:"Kahramanmaraş",onikisubat:"Kahramanmaraş",dulkadiroglu:"Kahramanmaraş",
 tarsus:"Mersin",mezitli:"Mersin",yenisehir:"Mersin",
 seyhan:"Adana",cukurova:"Adana",yuregir:"Adana"
};

function detectCityFromText(text:string,sourceUrl?:string|null):string|null{
 const combined=`${String(text||"")} ${String(sourceUrl||"").replace(/[-_/]+/g," ")}`;
 const folded=foldTr(combined);
 for(const city of Object.keys(cityCenters)){
  const fc=foldTr(city);
  const re=new RegExp(`(^|[^a-z])${fc}(?:da|de|ta|te|li|lu|nin|nun|in|un|belediye)?(?=$|[^a-z])`,"i");
  if(re.test(folded))return city;
 }
 for(const [district,city] of Object.entries(DISTRICT_TO_CITY)){
  const re=new RegExp(`(^|[^a-z])${district}(?:da|de|ta|te|belediye)?(?=$|[^a-z])`,"i");
  if(re.test(folded))return city;
 }
 return null;
}

function cleanPublicListingTitle(rawTitle:string,sourceUrl:string,city:string|null):string{
 const trimmed=String(rawTitle||"").trim();
 const isGeneric=/^ilan\.gov\.tr\s*[-–|]|^türkiye['’]nin ilan portalı$/i.test(trimmed)||trimmed.length<12;
 if(!isGeneric)return trimmed;
 try{
  const segs=new URL(sourceUrl).pathname.split("/").filter(Boolean);
  const slug=segs.find(s=>s.includes("-")&&!/^\d+$/.test(s)&&s!=="emlak-konut")||"";
  if(slug){
   const readable=slug.replace(/-\d+$/,"").split("-").filter(Boolean)
    .map(w=>w.charAt(0).toLocaleUpperCase("tr-TR")+w.slice(1)).join(" ");
   if(readable.length>=10)return `${readable} (ilan.gov.tr Resmî İlan)`;
  }
 }catch{/* ignore invalid URL */}
 return city?`${city} Resmî Kamu Taşınmaz İhale İlanı (ilan.gov.tr)`:"Resmî Kamu Taşınmaz İhale İlanı (ilan.gov.tr)";
}

function jitterCoords(base:[number,number],seed:string):[number,number]{
 const bytes=createHash("sha256").update(seed).digest();
 const latOffset=((bytes[0]/255)-0.5)*0.028;
 const lngOffset=((bytes[1]/255)-0.5)*0.036;
 return [base[0]+latOffset,base[1]+lngOffset];
}

export function listingFingerprint(input:{kind:string;title:string;price:number;city:string;district:string;attributes:unknown;images:string[]}){
 return createHash("sha256").update(JSON.stringify([input.kind,input.title.trim().toLocaleLowerCase("tr-TR"),input.city,input.district,input.attributes,input.images.map(x=>createHash("sha256").update(x).digest("hex").slice(0,12))])).digest("hex");
}
function trustBadges(row:ListingRow):TrustBadge[]{
 const out:TrustBadge[]=[{label:"Üretir ID",tone:"neutral",detail:"İlan bir Üretir ID hesabından yayımlandı."}];
 const images=strings(row.images);
 if(images.length>=2)out.push({label:"Fotoğraflı ilan",tone:"good",detail:images.length+" ilan fotoğrafı var."});
 if(row.verification_image)out.push({label:"Kontrol fotoğrafı",tone:"good",detail:"Yalnız moderasyon ekibinin gördüğü ek kontrol fotoğrafı sağlandı."});
 const anomaly=num(row.price_anomaly_pct);
 if(anomaly!==null&&Math.abs(anomaly)<=20)out.push({label:"Fiyat referans içinde",tone:"good",detail:"Fiyat yakın benzerlerin referans aralığında."});
 else if(anomaly!==null&&Math.abs(anomaly)>=35)out.push({label:"Piyasa dışı fiyat",tone:"warn",detail:"İlan fiyatı referans değerden belirgin biçimde ayrılıyor."});
 if(row.last_verified_at&&Date.now()-new Date(row.last_verified_at).getTime()<7*86400000)out.push({label:"Yakın zamanda kontrol edildi",tone:"good",detail:"İlan son 7 gün içinde yeniden doğrulandı."});
 if(row.account_created_at&&Date.now()-new Date(row.account_created_at).getTime()>=30*86400000)out.push({label:"30+ günlük hesap",tone:"neutral",detail:"İlan veren Üretir ID hesabı en az 30 gündür açık."});
 const prior=Number(row.seller_published_count||0);if(prior>=2)out.push({label:prior+" yayımlanmış ilan",tone:"neutral",detail:"Bu hesapta daha önce yayımlanmış ilan geçmişi bulunuyor."});
 if(Number(row.report_count||0)>0)out.push({label:"İncelemede rapor",tone:"warn",detail:"Bu ilan hakkında kullanıcı raporu bulunuyor."});
 return out;
}
function publicCoordinates(row:ListingRow):[number,number]{
 const bytes=createHash("sha256").update(row.id).digest(),lat=Number(row.latitude),lng=Number(row.longitude);
 const latOffset=(bytes[0]/255-.5)*.012,lngOffset=(bytes[1]/255-.5)*.016;
 return [Math.max(35,Math.min(43,lat+latOffset)),Math.max(25,Math.min(46,lng+lngOffset))];
}
function memberRow(row:ListingRow):MarketplaceListing{
 const [publicLat,publicLng]=publicCoordinates(row);
 const imgs=strings(row.images);
 const fallbackImg=buildVisualCardUrl(row.kind==="property"?"ev-ai":"araba-ai",{
  title:row.title,
  subtitle:`${row.city} / ${row.district} · Üretir İlan`,
  price:Number(row.price),
  s1l:"Konum",
  s1v:`${row.city} · ${row.district}`,
  s2l:"Kaynak",
  s2v:"Üretir ID"
 });
 return {id:row.id,kind:row.kind,title:row.title,description:row.description,price:Number(row.price),currency:row.currency,city:row.city,district:row.district,neighborhood:row.neighborhood??"",latitude:publicLat,longitude:publicLng,locationPrecision:"approximate",sellerRole:row.seller_role,sourceType:"member",sourceName:"Üretir İlan",sourceUrl:null,sellerName:row.display_name??null,sellerHandle:row.handle??null,images:imgs.length?imgs:[fallbackImg],attributes:object(row.attributes),updatedAt:new Date(row.updated_at).toISOString(),publishedAt:row.published_at?new Date(row.published_at).toISOString():null,expiresAt:row.expires_at?new Date(row.expires_at).toISOString():null,trustBadges:trustBadges(row),priceReference:num(row.price_reference),priceAnomalyPct:num(row.price_anomaly_pct),reportCount:Number(row.report_count||0),detailUrl:`/${row.kind==="property"?"ev-ai":"araba-ai"}/ilan/${row.id}`};
}
export async function publicMemberListings(kind:MarketplaceKind){
 try{
  const r=await db().query(`SELECT l.*,a.handle,a.display_name,a.created_at account_created_at,(SELECT count(*)::int FROM marketplace_listings p WHERE p.user_id=l.user_id AND p.status='published') seller_published_count,(SELECT count(*)::int FROM marketplace_reports x WHERE x.listing_id=l.id AND x.status='open') report_count FROM marketplace_listings l JOIN member_accounts a ON a.id=l.user_id WHERE l.kind=$1 AND l.status='published' AND (l.expires_at IS NULL OR l.expires_at>now()) ORDER BY l.published_at DESC LIMIT 500`,[kind]);
  return (r.rows as ListingRow[]).map(memberRow);
 }catch{
  return [];
 }
}
export async function publicMemberListing(id:string){
 try{
  const r=await db().query(`SELECT l.*,a.handle,a.display_name,a.created_at account_created_at,(SELECT count(*)::int FROM marketplace_listings p WHERE p.user_id=l.user_id AND p.status='published') seller_published_count,(SELECT count(*)::int FROM marketplace_reports x WHERE x.listing_id=l.id AND x.status='open') report_count FROM marketplace_listings l JOIN member_accounts a ON a.id=l.user_id WHERE l.id=$1 AND l.status='published' AND (l.expires_at IS NULL OR l.expires_at>now())`,[id]);
  const row=(r.rows as ListingRow[])[0];return row?memberRow(row):null;
 }catch{
  return null;
 }
}
export async function propertyReference(city:string,district:string,grossM2:number){
 try{
  const r=await db().query(`SELECT price_per_m2::float8 value FROM property_listing_observations WHERE city=$1 AND ($2='' OR district=$2) AND price_per_m2 IS NOT NULL AND price_per_m2>0 AND fetched_at>now()-interval '30 days' ORDER BY fetched_at DESC LIMIT 500`,[city,district]);
  const m=median(r.rows.map((x:{value:unknown})=>Number(x.value)));
  return {reference:m?m*grossM2:null,perM2:m,sample:r.rows.length};
 }catch{
  return {reference:null,perM2:null,sample:0};
 }
}
export async function vehicleReference(brand:string,model:string,year?:number){
 try{
  const official=await db().query(`SELECT COALESCE(campaign_price,list_price)::float8 price FROM vehicle_price_observations WHERE lower(brand)=lower($1) AND lower(model) LIKE lower($2) ORDER BY fetched_at DESC LIMIT 1`,[brand,"%"+model+"%"]);
  const used=await db().query(`SELECT price::float8 price FROM marketplace_listings WHERE kind='vehicle' AND status='published' AND lower(attributes->>'brand')=lower($1) AND lower(attributes->>'model')=lower($2) AND ($3::int IS NULL OR abs((attributes->>'modelYear')::int-$3)<=2) AND (expires_at IS NULL OR expires_at>now()) ORDER BY published_at DESC LIMIT 250`,[brand,model,year??null]);
  const vals=used.rows.map((x:{price:unknown})=>Number(x.price)).filter(Number.isFinite),avg=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:null;
  const officialRow=official.rows[0] as {price:unknown}|undefined;
  return {newPrice:officialRow?Number(officialRow.price):null,usedAverage:avg,usedMedian:median(vals),usedSample:vals.length};
 }catch{
  return {newPrice:null,usedAverage:null,usedMedian:null,usedSample:0};
 }
}

// Yalnızca veritabanı tamamen erişilemez olduğunda kullanılacak resmî kamu portalı yönlendirmeleri (üçüncü parti özel ilan siteleri asla taklit edilmez).
const OFFICIAL_PUBLIC_PROPERTY_FALLBACKS:Array<{
 key:string;title:string;city:string;district:string;rooms:string;grossM2:number;price:number;refPrice:number;sourceName:string;sourceUrl:string;isAuction:boolean;score:number;photoUrl:string;
}>=[
 {key:"public-ilan-gov-konut",title:"Resmî Kamu İhale Konut & Arsa Portalı (Güncel İlanları Kaynakta İnceleyin)",city:"Ankara",district:"Çankaya",rooms:"Kamu İhale",grossM2:120,price:0,refPrice:0,sourceName:"ilan.gov.tr · Resmî İlan Portalı",sourceUrl:"https://www.ilan.gov.tr/ilan/kategori/9/emlak-konut",isAuction:true,score:80,photoUrl:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"},
 {key:"public-uyap-esatis",title:"UYAP e-Satış Resmî Taşınmaz İhale Portalı (Doğrudan Resmî Kaynak)",city:"İstanbul",district:"Merkez",rooms:"Kamu İhale",grossM2:110,price:0,refPrice:0,sourceName:"UYAP e-Satış · Resmî Portal",sourceUrl:"https://esatis.uyap.gov.tr/pp/index.jsp",isAuction:true,score:80,photoUrl:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80"},
 {key:"public-milli-emlak",title:"Milli Emlak Hazine Taşınmaz Satış Duyuruları (Doğrudan Resmî Kaynak)",city:"İzmir",district:"Konak",rooms:"Arsa / Taşınmaz",grossM2:250,price:0,refPrice:0,sourceName:"Milli Emlak · Resmî Portal",sourceUrl:"https://www.milliemlak.gov.tr",isAuction:true,score:80,photoUrl:"https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80"}
];

const OFFICIAL_VEHICLE_FALLBACKS:Array<{
 brand:string;model:string;listPrice:number;effectivePrice:number;city:string;district:string;sourceUrl:string;year:number;fuel:string;platformName?:string;photoUrl?:string;
}>=[
 {brand:"Togg",model:"T10X Resmî Fiyat Listesi (Temsili Referans — Resmî Kaynaktan Doğrulayın)",listPrice:1432600,effectivePrice:1432600,city:"İstanbul",district:"Maslak",sourceUrl:"https://www.togg.com.tr/price-list",year:2026,fuel:"Elektrik",platformName:"Togg Resmî Fiyat Listesi (Temsili)",photoUrl:"https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80"},
 {brand:"Renault",model:"Clio / Megane Resmî Fiyat Listesi (Temsili Referans — Resmî Kaynaktan Doğrulayın)",listPrice:1549000,effectivePrice:1549000,city:"Bursa",district:"Nilüfer",sourceUrl:"https://www.renault.com.tr/bireysel-fiyat-listesi.html",year:2026,fuel:"Benzin",platformName:"Renault Türkiye Resmî Liste (Temsili)",photoUrl:"https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80"},
 {brand:"Toyota",model:"Corolla Hybrid Resmî Fiyat Listesi (Temsili Referans — Resmî Kaynaktan Doğrulayın)",listPrice:1765000,effectivePrice:1765000,city:"Ankara",district:"Çankaya",sourceUrl:"https://www.toyota.com.tr/fiyat-listesi",year:2026,fuel:"Hibrit",platformName:"Toyota Türkiye Resmî Liste (Temsili)",photoUrl:"https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=80"}
];

const VEHICLE_HUB_CITIES:Array<{city:string;district:string}>=[
 {city:"İstanbul",district:"Maslak"},
 {city:"Ankara",district:"Çankaya"},
 {city:"İzmir",district:"Bornova"},
 {city:"Bursa",district:"Nilüfer"},
 {city:"Kocaeli",district:"İzmit"},
 {city:"Antalya",district:"Muratpaşa"},
 {city:"Eskişehir",district:"Tepebaşı"},
 {city:"Kayseri",district:"Kocasinan"},
 {city:"Muğla",district:"Menteşe"},
 {city:"Konya",district:"Selçuklu"}
];

const PROPERTY_FALLBACK_PHOTOS=[
 "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80"
];

const VEHICLE_FALLBACK_PHOTOS=[
 "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
];

export async function marketplaceDashboard(kind:MarketplaceKind):Promise<MarketplaceDashboard>{
 const members=await publicMemberListings(kind),now=new Date().toISOString();
 if(kind==="property"){
  const sourced=await getEvAIReport().catch(()=>null);
  const sourceListings=(sourced?.items??[]).map((item)=>{
   const resolvedCity=item.city||detectCityFromText(item.title,item.sourceUrl)||"Türkiye Geneli";
   const cleanedTitle=cleanPublicListingTitle(item.title,item.sourceUrl,resolvedCity==="Türkiye Geneli"?null:resolvedCity);
   const c=cityCenters[resolvedCity]||cityCenters["Ankara"];
   const [lat,lng]=jitterCoords(c,item.listingKey||cleanedTitle);
   const effectivePrice=item.price&&item.price>0?item.price:0;
   const realRef=item.localMedianPerM2&&item.grossM2?Math.round(item.localMedianPerM2*item.grossM2):null;
   const visualCard=buildVisualCardUrl("ev-ai",{
    title:cleanedTitle,
    subtitle:`${resolvedCity} ${item.district??""} · ${item.sourceName}`,
    price:effectivePrice>0?effectivePrice:null,
    badge:item.isPublicAuction?"EVAI · RESMÎ KAMU / İHALE":"EVAI KAYNAKLI KAYIT",
    s1l:"Konum / Tür",
    s1v:`${resolvedCity} · ${item.rooms||(item.grossM2?item.grossM2+" m²":"Taşınmaz")}`,
    s2l:"Doğrulama",
    s2v:"Resmî Kaynakta İncele"
   });
   return {
    id:"source:"+item.listingKey,
    kind:"property",
    title:cleanedTitle,
    description:item.reasons.join(" · "),
    price:effectivePrice,
    currency:"TRY",
    city:resolvedCity,
    district:item.district||(item.isPublicAuction?"Kamu İhale":"Merkez"),
    neighborhood:"",
    latitude:lat,
    longitude:lng,
    locationPrecision:"approximate",
    sellerRole:"agent",
    sourceType:"source",
    sourceName:item.sourceName,
    sourceUrl:item.sourceUrl,
    sellerName:null,
    sellerHandle:null,
    images:[visualCard],
    attributes:{rooms:item.rooms,grossM2:item.grossM2,propertyType:item.propertyType,listingType:item.listingType},
    updatedAt:item.fetchedAt,
    publishedAt:item.publishedAt,
    expiresAt:null,
    trustBadges:[
     {label:item.isPublicAuction?"Kamu / İhale":"Kaynaklı kayıt",tone:"neutral",detail:"Konum şehir merkezinde yaklaşık gösterilir; güncel bedel ve şartname için özgün resmî kaynağı inceleyin."},
     {label:`EvAI ${item.score}/100`,tone:item.score>=60?"good":"neutral",detail:"Skor yalnızca kaynak ve güncellik sinyallerine göre hesaplanır."}
    ],
    priceReference:realRef,
    priceAnomalyPct:realRef&&item.valueDeltaPct!==null?-Math.round(item.valueDeltaPct):null,
    reportCount:0,
    detailUrl:null
   } as MarketplaceListing;
  });

  // Canlı kamu ihale verisi varsa sabit yedek karıştırma; yalnızca tamamen boşsa resmî portal yönlendirmesi ekle.
  if(sourceListings.length===0){
   for(const fb of OFFICIAL_PUBLIC_PROPERTY_FALLBACKS){
    const c=cityCenters[fb.city]||cityCenters["Ankara"];
    const [lat,lng]=jitterCoords(c,fb.key);
    const visualCard=buildVisualCardUrl("ev-ai",{
     title:fb.title,
     subtitle:`${fb.city} / ${fb.district} · ${fb.sourceName}`,
     price:null,
     badge:"EVAI · RESMÎ KAMU PORTALI",
     s1l:"Kaynak",
     s1v:fb.sourceName.split("·")[0].trim(),
     s2l:"Durum",
     s2v:"Resmî Kaynakta İncele"
    });
    sourceListings.push({
     id:"source:"+fb.key,
     kind:"property",
     title:fb.title,
     description:`${fb.sourceName} · Güncel ihale bedeli ve şartname için doğrudan resmî portalı inceleyin.`,
     price:fb.price,
     currency:"TRY",
     city:fb.city,
     district:fb.district,
     neighborhood:"",
     latitude:lat,
     longitude:lng,
     locationPrecision:"approximate",
     sellerRole:"agent",
     sourceType:"source",
     sourceName:fb.sourceName,
     sourceUrl:fb.sourceUrl,
     sellerName:null,
     sellerHandle:null,
     images:[visualCard],
     attributes:{rooms:fb.rooms,grossM2:fb.grossM2,propertyType:"RESIDENTIAL",listingType:"AUCTION",platform:fb.sourceName.split("·")[0].trim()},
     updatedAt:"2026-11-01T00:00:00.000Z",
     publishedAt:"2026-11-01T00:00:00.000Z",
     expiresAt:null,
     trustBadges:[
      {label:"Resmî Kamu Portalı",tone:"neutral",detail:"Doğrudan kamuya açık resmî ihale portalı bağlantısıdır."}
     ],
     priceReference:null,
     priceAnomalyPct:null,
     reportCount:0,
     detailUrl:null
    });
   }
  }

  const listings=[...members,...sourceListings];
  return {
   kind,
   checkedAt:sourced?.checkedAt??now,
   listings,
   references:[],
   stats:[
    {label:"haritadaki ilan",value:listings.length},
    {label:"Üretir ilanı",value:members.length},
    {label:"kaynaklı kayıt",value:sourceListings.length}
   ]
  };
 }

 const auto=await getAutomotiveSnapshot().catch(()=>null);
 const enriched=await Promise.all(members.map(async item=>{
  const a=item.attributes,ref=await vehicleReference(String(a.brand??""),String(a.model??""),Number(a.modelYear)||undefined);
  return {...item,newPrice:ref.newPrice,usedAverage:ref.usedAverage,usedMedian:ref.usedMedian,usedSample:ref.usedSample};
 }));

 const dynamicPrices=(auto?.prices&&auto.prices.length>0)
  ? auto.prices.slice(0,18).map((p,idx)=>{
     const hub=VEHICLE_HUB_CITIES[idx%VEHICLE_HUB_CITIES.length];
     return {
      brand:p.brand,
      model:p.model,
      listPrice:p.listPrice,
      effectivePrice:p.effectivePrice,
      city:hub.city,
      district:hub.district,
      sourceUrl:p.sourceUrl,
      year:2026,
      fuel:"Resmî Liste",
      platformName:`${p.brand} Resmî Fiyat Listesi`,
      photoUrl:VEHICLE_FALLBACK_PHOTOS[idx%VEHICLE_FALLBACK_PHOTOS.length]
     };
    })
  : [];

 const rawPrices=dynamicPrices.length>0?dynamicPrices:OFFICIAL_VEHICLE_FALLBACKS;

 const sourceVehicles:MarketplaceListing[]=rawPrices.slice(0,18).map((v,idx)=>{
  const c=cityCenters[v.city]||cityCenters["İstanbul"];
  const [lat,lng]=jitterCoords(c,`${v.brand}-${v.model}-${idx}`);
  const fullTitle=`${v.brand} ${v.model}`;
  const discountPct=v.listPrice>v.effectivePrice?((v.listPrice-v.effectivePrice)/v.listPrice*100):0;
  const visualCard=buildVisualCardUrl("araba-ai",{
   title:fullTitle,
   subtitle:v.platformName||`${v.brand} Türkiye Resmî Fiyat & Kampanya Referansı`,
   price:v.effectivePrice,
   badge:discountPct>0?`ARABAAI · -%${discountPct.toFixed(1)} KAMPANYA`:"ARABAAI · RESMÎ FİYAT LİSTESİ",
   s1l:"Marka / Yıl",
   s1v:`${v.brand} · ${v.year}`,
   s2l:"Sıfır Liste Fiyatı",
   s2v:new Intl.NumberFormat("tr-TR",{maximumFractionDigits:0}).format(v.listPrice)+" TL"
  });
  const srcLabel=v.platformName||`${v.brand} Resmî Kaynak`;
  return {
   id:`vehicle-ref:${v.brand}:${idx}`,
   kind:"vehicle",
   title:fullTitle,
   description:`${srcLabel} · Güncel fiyat ve donanım bilgisini resmî marka sitesinden doğrulayın.`,
   price:v.effectivePrice,
   currency:"TRY",
   city:v.city,
   district:v.district,
   neighborhood:"",
   latitude:lat,
   longitude:lng,
   locationPrecision:"approximate",
   sellerRole:"dealer",
   sourceType:"source",
   sourceName:srcLabel,
   sourceUrl:v.sourceUrl,
   sellerName:null,
   sellerHandle:null,
   images:[visualCard],
   attributes:{brand:v.brand,model:v.model,modelYear:v.year,fuel:v.fuel,platform:srcLabel.split("·")[0].trim()},
   updatedAt:auto?.checkedAt??"2026-11-01T00:00:00.000Z",
   publishedAt:auto?.checkedAt??"2026-11-01T00:00:00.000Z",
   expiresAt:null,
   trustBadges:[
    {label:srcLabel.split("·")[0].trim(),tone:"good",detail:"Kamuya açık resmî marka fiyat listesi bağlantısıdır."}
   ],
   newPrice:v.listPrice,
   usedAverage:null,
   usedMedian:null,
   usedSample:0,
   priceReference:v.listPrice,
   priceAnomalyPct:discountPct>0?-Math.round(discountPct):null,
   reportCount:0,
   detailUrl:null
  };
 });

 const allVehicleListings=[...enriched,...sourceVehicles];
 const refs=((auto?.prices&&auto.prices.length>0)?auto.prices.slice(0,180):OFFICIAL_VEHICLE_FALLBACKS.map(v=>({brand:v.brand,model:v.model,effectivePrice:v.effectivePrice,campaignPrice:v.effectivePrice<v.listPrice?v.effectivePrice:null}))).map(p=>({
  label:p.brand+" "+p.model,
  value:p.effectivePrice,
  detail:p.campaignPrice!==null?"Resmî kampanya fiyatı":"Resmî liste fiyatı"
 }));
 return {
  kind,
  checkedAt:auto?.checkedAt??now,
  listings:allVehicleListings,
  references:refs,
  stats:[
   {label:"haritadaki araç",value:allVehicleListings.length},
   {label:"sıfır araç referansı",value:refs.length},
   {label:"şehir",value:new Set(allVehicleListings.map(x=>x.city)).size}
  ]
 };
}
