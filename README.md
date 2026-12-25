# park.is

Ye Joo Park's portfolio: eight projects (seven on the home page), most with a looping hero clip, a walkthrough video
and screenshots, plus an About page. Built from the Claude Design file `Portfolio.dc.html`.

It's a [vinext](https://github.com/cloudflare/vinext) app (the Next.js App Router API on Vite) deployed to Cloudflare
Workers. Every page is prerendered at build time and served from Workers Static Assets.

## Pages

| Route | File |
| --- | --- |
| `/` project grid | `app/page.tsx` |
| `/<slug>` project page | `app/[slug]/page.tsx` |
| `/about` | `app/about/page.tsx` |

Each project's page is written in `lib/content/<slug>.ts`: a summary, a few facts, then a list of sections (text,
figures, an animated logo for some, and live embeds). The types are in `lib/projects.ts`. Styles are in
`app/globals.css`, and the logos in `components/project-logo.tsx`. The home page is a grid of those logos, two to a
row on tablets and desktops and one on phones; every project needs one there, even if its page doesn't show it. Each
sits on a tile of faint dots on the page's white, fading out towards its top-left and bottom-right
corners. A project marked `hidden` in its content file is left off the home page; its page is still built,
for anyone with the link, and asks search engines not to index it. Personal Branding (`/park`) is hidden.

On hover (or keyboard focus) each logo on the home page makes a small move of its own: Tabbied's halves swing open,
Dataslope tips into a rising slope, the React 3D Mockups stack comes apart, layeris fans out, the Samsung DRS sheets
part, DashHour's stub tears along its perforation, Typegrid's halves slide past each other, and Park's letters ease
apart. These are transitions on
`translate` and `rotate`, which add to the `transform` the idle loops animate; they are at the end of the Logos
section of `app/globals.css`, and apply only to a pointer that can hover, without reduced motion.

The Park wordmark is vector: `components/park-mark.tsx` holds each letter's outline, taken from the original
Illustrator file (`logo_yejoopark.ai`), and the single line it is drawn with. The header uses it inline, in the
header's ink, and `public/images/park-logo.svg` is the same outline as a file.

An `embed` block renders a live component by name from `components/embeds/<slug>.tsx`, optionally full-bleed: Tabbied
patterns drawn by the `tabbied` package, layeris before/after sliders and blend grids, React 3D Mockups scenes
rendered by `react-3d-mockups`, DashHour's generated sketches, illustrations and branch scenes (in
`public/media/dashhour/gen/`), a drifting carousel of the Samsung DRS demo's generated printers and copiers (in
`public/media/samsung-drs/products/`), another of stills from layeris's 2019 video (in
`public/media/layeris/2019/`), and Park's figures, which are drawn from the wordmark's outlines. Their styles
are CSS modules beside them, imported by a module that exports the
components using them: the build links a page's CSS only through exported components. The 3D scenes load three.js
lazily, only on that page and only as a scene nears the viewport.

A `page` block is an embed too, for a whole page that lays itself out. Typegrid's is the one: its own page, copied
without its masthead from the Typegrid prototype. `components/embeds/typegrid/page.html` is the markup, the
stylesheets beside it are nested inside `.typegrid` so they reach nothing else, and `mount.ts` loads the scripts that
draw the canvases and stops them when the visitor leaves the page. The twelve columns line up with this site's
column: `grid.css` hangs half a gutter out of each side.

## Media

Each project has a folder in `public/media/<slug>/`:

| File | Used for |
| --- | --- |
| `hero.mp4`, `hero.jpg` | Project hero: a muted loop of the site in a browser card, and its poster (1920×1080) |
| `<name>.mp4`, `<name>.jpg` | A figure: a muted loop (or a walkthrough, which has controls) and its poster |
| `<name>.jpg` alone | A still figure, or the poster of a YouTube video |
| Any other file, such as `product-hunt-badge.avif` | A badge before a fact's value (`facts` in `lib/content/<slug>.ts`) |

