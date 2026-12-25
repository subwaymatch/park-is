import { art } from "./art";
import { lettering } from "./lettering";
import { mark } from "./mark";
import type { Stage } from "./stage";
import { story } from "./story";
import { swiss } from "./swiss";

/** Repeated parts: <div data-repeat="12"> gets twelve <i>, numbered with --n. */
function repeat({ root }: Stage) {
  for (const element of root.querySelectorAll<HTMLElement>("[data-repeat]")) {
    element.replaceChildren(
      ...Array.from({ length: Number(element.dataset.repeat) }, (_, n) => {
        const part = document.createElement("i");
        part.style.setProperty("--n", String(n));
        return part;
      }),
    );
  }
}

/** The mosaic: one quarter circle per module, in a fixed but irregular order. */
function mosaic({ root }: Stage) {
  const colors = ["--red", "--teal", "--red", "--ink", "--teal", "--pale-red", "--pale-teal"];
  let seed = 7;
  const next = (n: number) => (seed = (seed * 16807) % 2147483647) % n;
  root.querySelector(".tiles")?.replaceChildren(
    ...Array.from({ length: 72 }, () => {
      const tile = document.createElement("i");
      tile.style.setProperty("--c", `var(${colors[next(colors.length)]})`);
      tile.style.setProperty("--turn", `${next(4) * 90}deg`);
      tile.style.setProperty("--when", `${-next(32000)}ms`);
      return tile;
    }),
  );
}

/** Lets the drawings that CSS moves do so only while they are on or near the screen. */
function restOffScreen({ root, signal }: Stage) {
  const near = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-near", entry.isIntersecting)),
    { rootMargin: "20%" },
  );
  root.querySelectorAll("[data-art]").forEach((drawing) => near.observe(drawing));
  signal.addEventListener("abort", () => near.disconnect());
}

/**
 * Draws and moves the plates of the Typegrid page (page.html) inside `root`, until the signal aborts. The router may
 * keep a page and show it again, so mounting twice on the same elements replaces what the first time added.
 */
export function mount(stage: Stage) {
  repeat(stage);
  mosaic(stage);
  restOffScreen(stage);
  art(stage);
  lettering(stage);
  story(stage);
  swiss(stage);
  mark(stage);
}
