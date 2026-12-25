import type { Project } from "../projects";

export const react3dMockups: Project = {
  slug: "react-3d-mockups",
  name: "React 3D Mockups",
  year: "2026",
  tagline: "Live 3D device mockups for React. Real DOM on the glass.",
  links: [
    { label: "https://area.is/react-3d-mockups", url: "https://area.is/react-3d-mockups" },
    { label: "Source", url: "https://github.com/area-is/react-3d-mockups" },
  ],
  summary: [
    "React 3D Mockups is an open-source library of 3D device and object mockups for React, built on three.js. Whatever goes on a screen, a component, a video or an iframe, stays live DOM and stays sharp at any angle.",
    "All 70 models, from phones and foldables to a smart-home display, a billboard and a semi trailer, are generated in code at runtime, with no 3D files to host. The package is on npm under the MIT license.",
  ],
  facts: [
    ["Stack", "TypeScript, React 19, three.js, react-three-fiber, three-bvh-csg"],
    ["Package", "react-3d-mockups 0.4.0 on npm"],
    ["License", "MIT"],
  ],
  sections: [
    {
      type: "text",
      label: "Live screens",
      paragraphs: [
        "Screen content is real DOM, placed on the glass with CSS 3D transforms under a transparent WebGL canvas that masks it pixel for pixel. Text stays crisp, and state, video and iframes keep running.",
      ],
    },
    { type: "logo", caption: "The mark: three rounded screens stacked in isometric view, in four greens." },
    {
      type: "full",
      figure: {
        file: "landing-carousel",
        kind: "loop",
        shape: "wide",
        caption: "The landing carousel: picking a finish, then stepping through models and their screen sizes.",
      },
    },
    {
      type: "embed",
      name: "desk",
      bleed: true,
      caption: "Live: one React state on a MacBook, an iPhone and an Apple Watch. Drag to turn.",
    },
    {
      type: "text",
      label: "Lineup",
      paragraphs: [
        "There are 45 devices and 25 objects. Each screen defaults to the real device’s logical resolution, so breakpoints match the hardware.",
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "gallery-devices",
          kind: "loop",
          shape: "tall",
          caption: "The gallery filtered to phones, foldables, tablets, laptops and wearables.",
        },
        {
          file: "gallery-objects",
          kind: "loop",
          shape: "tall",
          caption: "Print, packaging, out-of-home and vehicle models, each surface a live DOM area.",
        },
      ],
    },
    {
      type: "full",
      figure: {
        file: "home-gallery",
        kind: "loop",
        shape: "wide",
        caption: "The landing page’s gallery, down to the twelve example scenes.",
      },
    },
    {
      type: "embed",
      name: "shelf",
      bleed: true,
      caption: "Live: a book, a tea carton, a poster and a card, each wearing generated art.",
    },
    {
      type: "text",
      label: "New in 0.4",
      paragraphs: [
        "In version 0.4.0 the studio’s light reaches the live surfaces too. Displays reflect its softboxes along with the glass around them, and printed faces are shaded by the way they face. Each model has the finish of the real thing, from glass to matte, and the surfaceFinish prop changes it or turns it off.",
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "finish-none",
          kind: "still",
          shape: "tall",
          caption: "Finishes off: every face of the box is equally bright, and the screen is flat.",
        },
        {
          file: "finish-default",
          kind: "still",
          shape: "tall",
          caption: "The defaults: a satin box with shaded faces, and a phone whose glass reflects.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "studio-explorer",
          kind: "loop",
          shape: "wide",
          caption: "Studio Display: a new screen, with a film being cut on a moving timeline.",
        },
        {
          file: "tv-explorer",
          kind: "loop",
          shape: "wide",
          caption: "TV: the finished film, full screen and subtitled, on the same clock.",
        },
      ],
    },
    {
      type: "text",
      label: "New in 0.3",
      paragraphs: [
        "Version 0.3.0 adds twelve devices. The three Pixel 11 phones carry Android’s own status bar, HomeView has the library’s first square screen, and the MacBook Pro PROLED has a Dynamic Island in place of the notch.",
      ],
    },
    {
      type: "aside",
      figure: {
        file: "homeview-explorer",
        kind: "loop",
        shape: "tall",
        caption: "HomeView: tilting the display on its hinge, then a rose pink finish, front and back.",
      },
    },
    {
      type: "pair",
      figures: [
        {
          file: "pixel-explorer",
          kind: "loop",
          shape: "wide",
          caption: "Pixel 11 Pro: the camera bar on the back, then Canyon, Fog and Olive.",
        },
        {
          file: "proled-explorer",
          kind: "loop",
          shape: "wide",
          caption: "MacBook Pro 14″ PROLED: zooming in on the Dynamic Island, then Space Black.",
        },
      ],
    },
    {
      type: "embed",
      name: "kitchen",
      bleed: true,
      caption: "Live: one tea timer on three of the new devices, at their true relative sizes.",
    },
    {
      type: "text",
      label: "Surfaces",
      paragraphs: [
        "Paper, cloth, kraft board, timber and cord have a grain drawn in code, so there are no textures to download. Glass and gloss catch the studio’s light as a model turns.",
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "surface-vinyl",
          kind: "still",
          shape: "tall",
          caption: "A record’s grooves throw wedges of light, as pressed vinyl does.",
        },
        {
          file: "surface-book",
          kind: "still",
          shape: "tall",
          caption: "A book’s page block shows its leaves, under a buckram cover.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "surface-card",
          kind: "still",
          shape: "tall",
          caption: "A payment card’s number is embossed, and tipped in gold.",
        },
        {
          file: "surface-cord",
          kind: "still",
          shape: "tall",
          caption: "A shopping bag’s handles are twisted three-ply cord.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "surface-mat",
          kind: "still",
          shape: "tall",
          caption: "A frame’s mat is cut at 45°, showing its white core.",
        },
        {
          file: "surface-wood",
          kind: "still",
          shape: "tall",
          caption: "An A-frame sign has timber grain on its rails.",
        },
      ],
    },
    {
      type: "full",
      figure: {
        file: "vinyl-explorer",
        kind: "loop",
        shape: "wide",
        caption: "Turning the record: highlights sweep across the grooves, then the back of the sleeve.",
      },
    },
    {
      type: "aside",
      figure: {
        file: "card-explorer",
        kind: "loop",
        shape: "tall",
        caption: "Payment card: a typed name is embossed on the plastic, then tipped in gold.",
      },
    },
    {
      type: "text",
      label: "Prop explorer",
      paragraphs: [
        "Every model has a page with a live prop explorer, and its demo.tsx rewrites itself to the props being passed.",
      ],
    },
    {
      type: "aside",
      figure: {
        file: "fold-explorer",
        kind: "loop",
        shape: "tall",
        caption: "Galaxy Z Fold 8: a lavender finish, then folding to 15°, where the cover screen lights.",
      },
    },
    {
      type: "pair",
      figures: [
        {
          file: "iphone-explorer",
          kind: "loop",
          shape: "wide",
          caption: "iPhone 18 Pro: picking Burgundy, turning to the back, then laying it in landscape.",
        },
        {
          file: "laptop-explorer",
          kind: "loop",
          shape: "wide",
          caption: "MacBook Pro 14″: lowering the lid with openAngle, switching to Space Black, then raising it.",
        },
      ],
    },
    {
      type: "text",
      label: "Taking input",
      paragraphs: [
        "Screens are display-only by default. The experimentalScreenInput prop lifts each screen above the canvas and clips it every frame to the pixels no hardware covers.",
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "screen-input",
          kind: "loop",
          shape: "wide",
          caption: "Typing into a form on a MacBook’s screen, signing up, then turning the laptop.",
        },
        {
          file: "sketch",
          kind: "loop",
          shape: "wide",
          caption: "With screenDrag off, every drag on the iPad’s screen draws in a sketch pad.",
        },
      ],
    },
    {
      type: "full",
      figure: {
        file: "feed",
        kind: "loop",
        shape: "wide",
        caption: "A feed on a phone’s screen: likes and scrolling, while the phone still turns.",
      },
    },
    {
      type: "full",
      figure: {
        file: "walkthrough",
        kind: "video",
        shape: "wide",
        caption: "Spinning a phone, the gallery, folding a Z Fold 8, a PROLED MacBook, and Ledger.",
      },
    },
    {
      type: "text",
      label: "How it is built",
      paragraphs: [
        "Ports and speaker holes are cut with CSG at runtime, and a frame is drawn only when something changes. A renderer-agnostic core holds the specs; the React layer renders them with react-three-fiber.",
      ],
    },
    {
      type: "text",
      label: "Video",
      paragraphs: [
        "The stage can take its time from a video’s frame number, so [Remotion](https://www.remotion.dev) can render scenes to video. The repository has the source of this film and of three campaign films.",
      ],
    },
    {
      type: "full",
      figure: {
        file: "film",
        kind: "video",
        shape: "wide",
        caption: "The library’s own film, with music, from when it had 58 models.",
      },
    },
    {
      type: "text",
      label: "Example scenes",
      paragraphs: [
        "Twelve scenes for fictional brands, most with [Tabbied](https://tabbied.com) patterns, show the library at work.",
      ],
    },
    {
      type: "full",
      figure: {
        file: "ledger",
        kind: "loop",
        shape: "wide",
        caption: "Ledger: adding expenses updates one React state on a watch, a MacBook and an iPhone.",
      },
    },
    {
      type: "full",
      figure: {
        file: "campaign",
        kind: "loop",
        shape: "wide",
        caption: "Aperture Festival: walking all the way round the 14 × 48 ft billboard, back included.",
      },
    },
    {
      type: "embed",
      name: "street",
      bleed: true,
      caption: "Live: one sneaker campaign on a billboard and a bus shelter.",
    },
    {
      type: "pair",
      figures: [
        {
          file: "print-shop",
          kind: "loop",
          shape: "wide",
          caption: "Grid Editions: a new design, ink, frame and mat reprint the poster.",
        },
        {
          file: "packaging",
          kind: "loop",
          shape: "wide",
          caption: "Carton & Co: the size sliders and board choice rebuild the mailer box proof.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "fleet",
          kind: "loop",
          shape: "wide",
          caption: "Northline: switching the van’s wrap coverage and livery colors.",
        },
        {
          file: "cafe",
          kind: "loop",
          shape: "wide",
          caption: "Ninefold: closing and repainting the shop; the door sign, glass and fascia follow.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "stationery",
          kind: "loop",
          shape: "wide",
          caption: "Ampersand: one set of names, a palette and a typeface set four wedding pieces.",
        },
        {
          file: "arcade",
          kind: "loop",
          shape: "wide",
          caption: "Moth: a real canvas game runs on the TV’s screen and reports back to the page.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "stream",
          kind: "loop",
          shape: "tall",
          caption: "Prism: the title you pick becomes the TV’s live home screen.",
        },
        {
          file: "ambient",
          kind: "loop",
          shape: "tall",
          caption: "Ambient: a TV that hangs like a picture, changing channels of generative art.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "atlas",
          kind: "loop",
          shape: "wide",
          caption: "Atlas: three covers for one issue of a magazine, in matte or gloss.",
        },
        {
          file: "matchday",
          kind: "loop",
          shape: "wide",
          caption: "Alcântara FC: a TV broadcast and a watch read one running match clock.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "phone-landing",
          kind: "loop",
          shape: "phone",
          caption: "The landing carousel on a phone, changing finish and model.",
        },
        {
          file: "phone-ledger",
          kind: "loop",
          shape: "phone",
          caption: "Ledger on a phone: adding expenses updates all three devices.",
        },
      ],
    },
    {
      type: "pair",
      figures: [
        {
          file: "phone-explorer",
          kind: "loop",
          shape: "phone",
          caption: "HomeView’s page on a phone, turning the model by touch.",
        },
        {
          file: "phone-cafe",
          kind: "loop",
          shape: "phone",
          caption: "Ninefold on a phone: closing the shop and repainting it.",
        },
      ],
    },
  ],
  ogImage: "landing-carousel",
  heroTone: "light",
};
