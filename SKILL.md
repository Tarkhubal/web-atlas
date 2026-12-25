---
name: web-atlas
description: "Website and app-screen design end to end: research and dissect awarded sites of the same trade first (mandatory), pick the structure and direction from a library of real material (site archetypes, 16 styles and 30 world sparks, hero and layout forms, motion principles and techniques with code, design laws and tips, color critique, foundations, image sourcing, Next.js component bases, case studies), then remove the AI tells (unslop) and finish details and motion (polish), with scripts that check source, contrast and motion frames. Use when building, redesigning, restyling, reviewing or polishing a site, landing page, shop, portfolio, dashboard, component or app screen, or when UI looks AI-generated, generic or unfinished. Triggers on: build a site, landing page, vitrine, redesign, hero ideas, layout, style direction, make it less generic, unslop, looks like AI, purple gradient, glassmorphism, bento, card grid, polish, feels off, hover and focus states, hit areas, layout shift, easing, duration, spring, stagger, drag, swipe, sheet, transitions, jank, scroll animation, view transition, hero effect, liquid glass, cyberpunk, HUD, palette critique, laws of UX, worst-case data, Next.js site."
---

# Web atlas

A catalog to choose from, not a style to apply. Generated sites look alike because every decision takes the median option; the atlas replaces each median choice with a deliberate one taken from a real reference. It holds the craft passes too: `craft/unslop.md` checks the direction and removes tells, `craft/polish.md` finishes. The target is the level of the sites that win awards in the same trade, not "clean": research them on every project (`research.md`). Striking and practical together: every pick must also keep the site fast, readable, navigable by keyboard and usable on a phone.

Target stack: Next.js App Router (16.x), React 19, strict TypeScript, plain CSS and CSS Modules (Tailwind equivalents only when asked). Next's own docs ship in every project at `node_modules/next/dist/docs/`: check a Next claim there before relying on it.

## Which part to read

- **Build or restyle a site or screen:** "Run it" below, whole.
- **Review a screen, or make AI-looking UI designed:** `craft/unslop.md` alone (its audit, direction, passes and final audit). Pull forms or styles from the atlas only when its direction needs one.
- **Polish a working screen, its states or its motion:** `craft/polish.md` alone. Motion that touches flows and feedback also takes `motion/principles.md`.
- **Review, audit or prune motion in a codebase:** `motion/review.md`; jank and dropped frames: `motion/performance.md`.
- **Review a screen or flow for usability:** `foundations/design-laws.md`, then the micro-rules of `foundations/design-tips.md`.
- **Critique a palette, or fix muddy or clashing color:** `foundations/color-critique.md`.
- **Stress-test a finished screen or hunt layout shift:** `craft/stress-test.md`.
- **Award-level brief:** after the unslop audit, `craft/craft-bar.md`.

## Run it

`<atlas>` in commands below is this skill's folder (the base directory shown when the skill loads).

1. **Read the journal.** `journal.md`, the five newest entries (they sit at the top, under the format line). If it does not exist yet, create it with a `# Atlas journal` heading and the format line `YYYY-MM-DD | project | archetype (variant) | style (+ borrowing) | hero form | signature motion | what worked / what failed`, then go on. The new project must differ from the last one in at least style and hero form, and must not reuse the same signature motion.
2. **Research, every time.** Follow `research.md` before any other choice, even when the atlas seems to have everything: find awarded sites of the trade with `scripts/awwwards.mjs`, shoot and dissect at least four, write what they share into `cases/`, and set that as the bar. Skipping this step is the main reason a page comes out generic. A demo or a "small" page is no exception.
3. **Archetype.** Pick the file in `archetypes/` that matches what visitors come to do; if none fits, write a new one from the research. Read it whole: the 10-second test, page list and section grammar are the structure. Two archetypes may combine (a studio with a shop): take the page list from the main one, one page grammar from the other.
4. **Real content.** Gather it before any styling: the real texts, names, numbers, dates, prices and opening hours, photos found and credited with `foundations/images.md`, and any data the page can compute or fetch per request. Write every branch now (empty, no answer today, error, after the event). The moment usually comes from here; a styled page around placeholder content is the template.
    - **Then the site plan**, with `foundations/site-plan.md`: list each audience's tasks, score them (frequency, cost of failure, reach), sort them into P0 / P1 / P2, and write the visibility map (what fills each first screen) and the sitemap in `docs/site-plan.md`. P0 tasks own the first screens and the main navigation; season tasks (P1) appear dated while open; the archive (P2) lives in the footer. Build in that order. A one-page site still ranks its sections this way.