A figure's `shape` in `lib/content/<slug>.ts` sets its frame: `wide` 16:9 (1920×1080), `tall` 4:3 (1920×1440),
`phone` 4:5 (a phone screen on the page's surface colour, 1200×1500 or 1600×2000). Phone shots already sit on the
surface colour, so their frames have no hairline edge.

Park has no site to record, so it has no clips: `heroEmbed` in its content file names a live component that fills the
hero instead. Its folder holds `og.jpg`, the Open Graph image; `behance-ribbon.svg`, Behance's featured ribbon redrawn
as a vector for the Featured fact; and two folders of generated pictures (GPT Image 2.6, low quality): `mockups/`, the
mark on stationery, screens and a sign, and `abstract/`, the mark on abstract fields and on cut-outs with transparent
backgrounds. In every one the wordmark is the vector, set in afterwards: the model's own drawing of it was painted out
and the outline placed over it, smaller, at the same angle. Its last section, the mark on Typegrid's layouts, is drawn
in code (`components/embeds/park-posters.tsx`) and has no files.

Typegrid's folder also holds `og.jpg`, the Open Graph image; `behance-ribbon.svg`, the blue Best of Behance ribbon for
its Featured fact, drawn like Park's; the pictures on its page, in `2013/`, `seoul/`, `switzerland/` and `trains/`;
and `typegrid.css`, the grid itself, which the page offers as a download. Its hero was recorded from its own page.

The videos are H.264 with no audio track, recorded from the live sites with Playwright, except two that have sound:
layeris's `intro.mp4`, the video from its docs site, and React 3D Mockups' `film.mp4`, the library's own film. The
`surface-*.jpg` and `finish-*.jpg` stills of React 3D Mockups are close-ups of its models, rendered with the package
itself. Loops play only while on screen, and not at all when the visitor prefers reduced motion. Their posters load as
they near the viewport, since a project page holds many of them.

A figure of kind `youtube` plays a YouTube video by its ID (`components/youtube.tsx`). The page shows the poster from
the media folder and a play button, and loads YouTube's player, from youtube-nocookie.com, only once it's clicked.

`heroTone` in `lib/content/<slug>.ts` is the tone of the top band of a project's loop, where the header sits: `"dark"`
switches the header to white. On phones the header sits on the page above the loop instead, and the loop is cropped
below its grey top margin, so `heroTone` applies on wider screens only.

Workers Static Assets answer a `Range` request with the whole file, and Safari won't play a video without partial
responses. So `worker/index.ts` sends `/media/*.mp4` through `worker/media.ts`, which reads the file from the assets
binding and returns the bytes asked for (206). The file sizes come from `virtual:media-sizes`, a small plugin in
`vite.config.ts` that reads `public/media` and its folders. In `pnpm dev` that list is read once, so restart the dev
server after adding a video.

## Develop

Requires Node 22 or later and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:5173, in the Workers runtime
pnpm typecheck
pnpm build      # dist/client (static assets, prerendered pages) and dist/server (the Worker)
pnpm start      # serve the build locally with Wrangler
```

## Deploy

```sh
pnpm run deploy
```

This uses `vinext-cloudflare deploy`, so sign in with `wrangler login` or set `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID`. The Worker is named `park-is` (`wrangler.jsonc`).

`wrangler.jsonc` turns on both workers.dev URLs: production at `park-is.<subdomain>.workers.dev` (`workers_dev`), and
a Preview URL for every uploaded version, `<version>-park-is.<subdomain>.workers.dev` (`preview_urls`). Wrangler
leaves Preview URLs off unless the setting is there.

For Workers Builds (deploy on push), use `pnpm build` as the build command and `npx wrangler deploy` as the deploy
command. The build writes `.wrangler/deploy/config.json`, which points Wrangler at the generated
`dist/server/wrangler.json`.

`metadataBase` in `app/layout.tsx` is `https://park.is`, which makes Open Graph image URLs absolute. Change it if the
site is served from another domain.
