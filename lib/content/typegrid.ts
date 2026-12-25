import type { Project } from "../projects";

export const typegrid: Project = {
  slug: "typegrid",
  name: "Typegrid",
  year: "2013",
  tagline: "A tiny, flexible grid system in CSS and LESS.",
  links: [],
  summary: [
    "Typegrid was a tiny CSS library that I released in 2013, a grid system for designers and developers without the bells and whistles. It began as plain CSS, and I converted it to LESS to make it more flexible: four numbers, for the columns, their width, the gutter and the widescreen column, drew every column on a page.",
    "It made one layout fit a phone, a tablet and a desktop, at a time when that meant floats, clearfixes and a calculator.",
    "Browsers now support grids natively, so a grid library is no longer needed. This page is an exploration based on the idea behind the project: the same twelve columns, tried on posters, stamps, book covers, record sleeves, a calendar and a subway map.",
  ],
  facts: [
    [
      "Featured",
      "The 2013 grid system, on [Best of Behance](https://www.behance.net/gallery/9386529/Typegrid), 13 September 2013",
      { file: "behance-ribbon.svg", width: 62, height: 86 },
    ],
  ],
  sections: [{ type: "page", name: "page" }],
  ogImage: "og",
  heroTone: "light",
};
