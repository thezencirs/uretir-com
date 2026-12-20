import {describe,it,expect} from "vitest";
import {buildTask,getQuickExamples,getRoadmap,getSuggestedChannels,normalizeTr} from "../../lib/ai-bridge/engine";
import {AI_BRIDGE_TEMPLATES as templates,AI_BRIDGE_INTENTS as intents,AI_BRIDGE_CHANNELS as channels} from "../../lib/ai-bridge/templates";
import {AI_BRIDGE_ROADMAPS as maps} from "../../lib/ai-bridge/roadmaps";
import * as calc from "../../lib/ai-bridge/calculators";

describe("Görev seçimi",()=>{
 it("Türkçe harfleri eşler",()=>{
 expect(normalizeTr("İıI ŞĞÜÖÇ!")).toBe("iii sguoc");
 expect(buildTask("KİRA SÖZLEŞMESİ","gunluk","yazmak")).toMatchObject({matchedBy:"keyword",templateId:"sozlesme"});
 expect(buildTask("  BOYA   $&  ").task).toContain("BOYA $&");
 });
 it("amaç ve genel seçim",()=>{
 expect(buildTask("xyz")).toMatchObject({matchedBy:"general",templateId:"general"});
 expect(buildTask("").task).toContain("uydurma");
 expect(intents).toHaveLength(6);
 for(const {id} of intents){
 expect(buildTask("xyz",undefined,id)).toMatchObject({matchedBy:"intent",intent:id});
 expect(getSuggestedChannels(id).length).toBeGreaterThan(0);
 }
 });
 it("metinler sade ve eksiksiz",()=>{
 expect(templates.length).toBeGreaterThanOrEqual(30);
 expect(Object.keys(channels)).toHaveLength(16);
 expect(JSON.stringify([templates,maps,intents,channels])).not.toMatch(/prompt|token|llm|chatgpt|gemini|claude|copilot|excel|openai|microsoft|google/i);
 for(const t of templates){
 expect(t.taskTemplate).toMatch(/\{input\}[\s\S]*önce.*uydurma/);
 }
 });
 it.each(templates)("örnek $id",t=>{
 const result=buildTask(t.sampleInput,t.profiles[0],t.intent);
 expect(result.templateId).toBe(t.id);
 expect(result.matchedBy).toBe("keyword");
 expect(result.suggestedChannels[0].href).toBe(t.suggestedChannelHref);
 });
 it("her profil üç adımlı",()=>{
 expect(maps).toHaveLength(5);
 for(const {id} of maps){
 expect(getQuickExamples(id).length).toBeGreaterThan(0);
 expect(getRoadmap(id).steps.map(s=>s.stepNumber)).toEqual([1,2,3]);
 }
 });
});
describe("Hesaplar",()=>{
 it.each([["g","kg",500,1],["ml","L",500,1],["adet","adet",1,2]] as const)("birim %s",(unit,other,quantity,n)=>{
 const a={id:"a",label:"A",price:80,unit,quantity,packCount:2};
 const b={id:"b",label:"B",price:100,unit:other,quantity:n};
 const r=calc.compareUnitPrices([a,b]);
 expect(r.bestLabel).toBe("A");
 expect(r.savingsPercent).toBeCloseTo(20);
 expect(r.rows[1].percentMoreExpensive).toBeCloseTo(25);
 expect(calc.compareUnitPrices([a,{...b,quantity:0}]).valid).toBe(false);
 expect(calc.compareUnitPrices([a,{...b,unit:unit==="g"?"L":"kg"}]).error).toContain("birim");
 });
 const room={widthMeters:3,lengthMeters:4,heightMeters:3,openingsAreaSqm:2,coats:2,coverageSqmPerUnit:10,wastePercent:10,unitLabel:"litre",mode:"boya" as const};
 it("boya",()=>{
 expect(calc.calculateRoomMaterial(room)).toMatchObject({grossAreaSqm:42,netAreaSqm:40,effectiveAreaSqm:88,unitsNeeded:9});
 expect(calc.calculateRoomMaterial({...room,openingsAreaSqm:42}).valid).toBe(false);
 });
 it.each(["parke","seramik"] as const)("zemin %s",mode=>{
 expect(calc.calculateRoomMaterial({...room,mode,unitLabel:"kutu",coverageSqmPerUnit:2})).toMatchObject({netAreaSqm:12,unitsNeeded:7});
 });
 it("ihracat satış marjı",()=>{
 const input={quantity:10,unitProductionCost:5,packagingTotal:10,domesticLogistics:10,customsAndDocs:10,freightAndInsurance:20,targetMarginPercent:20,currency:"EUR" as const};
 expect(calc.calculateExportCost(input)).toMatchObject({totalFobCost:80,totalCifCost:100,suggestedUnitFobPrice:10,suggestedUnitCifPrice:12.5});
 expect(calc.calculateExportCost({...input,targetMarginPercent:100}).valid).toBe(false);
 });
 for(const [items,build] of [[calc.TESVIK_CHECKLIST_ITEMS,calc.buildTesvikReadinessTask],[calc.IHRACAT_CHECKLIST_ITEMS,calc.buildIhracatReadinessTask]] as const){
 it(items[0].title,()=>{
 expect(items).toHaveLength(8);
 const ids=items.map(i=>i.id);
 const profileLabel="Atölye";
 expect(build({profileLabel,checkedIds:[...ids,ids[0],"xyz"]})).toMatchObject({completedCount:8,readinessPercent:100,missingRequired:[]});
 expect(build({profileLabel,checkedIds:ids.slice(4)}).readinessPercent).toBe(50);
 });
 }
});
