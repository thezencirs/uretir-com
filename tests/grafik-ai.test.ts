import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { computeMatrixLayout, getMatrixGeometry } from "@/lib/grafik-ai/layout";
import {
  EXPORT_RATIOS,
  MATRIX_PRESETS,
  MATRIX_THEMES,
  clonePresetDocument,
  parseMatrixJson,
  serializeForDesktop,
} from "@/lib/grafik-ai/schema";

const FORBIDDEN_BRAND_PATTERNS = [
  /\bchatgpt\b/i,
  /\bopenai\b/i,
  /\bclaude\b/i,
  /\bgemini\b/i,
  /\bperplexity\b/i,
  /\bmidjourney\b/i,
  /\brunway\b/i,
  /\bsora\b/i,
  /\bgrok\b/i,
  /\bcopilot\b/i,
  /\banthropic\b/i,
  /\bcanva\b/i,
  /\bfigma\b/i,
  /\bmiro\b/i,
  /\bphotoshop\b/i,
  /\bvibeeval\b/i,
];

describe("Uretir Grafik (/grafik-ai) 2x2 Editoryal Matris Stüdyosu", () => {
  it("4 hazır Türkçe şablonu, 3 görsel temayı ve 2 yüksek çözünürlüklü ihracat oranını sağlar", () => {
    expect(MATRIX_PRESETS).toHaveLength(4);
    expect(MATRIX_PRESETS[0].document.points).toHaveLength(14);
    expect(Object.keys(MATRIX_THEMES)).toEqual(["editorial-paper", "uretir-dark", "monochrome-print"]);
    expect(EXPORT_RATIOS["1:1"]).toMatchObject({ width: 2048, height: 2048 });
    expect(EXPORT_RATIOS["4:5"]).toMatchObject({ width: 1440, height: 1800 });

    const ids = new Set(MATRIX_PRESETS.map((p) => p.id));
    expect(ids.size).toBe(4);
  });

  it("tüm hazır şablonlardaki noktalar [-100, 100] sınırında ve geçerli metinlerdedir", () => {
    for (const preset of MATRIX_PRESETS) {
      const doc = preset.document;
      expect(doc.title.trim().length).toBeGreaterThan(10);
      expect(doc.axisTop.trim().length).toBeGreaterThan(2);
      expect(doc.axisBottom.trim().length).toBeGreaterThan(2);
      expect(doc.axisLeft.trim().length).toBeGreaterThan(2);
      expect(doc.axisRight.trim().length).toBeGreaterThan(2);
      expect(doc.sourceNote.trim().length).toBeGreaterThan(10);
      expect(doc.brandTag).toBe("@uretirai");
      expect(doc.points.length).toBeGreaterThanOrEqual(12);

      for (const pt of doc.points) {
        expect(pt.title.trim().length).toBeGreaterThan(2);
        expect(pt.subtitle.trim().length).toBeGreaterThan(4);
        expect(pt.x).toBeGreaterThanOrEqual(-100);
        expect(pt.x).toBeLessThanOrEqual(100);
        expect(pt.y).toBeGreaterThanOrEqual(-100);
        expect(pt.y).toBeLessThanOrEqual(100);
      }
    }
  });

  it("çakışma önleyici yerleşim motoru 1:1 ve 4:5 oranlarında hiçbir etiketi üst üste bindirmez", () => {
    for (const ratio of Object.values(EXPORT_RATIOS)) {
      const geom = getMatrixGeometry(ratio.width, ratio.height);
      for (const preset of MATRIX_PRESETS) {
        const boxes = computeMatrixLayout(preset.document, ratio.width, ratio.height);
        expect(boxes).toHaveLength(preset.document.points.length);

        for (const box of boxes) {
          expect(box.left).toBeGreaterThanOrEqual(geom.plotLeft);
          expect(box.right).toBeLessThanOrEqual(geom.plotRight);
          expect(box.top).toBeGreaterThanOrEqual(geom.plotTop);
          expect(box.bottom).toBeLessThanOrEqual(geom.plotBottom);
        }

        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i];
            const b = boxes[j];
            const overlaps =
              a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
            expect(
              overlaps,
              `${preset.id} (${ratio.id}) içinde '${a.id}' ve '${b.id}' çakışmamalı`
            ).toBe(false);
          }
        }
      }
    }
  });

  it("masaüstü UretirGrafik.exe JSON şemasıyla kayıpsız dışa ve içe aktarılır", () => {
    const original = clonePresetDocument(MATRIX_PRESETS[0]);
    original.points[0].x = 140; // sınır dışı -> 100'e sabitlenmeli
    original.points[1].y = -130; // sınır dışı -> -100'e sabitlenmeli

    const exported = serializeForDesktop(original);
    expect(exported.title).toBe(original.title);
    expect(exported.highlightQuadrant).toBe("BottomRight");
    expect(exported.points[0]).not.toHaveProperty("id");
    expect(exported.points[0].x).toBe(100);
    expect(exported.points[1].y).toBe(-100);

    const roundTrip = parseMatrixJson(JSON.stringify(exported));
    expect(roundTrip.error).toBeUndefined();
    expect(roundTrip.doc?.title).toBe(exported.title);
    expect(roundTrip.doc?.points).toHaveLength(exported.points.length);
    expect(roundTrip.doc?.points[0].x).toBe(100);
    expect(roundTrip.doc?.brandTag).toBe("@uretirai");

    const invalid = parseMatrixJson("{bad json");
    expect(invalid.error).toBeDefined();
  });

  it("tüm /grafik-ai kaynak dosyalarında sıfır üçüncü parti marka adı bulunur", () => {
    const root = process.cwd();
    const files = [
      "lib/grafik-ai/schema.ts",
      "lib/grafik-ai/layout.ts",
      "lib/grafik-ai/render-canvas.ts",
      "components/grafik-matris-studyo.tsx",
      "app/grafik-ai/page.tsx",
    ];
    for (const rel of files) {
      const content = fs.readFileSync(path.join(root, rel), "utf8");
      for (const pattern of FORBIDDEN_BRAND_PATTERNS) {
        expect(content, `${rel} içinde yasaklı marka eşleşti: ${pattern}`).not.toMatch(pattern);
      }
    }
  });
});
