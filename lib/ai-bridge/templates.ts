import type { AiBridgeIntentMeta, AiBridgeChannelSuggestion, AiBridgeTaskTemplate, AiBridgeIntent, AiBridgeProfileId } from "./types";

function channel(name:string, href:string, reason:string, accent="#0284c7"):AiBridgeChannelSuggestion {
  return {name:name+"AI",href:"/"+href+"-ai",reason,accent,live:true};
}

export const AI_BRIDGE_CHANNELS:Record<string,AiBridgeChannelSuggestion> = {
 haber:channel("Haber","haber","Haberin kaynağını araştır."),
 finans:channel("Finans","finans","Bütçenin ayrıntılarını incele.","#059669"),
 puan:channel("Puan","puan","Kart kampanyalarının koşullarını karşılaştır."),
 indirim:channel("İndirim","indirim","Alışveriş fırsatlarını incele."),
 araba:channel("Araba","araba","Araç seçeneklerini değerlendir."),
 ev:channel("Ev","ev","Konut seçeneklerini incele."),
 spor:channel("Spor","spor","Spor gündemini takip et."),
 oyun:channel("Oyun","oyun","Kısa bir oyun molası ver."),
 fiyat:channel("Fiyat","fiyat","Birim fiyatları karşılaştır."),
 mimar:channel("Mimar","mimar","Mekân ve malzeme seçeneklerini araştır."),
 tesvik:channel("Teşvik","tesvik","Destek başvuruna hazırlan."),
 ihracat:channel("İhracat","ihracat","Yurt dışı satışına hazırlan."),
 guzel:channel("Güzel","guzel","Bakım önerilerini incele."),
 insan:channel("İnsan","insan","İletişim konusunda fikir al."),
 magazin:channel("Magazin","magazin","Magazin gündemine bak."),
 uretir:channel("Üretir","uretir","Fikrini adım adım geliştir.","#7c3aed"),
};

function task(id:string,title:string,intent:AiBridgeIntent,profile:AiBridgeProfileId,key:string,words:string,sampleInput:string,action:string,fields:string):AiBridgeTaskTemplate {
 const c=AI_BRIDGE_CHANNELS[key];
 const missingFields=fields.split(", ");
 return {id,title,intent,profiles:[profile],keywords:words.split("|"),sampleInput,
 taskTemplate:"İsteğim ve bilgilerim\n{input}\n\nGerekli bilgi eksikse önce bana sor ve yanıtımı bekle. Bilgi uydurma. "+action,
 explanation:action,missingFields,tips:["Daha net bir sonuç için şu bilgileri ekle — "+fields+"."],
 suggestedChannelHref:c.href,suggestedChannelName:c.name};
}

