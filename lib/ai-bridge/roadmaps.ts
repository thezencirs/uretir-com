import type {AiBridgeProfileRoadmap,AiBridgeProfileId} from "./types";
import {AI_BRIDGE_CHANNELS} from "./templates";

type Step=[string,string,keyof typeof AI_BRIDGE_CHANNELS];
function path(id:AiBridgeProfileId,label:string,tagline:string,steps:[Step,Step,Step]):AiBridgeProfileRoadmap{
 return {id,label,tagline,description:steps.map(s=>s[0]).join(" "),steps:steps.map(([summary,sampleTask,key],i)=>{
 const c=AI_BRIDGE_CHANNELS[key];
 return {id:id+"-"+(i+1),stepNumber:i+1,title:["1. İlk 2 Dakika","2. Gerçek İhtiyaç","3. Kendi Düzenin"][i],durationLabel:["2 dakika","5 dakika","10 dakika"][i],summary,sampleTask,targetHref:c.href,targetLabel:c.name};
 })};
}
export const AI_BRIDGE_ROADMAPS:AiBridgeProfileRoadmap[]=[
 path("ogrenci","Öğrenci","Örnekten tekrara",[
 ["Küçük bir konuyla başla.","Kesirleri bir elma üzerinden anlat ve bana tek soru sor.","uretir"],
 ["Takıldığın yeri bul.","Bana zorlandığım konuyu sor. Cevabıma göre üç alıştırma hazırla.","uretir"],
 ["Tekrar günlerini seç.","Ders saatlerimi sor ve haftama kısa tekrarlar ile dinlenme araları ekle.","uretir"]]),
 path("calisan","Çalışan","Gününü sadeleştir",[
 ["Bir mesaj yaz.","Yarınki görüşmeyi öğleden sonraya almak için kısa bir rica yaz.","insan"],
 ["Kararları ayır.","Toplantı notlarımı iste. Yalnızca yazılı kararları ve sorumluları listele.","uretir"],
 ["Haftayı gözden geçir.","Her cuma kullanacağım biten işler, engeller ve sonraki adımlar çizelgesi hazırla.","uretir"]]),
 path("isletme","İşletme","Giderden teklife",[
 ["Giderleri tanı.","Bir fırının sabit ve değişken giderlerini örneklerle ayır.","finans"],
 ["Başvuruya hazırlan.","Sektörümü sor ve destek görüşmesine götüreceğim beş soru yaz.","tesvik"],
 ["Tekliflerini izle.","Yurt dışı tekliflerimi müşteri kodu, para birimi ve takip tarihine göre izlemek için boş tablo kur.","ihracat"]]),
 path("gunluk","Günlük yaşam","Alışverişi kolaylaştır",[
 ["Fiyatları kıyasla.","250 gramı 40 TL ve kilosu 150 TL olan çayı kilo fiyatına göre kıyasla.","fiyat"],
 ["Eksikleri bul.","Dolabımdakileri ve alerjilerimi sor. İki akşam için eksik malzemeleri listele.","indirim"],
 ["Bütçeni izle.","Haftalık market sınırımı sor. Harcanan ve kalan tutarı izlemek için tablo yap.","finans"]]),
 path("tasarim","Tasarım","Ölçüden uygulamaya",[
 ["Alanı bul.","3 metreye 4 metre bir odanın zemin alanını işlemle göster.","mimar"],
 ["Malzemeyi belirle.","Kutu alanını ve fireyi sor. 12 metrekare için parke kutusu sayısını hesapla.","mimar"],
 ["Teklifleri sakla.","Tadilat tekliflerimi malzeme, işçilik, tarih ve toplam bedele göre izleyeceğim tabloyu kur.","fiyat"]])
];
