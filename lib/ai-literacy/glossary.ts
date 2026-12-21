export type GlossaryCategory = "Temel Kavramlar" | "Günlük Kullanım" | "Güvenlik & Doğrulama" | "Üretim & İş";
export type GlossaryTerm = {
  slug: string;
  term: string;
  plainTitle: string;
  category: GlossaryCategory;
  shortAnswer: string;
  everydayAnalogy: string;
  practicalExample: string;
  commonMistake: string;
  tryTask: string;
  relatedSlugs: string[];
  faq: Array<{ question: string; answer: string }>;
  updatedAt: string;
};

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = ["Temel Kavramlar","Günlük Kullanım","Güvenlik & Doğrulama","Üretim & İş"];
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    "slug": "yapay-zeka",
    "term": "Yapay zekâ",
    "plainTitle": "Örneklerden öğrenen yardımcı",
    "category": "Temel Kavramlar",
    "shortAnswer": "Yapay zekâ, birçok örnekteki ortak özellikleri öğrenerek yeni bir soruya yanıt verebilen, resim üretebilen veya öneri sunabilen bilgisayar sistemlerinin genel adıdır. Verdiğin ipuçları sonucu değiştirir. Akıcı bir yanıt alsan bile önemli ayrıntıları kendin kontrol etmelisin.",
    "everydayAnalogy": "Çırağın benzer siparişlerden el alışkanlığı kazanması",
    "practicalExample": "Pazar dönüşü eldeki sebzelerle menü çıkarırsın.",
    "commonMistake": "Her öneriyi doğru saymak",
    "tryTask": "Kabak, yoğurt ve bulgurla iki akşam yemeği öner.",
    "relatedSlugs": [
      "dil-modeli",
      "yapay-zeka-okuryazarligi"
    ],
    "faq": [
      {
        "question": "Beni tanıması gerekir mi?",
        "answer": "Hayır, o anki ihtiyacını anlatman yeter."
      },
      {
        "question": "İnternete bakar mı?",
        "answer": "Yalnızca arama özelliği varsa ve kullanırsa."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "istek-metni",
    "term": "İstek metni",
    "plainTitle": "Yapay zekâya verilen net yönerge",
    "category": "Günlük Kullanım",
    "shortAnswer": "İstek metni, yapay zekâya ne yapmasını istediğini anlattığın kısa yazıdır. Kimin için hazırladığını, elinde hangi bilgilerin olduğunu ve nasıl bir yanıt beklediğini söyleyebilirsin. Günlük konuşma dili yeterlidir. Küçük bir örnek vermek de istediğin sonucu tarif etmeyi kolaylaştırır.",
    "everydayAnalogy": "Terziye paçanın nerede biteceğini göstermek",
    "practicalExample": "Apartman toplantısı için komşulara duyuru hazırlarsın.",
    "commonMistake": "Sadece “yaz” demek",
    "tryTask": "Pazar günü saat 14’te avluda yapılacak toplantı için iki cümlelik davet yaz.",
    "relatedSlugs": [
      "rol-atama",
      "cikti-bicimi"
    ],
    "faq": [
      {
        "question": "Uzun mu yazmalıyım?",
        "answer": "İş ve beklenti belliyse tek cümle yeter."
      },
      {
        "question": "Hangi dilde yazayım?",
        "answer": "Kendini rahat ifade ettiğin dille başla."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "halusinasyon",
    "term": "Halüsinasyon",
    "plainTitle": "Gerçek gibi görünen uydurma bilgi",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Yapay zekâ bazen hiç yayımlanmamış bir kitabı, olmayan bir adresi veya yanlış bir tarihi gerçekmiş gibi anlatır. Buna halüsinasyon denir. Yanıtın ayrıntılı olması doğruluğunu göstermez. Özellikle adları, sayıları ve alıntıları ilk kaynağı açarak tek tek karşılaştır.",
    "everydayAnalogy": "Eksik tarifin ölçülerini tahminle doldurmak",
    "practicalExample": "Ödevde önerilen kitabı kütüphane kataloğunda ararsın.",
    "commonMistake": "Kaynak adı görünce inanmak",
    "tryTask": "Bu metindeki tarihleri çıkar, metinde geçmeyenleri tahmin etme. Önce metni iste.",
    "relatedSlugs": [
      "kaynak-dogrulama",
      "dil-modeli"
    ],
    "faq": [
      {
        "question": "Kasıtlı mı olur?",
        "answer": "Yanlış yanıt için kasıt gerekmez."
      },
      {
        "question": "Tekrar sormak yeter mi?",
        "answer": "Aynı hatayı tekrarlayabilir, bağımsız kaynağa bak."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "yapay-zeka-ajani",
    "term": "Yapay zekâ ajanı",
    "plainTitle": "Bir hedef için işleri sıraya koyan yardımcı",
    "category": "Üretim & İş",
    "shortAnswer": "Yapay zekâ ajanı, verdiğin hedefe ulaşmak için sıradaki işi seçebilen ve izin verdiğin araçları kullanabilen yardımcıdır. Örneğin boş saatleri bulup toplantı seçenekleri hazırlayabilir. Davet gönderme veya satın alma gibi işlemleri senin onayına bağlamak kontrolü elinde tutmanı sağlar.",
    "everydayAnalogy": "Düğün hazırlığını takip eden bir yakın",
    "practicalExample": "Kooperatif toplantısına uygun saatleri toplarsın.",
    "commonMistake": "Gereksiz yetki vermek",
    "tryTask": "Önce uygun saatlerimizi sor, sonra iki toplantı saati öner. Davet gönderme.",
    "relatedSlugs": [
      "otomasyon",
      "is-akisi"
    ],
    "faq": [
      {
        "question": "Kendiliğinden işlem yapar mı?",
        "answer": "Bağlantılara ve izinlerine bağlıdır."
      },
      {
        "question": "Nasıl sınırlarım?",
        "answer": "Yalnızca gereken takvimi okumasına izin ver."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "otomasyon",
    "term": "Otomasyon",
    "plainTitle": "Tekrarlanan işi kurala bağlama",
    "category": "Üretim & İş",
    "shortAnswer": "Otomasyon, belirli bir olay olduğunda önceden tanımladığın işin kendiliğinden yapılmasıdır. Örneğin her yeni siparişte hazırlık listesine bir satır eklenebilir. Kurala hangi durumların uymadığını baştan düşünürsen yanlış kayıtları azaltırsın. İlk denemeyi birkaç örnek kayıtla yapmak iyi olur.",
    "everydayAnalogy": "Zamanı dolunca kapanan fırın",
    "practicalExample": "Bakkalda stok azalınca uyarı alırsın.",
    "commonMistake": "İptal edilen siparişi saymak",
    "tryTask": "Stok beşin altına düşünce uyarı verecek bir kural yaz, iki örnekle dene.",
    "relatedSlugs": [
      "yapay-zeka-ajani",
      "is-akisi"
    ],
    "faq": [
      {
        "question": "Yapay zekâ gerekir mi?",
        "answer": "Basit eşiklerde sabit kural yeter."
      },
      {
        "question": "İlk neyi izleyeyim?",
        "answer": "Aynı kayıt iki kez oluşuyor mu bak."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "baglam-penceresi",
    "term": "Bağlam penceresi",
    "plainTitle": "Bir seferde dikkate alınabilen bilgi",
    "category": "Temel Kavramlar",
    "shortAnswer": "Bağlam penceresi, yapay zekânın bir yanıt hazırlarken aynı anda kullanabildiği bilgi miktarıdır. Önceki yazışmalar, eklediğin belgeler ve yeni sorun bu alanda yer kaplar. Uzun konuşmalarda eski ayrıntılar gözden kaçabilir. Önemli koşulları son isteğinde kısaca yeniden belirt.",
    "everydayAnalogy": "Tezgâha aynı anda sığan malzemeler",
    "practicalExample": "Uzun gezi sohbetinde bütçeyi tekrar yazarsın.",
    "commonMistake": "İlk mesajı hep hatırlayacağını sanmak",
    "tryTask": "İzmir gezisi için iki gün ve toplam 3000 TL sınırını koruyarak planı özetle.",
    "relatedSlugs": [
      "dil-modeli",
      "belge-ozetleme"
    ],
    "faq": [
      {
        "question": "Kalıcı hafıza mı?",
        "answer": "Bu alan o an kullanılan bilgilerle ilgilidir."
      },
      {
        "question": "Belge sığmazsa?",
        "answer": "Bölümleri ayrı özetleyip sonuçları birleştir."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "kaynak-dogrulama",
    "term": "Kaynak doğrulama",
    "plainTitle": "Bilginin aslını bulup karşılaştırma",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Kaynak doğrulama, duyduğun bir bilginin ilk nerede yayımlandığını bulup iddiayı o metinle karşılaştırmaktır. Başlığın yanında tarihi, kapsamı ve varsa sonraki düzeltmeleri de oku. Birbirinden kopyalanan haberler aynı yanlışı tekrarlayabilir. İkinci bir bağımsız kaynaktan destek aramak işe yarar.",
    "everydayAnalogy": "Fişteki tutarı raf etiketiyle karşılaştırmak",
    "practicalExample": "Su kesintisini belediyenin güncel duyurusundan kontrol edersin.",
    "commonMistake": "Ekran görüntüsüyle yetinmek",
    "tryTask": "Kesinti haberini ve duyuruyu benden iste, mahalle ve saat farklarını göster.",
    "relatedSlugs": [
      "halusinasyon",
      "derin-sahte"
    ],
    "faq": [
      {
        "question": "Bağlantı açılırsa yeter mi?",
        "answer": "İddianın gerçekten yazdığı satırı bul."
      },
      {
        "question": "Tarih neden önemli?",
        "answer": "Eski duyuru bugün yeniden dolaşabilir."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ses-klonlama",
    "term": "Ses klonlama",
    "plainTitle": "Birinin sesine benzeyen yeni konuşma",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Ses klonlama, kayıt örneklerinden bir kişinin ses rengini ve söyleyişini taklit eden yeni konuşmalar üretmektir. Tanıdık gelen ses tek başına arayanın kimliğini kanıtlamaz. Beklenmedik bir para isteğinde konuşmayı bitirip kişiyi önceden bildiğin numaradan kendin ara.",
    "everydayAnalogy": "Bir taklitçinin komşunun şivesini tutturması",
    "practicalExample": "Yeğenin adına gelen acil ödeme talebini ayrıca sorarsın.",
    "commonMistake": "Sesi kimlik kanıtı saymak",
    "tryTask": "Ailece kullanacağımız üç maddelik acil arama doğrulama planı yaz.",
    "relatedSlugs": [
      "derin-sahte",
      "veri-gizliligi"
    ],
    "faq": [
      {
        "question": "Kayıt gerçek olabilir mi?",
        "answer": "Evet, ses tek başına karar vermeye yetmez."
      },
      {
        "question": "Başkasının sesini kullanayım mı?",
        "answer": "Önce kullanım amacını anlatıp açık izin al."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "sentetik-gorsel",
    "term": "Sentetik görsel",
    "plainTitle": "Bilgisayarla üretilen görüntü",
    "category": "Üretim & İş",
    "shortAnswer": "Sentetik görsel, bir sahneyi kamera ile çekmeden bilgisayarda oluşturan ya da mevcut görüntünün bir kısmını yeniden üreten çalışmadır. Tasarım fikrini göstermeye yarar. Gerçek bir yerin veya ürünün fotoğrafı sanılabilecek durumlarda nasıl hazırlandığını açıkça belirtmek gerekir.",
    "everydayAnalogy": "Yapılacak odanın maketini hazırlamak",
    "practicalExample": "Balkon için renkli minderleri önceden canlandırırsın.",
    "commonMistake": "Taslağı ürün fotoğrafı diye sunmak",
    "tryTask": "Dar bir balkon için kilim ve iki tabure içeren görsel tarifi yaz.",
    "relatedSlugs": [
      "derin-sahte",
      "telif-ve-ozgunluk"
    ],
    "faq": [
      {
        "question": "Her zaman fotoğraf gibi mi?",
        "answer": "Çizim biçiminde de olabilir."
      },
      {
        "question": "Nasıl etiketlerim?",
        "answer": "“Yapay zekâyla hazırlanmış temsili görsel” yazabilirsin."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "derin-sahte",
    "term": "Derin sahte",
    "plainTitle": "Gerçek kişiyi taklit eden kayıt",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Derin sahte, bir kişinin söylemediği sözleri söylemiş veya yapmadığı hareketleri yapmış gibi görünmesini sağlayan ses, görüntü ya da videodur. Yüzdeki küçük bozukluklar tek başına güvenilir ölçü sayılmaz. Kaydın ilk yayınını ve kişinin kendi açıklamasını ara.",
    "everydayAnalogy": "Dublajla görüntüye başka sözler eklemek",
    "practicalExample": "Mahalle grubundaki sözde başkan açıklamasını araştırırsın.",
    "commonMistake": "Yalnızca dudaklara bakmak",
    "tryTask": "Bir konuşma videosunun aslını bulmak için soracağım dört soruyu listele.",
    "relatedSlugs": [
      "ses-klonlama",
      "sentetik-gorsel"
    ],
    "faq": [
      {
        "question": "Kusursuz kayıt gerçek mi?",
        "answer": "Görüntü kalitesi tek başına kanıt sağlamaz."
      },
      {
        "question": "Paylaşmalı mıyım?",
        "answer": "Doğrulanana kadar yayma."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "dil-modeli",
    "term": "Dil modeli",
    "plainTitle": "Kelimeler arasındaki ilişkileri öğrenen sistem",
    "category": "Temel Kavramlar",
    "shortAnswer": "Dil modeli, çok sayıda metinden öğrendiği ilişkilerle bir cümlenin nasıl devam edebileceğini hesaplayan sistemdir. Bu sayede soru yanıtlayabilir, taslak yazabilir veya uzun bir metni kısaltabilir. Güncel olayları bilmesi ve verdiği bilgilerin doğru olması garanti edilmez.",
    "everydayAnalogy": "Bir maninin sonunu kafiyeden kestirmek",
    "practicalExample": "Bayram tebriğine farklı sonlar bulursun.",
    "commonMistake": "Canlı haber kaynağı sanmak",
    "tryTask": "“Bu bayram soframızda” diye başlayan üç samimi kutlama cümlesi yaz.",
    "relatedSlugs": [
      "yapay-zeka",
      "baglam-penceresi"
    ],
    "faq": [
      {
        "question": "Tek yanıt mı üretir?",
        "answer": "Aynı isteğe farklı karşılıklar verebilir."
      },
      {
        "question": "Hesapta yanılır mı?",
        "answer": "Evet, toplamları ayrıca hesapla."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ince-ayar",
    "term": "İnce ayar",
    "plainTitle": "Hazır modeli örneklerle eğitme",
    "category": "Üretim & İş",
    "shortAnswer": "İnce ayar, önceden eğitilmiş bir modeli seçilmiş örneklerle yeniden çalıştırarak belli bir göreve daha uygun hâle getirmektir. Özellikle sık tekrarlanan yazı biçimlerinde işe yarayabilir. Faydasını ölçmek için eğitimde kullanılmamış örneklerde eski ve yeni yanıtları karşılaştır.",
    "everydayAnalogy": "Ustanın çırağa aynı deseni tekrar işletmesi",
    "practicalExample": "Atölyenin ürün tanıtım dilini düzenlersin.",
    "commonMistake": "Hatalı örneklerle eğitmek",
    "tryTask": "El işi ürün açıklamaları için üç örnek ve bir ayrı deneme sorusu hazırla.",
    "relatedSlugs": [
      "dil-modeli",
      "sablon-gorev"
    ],
    "faq": [
      {
        "question": "Sohbette örnek vermek aynı mı?",
        "answer": "İnce ayarda model ayrıca eğitilir."
      },
      {
        "question": "Az iş için gerekli mi?",
        "answer": "Önce basit bir şablon dene."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "veri-gizliligi",
    "term": "Veri gizliliği",
    "plainTitle": "Özel bilgileri koruma",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Veri gizliliği, sana veya başkasına ait bilgilerin kimlerle ve hangi amaçla paylaşılacağını kontrol etmektir. Bir belgeyi sohbet aracına vermeden önce isimleri, adresleri, hesap bilgilerini ve ayırt edici ayrıntıları çıkar. İş için uydurma örnekler de çoğu zaman yeterlidir.",
    "everydayAnalogy": "Zarfı kapatıp yalnız alıcıya vermek",
    "practicalExample": "Sınıf listesini paylaşmadan örnek çizelge hazırlarsın.",
    "commonMistake": "Fotoğraftaki adresi unutmak",
    "tryTask": "Hayalî üç kişiyle boş bir aidat takip çizelgesi oluştur.",
    "relatedSlugs": [
      "yerel-model",
      "bulut-hizmeti"
    ],
    "faq": [
      {
        "question": "Baş harf yeter mi?",
        "answer": "Diğer ayrıntılar kişiyi tanıtabilir."
      },
      {
        "question": "Parola yazılır mı?",
        "answer": "Parolanı ve tek kullanımlık kodları paylaşma."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "sifir-ornekli-soru",
    "term": "Sıfır örnekli soru",
    "plainTitle": "Örnek göstermeden iş isteme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Sıfır örnekli soru, nasıl bir yanıt istediğini önceden yapılmış bir örnek göstermeden anlatmandır. Basit ve tanıdık görevlerde hızlı başlangıç sağlar. İstediğin biçim çıkmazsa bir sonraki mesajında kısa bir örnek paylaşarak sonucu daha anlaşılır hâle getirebilirsin.",
    "everydayAnalogy": "Fotoğraf göstermeden sade poğaça istemek",
    "practicalExample": "Sınıf pikniği için liste çıkarırsın.",
    "commonMistake": "Örnek yokken amacı da atlamak",
    "tryTask": "On kişilik piknik için taşınabilir beş yiyecek öner.",
    "relatedSlugs": [
      "istek-metni",
      "sablon-gorev"
    ],
    "faq": [
      {
        "question": "Soru şart mı?",
        "answer": "Doğrudan iş de isteyebilirsin."
      },
      {
        "question": "Ne zaman örnek ekleyeyim?",
        "answer": "Özel bir yazı tarzı istediğinde."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "adim-adim-dusunme",
    "term": "Adım adım düşünme",
    "plainTitle": "Karmaşık işi küçük parçalara ayırma",
    "category": "Günlük Kullanım",
    "shortAnswer": "Adım adım düşünme, zor bir işi kontrol edebileceğin küçük aşamalara bölerek çözme yöntemidir. Yapay zekâdan gereken malzemeleri, işlem sırasını ve her aşamada beklenen sonucu ayrı yazmasını isteyebilirsin. Böylece eksik kalan bir adımı daha başlamadan fark edebilirsin.",
    "everydayAnalogy": "Reçeli kaynatmadan kavanozları hazırlamak",
    "practicalExample": "Taşınma haftasını günlere bölersin.",
    "commonMistake": "Sıralı cevabı hatasız sanmak",
    "tryTask": "Taşınmayı üç güne böl, her günün sonuna bir kontrol sorusu ekle.",
    "relatedSlugs": [
      "is-akisi",
      "tekrarli-iyilestirme"
    ],
    "faq": [
      {
        "question": "Nereden başlayayım?",
        "answer": "Önce ulaşmak istediğin sonucu yaz."
      },
      {
        "question": "Bir adım eksikse?",
        "answer": "Sadece o aşamayı yeniden düzenlet."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "belge-ozetleme",
    "term": "Belge özetleme",
    "plainTitle": "Uzun metnin önemli noktalarını çıkarma",
    "category": "Günlük Kullanım",
    "shortAnswer": "Belge özetleme, bir yazının ana fikrini ve işine yarayan ayrıntılarını daha kısa anlatma işlemidir. Özellikle tarihleri, sorumlulukları ve istisnaları ayrı istemek işini kolaylaştırır. Karar vermeden önce önemli maddeleri belgenin asıl metnindeki ilgili bölümle karşılaştırmayı unutma.",
    "everydayAnalogy": "Tarif defterinden alışveriş listesi çıkarmak",
    "practicalExample": "Site kararlarından ödeme günlerini ayırırsın.",
    "commonMistake": "Dipnotları gözden kaçırmak",
    "tryTask": "Kişisel bilgileri çıkarılmış toplantı notunu iste, kararları ve tarihleri madde madde yaz.",
    "relatedSlugs": [
      "baglam-penceresi",
      "kaynak-dogrulama"
    ],
    "faq": [
      {
        "question": "Sayfa isteyebilir miyim?",
        "answer": "Numaralar görünüyorsa ilgili sayfayı da iste."
      },
      {
        "question": "Eksik belge olursa?",
        "answer": "Özetin hangi kısmı kapsadığını belirt."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "gorselden-metin",
    "term": "Görselden metin",
    "plainTitle": "Fotoğraftaki yazıyı okunabilir metne çevirme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Görselden metin çıkarma, bir fotoğraf veya tarama içindeki harfleri tanıyıp kopyalanabilir yazıya dönüştürmektir. Işık yansıması, eğik çekim ve silik baskı hataya yol açabilir. Özellikle fiyatları ve birbirine benzeyen rakamları görüntüyle yan yana kontrol etmek gerekir.",
    "everydayAnalogy": "Tahtadaki yazıyı deftere geçirmek",
    "practicalExample": "Pazar tezgâhındaki fiyat tabelasını listeye çevirirsin.",
    "commonMistake": "Bulanık rakamı doğru kabul etmek",
    "tryTask": "Tabela fotoğrafını iste, ürün ve fiyatları yaz, okunmayan yerlere soru işareti koy.",
    "relatedSlugs": [
      "belge-ozetleme",
      "cok-modlu-ai"
    ],
    "faq": [
      {
        "question": "El yazısı okunur mu?",
        "answer": "Okunaklıysa denenebilir."
      },
      {
        "question": "Nasıl çekeyim?",
        "answer": "Kâğıdı düz tutup gölgeyi azalt."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "sesli-not-dokumu",
    "term": "Sesli not dökümü",
    "plainTitle": "Konuşmayı yazıya geçirme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Sesli not dökümü, kayıtta duyulan konuşmanın yazıya çevrilmesidir. Sonradan bir sözü bulmak veya yapılacak işleri ayırmak için kullanabilirsin. Gürültü ve üst üste konuşmalar kelimeleri değiştirebilir. Kayıt için izin al ve önemli isimleri tekrar dinleyerek kontrol et.",
    "everydayAnalogy": "Birinin tarifini dinleyip not almak",
    "practicalExample": "Kendi çeyiz listeni sesli okuyup yazıya aktarırsın.",
    "commonMistake": "Dökümü özet sanmak",
    "tryTask": "Sesli notumu iste, aynen yazıya geçir, anlaşılmayan yerleri işaretle.",
    "relatedSlugs": [
      "belge-ozetleme",
      "veri-gizliligi"
    ],
    "faq": [
      {
        "question": "Özet de alabilir miyim?",
        "answer": "Dökümden sonra ayrıca iste."
      },
      {
        "question": "Zaman eklenebilir mi?",
        "answer": "Araç destekliyorsa dakika işaretleri iste."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "metin-siniflandirma",
    "term": "Metin sınıflandırma",
    "plainTitle": "Yazıları konularına göre ayırma",
    "category": "Üretim & İş",
    "shortAnswer": "Metin sınıflandırma, kısa veya uzun yazıları içeriklerine bakarak belirlediğin gruplara yerleştirmektir. Örneğin gelen talepleri teslimat, ödeme ve iade diye ayırabilirsin. Birden çok konu içeren ya da anlamı belirsiz mesajlara ayrı bir inceleme grubu açmak hataları azaltır.",
    "everydayAnalogy": "Mektupları mahallelere göre ayırmak",
    "practicalExample": "Pansiyon yorumlarını oda ve kahvaltı diye ayırırsın.",
    "commonMistake": "Her mesaja tek etiket dayatmak",
    "tryTask": "“Oda temiz ama çay soğuk” yorumunu konularına ayır ve her konuya etiket ver.",
    "relatedSlugs": [
      "anlamsal-arama",
      "on-yargi"
    ],
    "faq": [
      {
        "question": "Grupları kim seçer?",
        "answer": "İşine göre sen belirleyebilirsin."
      },
      {
        "question": "Başarıyı nasıl ölçerim?",
        "answer": "Bir avuç mesajı kendin ayırıp karşılaştır."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "anlamsal-arama",
    "term": "Anlamsal arama",
    "plainTitle": "Aynı fikri farklı sözlerle bulma",
    "category": "Temel Kavramlar",
    "shortAnswer": "Anlamsal arama, yazdığın kelimeler birebir geçmese bile soruna anlam bakımından yakın metinleri bulur. Örneğin “param ne zaman geri gelir” diye aradığında ücret iadesi bölümünü gösterebilir. Bulunan bölümün senin durumunu gerçekten kapsadığını okumak yine sana kalır.",
    "everydayAnalogy": "“Çorbalık” deyince esnafın mercimeği göstermesi",
    "practicalExample": "Okul rehberinde kayıt yenileme bölümünü bulursun.",
    "commonMistake": "İlk sonucu kesin yanıt sanmak",
    "tryTask": "Bir okul duyurusu iste, “tekrar kayıt” anlamına gelen satırları bul.",
    "relatedSlugs": [
      "metin-siniflandirma",
      "dil-modeli"
    ],
    "faq": [
      {
        "question": "Yazım farkı sorun mu?",
        "answer": "Yakın anlam yardımcı olabilir."
      },
      {
        "question": "Kod ararken kullanılır mı?",
        "answer": "Ürün kodunu birebir de ara."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "is-akisi",
    "term": "İş akışı",
    "plainTitle": "İşin başından sonuna izlenen sıra",
    "category": "Üretim & İş",
    "shortAnswer": "İş akışı, bir işin hangi bilgiyle başladığını, kimin ne yaptığını ve sonucun nasıl kontrol edildiğini gösteren sıradır. Yapay zekâ bu sırada taslak hazırlayabilir veya eksikleri bulabilir. Hangi aşamada insan onayı gerektiğini yazmak karışıklığı önlemeye yardım eder.",
    "everydayAnalogy": "Fırında yoğurma, mayalama ve pişirme sırası",
    "practicalExample": "Terzide ölçüden teslimata kadar işleri planlarsın.",
    "commonMistake": "Kontrol sorumlusunu unutmak",
    "tryTask": "Perde siparişini ölçüden teslime kadar sırala, her aşamaya sorumlu ekle.",
    "relatedSlugs": [
      "otomasyon",
      "adim-adim-dusunme"
    ],
    "faq": [
      {
        "question": "Çizim gerekir mi?",
        "answer": "Numaralı liste yeter."
      },
      {
        "question": "Neyi düzeltmeliyim?",
        "answer": "En çok beklenen aşamadan başla."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "on-yargi",
    "term": "Ön yargı",
    "plainTitle": "Bazı gruplara haksız davranan yanıt",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Yapay zekâda ön yargı, öğrenilen örneklerdeki kalıpların veya sorudaki varsayımların bazı insanları sürekli avantajlı ya da dezavantajlı göstermesidir. Örneğin aynı işi hep belli bir yaş grubuna yakıştırabilir. İşle ilgisi olmayan bilgileri değiştirip sonuçların nasıl farklılaştığını karşılaştırabilirsin.",
    "everydayAnalogy": "Her genç çırağı deneyimsiz saymak",
    "practicalExample": "İş ilanında gereksiz yaş ifadelerini ararsın.",
    "commonMistake": "Öneriyi tarafsız kabul etmek",
    "tryTask": "“Genç ve dinamik kasiyer” ifadesini sadece iş becerileriyle yeniden yaz.",
    "relatedSlugs": [
      "metin-siniflandirma",
      "karar-destek"
    ],
    "faq": [
      {
        "question": "Tek örnek yeter mi?",
        "answer": "Benzer birkaç durumu karşılaştır."
      },
      {
        "question": "Kim karar vermeli?",
        "answer": "İnsanları etkileyen kararları sorumlu kişi incelemeli."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "telif-ve-ozgunluk",
    "term": "Telif ve özgünlük",
    "plainTitle": "Emeğe saygılı içerik üretme",
    "category": "Güvenlik & Doğrulama",
    "shortAnswer": "Telif ve özgünlük, içerik hazırlarken başkasının emeğini gözetmeyi ve kendi anlatımını kurmayı birlikte düşünmektir. Yapay zekânın hazırladığı bir metin mevcut bir çalışmaya benzeyebilir. Kullanılan görsellerin kaynağını ve kullanım koşullarını incele, taslağa kendi deneyimini ve örneklerini kat.",
    "everydayAnalogy": "Komşunun tarifine kendi baharatını eklemek",
    "practicalExample": "El emeği ürününe kendi hikâyeni yazarsın.",
    "commonMistake": "Kaynak bilgisini izin saymak",
    "tryTask": "Kendi dokuduğum kilimin hikâyesi için bana beş özgün soru sor.",
    "relatedSlugs": [
      "sentetik-gorsel",
      "kaynak-dogrulama"
    ],
    "faq": [
      {
        "question": "Benzerliği nasıl ararım?",
        "answer": "Ayırt edici bir cümleyi tırnak içinde ara."
      },
      {
        "question": "Neyi saklayayım?",
        "answer": "Kaynağı, izinleri ve kendi taslaklarını."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "yerel-model",
    "term": "Yerel model",
    "plainTitle": "Kendi cihazında çalışan yardımcı",
    "category": "Temel Kavramlar",
    "shortAnswer": "Yerel model, yanıt üretmek için gereken hesaplamaları kendi bilgisayarında veya telefonunda yapan yapay zekâ modelidir. Kurulumdan sonra bazı işleri bağlantı olmadan yapabilir. Hızı cihazın gücüne bağlıdır. Ek özelliklerin dışarıya veri gönderip göndermediğini ayrıca kontrol etmek gerekir.",
    "everydayAnalogy": "Ekmeği evde kendi fırınında pişirmek",
    "practicalExample": "Yaylada bağlantı yokken notlarını düzenlersin.",
    "commonMistake": "Her özelliği çevrim dışı sanmak",
    "tryTask": "Bağlantısız yazı düzenlemek için araç seçerken soracağım beş soruyu yaz.",
    "relatedSlugs": [
      "bulut-hizmeti",
      "veri-gizliligi"
    ],
    "faq": [
      {
        "question": "Her telefonda çalışır mı?",
        "answer": "Bellek ve depolama gereksinimleri değişir."
      },
      {
        "question": "Nasıl denerim?",
        "answer": "Bağlantıyı kapatıp örnek bir cümle düzenle."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "bulut-hizmeti",
    "term": "Bulut hizmeti",
    "plainTitle": "Uzaktaki bilgisayardan hizmet alma",
    "category": "Temel Kavramlar",
    "shortAnswer": "Bulut hizmeti, dosya saklama veya yanıt üretme gibi işleri bağlantı üzerinden başka bir yerde çalışan bilgisayarlara yaptırmanı sağlar. Böylece kendi cihazında ağır işlem yapman gerekmeyebilir. Gönderdiğin bilgilerin nerede saklandığını ve nasıl silindiğini hizmetin ayarlarından kontrol et.",
    "everydayAnalogy": "Halıyı yıkamaya göndermek",
    "practicalExample": "Telefondan uzun bir metni özetletirsin.",
    "commonMistake": "Saklama ayarlarına bakmamak",
    "tryTask": "Çevrim içi belge aracı seçerken veri saklama konusunda soracağım soruları sırala.",
    "relatedSlugs": [
      "yerel-model",
      "veri-gizliligi"
    ],
    "faq": [
      {
        "question": "Bağlantı gerekir mi?",
        "answer": "Uzaktaki işlem için genellikle gerekir."
      },
      {
        "question": "Ücret nasıl değişir?",
        "answer": "Kullanım miktarına veya pakete bağlı olabilir."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "api-koprusu",
    "term": "API köprüsü",
    "plainTitle": "İki uygulamanın haberleşme yolu",
    "category": "Üretim & İş",
    "shortAnswer": "API köprüsü, bir uygulamanın başka bir uygulamadan belli kurallarla bilgi veya işlem istemesini sağlayan bağlantıdır. Örneğin satış ekranı depoya ürün kodunu sorup kalan adedi gösterebilir. Hangi bilgilerin geçeceğini ve bağlantı kesilince ne olacağını önceden belirlemek gerekir.",
    "everydayAnalogy": "Garsonun siparişi mutfağa iletmesi",
    "practicalExample": "Kırtasiyede kasa ile stok listesini bağlarsın.",
    "commonMistake": "Tüm depoya yazma izni vermek",
    "tryTask": "Bir defterin stok sorgusu için örnek soru ve cevap hazırla, bağlantı hatasını da göster.",
    "relatedSlugs": [
      "otomasyon",
      "bulut-hizmeti"
    ],
    "faq": [
      {
        "question": "Şifreyi örneğe koyayım mı?",
        "answer": "Gizli anahtarları paylaşma."
      },
      {
        "question": "İlk neyi deneyeyim?",
        "answer": "Hayalî bir ürünü yalnızca sorgula."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "cok-modlu-ai",
    "term": "Çok modlu yapay zekâ",
    "plainTitle": "Yazı, ses ve görüntüyü birlikte kullanma",
    "category": "Temel Kavramlar",
    "shortAnswer": "Çok modlu yapay zekâ, yazı, fotoğraf veya ses gibi farklı bilgi türlerini birlikte işleyebilen sistemdir. Bir çizimin yanına sorunu ekleyerek anlaşılmayan yerleri sorabilirsin. Her araç aynı türleri desteklemez. Görüntüde seçilemeyen ayrıntıları tahmin etmemesini özellikle isteyebilirsin.",
    "everydayAnalogy": "Ustaya çatlağı gösterirken sesi de tarif etmek",
    "practicalExample": "Örgü şemasındaki işaretleri sorarsın.",
    "commonMistake": "Fotoğraftan kesin ölçü beklemek",
    "tryTask": "Örgü şemasını benden iste, görünen simgeleri tarif et ve belirsiz olanları ayır.",
    "relatedSlugs": [
      "gorselden-metin",
      "sesli-not-dokumu"
    ],
    "faq": [
      {
        "question": "Video da olur mu?",
        "answer": "Aracın kabul ettiği dosyalara bak."
      },
      {
        "question": "Soruyu nereye eklerim?",
        "answer": "Görselle aynı mesaja yazabilirsin."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ceviri-ve-ton",
    "term": "Çeviri ve ton",
    "plainTitle": "Anlamı koruyup söyleyişi uyarlama",
    "category": "Günlük Kullanım",
    "shortAnswer": "Çeviri ve ton ayarı, bir mesajı başka dile aktarırken yazanın niyetini ve okurla yakınlığını da gözetmektir. Aynı rica arkadaşına daha samimi, müşterine daha resmî yazılabilir. Tarihlerin, fiyatların ve verilen sözlerin çeviride değişmediğini son kez kontrol et.",
    "everydayAnalogy": "Misafire ve kardeşine farklı seslenmek",
    "practicalExample": "Otel misafirine giriş saatini bildirirsin.",
    "commonMistake": "Nezaket uğruna yeni söz eklemek",
    "tryTask": "“Odanız saat 14’te hazır olacak” cümlesini İngilizceye nazikçe çevir, saat aynı kalsın.",
    "relatedSlugs": [
      "rol-atama",
      "kisitlama-ekleme"
    ],
    "faq": [
      {
        "question": "Ton nasıl belirtilir?",
        "answer": "“Sıcak ve ölçülü” gibi bir tarif ver."
      },
      {
        "question": "Anlamı nasıl sınarım?",
        "answer": "Türkçeye geri çevirip asılla karşılaştır."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "sablon-gorev",
    "term": "Şablon görev",
    "plainTitle": "Tekrar kullanabileceğin istek kalıbı",
    "category": "Üretim & İş",
    "shortAnswer": "Şablon görev, sık yaptığın bir işin değişmeyen yönergelerini saklayıp her seferinde yalnızca gerekli alanları doldurduğun istek kalıbıdır. Örneğin etkinlik duyurusunda yer, tarih ve konu değişir. Boş alanları önce sormasını istersen eski bilgiler yeni duyuruya daha az karışır.",
    "everydayAnalogy": "Aynı kalıpla farklı kumaş kesmek",
    "practicalExample": "Dernek toplantılarını aynı düzende duyurursun.",
    "commonMistake": "Geçen haftanın tarihini bırakmak",
    "tryTask": "Yer, gün ve saat alanları boş bir veli toplantısı duyurusu şablonu yaz.",
    "relatedSlugs": [
      "istek-metni",
      "cikti-bicimi"
    ],
    "faq": [
      {
        "question": "Nerede saklarım?",
        "answer": "Sık kullandığın not defterinde tutabilirsin."
      },
      {
        "question": "Boşlukları nasıl gösteririm?",
        "answer": "Değişen alanları köşeli ayraç içine al."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "rol-atama",
    "term": "Rol atama",
    "plainTitle": "Yanıta bir bakış açısı verme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Rol atama, yapay zekâya bir konuyu hangi bakış açısıyla ele almasını istediğini söylemektir. Örneğin sabırlı bir öğretmen gibi anlatmasını isteyerek dili sadeleştirebilirsin. Verdiğin rol anlatım biçimini etkiler. Uzmanlık gerektiren bir konuda yanıtın doğruluğunu tek başına sağlamaz.",
    "everydayAnalogy": "Provada müşteri rolüne girmek",
    "practicalExample": "İş görüşmesi öncesi soru provası yaparsın.",
    "commonMistake": "Rolü gerçek yetkinlik saymak",
    "tryTask": "Bir kitapçı müşterisi gibi davran, bana sırayla üç kitap sorusu sor.",
    "relatedSlugs": [
      "istek-metni",
      "ceviri-ve-ton"
    ],
    "faq": [
      {
        "question": "Rol zorunlu mu?",
        "answer": "Basit işlerde doğrudan sorabilirsin."
      },
      {
        "question": "Neyi ekleyeyim?",
        "answer": "Dinleyenin konuyu ne kadar bildiğini yaz."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "cikti-bicimi",
    "term": "Çıktı biçimi",
    "plainTitle": "Yanıtın nasıl görüneceğini seçme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Çıktı biçimi, yapay zekâdan aldığın yanıtın tablo, liste, kısa yazı veya başka bir düzende sunulmasıdır. Sonucu nerede kullanacağına göre biçim seçebilirsin. Karşılaştırma yapacaksan sütun başlıklarını belirtmek, telefonda okuyacaksan kısa maddeler istemek sana ciddi zaman kazandırır.",
    "everydayAnalogy": "Baharatları etiketli kavanozlara dizmek",
    "practicalExample": "Pazar masraflarını satır satır kaydedersin.",
    "commonMistake": "Başlıksız tablo istemek",
    "tryTask": "Domates 60 TL, peynir 150 TL. Ürün ve tutar tablosu yap, toplamı ekle.",
    "relatedSlugs": [
      "kisitlama-ekleme",
      "sablon-gorev"
    ],
    "faq": [
      {
        "question": "Biçim sonradan değişir mi?",
        "answer": "Aynı içeriği listeye çevirmesini iste."
      },
      {
        "question": "Boş hücrelere ne yazılır?",
        "answer": "“Bilgi yok” yazmasını söyle."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "kisitlama-ekleme",
    "term": "Kısıtlama ekleme",
    "plainTitle": "İsteğin sınırlarını belirtme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Kısıtlama ekleme, yapay zekâya bir öneri hazırlarken uyması gereken süreyi, bütçeyi veya diğer koşulları söylemektir. Böylece kullanamayacağın önerileri baştan azaltırsın. Bütün koşulları aynı anda karşılamak mümkün görünmüyorsa hangisinin öncelikli olduğunu belirt veya önce sana sormasını iste.",
    "everydayAnalogy": "Terziye kumaşın sadece bir metre olduğunu söylemek",
    "practicalExample": "Fırınsız öğrenci evine tarif seçersin.",
    "commonMistake": "Çelişen koşulları sıralamak",
    "tryTask": "Fırın kullanmadan yirmi dakikada yapabileceğim iki patates yemeği öner.",
    "relatedSlugs": [
      "cikti-bicimi",
      "tekrarli-iyilestirme"
    ],
    "faq": [
      {
        "question": "Kaç sınır koyayım?",
        "answer": "En önemli iki koşulla başla."
      },
      {
        "question": "Koşullar tutmazsa?",
        "answer": "Hangisinin esneyebileceğini konuş."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "tekrarli-iyilestirme",
    "term": "Tekrarlı iyileştirme",
    "plainTitle": "Taslağı geri bildirimle düzeltme",
    "category": "Günlük Kullanım",
    "shortAnswer": "Tekrarlı iyileştirme, ilk yanıtı okuyup neyin kalacağını ve neyin değişeceğini söyleyerek sonucu birkaç turda geliştirmektir. Her seferinde bir ayrıntıyı değiştirmek farkı görmeni kolaylaştırır. Son sürümü ilk yazdığın istekle karşılaştırarak önemli bir bilginin kaybolup kaybolmadığına bakabilirsin.",
    "everydayAnalogy": "Çorbayı tadıp azar azar tuz eklemek",
    "practicalExample": "Düğün davetini kısaltıp adresi korursun.",
    "commonMistake": "Sadece “daha iyi yap” demek",
    "tryTask": "“Cumartesi saat 16’da bahçemize bekleriz” davetini saati koruyarak daha sıcak yaz.",
    "relatedSlugs": [
      "kisitlama-ekleme",
      "istek-metni"
    ],
    "faq": [
      {
        "question": "Ne zaman durayım?",
        "answer": "İlk hedef ve koşullar karşılanınca."
      },
      {
        "question": "Eski sürüm gerekirse?",
        "answer": "Beğendiğin taslağı ayrı sakla."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "karar-destek",
    "term": "Karar desteği",
    "plainTitle": "Seçenekleri birlikte tartma",
    "category": "Üretim & İş",
    "shortAnswer": "Karar desteği, seçenekleri senin için önemli ölçütlere göre yan yana getirip artılarını, eksilerini ve bilinmeyenlerini görünür kılmaktır. Yapay zekâ hesapları düzenleyebilir veya unuttuğun soruları hatırlatabilir. Son seçimi yaparken bilgileri doğrula ve kendi önceliklerini hesaba kat.",
    "everydayAnalogy": "Pazarda fiyatla tazeliği birlikte tartmak",
    "practicalExample": "İki evin işe ulaşım süresini karşılaştırırsın.",
    "commonMistake": "Eksik veriye puan vermek",
    "tryTask": "Biri 20 dakika yürüyüş, diğeri 10 dakika otobüs yolculuğu. İkisini karşılaştır, eksikleri sor.",
    "relatedSlugs": [
      "on-yargi",
      "kaynak-dogrulama"
    ],
    "faq": [
      {
        "question": "Puan şart mı?",
        "answer": "Artı ve eksi listesi yeterli olabilir."
      },
      {
        "question": "Öncelik değişirse?",
        "answer": "Yeni ölçütle karşılaştırmayı yinele."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "kisisel-asistan",
    "term": "Kişisel asistan",
    "plainTitle": "Günlük plan yapmaya yardımcı araç",
    "category": "Günlük Kullanım",
    "shortAnswer": "Yapay zekâ destekli kişisel asistan, verdiğin bilgilerle günlük işleri sıraya koymana, notları düzenlemene ve mesaj taslakları hazırlamana yardım eder. Takvime kayıt veya bildirim gönderme gibi işler için ayrıca uygun özellik ve izin gerekir. Önemli randevuları takviminde kendin kontrol et.",
    "everydayAnalogy": "Buzdolabına haftalık işler çizelgesi asmak",
    "practicalExample": "Semt pazarıyla terzi ziyaretini aynı güne alırsın.",
    "commonMistake": "Taslağı kurulmuş alarm sanmak",
    "tryTask": "Sabah pazara, öğlen terziye gideceğim. Araya yarım saat dinlenme koyarak plan yap.",
    "relatedSlugs": [
      "yapay-zeka-ajani",
      "veri-gizliligi"
    ],
    "faq": [
      {
        "question": "Adres vermeli miyim?",
        "answer": "Yaklaşık yol süresi çoğu zaman yeter."
      },
      {
        "question": "Hatırlatıcı kuruldu mu?",
        "answer": "Takvimde kaydı ve bildirim saatini kontrol et."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "yapay-zeka-okuryazarligi",
    "term": "Yapay zekâ okuryazarlığı",
    "plainTitle": "Yapay zekâyı bilinçli kullanma becerisi",
    "category": "Temel Kavramlar",
    "shortAnswer": "Yapay zekâ okuryazarlığı, hangi işi araca verebileceğini seçme, isteğini açık yazma, yanıtı sorgulama ve özel bilgileri koruma becerisidir. Günlük küçük denemelerle gelişir. Bildiğin bir konuda başlayıp hataları bulmak, araca hangi durumlarda güvenebileceğini anlamana yardım eder.",
    "everydayAnalogy": "Alışverişte etiket okumayı öğrenmek",
    "practicalExample": "Okul duyurusundan çıkarılan tarihleri aslıyla karşılaştırırsın.",
    "commonMistake": "Her işi denetimsiz bırakmak",
    "tryTask": "Bana kısa bir örnek duyuru ve bir hatalı özet ver, hatayı ben bulayım.",
    "relatedSlugs": [
      "yapay-zeka",
      "kaynak-dogrulama"
    ],
    "faq": [
      {
        "question": "Kod bilmek gerekir mi?",
        "answer": "Günlük kullanım için gerekmez."
      },
      {
        "question": "İlk deneme ne olsun?",
        "answer": "Bildiğin bir tarifi alışveriş listesine çevir."
      }
    ],
    "updatedAt": "2026-12-21"
  }
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY_TERMS.find(term => term.slug === slug);
}

export function getRelatedGlossaryTerms(slug: string): GlossaryTerm[] {
  return (getGlossaryTerm(slug)?.relatedSlugs ?? [])
    .map(getGlossaryTerm)
    .filter((term): term is GlossaryTerm => term !== undefined);
}

function normalize(value: string) {
  return value.normalize("NFC").toLocaleLowerCase("tr-TR").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").trim().replace(/\s+/g, " ");
}

export function searchGlossary(query: string, category?: GlossaryCategory | "Tümü"): GlossaryTerm[] {
  const needle = normalize(query);
  return GLOSSARY_TERMS.filter(t => {
    if (category && category !== "Tümü" && category !== t.category) return false;
    return [t.term, t.slug, t.plainTitle, t.category, t.shortAnswer, t.everydayAnalogy,
      t.practicalExample, t.commonMistake, t.tryTask, ...t.faq.map(f => f.question + " " + f.answer)]
      .some(field => normalize(field).includes(needle));
  });
}
