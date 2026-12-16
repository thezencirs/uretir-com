export function createPlan(meals,settings){
 const allowed=meals.filter(x=>x.minutes<=settings.minutes
  &&(settings.diet==='all'||(settings.diet==='vegetarian'?x.diet==='plant':x.diet!=='fish'))
  &&!x.ingredientsToExclude.some(i=>settings.exclude.includes(i)));
 const groups={morning:allowed.filter(x=>x.meal==='morning'),main:allowed.filter(x=>x.meal==='main')};
 const days=Array.from({length:settings.days},(_,i)=>{
  const b=groups.morning,m=groups.main;
  return [b[i%b.length]??null,m[(i*2)%m.length]??null,m.length>1?m[(i*2+1)%m.length]:m[0]??null];
 });
 return {days,groups};
}
export function groceryList(plan){
 const unique=new Map();
 for(const day of plan)for(const meal of day)if(meal)for(const label of meal.ingredients){
  const key=label.toLocaleLowerCase('tr');if(!unique.has(key))unique.set(key,label);
 }
 return [...unique.values()].sort((a,b)=>a.localeCompare(b,'tr'));
}
function boot(){
const $=id=>document.getElementById(id);
const catalog=JSON.parse($('diet-data').textContent);
const controls=['days','time','diet'], ingredients=['dairy','wheat','egg'], slots=['Kahvaltı','Öğle','Akşam'];
const key='uretir-diyetai-v1';
const element=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
let plan={days:[],groups:{}};
let active=0;
let notes=[];
try{
 const v=JSON.parse(localStorage.getItem(key));
 if(v&&typeof v==='object'&&!Array.isArray(v)){
   $('remember').checked=true;
   for(const id of controls){if(Array.from($(id).options).some(x=>x.value===v.settings?.[id]))$(id).value=v.settings[id];}
   for(const id of ingredients)$(id).checked=Array.isArray(v.exclude)&&v.exclude.includes(id);
 }
}catch{}
function save(){
 try{
  if(!$('remember').checked){localStorage.removeItem(key);return;}
  localStorage.setItem(key,JSON.stringify({settings:Object.fromEntries(controls.map(id=>[id,$(id).value])),exclude:ingredients.filter(id=>$(id).checked)}));
 }catch{$('status').textContent='Bu tarayıcıda tercihleri kaydedemedik.';}
}
function drawGroceries(){
 const list=$('grocery-items');list.replaceChildren();
 for(const x of groceryList(plan.days))list.append(element('li',x));
 $('grocery').hidden=!list.children.length;
}
function make(title,tag){const e=element(tag??'button',title);if(e.tagName==='BUTTON')e.type='button';return e;}
function card(meal,slot){
 const e=element('article');e.className='meal';
 e.append(element('div',slots[slot]));e.firstChild.className='slot';
 if(!meal){e.append(element('h3','Uygun tarif yok'),element('p','Bu öğünde filtreyi değiştirebilir ya da kendi bildiğin bir tarifi seçebilirsin.'));return e;}
 const img=element('img'); img.src='/wellness-cards/'+meal.id+'.webp';img.alt='Servis önerisi: '+meal.title;img.width=432;img.height=432;img.loading='lazy';img.decoding='async';e.append(img,element('h3',meal.title),element('p',meal.minutes+' dk · '+meal.ingredients.slice(0,3).join(', ')));
 const details=element('details');details.append(element('summary','Tarifi gör'));
 const u=element('ul');for(const i of meal.ingredients)u.append(element('li',i));
 const ol=element('ol');for(const s of meal.steps)ol.append(element('li',s));
 details.append(u,ol);e.append(details);
 const choices=slot===0?plan.groups.morning:plan.groups.main;
 if(choices.length>1){const swap=make('Öğünü değiştir');swap.setAttribute('aria-label',slots[slot]+' öğününü değiştir');swap.dataset.slot=String(slot);
  swap.onclick=()=>{const inOtherSlot=slot>0?plan.days[active][slot===1?2:1]?.id:null;const i=choices.findIndex(x=>x.id===meal.id);
   const other=Array.from({length:choices.length-1},(_,k)=>choices[(i+k+1)%choices.length]);
   plan.days[active][slot]=other.find(x=>x.id!==inOtherSlot)??other[0];
   drawDay();drawGroceries();$('status').textContent=slots[slot]+' değiştirildi.';$('cards').querySelector('[data-slot="'+slot+'"]')?.focus();
  };e.append(swap);}
 return e;
}
function drawDay(){
 const e=$('cards');e.replaceChildren();
 const day=plan.days[active];if(!day)return;
 day.forEach((x,slot)=>e.append(card(x,slot)));
 $('day-title').textContent=(active+1)+'. gün';
 for(const [i,b] of Array.from($('day-tabs').children).entries())b.setAttribute('aria-pressed',String(i===active));
 $('print-days').replaceChildren(...plan.days.map((meals,index)=>{const p=element('p');p.append(element('strong',(index+1)+'. gün: '),element('span',meals.map((m,s)=>slots[s]+' – '+(m?.title??'Uygun tarif yok')).join(' · ')));return p;}));
}
function build(){
 plan=createPlan(catalog,{days:+$('days').value,minutes:+$('time').value,diet:$('diet').value,exclude:ingredients.filter(id=>$(id).checked)});
 active=0;const tabs=$('day-tabs');tabs.replaceChildren();
 plan.days.forEach((_,i)=>{const button=make((i+1)+'. gün');button.onclick=()=>{active=i;drawDay();};tabs.append(button);});
 notes=[];
 if(!plan.groups.morning.length||!plan.groups.main.length)notes.push('Bazı öğünlere uygun tarif bulunamadı; filtrelerini değiştirebilirsin.');
 if(plan.groups.main.length===1)notes.push('Bu filtrelerle öğle ve akşam için tek tarif var.');
 else if(plan.groups.morning.length<plan.days.length||plan.groups.main.length<2*plan.days.length)notes.push('Tarifler günler arasında tekrar edebilir.');
 $('plan-note').textContent=notes.join(' ');
 drawDay();drawGroceries();save();
}
$('build-diet').onclick=build;
for(const id of [...controls,...ingredients])$(id).onchange=build;
$('remember').onchange=save;
$('print-plan').onclick=()=>window.print();
$('reset-diet').onclick=()=>{for(const id of controls)$(id).selectedIndex=0;for(const id of ingredients)$(id).checked=false;$('remember').checked=false;build();$('status').textContent='Tercihler sıfırlandı.';};
build();
}
if(typeof document!=='undefined')boot();
