import { Construction, Fields, Gloss, Hero, Mockups, Strokes, Studies } from "./park-art";
import { Arrows, Columns, Covers, FourLines, Night, Noon, Towers, Wall } from "./park-posters";

/** Live components for this project's page, by name. See components/embeds/index.tsx. */
export const embeds: Record<string, () => React.ReactNode> = {
  hero: () => <Hero />,
  strokes: () => <Strokes />,
  construction: () => <Construction />,
  studies: () => <Studies />,
  mockups: () => <Mockups />,
  fields: () => <Fields />,
  gloss: () => <Gloss />,
  columns: () => <Columns />,
  lines: () => <FourLines />,
  covers: () => <Covers />,
  noon: () => <Noon />,
  posters: () => <Wall />,
  arrows: () => <Arrows />,
  night: () => <Night />,
  towers: () => <Towers />,
};