5. **Direction.** Write the five-line direction from `craft/unslop.md` (product, character, world, moment, signature) and its concept sentence. The world comes from the product and the research, then:
    - pick one file in `styles/` whose world is closest, or a spark in `styles/world-sparks.md` when the product has its own trade or object;
    - optionally borrow one element from a second style (a type choice, a detail), never its whole palette;
    - a futuristic or cyberpunk product site starts from `styles/flat-slab-scifi.md`; fiction with neon, glitch and HUD uses `styles/cyberpunk-hud.md`; calm sci-fi stays in `styles/sci-fi-clean.md`; a sober terminal look uses `styles/terminal-mono.md`.
6. **Forms.** For each key page, choose from `layouts/`: one hero form (`heroes.md`), one navigation model (`navigation.md`), a form per section (`section-grammar.md`, `forms-catalog.md`), the grid (`grid-systems-in-css.md`), at most one scroll structure (`scroll-structures.md`) and the ending (`footers-and-endings.md`). Write each choice with its reason in one line. "It looks nice" is not a reason; "the product is a list of 40 projects, so the list is the hero" is.
7. **Foundations.** Set tokens from `foundations/`: type scale and fonts (`typography.md`, but the display/body ratio comes from the research: awarded sites often run 8x to 16x), palette from the world (`color-systems.md`), space and grid (`grid-and-space.md`), and wire them as in `tokens-in-nextjs.md`. Use the style file's starter token block as the first draft; `craft/unslop-tokens.md` has radius, shadow and depth starting values.
8. **Motion.** One signature motion that explains something, chosen from `motion/`, plus functional transitions. Choose the tool with `motion/library-choice.md` (CSS first). Durations and curves come from `craft/polish.md`; choreography and stagger from `motion/library-choice.md`; staging, physics and the laws of UX from `motion/principles.md`; drag, swipe and sheets from `motion/gestures.md`. A photographed-subject hero may take the effect ladder of `motion/hero-effects.md` or `motion/liquid-glass.md` as its signature (opt-in, against the unslop default).
9. **Components.** Copy bases from `components/` into the project (`src/components/<Name>/`), rename classes to the project's vocabulary and swap tokens. Each README states its props, support and fallbacks.
10. **Build, then check and audit.**
    - `node <atlas>/scripts/check.mjs <project>/src`: banned characters, `any`, `transition: all` (errors), likely eyebrow labels, base `opacity: 0`, heavy weights, `100vh` (to look at).
    - Shoot desktop (16:9, 1920x1080) and phone with `DESKTOP=1 node <atlas>/scripts/shot.mjs <url> <prefix>` and `node <atlas>/scripts/shot.mjs <url> <prefix>`, then read the PNGs; `DESKTOP=2560` (2560x1440) checks that the frame fills a 1440p screen with no empty bands, `DESKTOP=1440` (1440x900) the smaller laptop. Desktop shots keep a mouse pointer, so hover rules apply.
    - `node <atlas>/scripts/overflow.mjs <url> --clipped` at phone width: anything listed outside a scroll rail is a bug (usual cause: a `1fr` column without `minmax(0, ...)`, widened by a `nowrap` button).
    - `DESKTOP=1 node <atlas>/scripts/contrast.mjs <url>`, once per theme (`--eval "<js that switches it>"`). It lists text over images apart: check those by eye.
    - Every motion you add (page change, morph, menu, accordion, filter): `DESKTOP=1 node <atlas>/scripts/frames.mjs <url> <prefix> --click "<selector>" --sheet`, then read `<prefix>-sheet.jpg` as `craft/polish.md` "Verify frame by frame" asks. Signed-in page: `--cookies <curl jar>`; dev server: `--warm <target path>` first; `--errors` prints hydration and console errors; `--hover`, `--eval`, `--clip`, `--scale`, `--count`, `--every`, `--rate` in the script header.
    - Load and smoothness, on the production build: `GPU=1 DESKTOP=1 node <atlas>/scripts/perf.mjs <url> --at "#a,#b"`, then the phone with `--cpu 4 --net`. Any WebGL also runs with `GPU=intel`: a gaming card hides everything. `GPU=1` works with every script that opens a page.
    - Colors as painted: `node <atlas>/scripts/dom-colors.js <url> > dom.json && node <atlas>/scripts/color-check.mjs --dom dom.json` (opacity, controls and area shares that `contrast.mjs` misses), read with `foundations/color-critique.md`.
    - Worst-case data and a slow cold load for layout shift, with `craft/stress-test.md`.
    - Run the final audit of `craft/unslop.md` and the details, states and motion of `craft/polish.md`.
    - Quality gate (`research.md` step 4): your shot beside the best reference at the same size, the three biggest gaps named and fixed.
