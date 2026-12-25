// What the plates share: the page they are on, their colors, and canvases that move only while they are in sight.

/** The element that holds the page, and a signal that ends everything the plates have started once it is left. */
export type Stage = { root: HTMLElement; signal: AbortSignal };

export type Point = [number, number];
export type Paint = (context: CanvasRenderingContext2D, width: number, height: number, time: number) => void;

export const RED = "#ee4432";
export const TEAL = "#10decd";
export const DEEP_TEAL = "#063f3a";
export const PALE_RED = "#fbd0cb";
export const PALE_TEAL = "#c3f6f2";
export const GRAY = "#d9d9d9";
export const INK = "#111";
export const PAPER = "#fff";

/** The site's own Inter, from app/layout.tsx. */
export const INTER = 'Inter, "Helvetica Neue", Helvetica, Arial, sans-serif';

export const find = (stage: Stage, selector: string) => stage.root.querySelector<HTMLElement>(selector);

/** The space between two columns of the page, in pixels. */
export const gutter = (stage: Stage) => parseFloat(getComputedStyle(find(stage, ".tg-row")!).columnGap);

/** Where the page's columns fall inside a canvas as wide as the window. */
export function pageColumns(context: CanvasRenderingContext2D, width: number) {
  const row = context.canvas.parentElement!.clientWidth;
  return { step: row / 12, left: (width - row) / 2 };
}

/**
 * Calls back with true when the element comes near the screen, and with false when it leaves, when the visitor asks
 * for less motion, and when the page is left.
 */
export function whileNear({ signal }: Stage, element: Element, change: (near: boolean) => void) {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let near = false;
  const update = () => change(near && !still.matches);
  const observer = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      update();
    },
    { rootMargin: "10%" },
  );
  observer.observe(element);
  still.addEventListener("change", update, { signal });
  signal.addEventListener("abort", () => {
    observer.disconnect();
    change(false);
  });
}

/** Calls back once, when the reader is a screen away from the element: the moment to fetch its pictures. */
export function onceClose({ signal }: Stage, element: Element, arrive: () => void) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      arrive();
    },
    { rootMargin: "100%" },
  );
  observer.observe(element);
  signal.addEventListener("abort", () => observer.disconnect());
}

/**
 * A canvas that redraws only while it is near the screen, and holds one frame otherwise.
 * If the computer cannot keep up, it draws fewer pixels rather than fewer frames.
 */
export function canvas(stage: Stage, selector: string, paint: Paint, time = 4) {
  const element = stage.root.querySelector<HTMLCanvasElement>(selector);
  const context = element?.getContext("2d");
  if (!element || !context || stage.signal.aborted) return;
  let width = 0;
  let height = 0;
  let last = 0;
  let frame = 0;
  let late = 0;
  let density = Math.min(devicePixelRatio, 2);

  const resize = () => {
    element.width = Math.round(width * density);
    element.height = Math.round(height * density);
  };

  const render = () => {
    const scale = element.width / width;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.globalCompositeOperation = "source-over";
    context.clearRect(0, 0, width, height);
    paint(context, width, height, time);
  };

  const tick = (now: number) => {
    late = now - last > 40 ? late + 1 : Math.max(0, late - 1);
    if (late > 20 && density > 1) {
      density = Math.max(1, density * 0.75);
      late = 0;
      resize();
    }
    time += Math.min(now - last, 50) / 1000;
    last = now;
    render();
    frame = requestAnimationFrame(tick);
  };

  const sizes = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    if (!width || !height) return;
    resize();
    render();
  });
  sizes.observe(element);
  stage.signal.addEventListener("abort", () => sizes.disconnect());

  whileNear(stage, element, (run) => {
    cancelAnimationFrame(frame);
    if (!run) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });
}

/** A flat shape with a hairline of its own color, so that no paper shows between it and its neighbors. */
export function flat(context: CanvasRenderingContext2D, points: Point[], color: string) {
  context.fillStyle = context.strokeStyle = color;
  context.lineWidth = 0.5;
  context.lineJoin = "round";
  context.beginPath();
  for (const point of points) context.lineTo(...point);
  context.closePath();
  context.fill();
  context.stroke();
}

/**
 * The pointer while it is over an element, and otherwise a point that wanders by itself.
 * It is followed at a distance, so that it never jumps, and equally fast at any frame rate.
 */
export function follow(stage: Stage, selector: string, wander: (width: number, height: number, time: number) => Point) {
  const element = find(stage, selector);
  let pointer: Point | null = null;
  let target: Point | null = null;
  let last = 0;
  element?.addEventListener(
    "pointermove",
    (event) => {
      const box = element.getBoundingClientRect();
      pointer = [event.clientX - box.left, event.clientY - box.top];
    },
    { signal: stage.signal },
  );
  element?.addEventListener("pointerleave", () => (pointer = null), { signal: stage.signal });
  return (time: number): Point => {
    const part = 1 - Math.exp((last - time) * 4);
    last = time;
    const goal = pointer ?? wander(element?.clientWidth ?? 0, element?.clientHeight ?? 0, time);
    target = target ? [target[0] + (goal[0] - target[0]) * part, target[1] + (goal[1] - target[1]) * part] : goal;
    return target;
  };
}
