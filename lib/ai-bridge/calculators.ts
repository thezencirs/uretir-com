import type {OfficialSourceLink,UnitPriceItemInput,UnitPriceComparisonResult,RoomMaterialInput,RoomMaterialResult,ExportCostInput,ExportCostResult,ChecklistPlannerInput,ChecklistPlannerItem} from "./types";

function source(id:string,institution:string,url:string):OfficialSourceLink{
 return {id,institution,url,title:institution+" resmî sitesi",verifiedAt:"2026-12-20"};
}
export const OFFICIAL_SOURCES:OfficialSourceLink[]=[
 source("kosgeb","KOSGEB","https://www.kosgeb.gov.tr/"),
 source("tubitak","TÜBİTAK","https://tubitak.gov.tr/tr/"),
 source("ticaret","T.C. Ticaret Bakanlığı","https://ticaret.gov.tr/"),
 source("bddk","BDDK","https://www.bddk.gov.tr/"),
 source("tuik","TÜİK","https://www.tuik.gov.tr/")
];
const positive=(n:number)=>Number.isFinite(n)&&n>0;
const nonnegative=(n:number)=>Number.isFinite(n)&&n>=0;
const count=(n:number)=>Number.isSafeInteger(n)&&n>0;
const fmt=(n:number)=>n.toLocaleString("tr-TR",{maximumSignificantDigits:10});
const caution=" Eksik bilgiyi önce sor. Bilgi uydurma.";

export function compareUnitPrices(items:UnitPriceItemInput[]):UnitPriceComparisonResult{
 const fail=(error:string):UnitPriceComparisonResult=>({valid:false,error,rows:[],savingsPercent:0,formulaNote:"",aiTask:""});
 if(items.length<2)return fail("En az iki ürün gir.");
 const rows=items.map(({id,label,unit,quantity,price,packCount=1})=>{
 const baseUnitLabel=({g:"kg",kg:"kg",ml:"L",L:"L",adet:"adet"})[unit];
 const totalBaseUnits=quantity*packCount/(unit==="g"||unit==="ml"?1000:1);
 return {id,label,totalBaseUnits,baseUnitLabel,unitPrice:price/totalBaseUnits,isBestValue:false,percentMoreExpensive:0};
 });
 if(rows.some(r=>!r.baseUnitLabel||r.baseUnitLabel!==rows[0].baseUnitLabel))return fail("Ağırlık, hacim ve adet birimleri birbiriyle karşılaştırılamaz.");
 if(items.some(i=>!positive(i.price)||!positive(i.quantity)||!count(i.packCount??1))||rows.some(r=>!positive(r.unitPrice)||!positive(r.totalBaseUnits)))return fail("Fiyat ve miktar pozitif, paket sayısı pozitif tam sayı olmalı.");
 const prices=rows.map(r=>r.unitPrice);
 const min=Math.min(...prices),max=Math.max(...prices);
 for(const r of rows){
 r.isBestValue=Math.abs(r.unitPrice-min)<=min*1e-12;
 r.percentMoreExpensive=r.isBestValue?0:(r.unitPrice-min)/min*100;
 }
 const bestLabel=rows.filter(r=>r.isBestValue).map(r=>r.label).join(", ");
 const savingsPercent=(max-min)/max*100;
 const formulaNote="Birim fiyat = toplam fiyat / (paket sayısı × tek paket miktarı). Gram ve ml değerleri 1000’e bölünür. Fark en ucuza, tasarruf en pahalıya göre hesaplanır.";
 return {valid:true,rows,bestLabel,savingsPercent,formulaNote,aiTask:items.map(i=>i.label+" — "+(i.packCount??1)+" × "+i.quantity+" "+i.unit+", toplam "+i.price+" TL").join("\n")+"\nBirim fiyatları karşılaştır. En avantajlı seçeneği ve en pahalıya göre tasarrufu göster."+caution};
}

export function calculateRoomMaterial(i:RoomMaterialInput):RoomMaterialResult{
 const {mode,widthMeters:w,lengthMeters:l,heightMeters:h,openingsAreaSqm:o,coats,coverageSqmPerUnit:coverage,wastePercent:waste,unitLabel}=i;
 const paint=mode==="boya";
 const fail=(error:string):RoomMaterialResult=>({valid:false,error,grossAreaSqm:0,netAreaSqm:0,effectiveAreaSqm:0,unitsNeeded:0,unitLabel,formulaNote:"",aiTask:""});
 if(![w,l,coverage].every(positive)||!nonnegative(waste)||(paint&&(!positive(h)||!nonnegative(o)||!count(coats))))return fail("Ölçüler ve kaplama alanı pozitif, kat sayısı pozitif tam sayı olmalı. Fire ve boşluk negatif olamaz.");
 const grossAreaSqm=paint?2*(w+l)*h:w*l;
 const netAreaSqm=grossAreaSqm-(paint?o:0);
 if(!positive(netAreaSqm))return fail("Boşluklar duvar alanından küçük olmalı.");
 const effectiveAreaSqm=netAreaSqm*(paint?coats:1)*(100+waste)/100;
 const unitsNeeded=Math.ceil(effectiveAreaSqm/coverage);
 if(!count(unitsNeeded))return fail("Ölçüleri ve kaplama alanını kontrol et.");
 const formulaNote=(paint?`Duvar alanı = 2 × (${w} + ${l}) × ${h} − ${o}`:`Zemin alanı = ${w} × ${l}`)+` = ${fmt(netAreaSqm)} m². ${paint?coats+" kat ve ":""}%${waste} fire ile ${fmt(effectiveAreaSqm)} m². ${coverage} m²/${unitLabel} değerine bölüp yukarı yuvarlayınca ${unitsNeeded} ${unitLabel} gerekir.`;
 return {valid:true,grossAreaSqm,netAreaSqm,effectiveAreaSqm,unitsNeeded,unitLabel,formulaNote,aiTask:mode+" hesabımı kontrol et ve alışveriş listesi çıkar. "+formulaNote+caution};
}

