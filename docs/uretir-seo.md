# /uretir-seo

Üretir'in organik arama performansını iyileştir. Tasarımı ve çalışan adresleri koru. Önceki değişikliklerin hangi dalda ve yayında olduğunu kontrol et. Aşağıdaki döngüyü bir kez tamamla.

1. Erişim varsa Search Console'da Türkiye, Web, son tamamlanmış 28 gün ve önceki 28 günü aynı cihaz filtresiyle karşılaştır. Marka içeren sorguları ayrı tut. Tıklama, gösterim, TO ve ortalama konumu sorgu ve sayfa bazında kaydet. Erişim yoksa eksik veriyi belirt.
2. Semrush verisini aynı ülke, cihaz ve kapsamda karşılaştır. Authority Score, tahmini trafik ve kelime sayısını ayrı izle. Site Audit puanıyla karıştırma.
3. node scripts/uretir-seo.mjs çalıştır. Önce hataları gider. Sonra en çok tıklama kaybeden veya yüksek gösterimle 4–20. sırada kalan bir sorgu kümesi seç. Veri yoksa kullanıcıya doğrudan fayda sağlayan bir işlev seç ve gerekçeyi kaydet.
4. Önce mevcut sayfayı iyileştir. Hesap, örnek, sınırlar, doğrulanmış kaynaklar, ilgili iç bağlantılar ve başlıkları incele. Kopya sayfa, uydurma veri veya yapay bağlantı üretme.
5. Komutu yeniden çalıştır, değişen işlevi test et ve Vercel önizlemesini kontrol et. Hataları, değişen dosyaları ve yayın durumunu raporla.
6. Yayından sonra altı adresin gerçek HTTP durumunu, canonical ve dizine eklenme durumunu kontrol et. İlk tam 28 günü önceki dönemle karşılaştır. Yeni URL'leri ayrı raporla. Hedef mevcut sayfalarda marka dışı tıklamaları %20 artırmak. Mevsimsel talep ve sıralama etkisini ayrı tartış.

Komut satırı kontrolü kaynak dosyalarını inceler. Semrush ve Search Console verilerini kendiliğinden çekmez. Sohbet kısayolu için bu dosyayı oku ve adımları uygula.
