import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { wellnessResponse } from "../lib/wellness-page";

describe("Üretir visual wellness pages", () => {
  it.each([
    ["fitness", "/fitness-ai", "Spora yeni başlayanlar için", "fitness-theme"],
    ["food", "/beslenme-ai", "Bugün", "food-theme"],
  ] as const)("renders the %s title, theme and canonical URL", async (view, path, title, theme) => {
    const response = wellnessResponse(view);
    const html = await response.text();
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(html).toContain(`<h1>${title} `);
    expect(html).toContain(`<body class="${theme}">`);
    expect(html).not.toMatch(/@[A-Z0-9]+@/);
    expect(html).toContain(`href="https://www.uretir.com${path}"`);
  });

  it("ships a distinct photograph or fitness illustration for each recommendation", () => {
    for (const id of [
      "sand", "wall", "bridge", "core", "heel", "scap", "leg", "press", "row", "curl", "lat",
      "nohut", "yog", "dur", "ch", "fish", "lent", "oat", "egg", "peynir",
    ]) {
      expect(existsSync(`public/wellness-cards/${id}.webp`), id).toBe(true);
    }
  });
});