function item(id:string,group:string,title:string,detail:string,required=true):ChecklistPlannerItem{
 return {id,group,title,detail,required};
}
export const TESVIK_CHECKLIST_ITEMS:ChecklistPlannerItem[]=[
 item("status","İşletme","Kuruluş durumu","Kuruluş tarihini veya planlanan aşamayı yaz."),
 item("sector","İşletme","Faaliyet alanı","Faaliyet kodunu kayıtlarınla karşılaştır."),
 item("call","Başvuru","Güncel çağrı","Resmî metinde başvuru tarihlerini ve koşulları kontrol et."),
 item("goal","Proje","Proje hedefi","Sorunu ve ölçülebilir sonucu yaz."),
 item("budget","Proje","Gider dökümü","Her kalem için miktar ve tahmini maliyeti ayır."),
 item("fund","Proje","Finansman","Ödemelerin hangi kaynakla karşılanacağını belirle."),
 item("docs","Başvuru","Belgeler","Çağrıda istenen belgelerin güncelliğini kontrol et."),
 item("review","Başvuru","İkinci okuma","Taslağı bir çalışma arkadaşına okut.",false)
];
export const IHRACAT_CHECKLIST_ITEMS:ChecklistPlannerItem[]=[
 item("product","Ürün","Ürün tanımı","Malzemeyi, kullanım alanını ve ölçüyü yaz."),
 item("code","Ürün","Gümrük kodu","Tarife kodunu uzmanla doğrula."),
 item("market","Pazar","Hedef ülke","Ülkenin ithalat ve etiket kurallarını incele."),
 item("buyer","Pazar","Alıcı kontrolü","Firma kaydını ve yetkiliyi doğrula."),
 item("delivery","Sevkiyat","Teslim şekli","Teslim noktasını ve masraf paylaşımını yaz."),
 item("payment","Satış","Ödeme koşulları","Para birimi, vade ve ödeme yöntemini belirle."),
 item("papers","Sevkiyat","Sevk belgeleri","Gerekli belgeleri taşıyıcı ve müşavirle kontrol et."),
 item("sample","Satış","Numune","Gerekirse numune onayını kaydet.",false)
];
function readiness(input:ChecklistPlannerInput,items:ChecklistPlannerItem[],topic:string){
 const checked=new Set(input.checkedIds);
 const remaining=items.filter(i=>!checked.has(i.id));
 const completedCount=items.length-remaining.length;
 return {completedCount,readinessPercent:Math.round(completedCount/items.length*100),missingRequired:remaining.filter(i=>i.required),
 aiTask:input.profileLabel+" için "+topic+" hazırlığımı incele. "+(remaining.length?"Kalan işleri önceliklendir — "+remaining.map(i=>i.title+(i.required?"":" (isteğe bağlı)")).join(", "):"Son kontrol soruları hazırla.")+" Güncel resmî kaynaktan doğrulanacak koşulları ayır."+caution};
}
export const buildTesvikReadinessTask=(input:ChecklistPlannerInput)=>readiness(input,TESVIK_CHECKLIST_ITEMS,"teşvik");
export const buildIhracatReadinessTask=(input:ChecklistPlannerInput)=>readiness(input,IHRACAT_CHECKLIST_ITEMS,"ilk ihracat");

export function calculateExportCost(i:ExportCostInput):ExportCostResult{
 const {quantity:q,unitProductionCost:u,packagingTotal:p,domesticLogistics:d,customsAndDocs:b,freightAndInsurance:f,targetMarginPercent:m,currency}=i;
 const totalFobCost=q*u+p+d+b,totalCifCost=totalFobCost+f;
 const unitFobCost=totalFobCost/q,unitCifCost=totalCifCost/q;
 const suggestedUnitFobPrice=unitFobCost*100/(100-m),suggestedUnitCifPrice=unitCifCost*100/(100-m);
 if(!count(q)||![u,p,d,b,f,m,totalCifCost,suggestedUnitCifPrice].every(nonnegative)||m>=100)
 return {valid:false,error:"Adet pozitif tam sayı, giderler sıfır veya üzeri, kâr marjı %0 ile %100 arasında (%100 hariç) olmalı.",totalFobCost:0,totalCifCost:0,unitFobCost:0,unitCifCost:0,suggestedUnitFobPrice:0,suggestedUnitCifPrice:0,formulaNote:"",aiTask:""};
 const formulaNote=`FOB maliyeti = üretim (${q} × ${u}) + ambalaj (${p}) + iç taşıma (${d}) + gümrük ve belgeler (${b}). CIF maliyeti = FOB + navlun ve sigorta (${f}). Birim fiyat = toplam maliyet / ${q} / (1 − ${m}/100). Tüm tutarlar ${currency}. Kâr marjı satış fiyatı üzerinden hesaplanır.`;
 return {valid:true,totalFobCost,totalCifCost,unitFobCost,unitCifCost,suggestedUnitFobPrice,suggestedUnitCifPrice,formulaNote,aiTask:formulaNote+" Birim teklif fiyatlarını kontrol et. Eksik olabilecek masrafları ayrı listele."+caution};
}
