import type {AiBridgeProfileId,AiBridgeProfileRoadmap,AiBridgeIntent,AiBridgeTaskResult,AiBridgeChannelSuggestion,AiBridgeTaskTemplate} from "./types";
import {AI_BRIDGE_CHANNELS as channels,AI_BRIDGE_TEMPLATES as templates} from "./templates";
import {AI_BRIDGE_ROADMAPS} from "./roadmaps";

export function normalizeTr(value:string):string{
 return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/gu,"").replace(/ı/g,"i").replace(/[^a-z0-9]+/g," ").trim();
}
export function getRoadmap(profile:AiBridgeProfileId):AiBridgeProfileRoadmap{
 return AI_BRIDGE_ROADMAPS.find(r=>r.id===profile)??AI_BRIDGE_ROADMAPS.find(r=>r.id==="gunluk")!;
}
export function getSuggestedChannels(intent:AiBridgeIntent):AiBridgeChannelSuggestion[]{
 return ({yazmak:["uretir","insan"],ogrenmek:["uretir","haber"],hesaplamak:["finans","mimar"],karsilastirmak:["fiyat","puan"],planlamak:["uretir","finans"],uretmek:["uretir","mimar"]}[intent]).map(k=>channels[k]);
}
export function getQuickExamples(profile?:AiBridgeProfileId):Array<{label:string;input:string;intent:AiBridgeIntent}>{
 return templates.filter(t=>!profile||t.profiles.includes(profile)).slice(0,6).map(({title:label,sampleInput:input,intent})=>({label,input,intent}));
}
export function buildTask(rawInput:string,profile?:AiBridgeProfileId,intent?:AiBridgeIntent):AiBridgeTaskResult{
 const input=rawInput.trim().replace(/[ \t]+/g," ");
 const query=" "+normalizeTr(input)+" ";
 let best=0, selected:AiBridgeTaskTemplate|undefined;
 let matchedBy:AiBridgeTaskResult["matchedBy"]="general";
 for(const t of templates){
 let score=0;
 for(const word of t.keywords){
 const key=normalizeTr(word);
 if(query.includes(" "+key+(key.length<=3?" ":""))) score+=10+key.length+(key.includes(" ")?30:0);
 }
 if(!score&&t.intent!==intent) continue;
 const rank=score+Number(t.intent===intent)+Number(!!profile&&t.profiles.includes(profile));
 if(rank>best){best=rank;selected=t;matchedBy=score?"keyword":"intent";}
 }
 if(!selected) return {templateId:"general",title:"Genel görev",intent:"uretmek",matchedBy,task:"İsteğim\n"+input+"\n\nÖnce eksik bilgileri sor. Bilgi uydurma. Hedefimi kısaca özetle, uygulanabilir adımlar ve bir örnek ver.",explanation:"İsteğini küçük adımlara ayırır.",missingFields:["hedef","sınırlamalar"],tips:["Beklediğin sonucu belirt."],suggestedChannels:[channels.uretir]};
 const {id,title,intent:chosen,explanation,missingFields,tips,taskTemplate,suggestedChannelHref}=selected;
 const channel=Object.values(channels).find(c=>c.href===suggestedChannelHref);
 return {templateId:id,title,intent:chosen,matchedBy,task:taskTemplate.replace("{input}",()=>input),explanation,missingFields,tips,suggestedChannels:channel?[channel]:getSuggestedChannels(chosen)};
}
