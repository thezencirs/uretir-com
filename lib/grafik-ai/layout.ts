import type { MatrixDocument } from "./schema";
import { clampCoord } from "./schema";

export interface MatrixGeometry {
  width: number;
  height: number;
  scale: number;
  titleX: number;
  titleY: number;
  titleMaxWidth: number;
  plotLeft: number;
  plotRight: number;
  plotTop: number;
  plotBottom: number;
  centerX: number;
  centerY: number;
  halfW: number;
  halfH: number;
  innerPadX: number;
  innerPadY: number;
  footerY: number;
  pointTitleMaxWidth: number;
  pointSubtitleMaxWidth: number;
}

export interface ComputedPointLayout {
  id: string;
  x: number;
  y: number;
  cx: number;
  cy: number;
  width: number;
  height: number;
  left: number;
  top: number;
  right: number;
  bottom: number;
  titleLines: string[];
  subtitleLines: string[];
  titleFontSize: number;
  subtitleFontSize: number;
  titleLineHeight: number;
  subtitleLineHeight: number;
}

export type MeasureTextFn = (text: string, fontSize: number, bold: boolean) => number;

export function defaultMeasureText(text: string, fontSize: number, bold: boolean): number {
  const factor = bold ? 0.57 : 0.52;
  return text.length * fontSize * factor;
}

export function getMatrixGeometry(width: number, height: number): MatrixGeometry {
  const scale = width / 2048;
  const isVertical = height > width;
  const titleX = Math.round(width * 0.043);
  const titleY = Math.round(height * (isVertical ? 0.044 : 0.042));
  const marginX = Math.round(width * 0.055);
  const plotLeft = marginX;
  const plotRight = width - marginX;
  const plotTop = Math.round(height * (isVertical ? 0.122 : 0.118));
  const plotBottom = Math.round(height * (isVertical ? 0.925 : 0.922));
  const centerX = (plotLeft + plotRight) / 2;
  const centerY = (plotTop + plotBottom) / 2;
  const halfW = (plotRight - plotLeft) / 2;
  const halfH = (plotBottom - plotTop) / 2;

  return {
    width,
    height,
    scale,
    titleX,
    titleY,
    titleMaxWidth: width - titleX * 2,
    plotLeft,
    plotRight,
    plotTop,
    plotBottom,
    centerX,
    centerY,
    halfW,
    halfH,
    innerPadX: halfW * 0.085,
    innerPadY: halfH * 0.085,
    footerY: Math.round(height - 44 * scale),
    pointTitleMaxWidth: Math.round(370 * scale),
    pointSubtitleMaxWidth: Math.round(350 * scale),
  };
}

export function coordToPixel(x: number, y: number, geom: MatrixGeometry): { px: number; py: number } {
  const usableW = geom.halfW - geom.innerPadX;
  const usableH = geom.halfH - geom.innerPadY;
  return {
    px: geom.centerX + (clampCoord(x) / 100) * usableW,
    py: geom.centerY - (clampCoord(y) / 100) * usableH,
  };
}

export function pixelToCoord(px: number, py: number, geom: MatrixGeometry): { x: number; y: number } {
  const usableW = Math.max(1, geom.halfW - geom.innerPadX);
  const usableH = Math.max(1, geom.halfH - geom.innerPadY);
  const rawX = ((px - geom.centerX) / usableW) * 100;
  const rawY = ((geom.centerY - py) / usableH) * 100;
  return {
    x: Math.max(-96, Math.min(96, Math.round(rawX))),
    y: Math.max(-96, Math.min(96, Math.round(rawY))),
  };
}

export function wrapMeasuredLines(
  text: string,
  maxWidth: number,
  fontSize: number,
  bold: boolean,
  maxLines: number,
  measure: MeasureTextFn
): string[] {
  const clean = text.trim();
  if (!clean) return [];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measure(candidate, fontSize, bold) <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        const restIndex = words.indexOf(word);
        const tail = words.slice(restIndex).join(" ");
        current = tail;
        break;
      }
    }
  }
  if (current) lines.push(current);

  if (lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines);
    const last = trimmed[maxLines - 1];
    trimmed[maxLines - 1] = last.length > 26 ? `${last.slice(0, 24)}...` : last;
    return trimmed;
  }
  return lines;
}

