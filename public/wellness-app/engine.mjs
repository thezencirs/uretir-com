export function selectWorkout(catalog, options) {
  const {place, focus, gear, minutes, avoided = new Set(), liked = new Set()} = options;
  const actualPlace = gear === 'no-machine' && place === 'gym' ? 'home' : place;
  const allowed = catalog.filter(x => (x.place === actualPlace || x.place === 'both')
    && !avoided.has(x.id)
    && (gear !== 'no-chair' || x.gear !== 'chair')
    && (gear !== 'standing' || !x.floor)
    && (focus === 'all' || x.group === focus || x.group === 'core'));
  const sorted = [...allowed].sort((a,b) => Number(liked.has(b.id)) - Number(liked.has(a.id)));
  const lead = focus === 'all' ? ['lower','upper','core'].map(g=>sorted.find(x=>x.group===g)).filter(Boolean) : [];
  const count = minutes <= 15 ? 3 : minutes <= 25 ? 4 : 5;
  return [...lead, ...sorted.filter(x=>!lead.includes(x))].slice(0,count);
}
export function selectMeals(catalog, options) {
  const {meal,diet,minutes,exclude = new Set(),avoided = new Set(),liked = new Set()}=options;
  const likedKinds=new Set(catalog.filter(x=>liked.has(x.id)).map(x=>x.diet));
  const score=x=>Number(liked.has(x.id))*100+Number(likedKinds.has(x.diet))*10;
  return catalog.filter(x=>x.meal===meal && x.minutes<=minutes && !avoided.has(x.id)
    && !x.ingredientsToExclude.some(ingredient=>exclude.has(ingredient))
    && (diet==='any'||(diet==='veg'?x.diet==='plant':x.diet!=='fish')))
    .sort((a,b)=>score(b)-score(a)).slice(0,3);
}
