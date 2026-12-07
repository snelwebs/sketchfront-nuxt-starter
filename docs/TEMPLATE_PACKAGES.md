# Template packages for the Sketchfront Nuxt starter

The starter owns content loading, routes, language links, metadata, forms, navigation, the footer and the default
components. An optional **template package** supplies section components, collection list designs, their contracts and
a stylesheet. Selection, the palette overrides and the package format work as in the Next.js, Astro and Angular starters.

| Selection | Design |
| --- | --- |
| `default` | The starter's own components and styles |
| `./templates/yoga-studio` | **Yoga Studio** 1.0.0: an arched-photo hero, wide alternating service rows, ruled practice steps, a featured quote, portrait cards and an editorial blog index. The Nuxt version of the Astro starter's Yoga Studio |

## How it works

```
sketchfront.template.json ─┐
SKETCHFRONT_TEMPLATE ──────┴─▶ scripts/template-selection.mjs ─▶ nuxt.config.ts: aliases to the package, its styles,
                                 (validates the package and        the palette (__SKETCHFRONT_THEME__)
                                  the palette)                            │
                                                                          ▼
                    app/templates/active.ts: every package section has a contract, or the build stops
                                                                          │
     sections/registry.ts:  your BY_LAYOUT ▶ package (layout name ▶ mapped variant ▶ section type) ▶ starter variant ▶ type ▶ generic
     collections/index.ts:  your BY_FAMILY ▶ package (families whose entries open on their own page) ▶ the family's contract
     SitePage.vue:   <html data-template="<id>">, the CMS palette with local overrides, the appearance control
```

