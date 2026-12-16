import { describe, expect, it } from "vitest";
import catalog from "../lib/wellness-catalog.json";
import { GET } from "../app/diyet-ai/route";
// @ts-expect-error Tests exercise the exact client module served to browsers.
import { createPlan, groceryList } from "../public/wellness-app/diet.mjs";
type Meal = (typeof catalog.meals)[number];
const base = {days:7, minutes:30, diet:"all", exclude:[] as string[]};

describe("DiyetAI", () => {
 it("shows seven days with three slots and distinct lunch and dinner when available", () => {
  const {days} = createPlan(catalog.meals,base) as {days:Meal[][]};
  expect(days).toHaveLength(7);
  expect(days.every(d=>d.length===3&&d[0].meal==="morning"&&d[1].id!==d[2].id)).toBe(true);
  expect(new Set(groceryList(days)).size).toBe(groceryList(days).length);
 });
 it("honors an empty meal slot instead of bypassing a food restriction", () => {
  const {days} = createPlan(catalog.meals,{...base,days:3,minutes:10,diet:"vegetarian",exclude:["dairy","egg"]}) as {days:(Meal|null)[][]};
  expect(days.every(d=>d[0]===null)).toBe(true);
  expect(days.flat().filter(Boolean).every(d=>d?.diet==="plant"&&d.minutes<=10&&!d.ingredientsToExclude.includes("dairy"))).toBe(true);
 });
 it("serves a separate public page without exercise fields or body data", async () => {
  const response=GET(),html=await response.text();
  expect(response.status).toBe(200);expect(html).toContain('href="https://www.uretir.com/diyet-ai"');
  expect(html).toContain('id="diet-data"');expect(html).toContain('type="module" src="/wellness-app/diet.mjs?v=1"');
  expect(html).not.toMatch(/id="(?:place|effort|weight|disease)"/);
 });
});
