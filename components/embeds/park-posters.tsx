import type { CSSProperties } from "react";
import { PARK_HEIGHT, PARK_LETTERS, PARK_LINES, PARK_OUTLINES, PARK_WIDTH, type ParkLetter } from "../park-mark";
import { LINES, type Point } from "./park-geometry";
import { ArrowField, NoonLight, Relief, TowerBlock } from "./park-posters-live";
import { Stage } from "./park-stage";
import styles from "./park-posters.module.css";

// The mark set on Typegrid's layouts: its twelve columns, its red, teal and ink, and its posters. Everything is drawn
// from the wordmark's outlines, or from the single line of each letter (components/park-mark.tsx).

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const n = (v: number) => +v.toFixed(2);

/** Typegrid's columns on a sheet 1120 wide: twelve, with gutters of 40. */
const GUTTER = 40;
const COLUMN = (1120 - 11 * GUTTER) / 12;
const column = (i: number) => n(i * (COLUMN + GUTTER));

/** Each letter's left edge in the wordmark, and the scale at which the widest, A, fills three columns. */
const LEFT: Record<ParkLetter, number> = { P: 0, A: 54.38, R: 114.06, K: 174.49 };
const THREE = n((3 * COLUMN + 2 * GUTTER) / 49.3);

/** Columns: the poster of 2013 with the mark in place of its type. The letters start on columns 1, 4, 7 and 10. */
export function Columns() {
  return (
    <Stage className={styles.columns}>
      <svg viewBox="0 0 1120 560" role="img" aria-label="The Park wordmark spread over twelve translucent red columns, three to a letter">
        <defs>
          <linearGradient id="park-bar" x2="0" y2="1">
            {[[0, 0], [0.14, 0.08], [0.28, 0.14], [0.44, 0.4], [0.54, 0.5], [0.62, 0.4], [0.71, 0.17], [0.85, 0.09], [1, 0]].map(([at, opacity]) => (
              <stop key={at} offset={at} stopColor="#ee4432" stopOpacity={opacity} />
            ))}
          </linearGradient>
          <linearGradient id="park-bars-fade" x2="0" y2="1">
            <stop stopColor="#fff" stopOpacity={0} />
            <stop offset={0.2} stopColor="#fff" />
            <stop offset={0.8} stopColor="#fff" />
            <stop offset={1} stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id="park-bars" maskUnits="userSpaceOnUse" x="0" y="0" width="1120" height="560">
            <rect width="1120" height="560" fill="url(#park-bars-fade)" />
          </mask>
        </defs>
        {PARK_LETTERS.map((l, i) => (
          <path key={l} d={PARK_OUTLINES[l]} transform={`translate(${column(i * 3)} 125.4) scale(${THREE}) translate(${-LEFT[l]} 0)`} />
        ))}
        <g mask="url(#park-bars)">
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} className={styles.bar} x={column(i)} y="-112" width={n(COLUMN)} height="784" fill="url(#park-bar)" style={vars({ "--i": i })} />
          ))}
        </g>
      </svg>
    </Stage>
  );
}

type Stop = { at: Point; name: string; side: "left" | "right" | "above"; terminal?: boolean };

/** The map: what each line is printed in, its stops, and the strokes the mark leaves out as closed track. */
const MAP: Record<ParkLetter, { ink: string; stops: Stop[]; closed: string; note: string; noteAt: Point }> = {
  P: {
    ink: "#ee4432",
    stops: [
      { at: [2.34, 61], name: "Base", side: "right", terminal: true },
      { at: [2.34, 45], name: "Stem", side: "right" },
      { at: [2.34, 1.88], name: "Corner", side: "above" },
      { at: [38.19, 18.03], name: "Hook", side: "left", terminal: true },
    ],
    closed: "M38.19 18.03C38.19 25 31.3 30.65 22.8 30.65H2.34",
    note: "Closed",
    noteAt: [30, 38],
  },
  A: {
    ink: "#10decd",
    stops: [
      { at: [56.93, 61], name: "Left", side: "right", terminal: true },
      { at: [79.03, 1.6], name: "Apex", side: "right" },
      { at: [101.13, 61], name: "Right", side: "left", terminal: true },
    ],
    closed: "M64.8 39.9H93.3",
    note: "Closed",
    noteAt: [73, 37.2],
  },
  R: {
    ink: "#111111",
    stops: [
      { at: [115.1, 2.03], name: "Bar", side: "above", terminal: true },
      { at: [148.1, 14.6], name: "Bowl", side: "right" },
      { at: [132.65, 30.65], name: "Waist", side: "left" },
      { at: [148.28, 61], name: "Leg", side: "right", terminal: true },
    ],
    closed: "M116.4 4.6V61",
    note: "Closed",
    noteAt: [119, 47],
  },
  K: {
    ink: "#063f3a",
    stops: [
      { at: [198.53, 0], name: "Arm", side: "right", terminal: true },
      { at: [177.48, 30.65], name: "Vertex", side: "right" },
      { at: [198.52, 61], name: "Foot", side: "right", terminal: true },
    ],
    closed: "M172.6 0V61",
    note: "Closed",
    noteAt: [175, 59],
  },
};