11. **Record and grow.** Add the journal line and run "Growing the atlas" below.

Write the picks as a short plan before code, so they can be overruled:

```
Research: cases/bakeries-awwwards.md (Bernice, Sonoma, Agrumea, Pinchman's): product photo as hero, display 8-16x body
Site plan: docs/site-plan.md (P0: today's menu, hours; P1: Christmas log orders in December; P2: history page)
Archetype: local-business (variant: menu-as-hero)
Content: today's menu from the kitchen sheet, 4 credited photos of the room, hours per day
Style: print-craft (letterpress) + borrowing: tabular numerals from swiss-international
Hero: 3 index-as-hero (the day's menu is the first screen)
Nav: 2-link header + sticky booking bar on mobile
Sections: hours as a sentence; map-first location; one review quoted with source
Motion: menu items cross off as they sell out (view transition), nothing on scroll
Components: stamp-seal (open/closed), scroll-progress no
```

## Rules that hold everywhere

- Design for 16:9 first, always (the user's rule, 2026-11-30: "on est en 2026, on utilise le 16:9"; enforced 2026-12-03 after a 2560x1440 screen showed two empty bands: "force dans ton web atlas à utiliser le 16:9"). Not optional: `check.mjs` fails a site that breaks it.
    - The reference desktop is 1920x1080, then 2560x1440 and 1440x900. Shoot all three before calling a page done.
    - The page frame (`--page-max`) is 100 to 110rem (1600 to 1760px at 16px), set in rem, never px, never the 1200-1280px of 4:3-era templates.
    - Past 1920px the page scales as one picture: `html { font-size: max(100%, 100vw / 120) }` (16px at 1920, 21.3px at 2560, never under the reader's own size). Every cap that should grow with it (frame, type clamps, perspective radii, max sizes) is in rem, so a 1440p screen shows the 1920 composition, not the same page with wider margins.
    - The home's first screen is composed for exactly one 16:9 screen (`min-block-size: 100svh` minus the header): main lines, action and signature all inside it at 1920x1080.

  Spend the width on columns, not on longer lines: reading text stays at 60-75ch, and the extra room holds a navigation column, a side panel, margin notes or a wider image. Tools and workspaces (editors, back offices) use three columns at 1920: navigation left, content centre, tools right. 16:9 first is the review bar, not the CSS order: base styles and source order stay the narrow layout, widened with `min-width` queries. Side panels carry optional material only: required content and the main action stay centre or left, since low-literacy readers miss the right rail or take it for ads (`foundations/web-writing.md`).

- Motion everywhere, built cheaply (the user's standing rule, 2026-11-29: "un maximum d'animations et de transitions"). Every state change people cause gets a transition: page changes, tab and segment switches, opening and closing anything, errors appearing, rows added or removed, choices confirmed. A change that snaps is a defect to fix, not a default. Keep it cheap: CSS transitions and keyframes first, React `<ViewTransition>` with Next `transitionTypes` for navigation (that is what Next.js is used for), WAAPI `element.animate()` for one-off feedback, a library only when `motion/library-choice.md` says CSS cannot. Composite-only properties (`transform`, `translate`, `opacity`, `clip-path`), state in a persistent layout so a CSS transition can carry it across routes, and everything inside `prefers-reduced-motion: no-preference`. The polish tree ("Should it animate?") still sets the speed: high-frequency keyboard actions stay instant, they are not exempt from motion, only from waiting. The rule covers caused changes: looping ambient motion beside text pulls the eye off it, and anything moving over 5 s gets a pause (WCAG 2.2.2).

- No decorative kicker or eyebrow labels above titles, no numbered section tags, no bracketed HUD captions. Titles stand alone. Uppercase only where the borrowed object is uppercase (a stamped label, a form field, a wordmark).
- Use images, do not hesitate: a page with real photos, plates or archive pictures beats one without. Search free sources online without asking, with `foundations/images.md`: only licenses that allow use (public domain, CC0, CC BY, CC BY-SA, Unsplash, Pexels), never restricted or unknown ones. Credit each (author, license, source URL) in a credits file in the code and on the photo credits page; propose one if the site has none.
- Never AI-generated images: leave the slot empty and report it.
- Content is visible without JS and without animation support: hide nothing behind a base `opacity: 0`; effects live inside `@supports` and `@media (prefers-reduced-motion: no-preference)`.
- Contrast 4.5:1 for text, 3:1 for large text and icons, measured on the real background. Focus visible. Keyboard path through every flow.
- Fonts only with open or free-commercial licenses, loaded with `next/font`. Read the license of each Fontshare and Velvetyne face before shipping.
- One display face, at most one partner. One accent in the chrome.
- References are real: never cite a site you did not open.

## Index

Craft (`craft/`):
- `unslop.md` audit, direction, subtraction, nine passes, the moment, final audit; with `unslop-signs.md` (the tells), `unslop-tokens.md` (starting values), `unslop-visuals.md` (scenes, objects and fields, never generated), `unslop-effects.md` (code treatments). Adapted from unslop by Damir Sokolovsky and charles-unslop by Charles Liu, CC BY 4.0: keep the credit in copies.
- `polish.md` score anchors, the climb, details table, motion decision trees, frame-by-frame verify.
- `stress-test.md` worst-case data (long, empty, huge, non-Latin, extreme numbers), truncation choices, layout-shift hunt.
- `craft-bar.md` the award-level bar: three rendered directions, measuring checks, one fresh-critic round, zero-mistakes pass.

Archetypes (`archetypes/`): structure, page list, section grammar, variants with real sites, slop traps, Next.js notes.
- `studio-portfolio.md` creative studio or agency; `personal-portfolio.md` designer, developer, photographer, writer
- `saas-product.md` software landing, pricing, changelog; `editorial-magazine.md` publication, long-form
- `local-business.md` restaurant, hotel, craftsman, practice; `event-conference.md` festival, conference, launch
- `institution-nonprofit.md` museum, school, association, public service
- `artisan-shop.md` small producer e-commerce, checkout without accounts; `discord-bot.md` bot or community tool site
- `dashboard-ops.md` monitoring and admin overview; `crm.md` records, pipelines; `bank-fintech.md` accounts, transfers
- `docs-devtool.md` docs, API reference, CLI site; `back-office.md` small shop admin; `settings-account.md` settings, billing, team
- `mail-client.md` webmail and inbox tools: three full-height panes, selection, undo, trust surfaces

Styles (`styles/`): world, type, OKLCH palette with contrast, layout, components, motion, references, slop traps, token block.
- `editorial-serif.md`, `swiss-international.md`, `neo-brutalist.md`, `sci-fi-clean.md`, `flat-slab-scifi.md`, `cyberpunk-hud.md`, `pastel-soft.md`, `luxury-quiet.md`, `artistic-experimental.md`
- `retro-os.md`, `terminal-mono.md`, `technical-blueprint.md`, `print-craft.md` (also plates, ink, grain and registration on screen), `playful-toy.md`, `dark-cinematic.md`, `institutional-trust.md`, `kinetic-type.md`
- `world-sparks.md` 30 compact directions from trades and objects (dispatch desk, herbarium, tide table, seed catalogue, space age plate, red sun poster, sports micrographics...)

Layouts (`layouts/`):
- `heroes.md` 17 hero forms with CSS; `navigation.md` headers, menus, mobile without hamburger by default
- `section-grammar.md` features, proof, pricing, process, FAQ without card grids; `forms-catalog.md` 40 page forms + 15 signature moves
- `grid-systems-in-css.md` named-line breakout, subgrid, container queries; `scroll-structures.md` sticky story, pinned chapters, horizontal
- `footers-and-endings.md` last CTA, colophon, sitemap footers

Motion (`motion/`):
- `scroll-driven.md` scroll() and view() timelines, ranges, fallbacks; `view-transitions.md` React `<ViewTransition>` in Next 16, cross-document, theme torch reveal
- `text-and-type.md` split reveals, variable axes, counting numbers, marquee; `reveals-and-masks.md` clip-path, mask-image, `@property`
- `pointer-and-cursor.md` spotlight, magnetic, tilt, cursors, popover, tooltip, modal and toast motion; `library-choice.md` CSS vs WAAPI vs Motion vs GSAP vs Lenis, curve tokens, springs, choreography and stagger
- `principles.md` six-question pass, animation principles for UI, laws of UX, Apple-style fluid and interruptible motion; `gestures.md` drag, swipe, momentum, rubber band, sheets
- `performance.md` frame budget, composite-only properties, diagnosis; `review.md` motion review, codebase audit, finding and removing animation, glossary
- `hero-effects.md` stacking hero effects (grain gradient, prism, depth parallax, background text, brush, bend, god rays); `liquid-glass.md` draggable glass tile in four looks
- `webgl-scene-host.md` one persistent three.js canvas: poster-first, three tiers, loop on demand, cost guards, luminance clamp for text over the scene, posters rendered from the live scene; `camera-flight.md` scroll-docked camera flight between stations, lens shift, real sun and Moon

Foundations (`foundations/`):
- `design-concepts.md` HIG, Material 3, Rams, Swiss school, Gestalt as web decisions; `typography.md` scales, Utopia clamp, 60+ open fonts
- `design-laws.md` 20 laws of UX as a build and review procedure; `design-tips.md` 20 numbered micro-rules (alignment, line height, tinted grays, text on color, shadows, padding)
- `color-systems.md` OKLCH ramps, world palettes, dark mode, WCAG and APCA; `color-critique.md` palette critique: measure, ordered checks, OKLCH fixes; `grid-and-space.md` space scales, grids, density by archetype
- `tokens-in-nextjs.md` token layer, `@layer`, theming, flash-free theme switch, font variables
- `images.md` free sources, keyless Openverse and Commons APIs, license checks, self-hosting with `next/image`, typed credits file
- `site-plan.md` audience task inventory, frequency x cost x reach scoring, P0/P1/P2 tiers, visibility map, sitemap, build order
- `design-process.md` written brief, idea methods (lateral, opposition, substitution...), wit devices, art direction, prototyping at real distance, portfolios
- `identity-and-meaning.md` identity as a system, sub-brand devices, logo lockups, semiotics, rhetoric, vernacular, movements, tone by section
- `page-grammar.md` grid anatomy and breaks, text/image ratio, eye path, information design, wayfinding and dwell time, print effects on screen, French typesetting
- `semantic-html.md` unknowns, progressive enhancement, outline and landmarks, text semantics, links, tables, accessible baseline, Core Web Vitals
- `forms-and-media.md` fewer fields, label layout, control choice, keyboards and autocomplete, error pattern, error prevention and copy, video, captions, embeds
- `layout-mechanics.md` units (svh, dvh, cqi), margin collapse, stacking contexts, flex and grid traps, responsive strategy and patterns
- `image-production.md` format order, quality, transparency, srcset and sizes, art direction, Next 16 image config, SVG, favicons
- `css-craft.md` font stacks and synthesis, OpenType numerals, line and case pitfalls, links, opacity against alpha, backgrounds, gradients
- `web-writing.md` how people read pages, scanning, headings and link labels, plain language for low-literacy readers, paragraph length, page naming
- `ui-controls.md` per-control limits (tabs, selects, radios, menus, accordions, tooltips, tables, alerts, breadcrumbs, pagination, dialogs), site search and results
- `accessibility.md` WCAG 2.2 AA criteria the atlas patterns break, focus after actions, live regions, keyboard and screen-reader test script
- `aria-widgets.md` HTML-first choice, keys and ARIA per widget: tabs, disclosure nav, menus, tree, slider, combobox, carousel, sortable list, dialog
- `web-performance.md` resilient build in three steps on Next 16, measurement protocol, Core Web Vitals and Lighthouse weights, study numbers

Components (`components/`, strict TS, server components unless stated, reduced-motion safe, typechecked against Next 16.4 and React 19.3):
- `marquee/`, `scroll-progress/`, `reveal/`, `split-text/`, `view-transition-link/`, `sticky-chapters/`, `stamp-seal/` (seal, stamp trail, label sheet), `select/` (styled select-only combobox, native fallback before hydration), `depth-photo/` (pointer depth-map parallax over a plain image), `liquid-glass/` (WebGL 2 engine for `motion/liquid-glass.md`)

Scripts (`scripts/`, Node 22+, Playwright's `chromium_headless_shell` in `~/.cache/ms-playwright`): `awwwards.mjs` awarded sites for a word, with their real address; `shot.mjs` desktop and phone screenshots; `dissect.mjs` fonts, type scale, palette, media and motion stack of a live site; `check.mjs` static source checks; `contrast.mjs` rendered text contrast; `frames.mjs` slowed frame capture on any page, signed in or not, with a labelled contact sheet; `perf.mjs` load, frame times per section and GPU time per canvas of a built page (`GPU=1`, or `GPU=intel` for the weak chip); `overflow.mjs` elements sticking out of the screen sideways (with `--clipped`, text cut by a hidden overflow); `dom-colors.js` text pairs, control edges, area shares and painted colors of a live page; `color-check.mjs` OKLCH, APCA, WCAG and color-blind numbers for colors or a `dom-colors.js` output; `cdp.mjs` the shared page opener.

`research.md` the mandatory research method and the end-of-build quality gate.

Cases (`cases/`): the research notes of each install, written by step 2 and kept local (gitignored). `bakeries-awwwards.md` ships as the format: four awarded food sites and what they share, ending with a harvest list of reusable ideas with corrected code and a verdict of what was slop. Other files named in the atlas (`mail-clients.md`, `ihorizon.md`, ...) may be missing from your copy: study the sites again.

`references.md` lists every source by area. `journal.md` records what each project picked.

## Growing the atlas

The atlas is never finished. Research (step 2) runs on every project; when it also shows that no archetype, style or form here fits (or only one does, and the journal shows it was just used), do not settle for the closest file: search wider (cssdesignawards, siteinspire, studio sites, codepen for techniques), and write the new archetype, style or form file before designing from it. When the references beat an atlas default (a scale, a hero size, a rule that kept pages timid), correct that file.

After every frontend task, and whenever a site is studied:

- **Record** the journal line: date, project, references studied, archetype and variant, style and borrowing, hero form, signature motion, what worked, what failed, the gap left against the best reference.
- **Add** what the project invented that is not here: a new form goes into the matching `layouts/` file (or `forms-catalog.md`), a new technique with its code into `motion/`, a reusable piece into `components/<name>/` (README + `Component.tsx` + `component.module.css`, strict TS, typechecked), a check that caught a real defect into `scripts/check.mjs`.
- **Promote** a world spark used in a real project to its own `styles/<name>.md` with the full section list.
- **Study** a site worth learning from as `cases/<site>.md`: structure, tokens, motion inventory with code, verdict per element, harvest list.
- **Correct** what failed: if a recipe broke in a browser or a reference went dead, fix or delete it in the file; do not leave a note beside it. The same holds for `craft/`: a pass that misled gets rewritten.
- **Format** of every entry: what it is, the mechanism, when to use, when not, the slop trap, a real reference you opened. English, ASCII punctuation, 4-space code. Files stay 80 to 250 lines: split by theme when one grows past that, and update this index.
- **Sources** go into `references.md` under their area.

Known gaps to fill when a project needs them: large-catalog e-commerce, mobile app landing, marketplace, onboarding flows, booking flows, data-table and command-palette component bases, a cyberpunk case study, and browser checks of the component bases in Safari and Firefox.
