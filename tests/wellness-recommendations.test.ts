import { describe, expect, it } from "vitest";
import catalog from "../lib/wellness-catalog.json";
// @ts-expect-error The tested module is the exact JavaScript served to browsers.
import { selectMeals, selectWorkout } from "../public/wellness-app/engine.mjs";
import { wellnessResponse } from "../lib/wellness-page";
type Move = (typeof catalog.moves)[number];
type Meal = (typeof catalog.meals)[number];

describe("Wellness recommendations", () => {
  it("balances a full-body home workout and observes equipment and position exclusions", () => {
    const chosen: Move[] = selectWorkout(catalog.moves,{place:"home", focus:"all", gear:"all",minutes:15});
    expect(chosen.map(x=>x.group)).toEqual(["lower","upper","core"]);
    expect((selectWorkout(catalog.moves,{place:"home",focus:"all",gear:"standing",minutes:25}) as Move[]).every(x=>!x.floor)).toBe(true);
    expect((selectWorkout(catalog.moves,{place:"gym",focus:"all",gear:"no-machine",minutes:25}) as Move[]).every(x=>x.gear!=="machine")).toBe(true);
    expect((selectWorkout(catalog.moves,{place:"home",focus:"all",gear:"no-chair",minutes:25}) as Move[]).every(x=>x.gear!=="chair")).toBe(true);
  });

  it("never allows a preference signal or a short clock to bypass hard meal filters", () => {
    const chosen: Meal[] = selectMeals(catalog.meals,{meal:"main",diet:"fishfree",minutes:10,exclude:new Set(["dairy"]),liked:new Set(["fish","yog"]),avoided:new Set(["dur"])});
    expect(chosen.map(x=>x.id)).toEqual(["nohut"]);
    expect(selectMeals(catalog.meals,{meal:"morning",diet:"veg",minutes:10,exclude:new Set(["dairy","egg"])})).toEqual([]);
  });

  it("renders a data catalog, proper module and visible explanations without exposing user data", async () => {
    const html = await wellnessResponse("food").text();
    expect(html).toContain('id="wellness-data"');
    expect(html).toContain('src="/wellness-app/ui.mjs?v=3"');
    expect(html).toContain("çapraz temas");
    expect(html).not.toMatch(/@[A-Z0-9]+@/);
  });
});
