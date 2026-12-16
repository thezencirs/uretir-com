const template = [
  "<!doctype html><html lang=\"tr\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"description\" content=\"@DESCRIPTION@\"><link rel=\"canonical\" href=\"https://www.uretir.com/@PATH@\"><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"><title>@TITLE@</title><style>",
  "*{box-sizing:border-box}body{margin:0;background:#101515;color:#f5f6ed;font:16px/1.5 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:24px clamp(16px,5vw,54px) 46px}header,nav,.toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{justify-content:space-between}.logo{font-weight:900;font-size:27px;letter-spacing:-1.6px}.dot{color:#d5fc78}.badge,small{color:#a9b9ad}.badge{border:1px solid #34443b;border-radius:99px;padding:5px 12px;font-size:14px}.hero{margin:34px 0 25px}h1{font-size:clamp(39px,7vw,74px);line-height:1;letter-spacing:-.065em;margin:0 0 15px;max-width:760px}h1 span{color:#d5fc78}.hero p,.why,.note{color:#a9b9ad}.hero p{max-width:640px}h2{font-size:24px;margin:0 0 7px}h3{margin:0 0 5px;font-size:18px}p{margin:0 0 12px}button,select,.navlink{font:inherit;border:1px solid #405048;background:#24302b;color:#fff;border-radius:12px;min-height:45px;padding:9px 13px}button{cursor:pointer}button:hover,button:focus-visible,select:focus-visible{outline:2px solid #d5fc78;outline-offset:2px}.navlink{display:inline-block;text-decoration:none}.navlink:focus-visible{outline:2px solid #d5fc78;outline-offset:2px}.selected,.primary{color:#182112;background:#d5fc78;border-color:#d5fc78;font-weight:750}.module,.card{border:1px solid #34443b;background:#1a2320;border-radius:20px}.module{margin-top:16px;padding:clamp(15px,4vw,26px)}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(148px,1fr));gap:12px;margin:16px 0}label{display:grid;gap:5px;font-size:15px}select{width:100%}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:14px 0}.card{padding:12px}.card button{width:100%;margin-top:6px}.art{width:100%;height:108px;background:#29392f;border-radius:12px;margin-bottom:11px;display:block}.note{font-size:14px;margin-top:14px}.why{margin:12px 0 0}.card p{font-size:15px}a{color:#d5fc78}.status{margin-top:12px;min-height:23px;color:#d5fc78}[hidden]{display:none!important}footer{margin-top:20px;color:#a9b9ad}footer button{margin-top:9px}.check{display:flex;align-items:center;gap:8px;margin:10px 0;font-size:15px}input{accent-color:#d5fc78}.inline{display:flex;gap:8px;flex-wrap:wrap}",
  "</style><main><header><a class=\"logo\" href=\"/\" aria-label=\"Üretir ana sayfa\" style=\"color:inherit;text-decoration:none\">üretir<span class=\"dot\">.</span></a><span class=\"badge\">Hareket ve beslenme</span></header>",
  "<section class=\"hero\"><h1>@H1@</h1><p>@INTRO@</p></section>",
  "<nav aria-label=\"Araçlar\"><a class=\"navlink @FITNESSCLASS@\" href=\"/fitness-ai\" @FITNESSCURRENT@>FitnessAI</a><a class=\"navlink @FOODCLASS@\" href=\"/beslenme-ai\" @FOODCURRENT@>BeslenmeAI</a></nav>",
  "<section class=\"module\" id=\"fitness\" @FITNESSHIDDEN@><h2>Antrenmanını seç</h2><p class=\"note\">Yeni başlayanlar için görsel hareket kartları</p>",
  "<div class=\"fields\"><label>Neredesin?<select id=\"place\"><option value=\"home\">Evde</option><option value=\"gym\">Salonda</option></select></label><label>Zamanın<select id=\"minutes\"><option>15</option><option>25</option><option>35</option></select></label><label>Bugünkü öncelik<select id=\"focus\"><option value=\"all\">Tüm vücut</option><option value=\"upper\">Üst vücut</option><option value=\"lower\">Alt vücut</option></select></label></div>",
  "<button class=\"primary\" id=\"build\">Antrenmanımı göster</button><p id=\"fitnessWhy\" class=\"why\" aria-live=\"polite\"></p><div class=\"cards\" id=\"moves\"></div>",
  "<a class=\"navlink\" id=\"pair\" href=\"/beslenme-ai\" hidden>Yanına bir öğün seç</a><p class=\"note\">Çizimler hareketi veya aleti tanımak içindir. Ağrı olursa dur. Salonda makine ayarını ilk seferde eğitmene göster. <a href=\"https://www.cdc.gov/physical-activity-basics/guidelines/adults.html\">Fiziksel aktivite rehberi</a>.</p></section>",
  "<section class=\"module\" id=\"food\" @FOODHIDDEN@><h2>Bugün ne yiyelim?</h2><p class=\"note\">Hazırlama süreni ve damak tadını seç.</p>",
  "<div class=\"fields\"><label>Öğün<select id=\"meal\"><option value=\"main\">Öğle veya akşam</option><option value=\"morning\">Kahvaltı</option></select></label><label>Tercihin<select id=\"diet\"><option value=\"any\">Her şey olabilir</option><option value=\"veg\">Vejetaryen</option><option value=\"fishfree\">Balık olmasın</option></select></label><label>Hazırlık süresi<select id=\"cook\"><option>10</option><option>20</option><option>30</option></select></label></div>",
  "<button class=\"primary\" id=\"suggest\">Öğünleri göster</button><p id=\"foodWhy\" class=\"why\" aria-live=\"polite\"></p><div class=\"cards\" id=\"meals\"></div>",
  "<p class=\"note\">Genel öğün fikirleri; kişisel diyet veya alerjen güvenliği garantisi değil. <a href=\"https://www.who.int/news-room/fact-sheets/detail/healthy-diet\">Beslenme kaynağı: DSÖ</a>.</p></section>",
  "<footer><label class=\"check\"><input id=\"remember\" type=\"checkbox\"> Seçimlerimi bu tarayıcıda hatırla</label><p class=\"note\">Üyelik veya vücut fotoğrafı gerekmez. Öneriler seçtiğin ölçütlere ve geri bildirimine göre sıralanır. Seçimlerin sunucuya gönderilmez.</p><button id=\"clear\">Tercihlerimi sıfırla</button><div class=\"status\" id=\"status\" role=\"status\"></div></footer></main>",
  "<script>",
  "const $=id=>document.getElementById(id), controls=['place','minutes','focus','meal','diet','cook'], key='uretir-fitness-beslenme-v1';",
  "const exercises={",
  "home:[",
  "['sand','Sandalyeye otur-kalk','lower','Dengeli bir sandalyeye yavaşça otur ve kalk.','chair'],",
  "['wall','Duvarda şınav','upper','Eller omuz hizasında, gövde düz.','wall'],",
  "['bridge','Kalça köprüsü','lower','Dizler bükülü, kalçayı kontrollü kaldır.','bridge'],",
  "['core','Dead bug','core','Sırtüstü; karşı kol ve bacağı yavaşça uzat.','core'],",
  "['heel','Topuk kaldırma','lower','Destek alıp parmak ucuna yüksel, yavaşça in.','heel'],",
  "['scap','Ayakta kürek sıkıştırma','upper','Omuzları kaldırmadan kürek kemiklerini birbirine yaklaştır.','scap']],",
  "gym:[",
  "['leg','Leg press','lower','Ayaklar platformda, dizleri kilitleme.','leg'],",
  "['press','Chest press','upper','Tutacakları göğüs hizasına ayarla.','press'],",
  "['row','Seated row','upper','Tutacağı çekerken gövdeyi geriye savurma.','row'],",
  "['core','Dead bug','core','Sırtüstü; karşı kol ve bacağı yavaşça uzat.','core'],",
  "['curl','Leg curl','lower','Minderi bileğin hemen üstüne ayarla.','curl'],",
  "['lat','Lat pulldown','upper','Barı başının arkasına değil, öne çek.','lat']]};",
  "const foods=[",
  "['nohut','Nohutlu salata','main','veg',10,'Hazır haşlanmış nohut, domates, salatalık, limon.'],",
  "['yog','Yoğurtlu nohut kasesi','main','veg',10,'Hazır haşlanmış nohut, yoğurt, salatalık ve nane.'],",
  "['dur','Peynirli sebze dürüm','main','veg',10,'Tam buğday lavaş, peynir, marul ve domates.'],",
  "['ch','Tavuklu bulgur tabağı','main','meat',30,'Tavuk, bulgur ve mevsim salatası.'],",
  "['fish','Fırında balık tabağı','main','fish',30,'Balık, fırın sebze ve limon.'],",
  "['lent','Mercimekli bulgur kasesi','main','veg',20,'Hazır haşlanmış mercimek, bulgur ve mevsim yeşillikleri.'],",
  "['oat','Yoğurtlu yulaf kasesi','morning','veg',10,'Sade yoğurt, yulaf, elma ve tarçın.'],",
  "['egg','Yumurtalı tam tahıllı tost','morning','veg',10,'Yumurta, tam tahıllı ekmek ve domates.'],",
  "['peynir','Peynirli kahvaltı tabağı','morning','veg',10,'Peynir, salatalık, domates ve tam tahıllı ekmek.']];",
  "let avoided=new Set, liked=new Set, current=[], restoring;",
  "try{restoring=JSON.parse(localStorage.getItem(key))}catch{}",
  "if(restoring){$('remember').checked=true;for(const id of controls){const v=restoring.fields?.[id];if(Array.from($(id).options).some(o=>o.value===v))$(id).value=v}avoided=new Set(restoring.avoided??[]);liked=new Set(restoring.liked??[])}",
  "function save(){try{if(!$('remember').checked){localStorage.removeItem(key);return}localStorage.setItem(key,JSON.stringify({fields:Object.fromEntries(controls.map(id=>[id,$(id).value])),avoided:[...avoided],liked:[...liked]}))}catch{$('status').textContent='Tarayıcıda saklama kullanılamıyor.'}}",
  "</script></html>"
].join("\n");
const pages = {
  "fitness": [
    "Spora Yeni Başlayanlar İçin Antrenman Programı | FitnessAI",
    "Evde veya salonda, ayırabildiğin süreye uygun bir başlangıç antrenmanı seç. Hareketleri görsel kartlarla tanı.",
    "Spora yeni başlayanlar için <span>antrenman</span>",
    "Evde ya da salonda, zamanına uyan bir başlangıç planı seç. Hareketleri ve aletleri görsel kartlarla tanı.",
    "fitness-ai"
  ],
  "food": [
    "Bugün Ne Yesem? Pratik Öğün Önerileri | BeslenmeAI",
    "Damak tadına, öğününe ve hazırlık sürene göre pratik yemek seçenekleri bul. İstemediğin öneriyi tek dokunuşla değiştir.",
    "Bugün <span>ne yesem?</span>",
    "Kahvaltıdan akşam yemeğine, damak tadına ve hazırlık sürene uyan öğünleri seç.",
    "beslenme-ai"
  ]
} as const;

export function wellnessResponse(view: keyof typeof pages): Response {
  const [title, description, heading, intro, slug] = pages[view];
  const fitness = view === "fitness";
  const copy: Record<string, string> = { TITLE: title, DESCRIPTION: description, H1: heading, INTRO: intro, PATH: slug,
    FITNESSCLASS: fitness ? "selected" : "", FOODCLASS: fitness ? "" : "selected",
    FITNESSCURRENT: fitness ? 'aria-current="page"' : "", FOODCURRENT: fitness ? "" : 'aria-current="page"',
    FITNESSHIDDEN: fitness ? "" : "hidden", FOODHIDDEN: fitness ? "hidden" : "" };
  return new Response(template.replace(/@([A-Z]+)@/g, (_, key: string) => copy[key] ?? ""), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

