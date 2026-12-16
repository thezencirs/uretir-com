const template = [
  "<!doctype html><html lang=\"tr\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"description\" content=\"@DESCRIPTION@\"><link rel=\"canonical\" href=\"https://www.uretir.com/@PATH@\"><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"><title>@TITLE@</title><style>",
  "*{box-sizing:border-box}body{margin:0;background:#101515;color:#f5f6ed;font:16px/1.5 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:24px clamp(16px,5vw,54px) 46px}header,nav,.toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{justify-content:space-between}.logo{font-weight:900;font-size:27px;letter-spacing:-1.6px}.dot{color:#d5fc78}.badge,small{color:#a9b9ad}.badge{border:1px solid #34443b;border-radius:99px;padding:5px 12px;font-size:14px}.hero{margin:34px 0 25px}h1{font-size:clamp(39px,7vw,74px);line-height:1;letter-spacing:-.065em;margin:0 0 15px;max-width:760px}h1 span{color:#d5fc78}.hero p,.why,.note{color:#a9b9ad}.hero p{max-width:640px}h2{font-size:24px;margin:0 0 7px}h3{margin:0 0 5px;font-size:18px}p{margin:0 0 12px}button,select,.navlink{font:inherit;border:1px solid #405048;background:#24302b;color:#fff;border-radius:12px;min-height:45px;padding:9px 13px}button{cursor:pointer}button:hover,button:focus-visible,select:focus-visible{outline:2px solid #d5fc78;outline-offset:2px}.navlink{display:inline-block;text-decoration:none}.navlink:focus-visible{outline:2px solid #d5fc78;outline-offset:2px}.selected,.primary{color:#182112;background:#d5fc78;border-color:#d5fc78;font-weight:750}.module,.card{border:1px solid #34443b;background:#1a2320;border-radius:20px}.module{margin-top:16px;padding:clamp(15px,4vw,26px)}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(148px,1fr));gap:12px;margin:16px 0}label{display:grid;gap:5px;font-size:15px}select{width:100%}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:14px 0}.card{padding:12px}.card button{width:100%;margin-top:6px}.art{width:100%;height:108px;background:#29392f;border-radius:12px;margin-bottom:11px;display:block}.note{font-size:14px;margin-top:14px}.why{margin:12px 0 0}.card p{font-size:15px}a{color:#d5fc78}.status{margin-top:12px;min-height:23px;color:#d5fc78}[hidden]{display:none!important}footer{margin-top:20px;color:#a9b9ad}footer button{margin-top:9px}.check{display:flex;align-items:center;gap:8px;margin:10px 0;font-size:15px}input{accent-color:#d5fc78}.inline{display:flex;gap:8px;flex-wrap:wrap}",
  "\\n.fitness-theme{--paper:#f2f7fa;--ink:#102b44;--dim:#435c69;--line:#d5e2ea;--surface:#fff;--control:#edf6f7;--accent:#006d70;--accentText:#fff;--cardart:#fafafa}.food-theme{--paper:#f7efe3;--ink:#422711;--dim:#665343;--line:#e8d8c6;--surface:#fffaf3;--control:#fff;--accent:#935025;--accentText:#fff;--cardart:#f3e7d7}",
  "body{background:var(--paper);color:var(--ink)}.dot,h1 span,a,.status{color:var(--accent)}.badge{color:var(--dim);border-color:var(--line)}small,.hero p,.why,.note,footer{color:var(--dim)}button,select,.navlink{background:var(--control);color:var(--ink);border-color:var(--line)}.selected,.primary{color:var(--accentText);background:var(--accent);border-color:var(--accent)}.module,.card{border-color:var(--line);background:var(--surface)}button:hover,button:focus-visible,select:focus-visible,.navlink:focus-visible{outline-color:var(--accent)}input{accent-color:var(--accent)}.cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.art{width:100%;height:auto;aspect-ratio:4/3;object-fit:contain;background:var(--cardart);border-radius:13px;display:block}.food-theme .art{aspect-ratio:1;object-fit:contain;max-height:none}.card{padding:12px;align-self:start}.card h3{color:var(--ink);margin-top:13px}.card button[aria-pressed=true]{border-color:var(--accent);color:var(--accent);font-weight:700}.module{box-shadow:0 12px 34px #3426190b}@media(max-width:740px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.cards{grid-template-columns:1fr}.art{max-height:245px}.hero{margin-top:25px}}</style><body class=\"@THEME@\"><main><header><a class=\"logo\" href=\"/\" aria-label=\"Üretir ana sayfa\" style=\"color:inherit;text-decoration:none\">üretir<span class=\"dot\">.</span></a><span class=\"badge\">Hareket ve beslenme</span></header>",
  "<section class=\"hero\"><h1>@H1@</h1><p>@INTRO@</p></section>",
  "<nav aria-label=\"Araçlar\"><a class=\"navlink @FITNESSCLASS@\" href=\"/fitness-ai\" @FITNESSCURRENT@>FitnessAI</a><a class=\"navlink @FOODCLASS@\" href=\"/beslenme-ai\" @FOODCURRENT@>BeslenmeAI</a></nav>",
  "<section class=\"module\" id=\"fitness\" @FITNESSHIDDEN@><h2>Antrenmanını seç</h2><p class=\"note\">Yeni başlayanlar için fotoğraf tarzında hareket ve alet kartları</p>",
  "<div class=\"fields\"><label>Neredesin?<select id=\"place\"><option value=\"home\">Evde</option><option value=\"gym\">Salonda</option></select></label><label>Zamanın<select id=\"minutes\"><option>15</option><option>25</option><option>35</option></select></label><label>Bugünkü öncelik<select id=\"focus\"><option value=\"all\">Tüm vücut</option><option value=\"upper\">Üst vücut</option><option value=\"lower\">Alt vücut</option></select></label></div>",
  "<button class=\"primary\" id=\"build\">Antrenmanımı göster</button><p id=\"fitnessWhy\" class=\"why\" aria-live=\"polite\"></p><div class=\"cards\" id=\"moves\"></div>",
  "<a class=\"navlink\" id=\"pair\" href=\"/beslenme-ai\" hidden>Yanına bir öğün seç</a><p class=\"note\">Görseller hareketi veya aleti tanımak içindir; tek başına uygulama rehberi değildir. Ağrı olursa dur. Salonda makine ayarını ilk seferde eğitmene göster. <a href=\"https://www.cdc.gov/physical-activity-basics/guidelines/adults.html\">Fiziksel aktivite rehberi</a>.</p></section>",
  "<section class=\"module\" id=\"food\" @FOODHIDDEN@><h2>Bugün ne yiyelim?</h2><p class=\"note\">Hazırlama süreni ve damak tadını seç.</p>",
  "<div class=\"fields\"><label>Öğün<select id=\"meal\"><option value=\"main\">Öğle veya akşam</option><option value=\"morning\">Kahvaltı</option></select></label><label>Tercihin<select id=\"diet\"><option value=\"any\">Her şey olabilir</option><option value=\"veg\">Vejetaryen</option><option value=\"fishfree\">Balık olmasın</option></select></label><label>Hazırlık süresi<select id=\"cook\"><option>10</option><option>20</option><option>30</option></select></label></div>",
  "<button class=\"primary\" id=\"suggest\">Öğünleri göster</button><p id=\"foodWhy\" class=\"why\" aria-live=\"polite\"></p><div class=\"cards\" id=\"meals\"></div>",
  "<p class=\"note\">Görseller servis örneğidir. Genel öğün fikirleri; kişisel diyet veya alerjen güvenliği garantisi değil. <a href=\"https://www.who.int/news-room/fact-sheets/detail/healthy-diet\">Beslenme kaynağı: DSÖ</a>.</p></section>",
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
  "function art(id,alt,food){return '<img class=\"art\" src=\"/wellness-cards/'+id+'.webp\" width=\"432\" height=\"432\" loading=\"lazy\" decoding=\"async\" alt=\"'+(food?'Servis önerisi: ':'Hareket veya ekipman: ')+alt+'\">'}",
  "function card(container,{id,title,desc,visual,food,index}){const a=document.createElement('article');a.className='card';a.innerHTML=art(id,title,food)+'<h3>'+title+'</h3><p>'+desc+'</p>';const buttons=document.createElement('div');const like=document.createElement('button');like.type='button';like.textContent=liked.has(id)?'Beğenildi':'Bunu beğendim';like.setAttribute('aria-pressed',String(liked.has(id)));like.onclick=()=>{liked.has(id)?liked.delete(id):liked.add(id);save();like.textContent=liked.has(id)?'Beğenildi':'Bunu beğendim';like.setAttribute('aria-pressed',String(liked.has(id)));$('status').textContent=liked.has(id)?'Benzer seçenekler öne alınacak.':'Beğeni kaldırıldı.'};const swap=document.createElement('button');swap.type='button';swap.textContent='Başka seçenek';swap.onclick=()=>{avoided.add(id);liked.delete(id);save();food?foodPlan():workout();const next=container.querySelector('button');if(next)next.focus()};buttons.append(like,swap);a.append(buttons);container.append(a)}",
  "function order(a,b){const catalog=[...exercises.home,...exercises.gym,...foods];const score=x=>Number(liked.has(x[0]))*50+catalog.filter(y=>liked.has(y[0])&&y[2]===x[2]&&(typeof y[4]===typeof x[4])&&(typeof x[4]!=='number'||y[3]===x[3])).length;return score(b)-score(a)}",
  "function workout(){const t=+$('minutes').value, n=t===15?3:t===25?4:5, focus=$('focus').value;let eligible=exercises[$('place').value].filter(x=>!avoided.has(x[0]));let out=[];if(focus==='all'){for(const g of ['lower','upper']){const x=eligible.filter(y=>y[2]===g).sort(order)[0];if(x)out.push(x)}out.push(...eligible.filter(x=>!out.includes(x)).sort(order))}else out=eligible.filter(x=>x[2]===focus||x[2]==='core').sort(order);current=out.slice(0,n);$('moves').replaceChildren();$('fitnessWhy').textContent=current.length?'Yaklaşık '+t+' dk · '+current.length+' hareket · '+(t===15?'1 tur':'2 tur')+' · Kısa ısınmayla başla.':'Bu seçimlere uygun başka hareket kalmadı. Tercihini değiştir veya sıfırla.';current.forEach(([id,title,g,tip,p],index)=>card($('moves'),{id,title,desc:tip+' '+(g==='core'?'Her yana 6 tekrar.':'8–10 rahat tekrar.'),visual:p,index}));$('pair').hidden=!current.length;save()}",
  "function foodPlan(){const [d,m,t]=[$('diet').value,$('meal').value,+$('cook').value];const options=foods.filter(x=>x[2]===m&&x[4]<=t&&!avoided.has(x[0])&&(d==='any'||(d==='veg'?x[3]==='veg':x[3]!=='fish'))).sort(order).slice(0,3);$('meals').replaceChildren();$('foodWhy').textContent=options.length?'Seçimlerine uygun '+options.length+' fikir.':'Bu seçimlere uygun başka öğün kalmadı. Süreyi artırabilir veya tercihlerini sıfırlayabilirsin.';options.forEach(([id,title,m,d,t,desc],index)=>card($('meals'),{id,title,desc:t+' dk · '+desc,food:true,index}));save()}",
  "$('build').onclick=workout;$('suggest').onclick=foodPlan;",
  "for(const id of controls)$(id).addEventListener('change',()=>{save();if(['place','minutes','focus'].includes(id)&&$('fitnessWhy').textContent)workout();if(['meal','diet','cook'].includes(id)&&$('foodWhy').textContent)foodPlan()});",
  "$('remember').onchange=save;$('clear').onclick=()=>{avoided.clear();liked.clear();$('remember').checked=false;for(const id of controls)$(id).selectedIndex=0;save();workout();foodPlan();$('status').textContent='Tercihler sıfırlandı.'};if($('fitness').hidden)foodPlan();else workout();",
  "</script></body></html>"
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
  const copy: Record<string, string> = { TITLE: title, DESCRIPTION: description, H1: heading, INTRO: intro, PATH: slug, THEME: fitness ? 'fitness-theme' : 'food-theme',
    FITNESSCLASS: fitness ? "selected" : "", FOODCLASS: fitness ? "" : "selected",
    FITNESSCURRENT: fitness ? 'aria-current="page"' : "", FOODCURRENT: fitness ? "" : 'aria-current="page"',
    FITNESSHIDDEN: fitness ? "" : "hidden", FOODHIDDEN: fitness ? "hidden" : "" };
  return new Response(template.replace(/@([A-Z0-9]+)@/g, (_, key: string) => copy[key] ?? ""), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
