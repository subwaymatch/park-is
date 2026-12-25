"use client";

import { useEffect, useRef } from "react";
import { PARK_HEIGHT, PARK_LETTERS, PARK_OUTLINES, PARK_WIDTH } from "../park-mark";
import { LINES, RINGS, type Point } from "./park-geometry";

// The posters that are computed frame by frame, each on a canvas. The still ones are in park-posters.tsx.

const RED = "#ee4432";
const PALE_RED = "#fbd0cb";
const INK = "#111111";
const PAPER = "#ffffff";

type Frame = {
  ctx: CanvasRenderingContext2D;
  /** The canvas's size in CSS pixels. */
  w: number;
  h: number;
  /** Seconds the figure has been moving. */
  t: number;
  /** Where the pointer is over the canvas, if it is. */
  pointer: Point | null;
};

/**
 * A canvas that draws while it is on screen. `scene` is called for each size of the canvas and returns the function
 * that draws a frame, so what depends only on the size is worked out once. With reduced motion it draws one frame,
 * `rest` seconds in.
 */
function Canvas({
  className,
  label,
  rest,
  scene,
}: {
  className?: string;
  label: string;
  rest: number;
  scene: (w: number, h: number) => (frame: Frame) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let draw: ((frame: Frame) => void) | undefined;
    let pointer: Point | null = null;
    let [w, h, t, last, frame] = [0, 0, rest, 0, 0];

    const paint = () => draw?.({ ctx, w, h, t, pointer });
    const tick = (now: number) => {
      // A frame after a pause doesn't jump ahead by the length of the pause.
      t += Math.min(0.05, (now - last) / 1000);
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };

    const sized = new ResizeObserver(() => {
      const scale = Math.min(2, devicePixelRatio || 1);
      [w, h] = [el.clientWidth, el.clientHeight];
      if (!w || !h) return;
      el.width = Math.round(w * scale);
      el.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw = scene(w, h);
      paint();
    });
    sized.observe(el);

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(el);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer = [e.clientX - r.left, e.clientY - r.top];
    };
    const leave = () => (pointer = null);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, [rest, scene]);

  return <canvas ref={ref} className={className} role="img" aria-label={label} />;
}

/** The wordmark placed on a canvas: its left edge, its cap line and its scale. */
function place(w: number, h: number, share: number, down = 0.5) {
  const s = (w * share) / PARK_WIDTH;
  return { x: (w - s * PARK_WIDTH) / 2, y: (h - s * PARK_HEIGHT) * down, s };
}

/**
 * Noon: the mark in ink with its shadow running off the sheet. The shadow is the outline swept along the light: one
 * quad for each edge, all wound the same way so that they fill as one shape.
 */
function noon(w: number, h: number) {
  const { x, y, s } = place(w, h, w < 700 ? 0.84 : 0.72, 0.3);
  const rings = PARK_LETTERS.map((l) => RINGS[l].map(([a, b]): Point => [x + a * s, y + b * s]));
  const mark = new Path2D();
  for (const ring of rings) {
    ring.forEach(([a, b], i) => (i ? mark.lineTo(a, b) : mark.moveTo(a, b)));
    mark.closePath();
  }
  return ({ ctx, t }: Frame) => {
    // The light swings from one side to the other and back, and is slowest at the ends.
    const lean = Math.sin(t * 0.22) * 1.02;
    const dx = Math.sin(lean) * (w + h);
    const dy = Math.cos(lean) * (w + h);
    ctx.fillStyle = PALE_RED;
    ctx.fillRect(0, 0, w, h);
    ctx.beginPath();
    for (const ring of rings)
      ring.forEach(([ax, ay], i) => {
        const [bx, by] = ring[(i + 1) % ring.length];
        const quad: Point[] = [[ax, ay], [bx, by], [bx + dx, by + dy], [ax + dx, ay + dy]];
        if ((bx - ax) * dy - (by - ay) * dx < 0) quad.reverse();
        quad.forEach(([a, b], k) => (k ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
        ctx.closePath();
      });
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fill(mark);
  };
}

export const NoonLight = ({ className }: { className?: string }) => (
  <Canvas className={className} rest={4} scene={noon} label="The Park wordmark in ink on pink, throwing a long red shadow off the sheet" />
);

/** Arrows: a field of the letter K, whose vertex points left as drawn, each turned to face one moving point. */
function arrows(w: number, h: number) {
  const cell = Math.max(30, w / 27);
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const [ox, oy] = [(w - cols * cell) / 2, (h - rows * cell) / 2];
  const k = new Path2D(PARK_OUTLINES.K);
  const s = (cell * 0.6) / PARK_HEIGHT;
  let eye: Point | undefined;
  return ({ ctx, t, pointer }: Frame) => {
    const goal: Point = pointer ?? [w * (0.5 + 0.36 * Math.sin(t * 0.31)), h * (0.5 + 0.34 * Math.sin(t * 0.47 + 1))];
    // The point eases to the pointer, and back to its own path after it leaves.
    eye = eye ? [eye[0] + (goal[0] - eye[0]) * 0.07, eye[1] + (goal[1] - eye[1]) * 0.07] : goal;
    ctx.fillStyle = RED;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = PAPER;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const x = ox + (c + 0.5) * cell;
        const y = oy + (r + 0.5) * cell;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.atan2(eye[1] - y, eye[0] - x) + Math.PI);
        ctx.scale(s, s);
        ctx.translate(-187.9, -30.65);
        ctx.fill(k);
        ctx.restore();
      }
  };
}