/** Four lines: each letter is a single line, so the mark is also the map of a small subway, with its missing strokes closed. */
export function FourLines() {
  const s = THREE;
  return (
    <Stage className={styles.map} role="img" aria-label="The Park wordmark as a subway map: four lines with stops named after the parts of the letters">
      {PARK_LETTERS.map((l, i) => {
        const { ink, stops, closed, note, noteAt } = MAP[l];
        const at = ([x, y]: Point): Point => [n((x - LEFT[l]) * s), n(y * s)];
        const line = `M${LINES[l].map((p) => at(p).join(" ")).join("L")}`;
        return (
          <svg key={l} viewBox="0 -34 250 372" style={vars({ "--i": i })}>
            <path className={styles.closed} d={closed} transform={`scale(${s}) translate(${-LEFT[l]} 0)`} />
            <path className={styles.track} d={line} stroke={ink} />
            <path className={styles.train} d={line} pathLength={100} />
            {stops.map(({ at: p, name, side, terminal }) => {
              const [x, y] = at(p);
              return (
                <g key={name}>
                  <circle className={terminal ? styles.terminal : styles.stop} cx={x} cy={y} r={terminal ? 11 : 5} />
                  <text
                    x={side === "left" ? x - 22 : side === "right" ? x + 22 : x - 11}
                    y={side === "above" ? y - 24 : y + 6}
                    textAnchor={side === "left" ? "end" : "start"}
                  >
                    {name}
                  </text>
                </g>
              );
            })}
            <text className={styles.note} x={at(noteAt)[0]} y={at(noteAt)[1]}>
              {note}
            </text>
          </svg>
        );
      })}
    </Stage>
  );
}

/** A cover: rows of one letter, packed until it stops being one. Even rows run left and odd ones right, by one letter. */
type Cover = { letter: ParkLetter; title: string; label: string; ground: string; ink: string; type: string; height: number; pitch: number; step: number; flip?: "x" | "y" };

const COVERS: Cover[] = [
  { letter: "P", title: "Pipes", label: "Rows of the letter P, packed like pipes, on red", ground: "#ee4432", ink: "#111111", type: "#111111", height: 40, pitch: 11, step: 30, flip: "x" },
  { letter: "A", title: "Alps", label: "Rows of the letter A, packed into mountain ridges, on pale gray", ground: "#f2f2f2", ink: "#111111", type: "#111111", height: 40, pitch: 9, step: 30 },
  { letter: "R", title: "Rapids", label: "Rows of the letter R, packed like running water, on ink", ground: "#111111", ink: "#ffffff", type: "#ffffff", height: 40, pitch: 9, step: 30, flip: "x" },
  { letter: "K", title: "Knit", label: "Rows of the letter K, packed like stitches, on teal", ground: "#10decd", ink: "#063f3a", type: "#063f3a", height: 30, pitch: 9, step: 30 },
];

export function Covers() {
  return (
    <Stage className={styles.covers}>
      {COVERS.map(({ letter, title, label, ground, ink, type, height, pitch, step, flip }) => {
        const s = height / PARK_HEIGHT;
        const rows = Math.ceil(150 / step) + 1;
        const count = Math.ceil(100 / pitch) + 10;
        return (
          <div key={letter} className={styles.cover} style={{ background: ground, color: type }}>
            <svg viewBox="0 0 100 150" role="img" aria-label={label} fill={ink}>
              <defs>
                <path id={`park-cover-${letter}`} d={PARK_OUTLINES[letter]} transform={`scale(${n(s)}) translate(${-LEFT[letter]} 0)`} />
              </defs>
              {Array.from({ length: rows }, (_, r) => (
                <g key={r} transform={`translate(${r % 2 && flip === "x" ? 100 : 0} ${r * step}) scale(${r % 2 && flip === "x" ? -1 : 1} 1)`}>
                  <g className={styles.row} style={vars({ "--pitch": `${pitch}px`, "--way": r % 2 && flip !== "x" ? -1 : 1 })}>
                    {Array.from({ length: count }, (_, c) => (
                      <use key={c} href={`#park-cover-${letter}`} x={n((c - 6) * pitch)} />
                    ))}
                  </g>
                </g>
              ))}
            </svg>
            <b>{title}</b>
            <span>Park</span>
          </div>
        );
      })}
    </Stage>
  );
}

/** The small type at the head of a poster: the name in semibold and a note half way across. */
const Head = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <p className={className ? `${styles.head} ${className}` : styles.head}>
    <b>Park</b>
    <span>{children}</span>
  </p>
);

/** How heavy the line is drawn on each row of Weights, in the wordmark's units; the mark itself is about 4.7. */
const WEIGHTS = [0.8, 2.2, 4.7, 8.4, 12.6, 17.4];

/** Overprint: which of the two inks each letter is in. */
const INKS: Record<ParkLetter, string> = { P: "#ee4432", A: "#10decd", R: "#ee4432", K: "#10decd" };
/** The middle of each letter, to stack them on. */
const MIDDLE: Record<ParkLetter, number> = { P: 20.27, A: 79.03, R: 132.55, K: 187.94 };