export const AI_BRIDGE_TEMPLATES:AiBridgeTaskTemplate[]=[
 task("dilekce","Dilekçe","yazmak","gunluk","uretir","dilekçe|belediye|itiraz","Sokak lambası için belediyeye dilekçe yaz.","Kuruma hitap et, sorunu ve talebi ayrı paragraflarda yaz. İmza alanını boş bırak.","kurum, talep"),
 task("eposta","İş e-postası","yazmak","calisan","insan","e-posta|eposta|mail|yazışma","Teslim tarihini ertelemek için iş e-postası yaz.","Kısa bir konu satırı yaz. Gerekçeyi açıkla, yeni tarih öner ve onay iste.","alıcı, tarih"),
 task("cv","Özgeçmiş özeti","yazmak","calisan","insan","cv|özgeçmiş","Satış işine başvurmak için CV özeti yaz.","Deneyimimi ve işle ilgili iki becerimi üç cümlede anlat. Yalnızca verdiğim başarıları kullan.","pozisyon, deneyim"),
 task("ders","Sınav özeti","ogrenmek","ogrenci","uretir","ders|sınav|vize|konu özeti","Sınav için fotosentezi özetle.","Beş temel kavramı örneklerle açıkla. Üç soru sor ve cevap anahtarını en sona koy.","sınıf, konu"),
 task("boya","Duvar boyası","hesaplamak","tasarim","mimar","boya|badana","4 metreye 5 metre odamı boyayacağım.","Kapı ve pencereyi duvardan düş. Kat ve fireyi ekleyip litre hesabını ve tam kutu sayısını göster.","yükseklik, açıklıklar, kat sayısı, boya verimi, fire, kutu hacmi"),
 task("zemin","Zemin metrajı","hesaplamak","tasarim","mimar","seramik|parke|metraj|fayans","12 metrekareye kaç kutu parke gerekir?","Zemin alanına fire ekle, kutu alanına böl ve yukarı yuvarla. Artan alanı göster.","alan, fire, kutu başına alan"),
 task("market","Birim fiyat","karsilastirmak","gunluk","fiyat","market|birim fiyat|paket|kilo|gram|kg","Markette 500 gramı 65 TL, kilosu 120 TL olan pirinci kıyasla.","Aynı tür miktarları ortak birime çevir. Birim fiyatları sırala ve pahalı seçeneğe göre tasarrufu göster.","paket sayısı, miktar, toplam fiyat"),
 task("kart","Kart avantajları","karsilastirmak","gunluk","puan","kart|taksit|puan|banka","Kart puanı ile üç taksiti karşılaştır.","Kart numarası veya kişisel bilgi isteme. Ücretleri, kullanılabilir puanı ve ödeme tarihlerini tabloda göster. Alışverişten önce bankanın mobil uygulamasından kampanyaya katılmamı hatırlat.","tutar, kampanya koşulları"),
 task("araba","İkinci el araç","karsilastirmak","gunluk","araba","araba|araç|otomobil|2. el|ikinci el","İki ikinci el araba arasında kaldım.","Bakım geçmişi, hasar ve ilk masrafı kıyasla. Satıcıya soracaklarımı ve uzman kontrolü gerektirenleri ayır.","model yılı, kilometre, fiyat"),
 task("ev","Kiralık ev seçimi","karsilastirmak","gunluk","ev","kira|ev tut|kiralık|konut|ev al","İki kiralık evi ulaşım ve aidata göre kıyasla.","Aylık toplam gideri ve taşınma masrafını ayrı hesapla. Yol süresini ayrıca göster.","kira, aidat, ulaşım"),
 task("tesvik","Destek hazırlığı","planlamak","isletme","tesvik","kosgeb|teşvik|hibe|tübitak","KOSGEB görüşmesine nasıl hazırlanayım?","İş fikrime göre belge ve soru listesi çıkar. Güncel resmî çağrıdan doğrulanacak koşulları işaretle. Destek sözü verme.","sektör, kuruluş aşaması"),
 task("ihracat","İhracat teklifi","yazmak","isletme","ihracat","ihracat|teklif e-postası|yurt dışı teklif|ihracat teklif","İhracat için İngilizce teklif e-postası yaz.","Ürün, miktar, para birimi, teslim yeri ve teklif süresini içeren kısa bir mektup yaz. Sipariş onayı iste.","dil, fiyat, teslim koşulları"),
 task("duyuru","Esnaf duyurusu","uretmek","isletme","indirim","esnaf|sosyal medya|duyuru|kampanya","Fırınım için sosyal medya duyurusu hazırla.","Biri samimi biri kısa iki duyuru yaz. Geçerlilik tarihini ve sipariş yolunu belirt. Gerçek dışı indirim ekleme.","ürün, tarih, sipariş yolu"),
 task("butce","Haftalık bütçe","planlamak","gunluk","finans","bütçe|harcama|birikim","Haftalık bütçemi 2500 TL ile planla.","Zorunlu giderleri çıkar, beklenmeyen masraflara pay ayır ve günlük sınırı göster.","gelir, gider, birikim hedefi"),
 task("yemek","Yemek ve alışveriş","planlamak","gunluk","indirim","yemek|alışveriş listesi|menü|sağlıklı","İki kişi için üç günlük sağlıklı yemek listesi yap.","Ortak malzemelerle dengeli bir menü kur. Evdekileri düşerek reyonlara göre miktarlı alışveriş listesi çıkar.","kişi sayısı, alerjiler, eldeki ürünler"),
 task("bakim","Kişisel bakım","planlamak","gunluk","guzel","bakım rutini|kişisel bakım|cilt|saç","Sabah için kısa bir cilt bakım rutini kur.","Elimdeki ürünlerle basit bir sıra öner. Tahriş riskinde durmamı hatırlat. Tanı koyma.","hassasiyetler, ürünler"),
 task("prova","Zor konuşma provası","ogrenmek","calisan","insan","zor konuşma|prova|anlaşmazlık","Yöneticimle iş yükü hakkında zor konuşma provası yapalım.","Karşı tarafı canlandır. Her turda tek itiraz sun, cevabımı bekle ve daha açık bir ifade öner.","ilişki, hedef"),
 task("haber","İddia kontrolü","ogrenmek","gunluk","haber","haber|iddia|doğrula|doğru mu","Bu haberdeki iddiayı nasıl doğrularım?","İddiayı görüşten ayır. İlk kaynak ve tarih için kontrol adımları ver. Erişemediğin kaynağı doğrulanmış sayma.","iddia metni, kaynak"),
 task("toplanti","Toplantı notu","yazmak","calisan","uretir","toplantı|tutanak","Toplantı notlarından yapılacakları çıkar.","Kararları, açık soruları ve işleri ayır. Her iş için sorumlu ve tarih sütunu aç.","notlar, katılımcı rolleri"),
 task("tablo","Tablo düzeni","uretmek","calisan","uretir","tablo|sütun|satır|hesap çizelgesi","Sipariş tablomu düzenle.","Sütunları adlandır, tarih biçimini birleştir ve tekrarlanan satırları silmeden işaretle. Örnek çıktı ver.","örnek satırlar, sıralama"),
 task("sozlesme","Kira sözleşmesi","ogrenmek","gunluk","ev","kira sözleşmesi|kira kontratı|sözleşme","Kira sözleşmesini imzalamadan neleri kontrol edeyim?","Depozito, artış, masraf ve çıkış hükümlerini madde numarasıyla özetle. Bir hukukçuya sorulacak belirsizlikleri ayır.","kişisel bilgilerden arındırılmış metin"),
 task("odev","Ödev anlatımı","ogrenmek","ogrenci","uretir","ödev|çocuğuma","Çocuğuma kesir ödevini anlat.","Günlük bir örnekle başla. Cevabı vermeden bir ipucu sun ve çocuğun denemesini bekle.","yaş, soru"),
 task("dil","Dil pratiği","ogrenmek","ogrenci","insan","dil pratiği|ingilizce|almanca|yabancı dil","İngilizce alışveriş pratiği yapalım.","Düzeyime uygun satıcı rolüne gir. Tek soru sor, cevabımı bekle ve yanlışımı Türkçe açıkla.","dil, düzey"),
 task("arsiv","Dosya düzeni","planlamak","calisan","uretir","dosya|arşiv|klasör","Bilgisayarımdaki dosyaları arşivleyeceğim.","Klasör ağacı ve tarihli ad örnekleri ver. Silmeden önce yedekleme ve kopya kontrolünü sırala.","dosya türleri, arama alışkanlığı"),
 task("sunum","Sunum taslağı","uretmek","ogrenci","uretir","sunum|slayt","Su tasarrufu hakkında beş dakikalık sunum hazırla.","Giriş sorusu, üç ana bölüm ve kapanış yaz. Her bölüme süre ve görsel fikri ekle.","dinleyici, süre"),
 task("oda","Oda yerleşimi","uretmek","tasarim","mimar","yerleşim|mobilya|dekorasyon","Dar odam için iki mobilya yerleşimi öner.","Geçişi ve gün ışığını gözeten iki düzen çiz. Ölçüye sığmayan parçaları belirt.","oda ölçüsü, kapı konumu, eşya ölçüleri"),
 task("maliyet","Ürün maliyeti","hesaplamak","isletme","finans","maliyet|kâr marjı|satış fiyatı","50 sabun için birim maliyeti hesapla.","Üretim, emek ve ambalajı topla. Satılabilir adede böl ve gider paylarını göster.","adet, giderler"),
 task("program","Çalışma programı","planlamak","ogrenci","uretir","çalışma programı|ders planı|sınav takvimi","Bir haftalık ders planı hazırla.","Zor konuları erken saatlere yerleştir. Tekrar, mola ve telafi zamanı olan günlük çizelge yap.","konular, boş saatler"),
 task("spor","Maç karşılaştırması","karsilastirmak","gunluk","spor","maç|takım|lig","İki takımın son beş maçını karşılaştır.","Aynı dönemde maç başına gol ve puanı hesapla. Eksik karşılaşmaları belirt.","takımlar, sonuçlar"),
 task("oyun","Evde oyun","uretmek","gunluk","oyun","oyun|bilmece","Dört kişilik bir kelime oyunu üret.","Malzemeleri, sıra düzenini ve kazanma kuralını yaz. Bir örnek tur göster.","yaş grubu, süre"),
 task("sure","İş süresi","hesaplamak","calisan","uretir","mesai|çalışma saati|iş süresi","Haftalık mesai saatlerimi topla.","Molaları çıkararak her günün süresini ve toplamı saat ve dakika olarak göster.","başlangıç, bitiş, molalar"),
];

function meta(id:AiBridgeIntent,label:string,shortHint:string):AiBridgeIntentMeta {
 return {id,label,shortHint,sampleInput:AI_BRIDGE_TEMPLATES.find(t=>t.intent===id)!.sampleInput};
}
export const AI_BRIDGE_INTENTS:AiBridgeIntentMeta[]=[
 meta("yazmak","Yazmak","Bir metin hazırla"),
 meta("ogrenmek","Öğrenmek","Konuyu örnekle anla"),
 meta("hesaplamak","Hesaplamak","Hesabı adım adım gör"),
 meta("karsilastirmak","Karşılaştırmak","Seçenekleri yan yana gör"),
 meta("planlamak","Planlamak","İşlerini sıraya koy"),
 meta("uretmek","Üretmek","Yeni fikirler bul"),
];
