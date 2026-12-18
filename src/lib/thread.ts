/*
  The shapes the thread makes, worked out at build time so the page only holds plain drawings.
  Paths here use M, C and L with absolute points, which is all `length` reads.
*/
type Point = [x: number, y: number];

const r = (n: number) => Math.round(n * 10) / 10;
const at = (p: Point) => `${r(p[0])} ${r(p[1])}`;
const apart = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** The path as a run of close points. */
function walk(d: string): Point[] {
  const points: Point[] = [];
  let from: Point = [0, 0];
  for (const [, command, rest = ""] of d.matchAll(/([MCL])([^MCL]*)/g)) {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    const pair = (i: number): Point => [n[i] ?? 0, n[i + 1] ?? 0];
    if (command !== "C") {
      for (let i = 0; i < n.length; i += 2) {
        from = pair(i);
        points.push(from);
      }
      continue;
    }
    for (let i = 0; i < n.length; i += 6) {
      const [a, b, c, e] = [from, pair(i), pair(i + 2), pair(i + 4)];
      for (let step = 1; step <= 24; step++) {
        const t = step / 24;
        const u = 1 - t;
        const along = (k: 0 | 1) =>
          u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * e[k];
        points.push([along(0), along(1)]);
      }
      from = e;
    }
  }
  return points;
}

const length = (d: string) =>
  walk(d).reduce((sum, p, i, all) => sum + (i ? apart(all[i - 1] as Point, p) : 0), 0);

/**
 * Several paths drawn one after the other, as one thread. Each gets its share of 1000, and
 * a dash that comes into view when its turn comes. One animation then draws them all:
 * stroke-dashoffset from 1000 to 0 (styles/thread.css).
 */
export function inTurn(paths: string[]) {
  const lengths = paths.map(length);
  const total = lengths.reduce((sum, n) => sum + n, 0);
  let before = 0;
  return paths.map((d, i) => {
    const share = ((lengths[i] as number) / total) * 1000;
    const dash = {
      d,
      // A hair under its share, so rounding never leaves the end undrawn.
      pathLength: r(share * 0.999),
      "stroke-dasharray": `${r(1000 - before)} 3000`,
    };
    before += share;
    return dash;
  });
}

/** A piece of knitting: stitch width and loop height, and the first row's place. */
export interface Fabric {
  x: number;
  y: number;
  stitch: number;
}

const loop = { height: 0.64, lean: 0.2, row: 0.66 };

export const rowHeight = (f: Fabric) => f.stitch * loop.row;
/** The bottom of a row's loops, where the thread enters and leaves it. */
export const rowBase = (f: Fabric, row: number) =>
  f.y + row * rowHeight(f) + f.stitch * loop.height;

/** One row, from stitch `from` to stitch `to`. Right to left if `to` is the smaller. */
export function knitRow(f: Fabric, row: number, from: number, to: number) {
  const { stitch: w } = f;
  const h = w * loop.height;
  const place = (t: number): Point => [
    f.x + w * (t + loop.lean * Math.sin(4 * Math.PI * t)),
    f.y + row * rowHeight(f) + h * Math.cos(2 * Math.PI * t),
  ];
  const heading = (t: number): Point => [
    w * (1 + 4 * Math.PI * loop.lean * Math.cos(4 * Math.PI * t)),
    -2 * Math.PI * h * Math.sin(2 * Math.PI * t),
  ];
  const steps = Math.abs(to - from) * 8;
  const step = (to - from) / steps;
  let d = `M${at(place(from))}`;
  for (let i = 0; i < steps; i++) {
    const [a, b] = [from + i * step, from + (i + 1) * step];
    const [p, q, dp, dq] = [place(a), place(b), heading(a), heading(b)];
    const k = step / 3;
    d += `C${at([p[0] + dp[0] * k, p[1] + dp[1] * k])} ${at([q[0] - dq[0] * k, q[1] - dq[1] * k])} ${at(q)}`;
  }
  return d;
}

/** The turn at the end of a row, into the start of the next. `side` is 1 at the right, -1 at the left. */
export function knitTurn(f: Fabric, row: number, stitch: number, side: 1 | -1) {
  const x = f.x + stitch * f.stitch;
  const [y, next] = [rowBase(f, row), rowBase(f, row + 1)];
  const out = x + side * f.stitch * 0.55;
  return `M${at([x, y])}C${at([out, y])} ${at([out, next])} ${at([x, next])}`;
}

/** Where a row's loops pass in front of the row below: two places per stitch. */
export function knitCrossings(f: Fabric, rows: number[], stitches: number) {
  const size = f.stitch * 0.26;
  return rows.flatMap((row) =>
    Array.from({ length: stitches }, (_, s) =>
      [0.285, 0.715].map((across) => ({
        x: r(f.x + (s + across) * f.stitch - size / 2),
        y: r(f.y + row * rowHeight(f) + 0.08 * f.stitch - size / 2),
        width: r(size),
        height: r(size),
      })),
    ).flat(),
  );
}

/** Satin stitch: a tight zigzag along a path. `width` can change along it, from 0 to 1. */
export function satin(d: string, width: (along: number) => number, gap: number) {
  const points = walk(d);
  const total = length(d);
  let before = 0;
  let along = 0;
  let side = 1;
  let out = "";
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1] as Point, points[i] as Point];
    const size = apart(a, b);
    if (!size) continue;
    for (; along <= size; along += gap) {
      const t = along / size;
      const off = (side * width((before + along) / total)) / 2 / size;
      const x = a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) * off;
      const y = a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) * off;
      out += `${out ? "L" : "M"}${at([x, y])}`;
      side = -side;
    }
    along -= size;
    before += size;
  }
  return out;
}

/** The first point of a path, for joining the one before it. */
export const startOf = (d: string) => at(walk(d)[0] as Point);