const Word = ({ className }: { className?: string }) => (
  <svg viewBox="112 -2 41 65" className={className} aria-hidden="true">
    <path d={PARK_OUTLINES.R} />
  </svg>
);

export function Wall() {
  return (
    <Stage className={styles.wall}>
      {/* One letter, printed twice: ink on paper, and paper on ink, seen through a column that passes across. */}
      <div className={styles.half} style={{ background: "#f2f2f2" }} role="img" aria-label="A tall letter R on pale gray, turning from ink to paper where a black column passes behind it">
        {[styles.sheet, styles.window].map((layer) => (
          <div key={layer} className={layer}>
            <div>
              <Word className={styles.letter} />
              <Head>
                A wordmark for
                <br />
                my own name, 2014
              </Head>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.half} style={{ background: "#111111", color: "#ffffff" }} role="img" aria-label="The four letters in six rows, from a hairline to a line too heavy to read, one row in red">
        <svg viewBox="0 0 540 660" className={styles.fill}>
          <defs>
            <clipPath id="park-weight">
              <rect x="-20" y="0" width="260" height="61" />
            </clipPath>
          </defs>
          {WEIGHTS.map((weight, r) => (
            <g key={weight} className={styles.weight} style={vars({ "--w": `${weight}px`, "--i": r })}>
              {PARK_LETTERS.map((l, c) => (
                <g key={l} transform={`translate(${28 + c * 129} ${114 + r * 88}) scale(1.13) translate(${-LEFT[l]} 0)`} clipPath="url(#park-weight)">
                  <path d={PARK_LINES[l]} />
                </g>
              ))}
            </g>
          ))}
        </svg>
        <Head>
          Six weights
          <br />
          of one line
        </Head>
      </div>

      <div className={styles.third} style={{ background: "#f2f2f2" }} role="img" aria-label="The four letters printed on top of each other in red and teal, darker where they cross">
        <svg viewBox="0 0 347 540" className={styles.fill}>
          {PARK_LETTERS.map((l, i) => (
            <g key={l} className={styles.print} style={vars({ "--i": i })}>
              <path d={PARK_OUTLINES[l]} fill={INKS[l]} transform={`translate(173.5 122) scale(5.9) translate(${-MIDDLE[l]} 0)`} />
            </g>
          ))}
        </svg>
        <Head>
          Four letters,
          <br />
          two inks
        </Head>
      </div>

      <div className={styles.rest} style={{ background: "#111111", color: "#ffffff" }}>
        <Relief className={styles.fill} />
        <Head>
          A name under
          <br />
          the surface
        </Head>
      </div>
    </Stage>
  );
}

/** The façade: windows across and down, and how many of the wordmark's units one window is. */
const ACROSS = 76;
const DOWN = 27;
const UNIT = PARK_WIDTH / 55;

/** The windows the mark's four lines pass through, as `column,row`. */
function litWindows() {
  const lit = new Set<string>();
  const [ox, oy] = [Math.round((ACROSS - 55) / 2), Math.round((DOWN - PARK_HEIGHT / UNIT) / 2)];
  for (const l of PARK_LETTERS)
    LINES[l].forEach(([bx, by], i, line) => {
      if (!i) return;
      const [ax, ay] = line[i - 1];
      for (let k = 0; k <= 60; k++) {
        const [x, y] = [ax + ((bx - ax) * k) / 60, ay + ((by - ay) * k) / 60];
        lit.add(`${ox + Math.min(54, Math.floor(x / UNIT))},${oy + Math.min(16, Math.floor((y / 61) * 16.99))}`);
      }
    });
  return [...lit].map((key) => key.split(",").map(Number) as Point);
}

/** Night: an office block after hours, where the lights left on are the mark. One is red. */
export function Night() {
  const lit = litWindows();
  const [w, h] = [ACROSS * 10, DOWN * 10];
  return (
    <Stage className={styles.night}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="A dark façade of small square windows; the lit ones spell Park">
        <defs>
          <pattern id="park-windows" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect x="1.5" y="1.5" width="7" height="7" fill="#262626" />
          </pattern>
        </defs>
        <rect x={-w} y={-h} width={3 * w} height={3 * h} fill="url(#park-windows)" />
        {lit.map(([c, r], i) => (
          <rect key={i} className={styles.lit} x={c * 10 + 1.5} y={r * 10 + 1.5} width="7" height="7" style={vars({ "--i": (c * 7 + r * 13) % 23, "--c": c })} />
        ))}
        <rect className={styles.up} x={70 * 10 + 1.5} y={22 * 10 + 1.5} width="7" height="7" />
      </svg>
    </Stage>
  );
}

/** The three drawn on canvases: a long shadow, a field of arrows and four towers. */
export const Noon = () => <NoonLight className={styles.wide} />;
export const Arrows = () => <ArrowField className={styles.wide} />;
export const Towers = () => <TowerBlock className={styles.towers} />;
