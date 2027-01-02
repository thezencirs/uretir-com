import {
  computeMatrixLayout,
  getMatrixGeometry,
  type ComputedPointLayout,
  type MeasureTextFn,
} from "./layout";
import { MATRIX_THEMES, type MatrixDocument, type MatrixThemeId } from "./schema";

const FONT_STACK =
  '"Instrument Sans", "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

export interface RenderCanvasOptions {
  interactive?: boolean;
  selectedId?: string | null;
  hoveredId?: string | null;
  draggingId?: string | null;
}

function drawArrowhead(
  ctx: CanvasRenderingContext2D,
  tipX: number,
  tipY: number,
  angleRad: number,
  length: number,
  halfWidth: number,
  color: string
) {
  ctx.save();
  ctx.translate(tipX, tipY);
  ctx.rotate(angleRad);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-length, -halfWidth);
  ctx.lineTo(-length, halfWidth);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function renderMatrixCanvas(
  ctx: CanvasRenderingContext2D,
  doc: MatrixDocument,
  width: number,
  height: number,
  themeId: MatrixThemeId,
  options?: RenderCanvasOptions
): ComputedPointLayout[] {
  const theme = MATRIX_THEMES[themeId] ?? MATRIX_THEMES["editorial-paper"];
  const geom = getMatrixGeometry(width, height);
  const s = geom.scale;
  const interactive = options?.interactive ?? false;
  const selectedId = options?.selectedId ?? null;
  const hoveredId = options?.hoveredId ?? null;
  const draggingId = options?.draggingId ?? null;

  const measureText: MeasureTextFn = (text, fontSize, bold) => {
    ctx.font = `${bold ? 700 : 400} ${fontSize}px ${FONT_STACK}`;
    return ctx.measureText(text).width;
  };

  // 1. Clean Swiss Paper / Studio Background
  ctx.save();
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  // 2. Highlighted Dotted Quadrant
  if (doc.highlightQuadrant !== "None") {
    const gap = Math.round(14 * s);
    let qLeft = geom.centerX + gap;
    let qRight = geom.plotRight - Math.round(4 * s);
    let qTop = geom.centerY + gap;
    let qBottom = geom.plotBottom - Math.round(4 * s);

    if (doc.highlightQuadrant === "TopRight") {
      qLeft = geom.centerX + gap;
      qRight = geom.plotRight - Math.round(4 * s);
      qTop = geom.plotTop + Math.round(4 * s);
      qBottom = geom.centerY - gap;
    } else if (doc.highlightQuadrant === "TopLeft") {
      qLeft = geom.plotLeft + Math.round(4 * s);
      qRight = geom.centerX - gap;
      qTop = geom.plotTop + Math.round(4 * s);
      qBottom = geom.centerY - gap;
    } else if (doc.highlightQuadrant === "BottomLeft") {
      qLeft = geom.plotLeft + Math.round(4 * s);
      qRight = geom.centerX - gap;
      qTop = geom.centerY + gap;
      qBottom = geom.plotBottom - Math.round(4 * s);
    }

    const spacing = Math.max(10, Math.round(18 * s));
    const radius = Math.max(1.4, 2.55 * s);
    ctx.fillStyle = theme.dotColor;
    ctx.beginPath();
    for (let gx = qLeft + spacing * 0.5; gx <= qRight - spacing * 0.25; gx += spacing) {
      for (let gy = qTop + spacing * 0.5; gy <= qBottom - spacing * 0.25; gy += spacing) {
        ctx.moveTo(gx + radius, gy);
        ctx.arc(gx, gy, radius, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }

  // 3. 4 Outer Corner Micro-Captions
  const cornerFontSize = Math.round(25 * s);
  ctx.font = `400 ${cornerFontSize}px ${FONT_STACK}`;
  ctx.fillStyle = theme.corner;
  ctx.textBaseline = "middle";

  const cornerTopY = geom.plotTop + Math.round(22 * s);
  const cornerBottomY = geom.plotBottom - Math.round(18 * s);
  const cornerInsetX = Math.round(4 * s);

  if (doc.cornerTopLeft.trim()) {
    ctx.textAlign = "left";
    ctx.fillText(doc.cornerTopLeft.trim(), geom.plotLeft + cornerInsetX, cornerTopY);
  }
  if (doc.cornerTopRight.trim()) {
    ctx.textAlign = "right";
    ctx.fillText(doc.cornerTopRight.trim(), geom.plotRight - cornerInsetX, cornerTopY);
  }
  if (doc.cornerBottomLeft.trim()) {
    ctx.textAlign = "left";
    ctx.fillText(doc.cornerBottomLeft.trim(), geom.plotLeft + cornerInsetX, cornerBottomY);
  }
  if (doc.cornerBottomRight.trim()) {
    ctx.textAlign = "right";
    ctx.fillText(doc.cornerBottomRight.trim(), geom.plotRight - cornerInsetX, cornerBottomY);
  }

  // 4. Sharp Center Axes + 4 Solid Arrowheads
  const axisWidth = Math.max(1.8, 3.4 * s);
  const arrowLen = Math.round(20 * s);
  const arrowHalfW = Math.round(8.5 * s);

  ctx.strokeStyle = theme.axis;
  ctx.lineWidth = axisWidth;
  ctx.lineCap = "butt";

  // Vertical line
  ctx.beginPath();
  ctx.moveTo(geom.centerX, geom.plotTop + arrowLen * 0.6);
  ctx.lineTo(geom.centerX, geom.plotBottom - arrowLen * 0.6);
  ctx.stroke();

  // Horizontal line
  ctx.beginPath();
  ctx.moveTo(geom.plotLeft + arrowLen * 0.6, geom.centerY);
  ctx.lineTo(geom.plotRight - arrowLen * 0.6, geom.centerY);
  ctx.stroke();

  // 4 Arrowheads: Top, Bottom, Left, Right
  drawArrowhead(ctx, geom.centerX, geom.plotTop, -Math.PI / 2, arrowLen, arrowHalfW, theme.axis);
  drawArrowhead(ctx, geom.centerX, geom.plotBottom, Math.PI / 2, arrowLen, arrowHalfW, theme.axis);
  drawArrowhead(ctx, geom.plotLeft, geom.centerY, Math.PI, arrowLen, arrowHalfW, theme.axis);
  drawArrowhead(ctx, geom.plotRight, geom.centerY, 0, arrowLen, arrowHalfW, theme.axis);

  // 5. 4 Bold Axis Labels (with clean paper halo when over dot grid)
  const axisFontSize = Math.round(30 * s);
  ctx.font = `700 ${axisFontSize}px ${FONT_STACK}`;
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.round(10 * s);
  ctx.strokeStyle = theme.halo;
  ctx.fillStyle = theme.ink;

  const drawHaloText = (text: string, tx: number, ty: number, align: CanvasTextAlign) => {
    if (!text.trim()) return;
    ctx.textAlign = align;
    ctx.strokeText(text, tx, ty);
    ctx.fillText(text, tx, ty);
  };

  if (doc.axisTop.trim()) {
    drawHaloText(`↑ ${doc.axisTop.trim()}`, geom.centerX, geom.plotTop - Math.round(28 * s), "center");
  }
  if (doc.axisBottom.trim()) {
    drawHaloText(`↓ ${doc.axisBottom.trim()}`, geom.centerX, geom.plotBottom + Math.round(36 * s), "center");
  }
  if (doc.axisLeft.trim()) {
    drawHaloText(`← ${doc.axisLeft.trim()}`, geom.plotLeft + Math.round(4 * s), geom.centerY - Math.round(28 * s), "left");
  }
  if (doc.axisRight.trim()) {
    drawHaloText(`${doc.axisRight.trim()} →`, geom.plotRight - Math.round(4 * s), geom.centerY - Math.round(28 * s), "right");
  }

  // 6. Main Editorial Title (top-left, auto-fitted so long titles never overflow)
  const cleanTitle = doc.title.trim();
  if (cleanTitle) {
    let titleFontSize = Math.round(74 * s);
    ctx.font = `700 ${titleFontSize}px ${FONT_STACK}`;
    let measuredTitle = ctx.measureText(cleanTitle).width;
    while (measuredTitle > geom.titleMaxWidth && titleFontSize > Math.round(34 * s)) {
      titleFontSize -= Math.max(2, Math.round(3 * s));
      ctx.font = `700 ${titleFontSize}px ${FONT_STACK}`;
      measuredTitle = ctx.measureText(cleanTitle).width;
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = theme.ink;
    ctx.fillText(cleanTitle, geom.titleX, geom.titleY);
  }

  // 7. Compute Non-Overlapping Point Layouts & Render Typography
  const layouts = computeMatrixLayout(doc, width, height, {
    measureText,
    draggingId,
  });

  const gapBetween = Math.round(6 * s);

  for (const box of layouts) {
    const isSelected = interactive && box.id === selectedId;
    const isHovered = interactive && box.id === hoveredId;

    if (isSelected || isHovered) {
      ctx.save();
      const pad = Math.round(10 * s);
      drawRoundedRectPath(
        ctx,
        box.left - pad,
        box.top - pad,
        box.width + pad * 2,
        box.height + pad * 2,
        Math.round(14 * s)
      );
      ctx.fillStyle = isSelected ? "rgba(239, 95, 24, 0.08)" : "rgba(128, 128, 128, 0.06)";
      ctx.fill();
      ctx.setLineDash(isSelected ? [Math.round(10 * s), Math.round(7 * s)] : [Math.round(6 * s), Math.round(6 * s)]);
      ctx.lineWidth = Math.max(1.5, 2.6 * s);
      ctx.strokeStyle = theme.selectionAccent;
      ctx.stroke();
      ctx.restore();
    }

    const totalTextH =
      box.titleLines.length * box.titleLineHeight +
      (box.subtitleLines.length > 0 ? gapBetween + box.subtitleLines.length * box.subtitleLineHeight : 0);

    let cursorY = box.cy - totalTextH / 2 + box.titleLineHeight / 2;

    // Title lines
    ctx.font = `700 ${box.titleFontSize}px ${FONT_STACK}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.round(11 * s);
    ctx.strokeStyle = theme.halo;
    ctx.fillStyle = theme.ink;

    for (const line of box.titleLines) {
      ctx.strokeText(line, box.cx, cursorY);
      ctx.fillText(line, box.cx, cursorY);
      cursorY += box.titleLineHeight;
    }

    // Subtitle lines
    if (box.subtitleLines.length > 0) {
      cursorY =
        box.cy -
        totalTextH / 2 +
        box.titleLines.length * box.titleLineHeight +
        gapBetween +
        box.subtitleLineHeight / 2;
      ctx.font = `400 ${box.subtitleFontSize}px ${FONT_STACK}`;
      ctx.lineWidth = Math.round(9 * s);
      ctx.strokeStyle = theme.halo;
      ctx.fillStyle = theme.subtitle;

      for (const line of box.subtitleLines) {
        ctx.strokeText(line, box.cx, cursorY);
        ctx.fillText(line, box.cx, cursorY);
        cursorY += box.subtitleLineHeight;
      }
    }
  }

  // 8. Honest Source Footnote (bottom-left) & Brand Signature (bottom-right)
  ctx.textBaseline = "middle";
  if (doc.sourceNote.trim()) {
    ctx.font = `400 ${Math.round(21 * s)}px ${FONT_STACK}`;
    ctx.textAlign = "left";
    ctx.fillStyle = theme.corner;
    ctx.fillText(doc.sourceNote.trim(), geom.titleX, geom.footerY);
  }
  if (doc.brandTag.trim()) {
    ctx.font = `700 ${Math.round(28 * s)}px ${FONT_STACK}`;
    ctx.textAlign = "right";
    ctx.fillStyle = theme.ink;
    ctx.fillText(doc.brandTag.trim(), width - geom.titleX, geom.footerY);
  }

  ctx.restore();
  return layouts;
}
