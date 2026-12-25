// The plates made of letters. Like those in art.ts, each does nothing if its element is not on the page.

import {
  canvas,
  find,
  GRAY,
  gutter,
  INK,
  INTER,
  PAPER,
  type Paint,
  type Point,
  RED,
  type Stage,
  TEAL,
  whileNear,
} from "./stage";

const face = (size: number) => `600 ${size}px ${INTER}`;

// Where the ink of a semibold letter begins and ends, in ems. These are the typeface's own numbers,
// because browsers round what they measure, and at these sizes that is several pixels.
const INKED: Record<string, [from: number, to: number]> = {
  F: [0.0731, 0.5389],
  G: [0.0504, 0.6959],
  L: [0.0731, 0.525],
  M: [0.0731, 0.8492],
  e: [0.0434, 0.55],
  d: [0.0434, 0.557],
  s: [0.0429, 0.5084],
};

// Sets a word letter by letter, because not every browser can track text on a canvas.
// Gives back its width from the first letter's left edge to the last one's right edge.
function spell(context: CanvasRenderingContext2D, word: string, x: number, y: number, size: number, draw = true) {
  let at = -INKED[word[0]][0] * size;
  let end = 0;
  context.font = face(size);
  for (const letter of word) {
    if (draw) context.fillText(letter, x + at, y);
    if (INKED[letter]) end = at + INKED[letter][1] * size;
    at += context.measureText(letter).width - 0.045 * size;
  }
  return end;
}

// Where the ink of the digits from 0 to 9 begins, in ems. A month never starts with 0.
const DIGITS = [0, 0.046, 0.062, 0.053, 0.052, 0.051, 0.051, 0.041, 0.051, 0.051];

/** The calendar shows the month it is for the reader, and marks today. It looks again whenever it is seen again. */
function calendar(stage: Stage) {
  const element = find(stage, ".calendar");
  if (!element) return;
  let shown = "";
  const show = () => {
    const now = new Date();
    if (now.toDateString() === shown) return;
    shown = now.toDateString();
    const [year, month, today] = [now.getFullYear(), now.getMonth(), now.getDate()];
    const days = new Date(year, month + 1, 0).getDate();
    // Weeks begin on Monday, and columns are counted from one.
    const first = ((new Date(year, month, 1).getDay() + 6) % 7) + 1;
    const weeks = Math.ceil((first - 1 + days) / 7);
    element.style.setProperty("--first", String(first));
    element.style.setProperty("--weeks", String(month < 9 ? weeks : 4));
    const number = String(month + 1);
    element.querySelector("b")!.textContent = number;
    element.style.setProperty("--indent", `${-DIGITS[Number(number[0])]}em`);
    element.querySelector("div")!.replaceChildren(
      ...Array.from({ length: days }, (_, n) => {
        const day = document.createElement("i");
        day.style.setProperty("--n", String(n));
        day.classList.toggle("is-today", n + 1 === today);
        return day;
      }),
    );
    const date = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    find(stage, "#today")!.textContent = `Today is ${date}.`;
  };
  show();
  whileNear(stage, element, show);
  document.addEventListener("visibilitychange", show, { signal: stage.signal });
}

