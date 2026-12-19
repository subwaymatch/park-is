// The Park wordmark as vectors, from the original Illustrator file (logo_yejoopark.ai, 2020). Its points are copied as
// they are, in a frame where the cap height is 61 units, the cap line is y = 0 and P's left edge is x = 0. Three
// changes, none more than a fifth of a unit: R and K, which stood 0.2 and 0.07 units above the cap line that P and A
// share, are pressed down onto it, scaled upright about the baseline so no curve changes shape; R's one straight cut is
// put exactly on the line of its leg's left edge (it was within a tenth of a unit); and K's vertex, five points within a
// hundredth of a unit of each other, is one point. The horizontals are lighter than the stems (3.77 against 4.68).

export const PARK_WIDTH = 201.38;
export const PARK_HEIGHT = 61;

export const PARK_LETTERS = ["P", "A", "R", "K"] as const;
export type ParkLetter = (typeof PARK_LETTERS)[number];

/** Each letter's outline, for fills and clips. */
export const PARK_OUTLINES: Record<ParkLetter, string> = {
  P: "M0 61H4.68V3.77H24.04C24.04 3.77 34.93 4.69 35.85 13.04V18.03H40.53V12.32C40.53 12.32 40.33 7.13 35.24 3.46C30.15 -0.2 25.46 0 21.59 0H0Z",
  A: "M81.17 0H76.89L54.38 61H59.48L79.03 6.32L98.58 61H103.68Z",
  R: "M116.16 4.06L114.06 0H135.86C135.86 0 150.42 1.62 150.42 15.63C150.42 29.64 140.65 32.08 136.47 32.69L151.03 61H145.53L128.83 28.62H135.76C135.76 28.62 143.6 27.51 145.33 20.5C147.06 13.5 144.92 7.92 139.63 5.78C137.41 4.89 135.5 4.26 133.11 4.26C131.68 4.26 116.31 3.91 116.16 4.06Z",
  K: "M201.38 0H195.67L174.49 30.65L195.67 61H201.38L180.47 30.65Z",
};

/** The whole wordmark as one path. */
export const PARK_OUTLINE = PARK_LETTERS.map((l) => PARK_OUTLINES[l]).join("");

/**
 * Each letter as the single line it is drawn with, down the middle of its outline (round the bowls, a line of short
 * steps midway between their two curves). The ends run a little past the outline, so a wide stroke along one, clipped
 * to the letter, fills it exactly: that is how the mark draws itself on.
 */
export const PARK_LINES: Record<ParkLetter, string> = {
  P: "M2.34 64V1.88L22.81 1.88L23.79 1.93L24.77 2.01L25.74 2.11L26.71 2.25L27.67 2.44L28.62 2.67L29.56 2.96L30.48 3.31L31.37 3.71L32.24 4.17L33.08 4.69L33.88 5.25L34.64 5.87L35.34 6.56L35.99 7.3L36.56 8.1L37.06 8.94L37.47 9.83L37.8 10.76L38.05 11.71L38.19 12.68L38.19 18.53",
  A: "M55.84 64L79.03 0.2L102.22 64",
  R: "M111.06 2.03L134.48 2.03L136.49 2.42L138.44 2.96L140.33 3.7L142.13 4.62L143.79 5.77L145.24 7.18L146.41 8.83L147.28 10.66L147.84 12.61L148.12 14.62L148.15 16.65L147.98 18.67L147.6 20.66L147.01 22.6L146.13 24.43L144.94 26.08L143.49 27.49L141.83 28.65L140.01 29.56L138.1 30.22L136.11 30.65L132.65 30.65L149.83 64",
  K: "M200.59 -3L177.48 30.65L200.61 64",
};

/**
 * The strokes the mark leaves out, as the outlines they would have: the close of P's bowl, A's crossbar, and the
 * stems of R and K. They are drawn at the mark's own weights, the bowl closing on the level of R's lower bar.
 */
export const PARK_OMITTED: { letter: ParkLetter; d: string }[] = [
  { letter: "P", d: "M40.53 18.03C40.53 26.12 32.05 32.69 21.59 32.69H4.68" },
  { letter: "P", d: "M35.85 18.03C35.85 23.88 30.56 28.62 24.04 28.62H4.68" },
  { letter: "A", d: "M67.7 38H90.36" },
  { letter: "A", d: "M66.35 41.77H91.71" },
  { letter: "R", d: "M118.75 4.06V28.62H128.83" },
  { letter: "R", d: "M130.93 32.69H118.75V61H114.06V0" },
  { letter: "K", d: "M169.81 0H174.49V61H169.81Z" },
];

/** The wordmark in the current text colour. */
export function ParkWordmark({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      viewBox={`0 0 ${PARK_WIDTH} ${PARK_HEIGHT}`}
      className={className}
      fill="currentColor"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d={PARK_OUTLINE} />
    </svg>
  );
}
