import { PARK_LETTERS, PARK_LINES, PARK_OUTLINES, type ParkLetter } from "../park-mark";

// The wordmark's paths as points, for the figures that are computed instead of drawn (park-posters.tsx).

export type Point = [x: number, y: number];

/** A path of absolute M, L, H, V, C and Z commands as one run of points, each curve in `steps` straight pieces. */
export function points(d: string, steps = 12): Point[] {
  const out: Point[] = [];
  let [x, y]: Point = [0, 0];
  for (const [, command, args] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
    const v = (args.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "H") for (const to of v) out.push([(x = to), y]);
    else if (command === "V") for (const to of v) out.push([x, (y = to)]);
    else if (command === "C")
      for (let i = 0; i < v.length; i += 6) {
        const [ax, ay, bx, by, cx, cy] = v.slice(i, i + 6);
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const u = 1 - t;
          out.push([
            u ** 3 * x + 3 * u * u * t * ax + 3 * u * t * t * bx + t ** 3 * cx,
            u ** 3 * y + 3 * u * u * t * ay + 3 * u * t * t * by + t ** 3 * cy,
          ]);
        }
        [x, y] = [cx, cy];
      }
    else for (let i = 0; i < v.length; i += 2) out.push(([x, y] = [v[i], v[i + 1]]));
  }
  return out;
}

const byLetter = <T>(make: (l: ParkLetter) => T) =>
  Object.fromEntries(PARK_LETTERS.map((l) => [l, make(l)])) as Record<ParkLetter, T>;

/** Each letter's outline as a closed ring of points. */
export const RINGS = byLetter((l) => points(PARK_OUTLINES[l]));

/** Each letter's single line. Its ends run past the letter, so they are brought back: to the cap line, the baseline, and for R's bar its cut. */
export const LINES = byLetter((l) => {
  const line = points(PARK_LINES[l]);
  const trim = (end: Point, next: Point): Point => {
    if (end[1] === next[1]) return [115.1, end[1]];
    const y = Math.min(61, Math.max(0, end[1]));
    return y === end[1] ? end : [end[0] + ((next[0] - end[0]) * (y - end[1])) / (next[1] - end[1]), y];
  };
  return [trim(line[0], line[1]), ...line.slice(1, -1), trim(line[line.length - 1], line[line.length - 2])];
});