export function lettering(stage: Stage) {
  calendar(stage);

  // A canvas does not wait for the typeface by itself.
  const ready = document.fonts.load(face(20)).catch(() => {});
  const spelled = (selector: string, paint: Paint) => void ready.then(() => canvas(stage, selector, paint));

  // Basket: seven bands of text cross twelve others, and every second crossing goes underneath.
  spelled(".basket", (context, width, height, time) => {
    const u = width / 1160;
    const [band, step, margin] = [60 * u, 100 * u, 6 * u];
    const [rows, columns] = [7, 12];
    context.font = face(46 * u);
    const strip = (word: string, length: number, y: number, shift: number) => {
      const wide = context.measureText(word).width;
      context.fillStyle = INK;
      context.fillRect(0, y, length, band);
      context.fillStyle = PAPER;
      for (let x = (((shift % wide) + wide) % wide) - wide; x < length; x += wide)
        context.fillText(word, x, y + band / 2 + 16.7 * u);
    };
    for (let row = 0; row < rows; row++)
      strip("across ", width, row * step, (row % 2 ? 1 : -1) * time * 26 * u + row * 90 * u);

    for (let column = 0; column < columns; column++) {
      const x = column * step;
      context.save();
      context.beginPath();
      for (let row = 0; row < rows; row++) {
        if ((row + column) % 2) continue;
        context.fillStyle = PAPER;
        context.fillRect(x - margin, row * step - 1, band + margin * 2, band + 2);
        context.rect(x, (row - 1) * step + band + margin, band, step * 2 - band - margin * 2);
      }
      context.clip();
      context.translate(x + band, 0);
      context.rotate(Math.PI / 2);
      strip("down ", height, 0, (column % 2 ? 1 : -1) * time * 20 * u + column * 70 * u);
      context.restore();
    }
  });

  // Figure: the words are drawn once in ink, and again in white inside each disc.
  spelled(".figure-ground", (context, width, height, time) => {
    // The second word is 3.261 ems wide, so it runs from the first column to the last.
    const size = width / 3.262;
    context.font = face(size);
    const words = (color: string) => {
      context.fillStyle = color;
      spell(context, "Figure", 0, size * 0.78, size);
      spell(context, "Ground", 0, size * 1.72, size);
    };
    const radius = width * 0.2;
    const discs: [color: string, x: number, y: number][] = [
      [RED, width * (0.5 - 0.29 * Math.cos(time * 0.42)), height * (0.5 + 0.12 * Math.sin(time * 0.63))],
      [TEAL, width * (0.5 + 0.29 * Math.cos(time * 0.42 + 0.5)), height * (0.5 - 0.12 * Math.sin(time * 0.55))],
    ];
    const enter = ([, x, y]: (typeof discs)[number]) => {
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.clip();
    };
    words(INK);
    for (const disc of discs) {
      context.save();
      enter(disc);
      context.fillStyle = disc[0];
      context.fillRect(0, 0, width, height);
      words(PAPER);
      context.restore();
    }
    context.save();
    discs.forEach(enter);
    context.fillStyle = INK;
    context.fillRect(0, 0, width, height);
    words(PAPER);
    context.restore();
  });

  // Noon: every edge of the word is swept along the light, which gives the exact shadow of its outline.
  {
    const outlines = (find(stage, ".noon")?.dataset.outline ?? "")
      .split(";")
      .map((outline) => outline.split(" ").map((point) => point.split(",").map(Number) as Point));

    canvas(stage, ".noon", (context, width, height, time) => {
      const row = context.canvas.parentElement!.clientWidth;
      const u = (row - gutter(stage)) / 1160;
      const sun = Math.PI / 2 + 1.12 * Math.sin(time * 0.32);
      const long = 2400;
      const [across, down] = [Math.cos(sun) * long, Math.sin(sun) * long];
      context.translate((width - 1160 * u) / 2, 425 * u);
      context.scale(u, u);
      context.fillStyle = RED;
      context.beginPath();
      for (const outline of outlines) {
        outline.forEach(([x, y], n) => {
          const [nextX, nextY] = outline[(n + 1) % outline.length];
          // All drawn the same way round, so that where they overlap they add up instead of canceling out.
          const corners: Point[] = [
            [x, y],
            [nextX, nextY],
            [nextX + across, nextY + down],
            [x + across, y + down],
          ];
          if ((nextX - x) * down - (nextY - y) * across < 0) corners.reverse();
          corners.forEach((corner, k) => context[k ? "lineTo" : "moveTo"](...corner));
          context.closePath();
        });
      }
      context.fill();
      context.fillStyle = INK;
      context.beginPath();
      for (const outline of outlines) {
        outline.forEach((point, n) => context[n ? "lineTo" : "moveTo"](...point));
        context.closePath();
      }
      context.fill();
    });
  }

  // Hours: a column for each hour and a line for each minute, filled as far as the day has got.
  {
    const clock = find(stage, "[data-clock]");
    let timer = 0;
    const tell = () => {
      if (!clock) return;
      const now = new Date();
      clock.textContent = `It’s ${now.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" })}.`;
      timer = window.setTimeout(tell, 60050 - (now.getTime() % 60000));
    };
    tell();
    stage.signal.addEventListener("abort", () => window.clearTimeout(timer));

    canvas(stage, ".hours", (context, width, height, time) => {
      const now = new Date();
      const passed = (now.getHours() % 12) * 60 + now.getMinutes() + now.getSeconds() / 60;
      const step = (width * 100) / 1160;
      const wide = step * 0.6;
      const pitch = height / 60;
      for (let hour = 0; hour < 12; hour++) {
        for (let minute = 0; minute < 60; minute++) {
          const at = hour * 60 + minute;
          const part = Math.min(1, Math.max(0, passed - at));
          const long = wide * (0.68 + 0.32 * Math.sin(minute * 0.19 + hour * 0.9 - time * 1.1));
          const x = hour * step + (wide - long) / 2;
          const y = minute * pitch;
          context.fillStyle = GRAY;
          if (part < 1) context.fillRect(x, y, long, pitch * 0.6);
          context.fillStyle = INK;
          if (part) context.fillRect(x, y, long * part, pitch * 0.6);
        }
      }
    });
  }

  // Less and more: twelve slats, each with one word on the front and the other on the back.
  spelled(".slats", (context, width, height, time) => {
    const dots = context.canvas.width / width;
    const count = 12;
    const edge = (n: number) => Math.round((n / count) * width * dots) / dots;
    const inset = width * 0.036;
    const word = (text: string, left: number, right: number) => {
      const size = ((right - left) / spell(context, text, 0, 0, 200, false)) * 200;
      return () => spell(context, text, left, height / 2 + size * 0.364, size);
    };
    const less = word("Less", 0, width);
    const more = word("More", inset, width - inset);
    const paint = (black: boolean) => {
      if (black) {
        context.fillStyle = INK;
        context.fillRect(-1, 0, width + 2, height);
      }
      context.fillStyle = black ? PAPER : INK;
      (black ? more : less)();
    };
    // Ten seconds for a turn there and a turn back, with a rest after each.
    const turn = (time / 5) % 2;
    const back = turn >= 1;
    for (let n = 0; n < count; n++) {
      const part = Math.min(1, Math.max(0, (turn % 1) * 2.6 - n * 0.075));
      const turned = part * part * (3 - 2 * part);
      const [from, to] = [edge(n), edge(n + 1)];
      const middle = to - (to - from) * turned;
      for (const [black, start, end] of [
        [back, from, middle],
        [!back, middle, to],
      ] as const) {
        if (end - start < 0.01) continue;
        context.save();
        context.beginPath();
        context.rect(start, 0, end - start, height);
        context.clip();
        context.translate(start, 0);
        context.scale((end - start) / (to - from), 1);
        context.translate(-from, 0);
        paint(black);
        context.restore();
      }
    }
  });
}
