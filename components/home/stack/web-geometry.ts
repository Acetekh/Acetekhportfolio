/** Builds the web strands as SVG paths from measured tile positions (stage pixel space). */

type Pt = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type Fiber = { d: string; w: number; c: string };
export type Web = {
  w: number;
  h: number;
  main: Fiber[];
  branches: Fiber[][];
  wraps: Fiber[][];
  /** Where each tile starts its pop-in from, relative to its resting spot */
  pop: Pt[];
};

const PALETTE = ["#ffffff", "#f5f5f5", "#e5e5e5", "#d4d4d4", "#c4c4c4"];

// Seeded so the web looks the same on every render and resize
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const dist = (a: Pt, b: Pt) => Math.hypot(b.x - a.x, b.y - a.y);
const quad = (p: Pt, c: Pt, q: Pt, t: number): Pt => lerp(lerp(p, c, t), lerp(c, q, t), t);
const quadD = (p: Pt, c: Pt, q: Pt, t: number): Pt => ({
  x: 2 * (1 - t) * (c.x - p.x) + 2 * t * (q.x - c.x),
  y: 2 * (1 - t) * (c.y - p.y) + 2 * t * (q.y - c.y),
});
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Control point that bows the segment P→Q sideways by `amount` of its length */
function bend(p: Pt, q: Pt, amount: number): Pt {
  const m = lerp(p, q, 0.5);
  const l = dist(p, q) || 1;
  return { x: m.x - ((q.y - p.y) / l) * l * amount, y: m.y + ((q.x - p.x) / l) * l * amount };
}

function catmull(pts: Pt[]) {
  let d = `M${r1(pts[0].x)} ${r1(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += ` C${r1(p1.x + (p2.x - p0.x) / 6)} ${r1(p1.y + (p2.y - p0.y) / 6)} ${r1(p2.x - (p3.x - p1.x) / 6)} ${r1(
      p2.y - (p3.y - p1.y) / 6,
    )} ${r1(p2.x)} ${r1(p2.y)}`;
  }
  return d;
}

/** A twisted rope of `n` fibers along the curve P→C→Q. Fibers meet at both ends. */
function rope(p: Pt, c: Pt, q: Pt, n: number, amp: number, rng: () => number, width: [number, number]): Fiber[] {
  const len = dist(p, c) + dist(c, q);
  const steps = Math.max(6, Math.round(len / 16));
  const waves = Math.max(1, len / 110);
  return Array.from({ length: n }, (_, k) => {
    const phase = (k / n) * Math.PI * 2 + rng() * 0.8;
    const a = amp * (0.5 + rng());
    const pts: Pt[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const b = quad(p, c, q, t);
      const d = quadD(p, c, q, t);
      const l = Math.hypot(d.x, d.y) || 1;
      const env = Math.min(1, t * 5, (1 - t) * 5);
      const o = a * env * Math.sin(Math.PI * 2 * waves * t + phase);
      pts.push({ x: b.x + (-d.y / l) * o, y: b.y + (d.x / l) * o });
    }
    return {
      d: catmull(pts),
      w: r1(width[0] + rng() * (width[1] - width[0])),
      c: PALETTE[Math.floor(rng() * PALETTE.length)],
    };
  });
}

/** Closest point on the tile to `from`, pulled slightly onto the tile */
function anchor(r: Rect, from: Pt): Pt {
  const x = Math.min(Math.max(from.x, r.x), r.x + r.w);
  const y = Math.min(Math.max(from.y, r.y), r.y + r.h);
  const c = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  const l = dist({ x, y }, c) || 1;
  return { x: x + ((c.x - x) / l) * 8, y: y + ((c.y - y) / l) * 8 };
}

function nearestSide(r: Rect, p: Pt): "left" | "right" | "top" | "bottom" {
  const d = { left: p.x - r.x, right: r.x + r.w - p.x, top: p.y - r.y, bottom: r.y + r.h - p.y };
  return (Object.keys(d) as (keyof typeof d)[]).reduce((a, b) => (d[a] <= d[b] ? a : b));
}

type Input = {
  w: number;
  h: number;
  /** Where the web leaves the hand */
  origin: Pt;
  rects: Rect[];
  wide: boolean;
};

export function buildWeb({ w, h, origin, rects, wide }: Input): Web {
  const rng = mulberry32(7);
  const minX = Math.min(...rects.map((r) => r.x));
  const minY = Math.min(...rects.map((r) => r.y));
  const maxY = Math.max(...rects.map((r) => r.y + r.h));

  // Desktop: straight out of the hand to a fork left of the tiles. Phones: down from the hand in the top right corner onto them.
  const fork = wide
    ? lerp(origin, { x: minX, y: (minY + maxY) / 2 }, 0.72)
    : { x: w / 2, y: Math.max(origin.y + 30, minY - 28) };

  const main = rope(origin, bend(origin, fork, -0.03), fork, 6, 5, rng, [1, 2.4]);

  const branches = rects.map((r, i) => {
    const a = anchor(r, fork);
    return rope(fork, bend(fork, a, i % 2 ? 0.1 : -0.1), a, 3, 2.5, rng, [0.8, 1.8]);
  });

  const wraps = rects.map((r) => {
    const a = anchor(r, fork);
    // Webbing hugs the half of the tile facing the fork: u runs along that edge, v goes into the tile
    const side = nearestSide(r, a);
    const at = (u: number, v: number): Pt =>
      side === "left"
        ? { x: r.x + v * r.w, y: r.y + u * r.h }
        : side === "right"
          ? { x: r.x + (1 - v) * r.w, y: r.y + u * r.h }
          : side === "top"
            ? { x: r.x + u * r.w, y: r.y + v * r.h }
            : { x: r.x + u * r.w, y: r.y + (1 - v) * r.h };
    const targets = [at(-0.02, 0.3), at(1.02, 0.34), at(-0.02, 0.52), at(1.02, 0.48)];
    return targets.flatMap((t, i) => rope(a, bend(a, t, i % 2 ? 0.07 : -0.07), t, 2, 1.5, rng, [0.6, 1.3]));
  });

  const pop = rects.map((r) => ({
    x: (fork.x - (r.x + r.w / 2)) * 0.45,
    y: (fork.y - (r.y + r.h / 2)) * 0.45,
  }));

  return { w, h, main, branches, wraps, pop };
}
