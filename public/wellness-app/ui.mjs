import {selectMeals,selectWorkout} from './engine.mjs?v=3';
const $=id=>document.getElementById(id);
const data=JSON.parse($('wellness-data').textContent);
const fitness=!$('fitness').hidden;
const controls=['place','minutes','focus','gear','effort','meal','diet','cook'];
const key='uretir-fitness-beslenme-v1';
const known=new Set([...data.moves,...data.meals].map(x=>x.id));
const validIds=x=>Array.isArray(x)?x.filter(k=>known.has(k)):[];
const exclusionKeys=['dairy','egg','wheat'];
let discarded=new Set(), liked=new Set(), done=new Set(), suggested=[], lastRejected=null,lastWasLiked=false, remembered=null;
const localDay=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');};
try{remembered=JSON.parse(localStorage.getItem(key));}catch{}
if(remembered&&typeof remembered==='object'&&!Array.isArray(remembered)){
 $('remember').checked=true;
 for(const id of controls){ const value=remembered.fields?.[id]; if(Array.from($(id).options).some(o=>o.value===value))$(id).value=value; }
 discarded=new Set(validIds(remembered.avoided));liked=new Set(validIds(remembered.liked));
 if(remembered.day===localDay())done=new Set(validIds(remembered.done));
 for(const id of exclusionKeys)$(id).checked=Array.isArray(remembered.excluded)&&remembered.excluded.includes(id);
}
function savedExclusions(){return exclusionKeys.filter(id=>$(id).checked);}
function save(){
 if(!$('remember').checked){try{localStorage.removeItem(key)}catch{}return;}
 const fields=Object.fromEntries(controls.map(id=>[id,$(id).value]));
 try{localStorage.setItem(key,JSON.stringify({fields,avoided:[...discarded],liked:[...liked],excluded:savedExclusions(),day:localDay(),done:[...done]}));}
 catch{$('status').textContent='Tarayıcı tercihleri saklayamadı. Bu oturumda kullanmaya devam edebilirsin.';}
}
function node(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e;}
function imageFor(item,food){
 const im=node('img');im.className='art';im.src='/wellness-cards/'+item.id+'.webp';im.width=432;im.height=432;im.loading='lazy';im.decoding='async';im.alt=(food?'Servis önerisi: ':'Hareket veya ekipman: ')+item.title;return im;
}
function progress(){
 const count=suggested.filter(x=>done.has(x.id)).length;
 $('workoutProgress').textContent=suggested.length?count+' / '+suggested.length+' hareket tamamlandı.':'';
}
function recipe(item){
 const details=node('details');details.className='recipe';details.append(node('summary','Malzemeler ve hazırlık'));
 const list=node('ul');for(const ingredient of item.ingredients)list.append(node('li',ingredient));
 const steps=node('ol');for(const step of item.steps)steps.append(node('li',step));
 details.append(list,steps);return details;
}
function card(item,container,food){
 const wrapper=node('article');wrapper.className='card';wrapper.dataset.card=item.id;
 wrapper.append(imageFor(item,food),node('h3',item.title));
 if(food){
   wrapper.append(node('p',item.minutes+' dk · '+item.ingredients.slice(0,3).join(', ')),recipe(item));
 }else{
   const gentle=$('effort').value==='gentle';
   wrapper.append(node('p',item.tip),node('p',item.group==='core'?(gentle?'Her yana 4 tekrar.':'Her yana 6 tekrar.'):(gentle?'6–8 rahat tekrar.':'8–10 rahat tekrar.')));
   const l=node('label');l.className='check complete-move';const c=node('input');c.type='checkbox';c.checked=done.has(item.id);
   c.onchange=()=>{c.checked?done.add(item.id):done.delete(item.id);progress();save();};l.append(c,node('span','Tamamladım'));wrapper.append(l);
 }
 const actions=node('div');actions.className='card-actions';
 const prefer=node('button',liked.has(item.id)?'Beğenildi':'Bunu beğendim');prefer.type='button';prefer.setAttribute('aria-pressed',String(liked.has(item.id)));
 prefer.onclick=()=>{liked.has(item.id)?liked.delete(item.id):liked.add(item.id);prefer.textContent=liked.has(item.id)?'Beğenildi':'Bunu beğendim';prefer.setAttribute('aria-pressed',String(liked.has(item.id)));$('status').textContent=liked.has(item.id)?'Bir sonraki önerilere yansıyacak.':'Beğeni kaldırıldı.';save();};
 const swap=node('button','Başka seçenek');swap.type='button';
 swap.onclick=()=>{lastRejected=item.id;lastWasLiked=liked.has(item.id);discarded.add(item.id);liked.delete(item.id);$('undo').hidden=false;render();$('undo').focus();};
 actions.append(prefer,swap);wrapper.append(actions);container.append(wrapper);
}
function render(){
 if(fitness){
   const minutes=+$('minutes').value, focus=$('focus').value, gear=$('gear').value, place=$('place').value;
   suggested=selectWorkout(data.moves,{place,focus,gear,minutes,avoided:discarded,liked});
   $('moves').replaceChildren();
   $('fitnessWhy').textContent=suggested.length?(minutes===15?'1 tur':'2 tur')+' · '+suggested.length+' hareket. Kısa ısınmayla başla.'+(gear==='no-machine'&&place==='gym'?' Makinesiz hareketler gösteriliyor.':''):'Bu tercihlere uyan hareket kalmadı. Ekipman veya bölge seçimini değiştir.';
   for(const item of suggested)card(item,$('moves'),false);
   $('pair').hidden=!suggested.length;progress();
 }else{
   const options=selectMeals(data.meals,{meal:$('meal').value,diet:$('diet').value,minutes:+$('cook').value,exclude:new Set(savedExclusions()),avoided:discarded,liked});
   $('meals').replaceChildren();$('foodWhy').textContent=options.length?'Seçimlerine uygun '+options.length+' öğün fikri.':'Bu tercihlere uyan öğün kalmadı. Süreyi artırabilir veya bir tercihi değiştirebilirsin.';
   for(const item of options)card(item,$('meals'),true);
 }
 save();
}
$('build').onclick=render;$('suggest').onclick=render;
for(const id of [...controls,...exclusionKeys])$(id).addEventListener('change',render);
$('undo').onclick=()=>{if(lastRejected){discarded.delete(lastRejected);if(lastWasLiked)liked.add(lastRejected);}lastRejected=null;$('undo').hidden=true;render();(fitness?$('build'):$('suggest')).focus();};
$('remember').onchange=save;
$('clear').onclick=()=>{discarded.clear();liked.clear();done.clear();lastRejected=null;$('undo').hidden=true;$('remember').checked=false;for(const id of controls)$(id).selectedIndex=0;for(const id of exclusionKeys)$(id).checked=false;render();$('status').textContent='Tercihler ve tamamlanan hareketler sıfırlandı.';};
render();