export const ArrowField = ({ className }: { className?: string }) => (
  <Canvas className={className} rest={3} scene={arrows} label="Rows of the letter K in white on red, each turned like an arrow toward one point" />
);

/** How far a point is from a line of points. */
function distance([x, y]: Point, line: Point[]) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1];
    const [bx, by] = line[i];
    const [dx, dy] = [bx - ax, by - ay];
    const k = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, (x - ax - k * dx) ** 2 + (y - ay - k * dy) ** 2);
  }
  return Math.sqrt(best);
}

/** Relief: level lines that rise wherever the mark runs under them, with a slow swell along them. */
function relief(w: number, h: number) {
  // The lines start under the type at the head of the poster.
  const from = Math.max(h * 0.2, 80);
  const { x, y, s } = place(w, h + from * 0.7, 0.84);
  const gap = Math.max(5, h / 58);
  const step = Math.max(2, w / 360);
  const lines: { y: number; rise: number[] }[] = [];
  for (let ly = from; ly < h - gap * 2; ly += gap) {
    const rise: number[] = [];
    for (let lx = 0; lx <= w + step; lx += step) {
      const at: Point = [(lx - x) / s, (ly - y) / s];
      const d = Math.min(...PARK_LETTERS.map((l) => distance(at, LINES[l])));
      rise.push(Math.exp(-((d / 3.1) ** 2)));
    }
    lines.push({ y: ly, rise });
  }
  return ({ ctx, t }: Frame) => {
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = Math.max(1, w / 620);
    // From the top down, each filled with ink below, so a line hides what stands behind it.
    for (const line of lines) {
      const top = new Path2D();
      line.rise.forEach((r, i) => {
        const swell = 0.7 + 0.3 * Math.sin(i * 0.035 - t * 1.4 + line.y * 0.012);
        top.lineTo(i * step, line.y - r * gap * 3.4 * swell);
      });
      const below = new Path2D(top);
      below.lineTo(w + step, line.y + gap);
      below.lineTo(0, line.y + gap);
      ctx.fill(below);
      ctx.stroke(top);
    }
  };
}

export const Relief = ({ className }: { className?: string }) => (
  <Canvas className={className} rest={2} scene={relief} label="Level white lines on black that rise where the Park wordmark runs under them" />
);

/** The two inks of the towers, from the ground floor up, and their roofs. */
const FLOORS = [
  { low: [124, 26, 17], high: [226, 62, 45], roof: "#f0503e" },
  { low: [4, 62, 57], high: [13, 190, 175], roof: "#17e4d3" },
];

/** Towers: each letter is the plan of a building, and every floor is turned a little further than the one under it. */
function towers(w: number, h: number) {
  const narrow = w < 700;
  const across = narrow ? 2 : 4;
  const s = (w / across) * 0.0098;
  // Each floor is a slab a pixel high, which keeps the walls smooth; the shade changes every few of them.
  const floors = Math.round(s * (narrow ? 86 : 98));
  const storey = Math.max(2, Math.round(s * 2.2));
  const plans = PARK_LETTERS.map((l) => {
    const xs = RINGS[l].map(([a]) => a);
    const middle = (Math.min(...xs) + Math.max(...xs)) / 2;
    return RINGS[l].map(([a, b]): Point => [a - middle, b - PARK_HEIGHT / 2]);
  });
  return ({ ctx, t }: Frame) => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineJoin = "round";
    plans.forEach((plan, i) => {
      const cx = (w / across) * ((i % across) + 0.5);
      const foot = narrow ? h * (i < across ? 0.4 : 0.9) : h * 0.84;
      const ink = FLOORS[(i + (narrow && i >= across ? 1 : 0)) % 2];
      const twist = 0.95 * Math.sin(t * 0.42 - i * 0.7);
      for (let f = 0; f <= floors; f++) {
        const up = f / floors;
        const turn = twist * (up - 0.5) - 0.12;
        const [c, n] = [Math.cos(turn), Math.sin(turn)];
        ctx.beginPath();
        plan.forEach(([a, b], k) => {
          const [px, py] = [a * c - b * n, a * n + b * c];
          const x = cx + (px - py) * 0.866 * s;
          const y = foot + (px + py) * 0.5 * s - f;
          if (k) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.closePath();
        const mix = ink.low.map((v, j) => Math.round(v + (ink.high[j] - v) * (up * 0.82 + (Math.floor(f / storey) % 2) * 0.18)));
        ctx.fillStyle = f === floors ? ink.roof : `rgb(${mix.join(" ")})`;
        ctx.fill();
      }
    });
  };
}

export const TowerBlock = ({ className }: { className?: string }) => (
  <Canvas className={className} rest={3} scene={towers} label="Four twisting towers, red and teal, whose floor plans are the letters P, A, R and K" />
);
