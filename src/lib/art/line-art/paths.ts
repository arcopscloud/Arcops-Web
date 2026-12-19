/**
 * Declarative React/SSR ink-path primitives derived from JDhruv14/line-art-animation
 * (lib/ink.ts + lib/motion.ts, MIT License).
 *
 * Keeps the open double-stroke ribbon, Catmull-Rom calligraphic spline, and
 * technical cross-hatch signatures of line-art-animation while returning pure
 * SVG path strings compatible with React, Framer Motion, and Next.js static export.
 */
import { curve, f, pt, type Pt, type Vec } from "./ink";

export { curve, f, pt, type Pt, type Vec };
export { clamp, ease, lerp, minJerk, seeded, smooth, spring as inkSpring, wobble } from "./motion";

export interface DoubleStrokeRibbon {
  /** Closed solid body polygon that cleanly occludes lines passing behind it */
  body: string;
  /** Left open ink pen stroke (stops slightly short at far end — signature of ink.ts) */
  leftStroke: string;
  /** Right open ink pen stroke */
  rightStroke: string;
  /** Center spine path for Framer Motion pathLength reveals */
  centerLine: string;
}

/**
 * Generates an open double-stroke ink ribbon along 2 or 3 control points,
 * matching `limb()` in JDhruv14/line-art-animation/lib/ink.ts.
 */
export function inkDoubleRibbon(
  joints: readonly [Pt, Pt] | readonly [Pt, Pt, Pt],
  width = 7,
  penWidth = 1.35,
  endGap: readonly [number, number] = [0.4, 0.9],
  steps = 20,
): DoubleStrokeRibbon {
  const s = joints[0];
  const e = joints[joints.length - 1];
  let c: Vec = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
  if (joints.length === 3) {
    const m = joints[1];
    c = [m[0] + 0.55 * (m[0] - c[0]), m[1] + 0.55 * (m[1] - c[1])];
  }

  const pts: Vec[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    pts.push([
      u * u * s[0] + 2 * u * t * c[0] + t * t * e[0],
      u * u * s[1] + 2 * u * t * c[1] + t * t * e[1],
    ]);
  }

  const half = (width - penWidth) / 2;
  const side = (sgn: number): Vec[] =>
    pts.map((p, i) => {
      const q = pts[Math.min(pts.length - 1, i + 1)];
      const o = pts[Math.max(0, i - 1)];
      const dx = q[0] - o[0];
      const dy = q[1] - o[1];
      const len = Math.hypot(dx, dy) || 1;
      return [p[0] - (dy / len) * half * sgn, p[1] + (dx / len) * half * sgn];
    });

  const left = side(1);
  const right = side(-1);
  const cut = (arr: Vec[], gap: number) =>
    arr.slice(0, Math.max(2, arr.length - Math.round(gap * 2)));

  return {
    body: `M${left.map(pt).join("L")}L${right.slice().reverse().map(pt).join("L")}Z`,
    leftStroke: `M${cut(left, endGap[0]).map(pt).join("L")}`,
    rightStroke: `M${cut(right, endGap[1]).map(pt).join("L")}`,
    centerLine: `M${pts.map(pt).join("L")}`,
  };
}

/**
 * Generates an organic hand-inked calligraphic wave or polyline path using
 * deterministic subtle pen pressure offsets (pure, SSR-safe, zero Math.random).
 */
export function inkPolyline(points: readonly Pt[], wobble = 0.55, seed = 1): string {
  if (points.length < 2) return "";
  const out: Vec[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const segs = 4;
    for (let s = 0; s < segs; s++) {
      const t = s / segs;
      const x = a[0] + (b[0] - a[0]) * t;
      const y = a[1] + (b[1] - a[1]) * t;
      const wave = s === 0 ? 0 : Math.sin((i * 7 + s * 3.1 + seed) * 2.1) * wobble;
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      out.push([x - (dy / len) * wave, y + (dx / len) * wave]);
    }
  }
  const last = points[points.length - 1];
  out.push([last[0], last[1]]);
  return `M${out.map(pt).join("L")}`;
}

/**
 * Generates crisp engraving-style parallel ink hatch lines inside a polygon/box.
 */
export function inkHatch(
  x: number,
  y: number,
  w: number,
  h: number,
  spacing = 7,
  angleDeg = -28,
): string {
  const rad = (angleDeg * Math.PI) / 180;
  const tan = Math.tan(rad);
  const paths: string[] = [];
  const span = Math.abs(h / Math.cos(rad)) + w;
  for (let d = -h; d <= span; d += spacing) {
    const x1 = x + d;
    const y1 = y;
    const x2 = x1 + h * tan;
    const y2 = y + h;
    const cx1 = Math.max(x, Math.min(x + w, x1));
    const cx2 = Math.max(x, Math.min(x + w, x2));
    if (Math.abs(cx2 - cx1) < 1 && Math.abs(y2 - y1) < 1) continue;
    // Clip line segment to [x, x+w] x [y, y+h]
    const dx = x2 - x1;
    const dy = y2 - y1;
    let t0 = 0;
    let t1 = 1;
    const clip = (p: number, q: number) => {
      if (p === 0) return q >= 0;
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
      return true;
    };
    if (
      clip(-dx, x1 - x) &&
      clip(dx, x + w - x1) &&
      clip(-dy, y1 - y) &&
      clip(dy, y + h - y1)
    ) {
      paths.push(
        `M${f(x1 + t0 * dx)} ${f(y1 + t0 * dy)}L${f(x1 + t1 * dx)} ${f(y1 + t1 * dy)}`,
      );
    }
  }
  return paths.join("");
}

