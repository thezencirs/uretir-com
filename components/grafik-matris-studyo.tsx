"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Move,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import {
  computeMatrixLayout,
  getMatrixGeometry,
  pixelToCoord,
  type ComputedPointLayout,
} from "@/lib/grafik-ai/layout";
import { renderMatrixCanvas } from "@/lib/grafik-ai/render-canvas";
import {
  EXPORT_RATIOS,
  HIGHLIGHT_QUADRANT_OPTIONS,
  MATRIX_PRESETS,
  MATRIX_THEMES,
  MATRIX_THEME_LIST,
  clampCoord,
  clonePresetDocument,
  parseMatrixJson,
  serializeForDesktop,
  slugifyFilename,
  type ExportRatioId,
  type HighlightQuadrant,
  type MatrixDocument,
  type MatrixPoint,
  type MatrixThemeId,
} from "@/lib/grafik-ai/schema";

type EditorTab = "points" | "axes" | "meta";

export function GrafikMatrisStudyo() {
  const initialPreset = MATRIX_PRESETS[0];
  const [activePresetId, setActivePresetId] = useState<string>(initialPreset.id);
  const [doc, setDoc] = useState<MatrixDocument>(() => clonePresetDocument(initialPreset));
  const [themeId, setThemeId] = useState<MatrixThemeId>(initialPreset.defaultTheme);
  const [ratioId, setRatioId] = useState<ExportRatioId>("1:1");
  const [activeTab, setActiveTab] = useState<EditorTab>("points");
  const [selectedId, setSelectedId] = useState<string | null>(initialPreset.document.points[0]?.id ?? null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const ratioSpec = EXPORT_RATIOS[ratioId];
  const previewW = ratioId === "1:1" ? 2048 : 1440;
  const previewH = ratioId === "1:1" ? 2048 : 1800;

  const selectedPoint = useMemo(
    () => doc.points.find((pt) => pt.id === selectedId) ?? null,
    [doc.points, selectedId]
  );

  const geom = useMemo(() => getMatrixGeometry(previewW, previewH), [previewW, previewH]);
  const layouts = useMemo(
    () => computeMatrixLayout(doc, previewW, previewH, { draggingId }),
    [doc, previewW, previewH, draggingId]
  );

  const svgCoordsFromEvent = useCallback(
    (ev: React.PointerEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return {
        cx: ((ev.clientX - rect.left) / rect.width) * previewW,
        cy: ((ev.clientY - rect.top) / rect.height) * previewH,
      };
    },
    [previewW, previewH]
  );

  const hitTestPoint = useCallback(
    (cx: number, cy: number): ComputedPointLayout | null => {
      const pad = 18 * geom.scale;
      for (let i = layouts.length - 1; i >= 0; i--) {
        const box = layouts[i];
        if (cx >= box.left - pad && cx <= box.right + pad && cy >= box.top - pad && cy <= box.bottom + pad) {
          return box;
        }
      }
      return null;
    },
    [layouts, geom.scale]
  );

  function handlePointerDown(ev: React.PointerEvent<SVGSVGElement>) {
    const pt = svgCoordsFromEvent(ev);
    if (!pt) return;
    const hit = hitTestPoint(pt.cx, pt.cy);
    if (hit) {
      setSelectedId(hit.id);
      setDraggingId(hit.id);
      setActiveTab("points");
      dragOffsetRef.current = {
        dx: pt.cx - hit.cx,
        dy: pt.cy - hit.cy,
      };
      ev.currentTarget.setPointerCapture(ev.pointerId);
    } else {
      setSelectedId(null);
    }
  }

  function handlePointerMove(ev: React.PointerEvent<SVGSVGElement>) {
    const pt = svgCoordsFromEvent(ev);
    if (!pt) return;

    if (draggingId) {
      const next = pixelToCoord(
        pt.cx - dragOffsetRef.current.dx,
        pt.cy - dragOffsetRef.current.dy,
        geom
      );
      setDoc((prev) => ({
        ...prev,
        points: prev.points.map((item) =>
          item.id === draggingId ? { ...item, x: next.x, y: next.y } : item
        ),
      }));
      return;
    }

    const hit = hitTestPoint(pt.cx, pt.cy);
    setHoveredId(hit ? hit.id : null);
  }

  function handlePointerUp(ev: React.PointerEvent<SVGSVGElement>) {
    if (draggingId) {
      setDraggingId(null);
      if (ev.currentTarget.hasPointerCapture(ev.pointerId)) {
        ev.currentTarget.releasePointerCapture(ev.pointerId);
      }
    }
  }

  function handleSelectPreset(presetId: string) {
    const found = MATRIX_PRESETS.find((item) => item.id === presetId);
    if (!found) return;
    const fresh = clonePresetDocument(found);
    setActivePresetId(found.id);
    setDoc(fresh);
    setThemeId(found.defaultTheme);
    setSelectedId(fresh.points[0]?.id ?? null);
    setStatusMessage(`"${found.label}" şablonu yüklendi. Tuvaldeki her etiketi tutup taşıyabilirsin.`);
  }

  function handleResetActivePreset() {
    const found = MATRIX_PRESETS.find((item) => item.id === activePresetId) ?? MATRIX_PRESETS[0];
    const fresh = clonePresetDocument(found);
    setDoc(fresh);
    setSelectedId(fresh.points[0]?.id ?? null);
    setStatusMessage("Aktif şablon ilk yerleşimine döndürüldü.");
  }

  function handleAddPoint() {
    const id = `pt-${Date.now()}`;
    const offset = ((doc.points.length * 17) % 52) - 26;
    const newPoint: MatrixPoint = {
      id,
      title: "yeni fikir etiketi",
      subtitle: "tek satırlık net açıklama",
      x: clampCoord(36 + offset * 0.6),
      y: clampCoord(32 - offset * 0.5),
    };
    setDoc((prev) => ({ ...prev, points: [newPoint, ...prev.points] }));
    setSelectedId(id);
    setActiveTab("points");
    setStatusMessage("Yeni nokta eklendi. Tuval üstünde istediğin yere sürükleyebilirsin.");
  }

  function handleUpdatePoint(id: string, patch: Partial<MatrixPoint>) {
    setDoc((prev) => ({
      ...prev,
      points: prev.points.map((item) =>
        item.id === id
          ? {
              ...item,
              ...patch,
              x: patch.x !== undefined ? clampCoord(patch.x) : item.x,
              y: patch.y !== undefined ? clampCoord(patch.y) : item.y,
            }
          : item
      ),
    }));
  }

  function handleDeletePoint(id: string) {
    setDoc((prev) => {
      const remaining = prev.points.filter((item) => item.id !== id);
      if (selectedId === id) {
        setSelectedId(remaining[0]?.id ?? null);
      }
      return { ...prev, points: remaining };
    });
    setStatusMessage("Nokta listeden kaldırıldı.");
  }

  function handleDownloadPng() {
    const offscreen = document.createElement("canvas");
    offscreen.width = ratioSpec.width;
    offscreen.height = ratioSpec.height;
    const ctx = offscreen.getContext("2d");
    if (!ctx) return;

    renderMatrixCanvas(ctx, doc, ratioSpec.width, ratioSpec.height, themeId, {
      interactive: false,
    });

    const ratioTag = ratioId === "1:1" ? "1x1-2048" : "4x5-1440x1800";
    const filename = `uretir-grafik-${slugifyFilename(doc.title)}-${ratioTag}.png`;

    const triggerLink = (href: string, revoke: boolean) => {
      const link = document.createElement("a");
      link.href = href;
      link.download = filename;
      link.click();
      if (revoke) URL.revokeObjectURL(href);
    };

    if (offscreen.toBlob) {
      offscreen.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        triggerLink(url, true);
      }, "image/png");
    } else {
      triggerLink(offscreen.toDataURL("image/png"), false);
    }

    setStatusMessage(`${ratioSpec.detail} görseli (${filename}) tarayıcıda oluşturuldu ve indirildi.`);
  }

  async function handleCopyJson() {
    const payload = JSON.stringify(serializeForDesktop(doc), null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedJson(true);
      setStatusMessage("Masaüstü Uretir Grafik uyumlu JSON panoya kopyalandı.");
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setStatusMessage("Pano erişimi kapalı. JSON İndir düğmesiyle dosya olarak alabilirsin.");
    }
  }

  function handleDownloadJson() {
    const payload = JSON.stringify(serializeForDesktop(doc), null, 2);
    const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `uretir-grafik-${slugifyFilename(doc.title)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage("UretirGrafik.exe uyumlu JSON dosyası indirildi.");
  }

  function handleImportJsonFile(ev: React.ChangeEvent<HTMLInputElement>) {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      const parsed = parseMatrixJson(text);
      if (parsed.error || !parsed.doc) {
        setStatusMessage(parsed.error ?? "JSON dosyası okunamadı.");
      } else {
        setDoc(parsed.doc);
        setSelectedId(parsed.doc.points[0]?.id ?? null);
        setStatusMessage(`${parsed.doc.points.length} noktalı matris JSON dosyasından yüklendi.`);
      }
    };
    reader.readAsText(file, "utf-8");
    ev.target.value = "";
  }

  const activeTheme = MATRIX_THEMES[themeId];
  const s = geom.scale;
  const dotGap = Math.round(14 * s);
  const dotSpacing = Math.max(10, Math.round(18 * s));
  const dotRadius = Math.max(1.5, 2.55 * s);
  const axisWidth = Math.max(2, 3.4 * s);
  const arrowLen = Math.round(20 * s);
  const arrowHalfW = Math.round(8.5 * s);
  const cornerFontSize = Math.round(25 * s);
  const axisFontSize = Math.round(30 * s);
  const titleFontSize = Math.round(
    Math.max(36, Math.min(72, (geom.titleMaxWidth / Math.max(12, doc.title.trim().length * 0.54)))) * s
  );
  const gapBetween = Math.round(6 * s);

  const dotRect = useMemo(() => {
    if (doc.highlightQuadrant === "None") return null;
    if (doc.highlightQuadrant === "TopRight") {
      return {
        x: geom.centerX + dotGap,
        y: geom.plotTop + Math.round(4 * s),
        w: geom.plotRight - Math.round(4 * s) - (geom.centerX + dotGap),
        h: geom.centerY - dotGap - (geom.plotTop + Math.round(4 * s)),
      };
    }
    if (doc.highlightQuadrant === "TopLeft") {
      return {
        x: geom.plotLeft + Math.round(4 * s),
        y: geom.plotTop + Math.round(4 * s),
        w: geom.centerX - dotGap - (geom.plotLeft + Math.round(4 * s)),
        h: geom.centerY - dotGap - (geom.plotTop + Math.round(4 * s)),
      };
    }
    if (doc.highlightQuadrant === "BottomLeft") {
      return {
        x: geom.plotLeft + Math.round(4 * s),
        y: geom.centerY + dotGap,
        w: geom.centerX - dotGap - (geom.plotLeft + Math.round(4 * s)),
        h: geom.plotBottom - Math.round(4 * s) - (geom.centerY + dotGap),
      };
    }
    return {
      x: geom.centerX + dotGap,
      y: geom.centerY + dotGap,
      w: geom.plotRight - Math.round(4 * s) - (geom.centerX + dotGap),
      h: geom.plotBottom - Math.round(4 * s) - (geom.centerY + dotGap),
    };
  }, [doc.highlightQuadrant, geom, dotGap, s]);

  const fontStack =
    '"Instrument Sans", "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

  return (
    <div className="space-y-6">
      {/* Top Bar: 4 Viral Presets + 3 Visual Themes + 2 Aspect Ratios */}
      <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
              Hazır Editoryal Şablonlar
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {MATRIX_PRESETS.map((preset) => {
                const active = preset.id === activePresetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                        : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                    }`}
                  >
                    <span>{preset.label}</span>
                    <span className="opacity-65 text-[10px]">{preset.shortTag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Theme Swatches */}
            <div className="flex items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] p-1">
              {MATRIX_THEME_LIST.map((theme) => {
                const active = theme.id === themeId;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setThemeId(theme.id)}
                    title={theme.description}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                        : "text-muted hover:text-[color:var(--foreground)]"
                    }`}
                  >
                    <span
                      className="inline-block h-3 w-3 rounded-full border border-black/20"
                      style={{
                        background: `radial-gradient(circle at 65% 65%, ${theme.swatchDot} 0 42%, ${theme.swatchBg} 44% 100%)`,
                      }}
                    />
                    <span>{theme.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Aspect Ratio Toggle */}
            <div className="flex items-center gap-1 rounded-full border hairline bg-[color:var(--background)] p-1">
              {(["1:1", "4:5"] as ExportRatioId[]).map((id) => {
                const spec = EXPORT_RATIOS[id];
                const active = id === ratioId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRatioId(id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-[#c8f560] text-[#172013]"
                        : "text-muted hover:text-[color:var(--foreground)]"
                    }`}
                  >
                    {spec.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Studio Grid: Live Interactive Canvas + Side Editor */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Swiss Matrix Canvas + Export Bar */}
        <div className="space-y-3 lg:col-span-7 lg:sticky lg:top-24">
          <div
            className="overflow-hidden rounded-2xl border hairline shadow-lg"
            style={{ backgroundColor: activeTheme.bg }}
          >
            <svg
              ref={svgRef}
              viewBox={`0 0 ${previewW} ${previewH}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={() => {
                if (!draggingId) setHoveredId(null);
              }}
              role="img"
              aria-label="İsviçre editoryal 2x2 matris etkileşimli tuvali"
              style={{ fontFamily: fontStack }}
              className={`block h-auto w-full touch-none select-none ${
                draggingId ? "cursor-grabbing" : hoveredId ? "cursor-grab" : "cursor-default"
              }`}
            >
              <defs>
                <pattern
                  id={`dot-grid-${themeId}-${ratioId}`}
                  width={dotSpacing}
                  height={dotSpacing}
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx={dotSpacing / 2} cy={dotSpacing / 2} r={dotRadius} fill={activeTheme.dotColor} />
                </pattern>
              </defs>

              <rect x={0} y={0} width={previewW} height={previewH} fill={activeTheme.bg} />

              {/* Highlighted Dotted Quadrant */}
              {dotRect && (
                <rect
                  x={dotRect.x}
                  y={dotRect.y}
                  width={Math.max(0, dotRect.w)}
                  height={Math.max(0, dotRect.h)}
                  fill={`url(#dot-grid-${themeId}-${ratioId})`}
                />
              )}

              {/* 4 Corner Micro-Captions */}
              {doc.cornerTopLeft.trim() && (
                <text
                  x={geom.plotLeft + Math.round(4 * s)}
                  y={geom.plotTop + Math.round(22 * s)}
                  fill={activeTheme.corner}
                  fontSize={cornerFontSize}
                  textAnchor="start"
                  dominantBaseline="middle"
                >
                  {doc.cornerTopLeft.trim()}
                </text>
              )}
              {doc.cornerTopRight.trim() && (
                <text
                  x={geom.plotRight - Math.round(4 * s)}
                  y={geom.plotTop + Math.round(22 * s)}
                  fill={activeTheme.corner}
                  fontSize={cornerFontSize}
                  textAnchor="end"
                  dominantBaseline="middle"
                >
                  {doc.cornerTopRight.trim()}
                </text>
              )}
              {doc.cornerBottomLeft.trim() && (
                <text
                  x={geom.plotLeft + Math.round(4 * s)}
                  y={geom.plotBottom - Math.round(18 * s)}
                  fill={activeTheme.corner}
                  fontSize={cornerFontSize}
                  textAnchor="start"
                  dominantBaseline="middle"
                >
                  {doc.cornerBottomLeft.trim()}
                </text>
              )}
              {doc.cornerBottomRight.trim() && (
                <text
                  x={geom.plotRight - Math.round(4 * s)}
                  y={geom.plotBottom - Math.round(18 * s)}
                  fill={activeTheme.corner}
                  fontSize={cornerFontSize}
                  textAnchor="end"
                  dominantBaseline="middle"
                >
                  {doc.cornerBottomRight.trim()}
                </text>
              )}

              {/* Crisp X & Y Center Axes + 4 Vector Arrowheads */}
              <line
                x1={geom.centerX}
                y1={geom.plotTop + arrowLen * 0.6}
                x2={geom.centerX}
                y2={geom.plotBottom - arrowLen * 0.6}
                stroke={activeTheme.axis}
                strokeWidth={axisWidth}
              />
              <line
                x1={geom.plotLeft + arrowLen * 0.6}
                y1={geom.centerY}
                x2={geom.plotRight - arrowLen * 0.6}
                y2={geom.centerY}
                stroke={activeTheme.axis}
                strokeWidth={axisWidth}
              />
              <polygon
                points={`${geom.centerX},${geom.plotTop} ${geom.centerX - arrowHalfW},${geom.plotTop + arrowLen} ${geom.centerX + arrowHalfW},${geom.plotTop + arrowLen}`}
                fill={activeTheme.axis}
              />
              <polygon
                points={`${geom.centerX},${geom.plotBottom} ${geom.centerX - arrowHalfW},${geom.plotBottom - arrowLen} ${geom.centerX + arrowHalfW},${geom.plotBottom - arrowLen}`}
                fill={activeTheme.axis}
              />
              <polygon
                points={`${geom.plotLeft},${geom.centerY} ${geom.plotLeft + arrowLen},${geom.centerY - arrowHalfW} ${geom.plotLeft + arrowLen},${geom.centerY + arrowHalfW}`}
                fill={activeTheme.axis}
              />
              <polygon
                points={`${geom.plotRight},${geom.centerY} ${geom.plotRight - arrowLen},${geom.centerY - arrowHalfW} ${geom.plotRight - arrowLen},${geom.centerY + arrowHalfW}`}
                fill={activeTheme.axis}
              />

              {/* 4 Bold Axis Labels */}
              {doc.axisTop.trim() && (
                <text
                  x={geom.centerX}
                  y={geom.plotTop - Math.round(28 * s)}
                  fill={activeTheme.ink}
                  stroke={activeTheme.halo}
                  strokeWidth={Math.round(10 * s)}
                  paintOrder="stroke"
                  fontSize={axisFontSize}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {`↑ ${doc.axisTop.trim()}`}
                </text>
              )}
              {doc.axisBottom.trim() && (
                <text
                  x={geom.centerX}
                  y={geom.plotBottom + Math.round(36 * s)}
                  fill={activeTheme.ink}
                  stroke={activeTheme.halo}
                  strokeWidth={Math.round(10 * s)}
                  paintOrder="stroke"
                  fontSize={axisFontSize}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {`↓ ${doc.axisBottom.trim()}`}
                </text>
              )}
              {doc.axisLeft.trim() && (
                <text
                  x={geom.plotLeft + Math.round(4 * s)}
                  y={geom.centerY - Math.round(28 * s)}
                  fill={activeTheme.ink}
                  stroke={activeTheme.halo}
                  strokeWidth={Math.round(10 * s)}
                  paintOrder="stroke"
                  fontSize={axisFontSize}
                  fontWeight={700}
                  textAnchor="start"
                  dominantBaseline="middle"
                >
                  {`← ${doc.axisLeft.trim()}`}
                </text>
              )}
              {doc.axisRight.trim() && (
                <text
                  x={geom.plotRight - Math.round(4 * s)}
                  y={geom.centerY - Math.round(28 * s)}
                  fill={activeTheme.ink}
                  stroke={activeTheme.halo}
                  strokeWidth={Math.round(10 * s)}
                  paintOrder="stroke"
                  fontSize={axisFontSize}
                  fontWeight={700}
                  textAnchor="end"
                  dominantBaseline="middle"
                >
                  {`${doc.axisRight.trim()} →`}
                </text>
              )}

              {/* Main Editorial Title */}
              {doc.title.trim() && (
                <text
                  x={geom.titleX}
                  y={geom.titleY + titleFontSize * 0.85}
                  fill={activeTheme.ink}
                  fontSize={titleFontSize}
                  fontWeight={700}
                  letterSpacing="-0.025em"
                  textAnchor="start"
                >
                  {doc.title.trim()}
                </text>
              )}

              {/* Non-Overlapping Plotted Points */}
              {layouts.map((box) => {
                const isSelected = box.id === selectedId;
                const isHovered = box.id === hoveredId;
                const pad = Math.round(10 * s);
                const totalTextH =
                  box.titleLines.length * box.titleLineHeight +
                  (box.subtitleLines.length > 0 ? gapBetween + box.subtitleLines.length * box.subtitleLineHeight : 0);
                const firstTitleY = box.cy - totalTextH / 2 + box.titleLineHeight / 2;
                const firstSubY =
                  box.cy -
                  totalTextH / 2 +
                  box.titleLines.length * box.titleLineHeight +
                  gapBetween +
                  box.subtitleLineHeight / 2;

                return (
                  <g key={box.id}>
                    {(isSelected || isHovered) && (
                      <rect
                        x={box.left - pad}
                        y={box.top - pad}
                        width={box.width + pad * 2}
                        height={box.height + pad * 2}
                        rx={Math.round(14 * s)}
                        fill={isSelected ? "rgba(239, 95, 24, 0.08)" : "rgba(128, 128, 128, 0.06)"}
                        stroke={activeTheme.selectionAccent}
                        strokeWidth={Math.max(1.5, 2.6 * s)}
                        strokeDasharray={isSelected ? `${Math.round(10 * s)} ${Math.round(7 * s)}` : `${Math.round(6 * s)} ${Math.round(6 * s)}`}
                      />
                    )}
                    {box.titleLines.map((line, idx) => (
                      <text
                        key={`t-${idx}`}
                        x={box.cx}
                        y={firstTitleY + idx * box.titleLineHeight}
                        fill={activeTheme.ink}
                        stroke={activeTheme.halo}
                        strokeWidth={Math.round(11 * s)}
                        paintOrder="stroke"
                        strokeLinejoin="round"
                        fontSize={box.titleFontSize}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {line}
                      </text>
                    ))}
                    {box.subtitleLines.map((line, idx) => (
                      <text
                        key={`s-${idx}`}
                        x={box.cx}
                        y={firstSubY + idx * box.subtitleLineHeight}
                        fill={activeTheme.subtitle}
                        stroke={activeTheme.halo}
                        strokeWidth={Math.round(9 * s)}
                        paintOrder="stroke"
                        strokeLinejoin="round"
                        fontSize={box.subtitleFontSize}
                        fontWeight={400}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}

              {/* Honest Source Footnote & Brand Signature */}
              {doc.sourceNote.trim() && (
                <text
                  x={geom.titleX}
                  y={geom.footerY}
                  fill={activeTheme.corner}
                  fontSize={Math.round(21 * s)}
                  textAnchor="start"
                  dominantBaseline="middle"
                >
                  {doc.sourceNote.trim()}
                </text>
              )}
              {doc.brandTag.trim() && (
                <text
                  x={previewW - geom.titleX}
                  y={geom.footerY}
                  fill={activeTheme.ink}
                  fontSize={Math.round(28 * s)}
                  fontWeight={700}
                  textAnchor="end"
                  dominantBaseline="middle"
                >
                  {doc.brandTag.trim()}
                </text>
              )}
            </svg>
          </div>

          {/* Action Bar */}
          <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c8f560] px-5 text-xs font-extrabold text-[#172013] transition hover:bg-[#d8fa88]"
                >
                  <Download size={15} />
                  <span>2K PNG İndir ({ratioSpec.detail})</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] px-4 text-xs font-bold transition hover:border-[color:var(--foreground)]"
                >
                  {copiedJson ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedJson ? "Kopyalandı" : "JSON Kopyala"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] px-4 text-xs font-bold transition hover:border-[color:var(--foreground)]"
                >
                  <Download size={14} />
                  <span>JSON İndir</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] px-3.5 text-xs font-bold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                >
                  <Upload size={14} />
                  <span>JSON Yükle</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJsonFile}
                  className="hidden"
                />
              </div>

              <Link
                href="/uretir-ai"
                className="inline-flex items-center gap-1 text-xs font-bold text-muted underline-offset-4 transition hover:text-[color:var(--foreground)] hover:underline"
              >
                Masaüstü Uretir Grafik Stüdyosu <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t hairline pt-3 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Move size={13} />
                Noktaları doğrudan tuval üstünde tutup sürükleyebilirsin. Çakışma önleyici otomatik çalışır.
              </span>
              <span>%100 tarayıcı içi · 0 TL · Sunucuya veri gitmez</span>
            </div>

            {statusMessage && (
              <p className="mt-3 rounded-xl border hairline bg-[color:var(--background)] px-3.5 py-2 text-xs font-medium text-[color:var(--foreground)]">
                {statusMessage}
              </p>
            )}
          </div>
        </div>

        {/* Right: Structured Inspector Panel */}
        <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4 sm:p-5 lg:col-span-5">
          {/* Tabs */}
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border hairline bg-[color:var(--background)] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("points")}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                activeTab === "points"
                  ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                  : "text-muted hover:text-[color:var(--foreground)]"
              }`}
            >
              Noktalar ({doc.points.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("axes")}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                activeTab === "axes"
                  ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                  : "text-muted hover:text-[color:var(--foreground)]"
              }`}
            >
              Başlık &amp; Eksen
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("meta")}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                activeTab === "meta"
                  ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                  : "text-muted hover:text-[color:var(--foreground)]"
              }`}
            >
              Köşe &amp; İmza
            </button>
          </div>

          {/* TAB 1: Points Editor */}
          {activeTab === "points" && (
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-muted">
                  Seçili noktayı buradan düzenle veya tuvalde sürükle.
                </p>
                <button
                  type="button"
                  onClick={handleAddPoint}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[color:var(--foreground)] px-3.5 py-2 text-xs font-bold text-[color:var(--background)] transition hover:opacity-90"
                >
                  <Plus size={14} />
                  <span>Nokta Ekle</span>
                </button>
              </div>

              {selectedPoint && (
                <div className="space-y-3 rounded-xl border hairline bg-[color:var(--background)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                      Seçili Nokta (X: {selectedPoint.x} · Y: {selectedPoint.y})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeletePoint(selectedPoint.id)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-rose-600 transition hover:bg-rose-500/10"
                    >
                      <Trash2 size={13} />
                      <span>Sil</span>
                    </button>
                  </div>

                  <label className="block text-xs font-semibold text-muted">
                    Başlık (2–5 kelime önerilir)
                    <input
                      type="text"
                      value={selectedPoint.title}
                      onChange={(e) => handleUpdatePoint(selectedPoint.id, { title: e.target.value })}
                      className="mt-1 w-full rounded-xl border hairline bg-[color:var(--surface)] px-3 py-2 text-sm font-semibold text-[color:var(--foreground)]"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-muted">
                    Alt Açıklama (1 kısa satır)
                    <input
                      type="text"
                      value={selectedPoint.subtitle}
                      onChange={(e) => handleUpdatePoint(selectedPoint.id, { subtitle: e.target.value })}
                      className="mt-1 w-full rounded-xl border hairline bg-[color:var(--surface)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block text-xs font-semibold text-muted">
                      Yatay X ({selectedPoint.x})
                      <input
                        type="range"
                        min={-96}
                        max={96}
                        value={selectedPoint.x}
                        onChange={(e) =>
                          handleUpdatePoint(selectedPoint.id, { x: Number(e.target.value) })
                        }
                        className="mt-1 w-full accent-[#7d9f31]"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-muted">
                      Dikey Y ({selectedPoint.y})
                      <input
                        type="range"
                        min={-96}
                        max={96}
                        value={selectedPoint.y}
                        onChange={(e) =>
                          handleUpdatePoint(selectedPoint.id, { y: Number(e.target.value) })
                        }
                        className="mt-1 w-full accent-[#7d9f31]"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Compact Points List */}
              <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
                {doc.points.map((pt, index) => {
                  const active = pt.id === selectedId;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setSelectedId(pt.id)}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                        active
                          ? "border-[color:var(--foreground)] bg-[color:var(--background)]"
                          : "hairline bg-transparent hover:bg-[color:var(--background)]/60"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[color:var(--foreground)]">
                          {index + 1}. {pt.title || "(başlıksız)"}
                        </p>
                        {pt.subtitle && (
                          <p className="mt-0.5 truncate text-[11px] text-muted">{pt.subtitle}</p>
                        )}
                      </div>
                      <span className="shrink-0 rounded-md border hairline px-1.5 py-0.5 font-mono text-[10px] text-muted">
                        {pt.x},{pt.y}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Title, 4 Axes & Highlight Quadrant */}
          {activeTab === "axes" && (
            <div className="mt-4 space-y-4">
              <label className="block text-xs font-semibold text-muted">
                Ana Başlık
                <input
                  type="text"
                  value={doc.title}
                  onChange={(e) => setDoc((prev) => ({ ...prev, title: e.target.value }))}
                  className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2.5 text-sm font-bold text-[color:var(--foreground)]"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-muted">
                  ↑ Üst Eksen
                  <input
                    type="text"
                    value={doc.axisTop}
                    onChange={(e) => setDoc((prev) => ({ ...prev, axisTop: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-muted">
                  ↓ Alt Eksen
                  <input
                    type="text"
                    value={doc.axisBottom}
                    onChange={(e) => setDoc((prev) => ({ ...prev, axisBottom: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-muted">
                  ← Sol Eksen
                  <input
                    type="text"
                    value={doc.axisLeft}
                    onChange={(e) => setDoc((prev) => ({ ...prev, axisLeft: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-muted">
                  → Sağ Eksen
                  <input
                    type="text"
                    value={doc.axisRight}
                    onChange={(e) => setDoc((prev) => ({ ...prev, axisRight: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
              </div>

              <div>
                <p className="text-xs font-semibold text-muted">Noktalı Vurgu Kadranı</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {HIGHLIGHT_QUADRANT_OPTIONS.map((opt) => {
                    const active = doc.highlightQuadrant === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setDoc((prev) => ({
                            ...prev,
                            highlightQuadrant: opt.value as HighlightQuadrant,
                          }))
                        }
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                          active
                            ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                            : "hairline bg-[color:var(--background)] text-muted hover:text-[color:var(--foreground)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 4 Corners, Source Note & Brand Tag */}
          {activeTab === "meta" && (
            <div className="mt-4 space-y-4">
              <div className="grid gap-3">
                <label className="block text-xs font-semibold text-muted">
                  Sol Üst Köşe Notu
                  <input
                    type="text"
                    value={doc.cornerTopLeft}
                    onChange={(e) => setDoc((prev) => ({ ...prev, cornerTopLeft: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-muted">
                  Sağ Üst Köşe Notu
                  <input
                    type="text"
                    value={doc.cornerTopRight}
                    onChange={(e) => setDoc((prev) => ({ ...prev, cornerTopRight: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-muted">
                  Sol Alt Köşe Notu
                  <input
                    type="text"
                    value={doc.cornerBottomLeft}
                    onChange={(e) => setDoc((prev) => ({ ...prev, cornerBottomLeft: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-muted">
                  Sağ Alt Köşe Notu
                  <input
                    type="text"
                    value={doc.cornerBottomRight}
                    onChange={(e) => setDoc((prev) => ({ ...prev, cornerBottomRight: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
              </div>

              <div className="space-y-2 border-t hairline pt-4">
                <label className="block text-xs font-semibold text-muted">
                  Dürüst Kaynak / Metodoloji Dipnotu (Sol Alt)
                  <input
                    type="text"
                    value={doc.sourceNote}
                    onChange={(e) => setDoc((prev) => ({ ...prev, sourceNote: e.target.value }))}
                    className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm text-[color:var(--foreground)]"
                  />
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "yerleşim anlatıma göre, ölçüm değil.",
                    "kaynak: TÜİK / TCMB (2026)",
                  ].map((note) => (
                    <button
                      key={note}
                      type="button"
                      onClick={() => setDoc((prev) => ({ ...prev, sourceNote: note }))}
                      className="rounded-full border hairline bg-[color:var(--background)] px-2.5 py-1 text-[11px] text-muted transition hover:text-[color:var(--foreground)]"
                    >
                      {note}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block text-xs font-semibold text-muted">
                Marka / Hesap İmzası (Sağ Alt)
                <input
                  type="text"
                  value={doc.brandTag}
                  onChange={(e) => setDoc((prev) => ({ ...prev, brandTag: e.target.value }))}
                  placeholder="@uretirai"
                  className="mt-1 w-full rounded-xl border hairline bg-[color:var(--background)] px-3 py-2 text-sm font-bold text-[color:var(--foreground)]"
                />
              </label>

              <div className="border-t hairline pt-3">
                <button
                  type="button"
                  onClick={handleResetActivePreset}
                  className="inline-flex items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] px-4 py-2 text-xs font-bold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                >
                  <RotateCcw size={13} />
                  <span>Aktif Şablonu İlk Haline Al</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