`nuxt.config.ts` reads the selection (`scripts/template-selection.mjs`) and points two aliases at it:
`@sketchfront/template` (the package's `template.ts`, or `app/templates/default.ts`) and `@sketchfront/nuxt` (the
starter's API for packages, `app/templates/api.ts`). The package's `styles.css` is added after the global styles, and
the validated palette is passed in as `__SKETCHFRONT_THEME__`. Nothing is generated.

Every section a package draws is followed by the starter's `Extras` (the fields its contract does not list), and a list
section is left out by the contract's `requiresAny`, exactly as with the starter's own components. Section markers read
`data-template="<id>:<key>"`, for example `yoga-studio:features_or_services`.

## Select a template

Add `sketchfront.template.json` in the starter root:

```json
{
  "template": "./templates/yoga-studio"
}
```

| Setting | Source order |
| --- | --- |
| Template | `SKETCHFRONT_TEMPLATE`, then `template` in the file, then `default` |
| Each palette colour | The matching `theme` key, then the snapshot's `settings.colorScheme`, then the starter fallback |
| Appearance | The visitor's Light or Dark choice (packages with the control), then `theme.baseBackground`, then the CMS default, then Light |

Use a project directory (`./templates/<name>`) or an installed package name. Omit `template`, or set it to `"default"`,
for the starter's own components. A missing file means `default`.

While `npm run dev` runs, creating, editing or deleting the file restarts the Nuxt dev server with the new
selection (`watch` in `nuxt.config.ts`); reload the page. Edits to the selected package's files update as usual.
For a one-off preview on another port, without touching the file:

```sh
SKETCHFRONT_TEMPLATE=./templates/yoga-studio npm run dev -- --port 3001
SKETCHFRONT_TEMPLATE=default npm run dev -- --port 3002
```

Open them side by side and compare `/`, `/services/`, `/about/`, `/blog/`, a blog category such as `/blog/events/`,
an entry, `/faq/` and `/contact/`.

## Override the CMS palette locally

Add an optional `theme` object to the same file. It works with every selection, the default included:

```json
{
  "template": "./templates/yoga-studio",
  "theme": {
    "primary": "#315C4C",
    "secondary": "#C58B68",
    "baseBackground": "dark"
  }
}
```

`primary`, `secondary`, `accent`, `neutralGray`, `success`, `warning` and `error` take a three- or six-digit hex colour.
`baseBackground` takes `light` or `dark`. Each omitted value comes from the CMS. An invalid value stops the build with
the reason, for example `sketchfront.template.json: theme.primary must name a supported color and use a hex value`.
CMS fields such as `industryType` describe the site; they never select a template.

A package with `appearanceControl: true` adds a header control: Site default, Light, Dark. The browser remembers the
choice (`localStorage`, key `sketchfront-appearance`); it is applied before the page paints, and Site default clears it.

## Build and check

```sh
npm run build              # nuxt generate → dist/
npm run check              # every address built, no broken links, no secrets
npm run check:content      # nothing the owner wrote is missing
npm run check:template     # every package in templates/: selected and used, routes and content checks, sparse
                           # content and fallback, palette override, invalid palette, missing contract, default
```

`check:template` builds each case into `.template-builds/<name>/` and leaves a default build in `dist/`; it passes the
selection with `SKETCHFRONT_TEMPLATE_CONFIG` and never changes `sketchfront.template.json`. To check a selection by
hand: `SKETCHFRONT_TEMPLATE=./templates/yoga-studio npm run build && npm run check && npm run check:content`. Use
another website with `SKETCHFRONT_SNAPSHOT=<folder>` for the build and `--snapshot <folder>` for the checks.

`npm run contract -- <LayoutName>` also names the selected package's component for that layout and its contract.

## Install, pack or copy

```sh
npm pack ./templates/yoga-studio                                   # sketchfront-nuxt-yoga-studio-1.0.0.tgz
npm install --save-exact ./sketchfront-nuxt-yoga-studio-1.0.0.tgz
npm run template:copy -- ./templates/yoga-studio ./templates/my-studio
```

Select an installed package by name: `"template": "@sketchfront/nuxt-yoga-studio"`. It ships its source; Nuxt
compiles it like the project's own (`build.transpile`). Only use template source you trust: it runs at build time.

`template:copy` copies a package (a directory or an installed name) to a new directory, using npm's file list. Select
the copy to edit its source; give it a new `name` in its `package.json` before you publish it.

## Make a package

```
templates/<name>/
  package.json             "sketchfront": { "framework": "nuxt", "templateApi": 1, "businessType", "label" }; "files"
  template.ts              export default { id, appearanceControl?, sections?, sectionContracts, collections? }
  section-contracts.json   a contract for every key in sections
  styles.css               the package's styles (loaded only when it is selected)
  sections/*.vue         section components
  collections/*.vue      collection list designs
  README.md
```

- **`template.ts`** satisfies `Template` (`app/templates/types.ts`):
  - `id`: written as `<html data-template="…">`. Scope the palette rules in `styles.css` to it.
  - `sections`: components by the key they replace: a layout name (`FeaturesStyle13`), a mapped variant
    (`features_or_services/rows`) or a section type (`features_or_services`). A type key covers every layout of that
    type, so the package works on any website.
  - `sectionContracts`: the same format as `app/components/sections/contracts.json`.
  - `collections`: list designs by family (`blog`, `services`; `""` for a collection without one). Only families whose
    entries open on their own page use them; inline FAQ and testimonial collections stay with the starter.
  - `appearanceControl`: adds the header's Light/Dark control.
  - `adaptiveNav`: shows the menu as one row only when it fits beside the brand, else the menu button. The starter
    measures it in the browser (`app/templates/adaptive-nav.ts`) and sets `<header data-nav-layout="wide" | "compact">`; style
    both in `styles.css` (see Yoga Studio's), with a fixed-width fallback for the moment before the script runs.
- **Import only from `@sketchfront/nuxt`** (`app/templates/api.ts`): the parts `Heading`, `Rich`, `Buttons`, `Facts`, `Photo`, `Card`, `Banner`, `PhotoFrame`, `Badge`, the variants
  `Steps` and `Quote`, the helpers `text`, `plain`, `image`, `has`, `shown`, `pageHref`, `safeHtml`, `entryAddress`
  and the types `Json`, `SiteView`, `Template`, `SectionContract`. Then the package works in every Nuxt starter with
  template API 1.
- **Components** follow the starter's rules (AGENTS.md): Vue single-file components with
  `defineProps<{ section: Json; site: SiteView }>()` (collections: `entries`, `site`, `kind`), the parts from the API
  (`Heading`, `Rich`, `Buttons`, `Facts`, `Photo`, `Card`, `Banner`, `PhotoFrame`, `Badge`, `Steps`, `Quote`), the
  owner's HTML only through `Rich`.
- **Contracts** list exactly what a component shows. A field left out is shown below it by `Extras`; never hide one
  with CSS. List sections need `requiresAny`.
- Follow the [template guide](TEMPLATE_GUIDE.md): no business text, the content's order, empty left out, light and
  dark, 360 px and desktop, every item count, reduced motion, decorative SVGs `aria-hidden`.
- Run `npm run typecheck` and `npm run check:template`, and look at it with `npm run dev` (no hydration warnings in
  the console).