export function computeMatrixLayout(
  doc: MatrixDocument,
  width: number,
  height: number,
  options?: {
    measureText?: MeasureTextFn;
    draggingId?: string | null;
  }
): ComputedPointLayout[] {
  const geom = getMatrixGeometry(width, height);
  const measure = options?.measureText ?? defaultMeasureText;
  const draggingId = options?.draggingId ?? null;
  const s = geom.scale;

  const titleFontSize = Math.round(28 * s);
  const subtitleFontSize = Math.round(21.5 * s);
  const titleLineHeight = Math.round(titleFontSize * 1.18);
  const subtitleLineHeight = Math.round(subtitleFontSize * 1.24);
  const gapBetween = Math.round(6 * s);

  const items: ComputedPointLayout[] = doc.points.map((pt) => {
    const { px, py } = coordToPixel(pt.x, pt.y, geom);
    const titleLines = wrapMeasuredLines(pt.title, geom.pointTitleMaxWidth, titleFontSize, true, 2, measure);
    const subtitleLines = wrapMeasuredLines(pt.subtitle, geom.pointSubtitleMaxWidth, subtitleFontSize, false, 2, measure);

    const maxTitleW = titleLines.reduce((acc, line) => Math.max(acc, measure(line, titleFontSize, true)), 0);
    const maxSubW = subtitleLines.reduce((acc, line) => Math.max(acc, measure(line, subtitleFontSize, false)), 0);

    const boxW = Math.max(80 * s, Math.max(maxTitleW, maxSubW) + 18 * s);
    const boxH =
      titleLines.length * titleLineHeight +
      (subtitleLines.length > 0 ? gapBetween + subtitleLines.length * subtitleLineHeight : 0) +
      10 * s;

    return {
      id: pt.id,
      x: pt.x,
      y: pt.y,
      cx: px,
      cy: py,
      width: boxW,
      height: boxH,
      left: px - boxW / 2,
      top: py - boxH / 2,
      right: px + boxW / 2,
      bottom: py + boxH / 2,
      titleLines,
      subtitleLines,
      titleFontSize,
      subtitleFontSize,
      titleLineHeight,
      subtitleLineHeight,
    };
  });

  const padX = 16 * s;
  const padY = 14 * s;
  const axisClearX = 16 * s;
  const axisClearY = 26 * s;
  const minY = geom.plotTop + 56 * s;
  const maxY = geom.plotBottom - 54 * s;
  const minX = geom.plotLeft + 10 * s;
  const maxX = geom.plotRight - 10 * s;

  const syncBounds = (box: ComputedPointLayout) => {
    box.cx = Math.max(minX + box.width / 2, Math.min(maxX - box.width / 2, box.cx));
    box.cy = Math.max(minY + box.height / 2, Math.min(maxY - box.height / 2, box.cy));
    box.left = box.cx - box.width / 2;
    box.right = box.cx + box.width / 2;
    box.top = box.cy - box.height / 2;
    box.bottom = box.cy + box.height / 2;
  };

  for (const box of items) syncBounds(box);

  // Iterative collision & axis-guard relaxation
  for (let iter = 0; iter < 14; iter++) {
    // 1. Keep labels cleanly clear of the vertical & horizontal axes
    for (const box of items) {
      if (box.id === draggingId) continue;

      if (box.left < geom.centerX + axisClearX && box.right > geom.centerX - axisClearX) {
        if (box.x >= 0) {
          const needed = geom.centerX + axisClearX - box.left;
          if (needed > 0) box.cx += needed * 0.55;
        } else {
          const needed = box.right - (geom.centerX - axisClearX);
          if (needed > 0) box.cx -= needed * 0.55;
        }
      }

      if (box.top < geom.centerY + axisClearY && box.bottom > geom.centerY - axisClearY) {
        if (box.y >= 0) {
          const needed = box.bottom - (geom.centerY - axisClearY);
          if (needed > 0) box.cy -= needed * 0.55;
        } else {
          const needed = geom.centerY + axisClearY - box.top;
          if (needed > 0) box.cy += needed * 0.55;
        }
      }
      syncBounds(box);
    }

    // 2. Pairwise non-overlapping separation
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const dx = b.cx - a.cx;
        const dy = b.cy - a.cy;
        const minSepX = (a.width + b.width) / 2 + padX;
        const minSepY = (a.height + b.height) / 2 + padY;
        const overlapX = minSepX - Math.abs(dx);
        const overlapY = minSepY - Math.abs(dy);

        if (overlapX > 0 && overlapY > 0) {
          const aFixed = a.id === draggingId;
          const bFixed = b.id === draggingId;

          if (overlapY <= overlapX) {
            const dir = dy === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dy);
            const push = overlapY + 2 * s;
            if (aFixed && !bFixed) {
              b.cy += dir * push;
            } else if (!aFixed && bFixed) {
              a.cy -= dir * push;
            } else if (!aFixed && !bFixed) {
              a.cy -= dir * (push * 0.5);
              b.cy += dir * (push * 0.5);
            }
          } else {
            const dir = dx === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dx);
            const push = overlapX + 2 * s;
            if (aFixed && !bFixed) {
              b.cx += dir * push;
            } else if (!aFixed && bFixed) {
              a.cx -= dir * push;
            } else if (!aFixed && !bFixed) {
              a.cx -= dir * (push * 0.5);
              b.cx += dir * (push * 0.5);
            }
          }

          syncBounds(a);
          syncBounds(b);
        }
      }
    }
  }

  return items;
}
