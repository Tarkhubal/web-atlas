# Semantic HTML, links, tables and the accessible baseline

The markup layer under every design: which element, why it matters to assistive tech and search, and the checks a page must pass before styling counts. Source: Jennifer Robbins, *Learning Web Design*, 5th edition (O'Reilly 2018), chapters 1 to 8 (printed pages in brackets), updated to 2026 practice where the book is dated; updates are marked "now". Forms are in `forms-and-media.md`, images in `image-production.md`.

## 1. What you never know

You never know the browser, device, window size, installed fonts, whether JavaScript runs, the network speed, or whether a screen reader, voice control, a switch or a TV remote is driving the page [43, 55]. Every rule below answers one of these.

- **Never infer network or hurry from screen size.** A phone sits on home wifi, a large tablet on a slow link, and a phone user is not necessarily in a rush. [56-57]
- **One web, one URL.** No m-dot site: a separate mobile site doubles the work and costs search ranking now that indexing is mobile-first. No server-side device detection and no reordering content by device class: reorder by the measured tasks of the site plan. Base CSS and source order are the narrow baseline (`min-width` queries); design review and the visual bar start at 1920x1080. [60-61]
- **Progressive enhancement** [58-59]: semantic HTML in a logical source order first; baseline CSS, then `@supports` for the new; links and forms that work before hydration (real `<a href>` and form actions), client JS as the upgrade. Decoration and animation are the top layer, never needed to get the message.
- **Build in three steps** (core function in the visitor's verb, simplest markup, enhance in layers), detect features never browsers, check the native feature before a script, and run the blocked-script check: `web-performance.md` sections 1 and 2. [Keith]
- **Test on three engines and real devices**: Chromium, Firefox, WebKit (Safari), and the small screens you do not develop on. [34, 44]

## 2. Order of work

Content first, then structure, then semantics, then images, then presentation [70, 73]. A solo builder makes three explicit passes before visual styling: information architecture (can people find it), copy and microcopy down to button labels and errors (never lorem ipsum in a UI), user paths [25-26]. Useful deliverables: annotated wireframes, a site diagram, a storyboard of one persona's task, user-flow charts for registration or payment, and a style tile (palette, type, image style, UI treatments without a layout: now design tokens plus a component sheet). [26-29]

## 3. Document and outline

- `<title>` is the tab label, the bookmark, the screen reader's first announcement and a strong search signal: the identifying words in the first 20 or so characters, never "Welcome". `lang` on `<html>`, and on foreign phrases. [79]
- **One h1, levels without gaps.** Choose the level by structure, never by size; resize with CSS. The HTML5 sectioning outline was never implemented: headings form the outline, so check that nested layouts and components do not skip a level or add a second h1. [72-73, 79, 87]
- **Landmarks**: one `<main>` holding only what is unique to the page, never inside article, aside, header, footer or nav. A header or footer that is a direct child of body is the page's banner or contentinfo; inside an article it belongs to the article. `<nav>` for major navigation only, links in `ul > li > a`, each nav labelled (`aria-label`) when there are several. Do not add `role="main"` and friends to native elements. Keep a skip link for keyboard users. Put all content inside some landmark; two landmarks of one role (two `nav`, two `aside`) get distinct names. `section` or `role="region"` is a landmark only with a name (`aria-labelledby` to its heading): name the few regions a user would jump to (contact form, results), leave the rest unnamed. [83-87, 104; Gay 101-102]
- `<section>` is a themed group with its own heading; `<article>` makes sense on its own elsewhere; `<aside>` is tangential (pull quote, related links), not a layout sidebar; `div` is for styling hooks only. `<address>` is the author's contact, not any postal address. [85-87]

## 4. Text semantics that change meaning

- Lists are `ul` or `ol` (with `start`, `reversed`, `value`), never `<br>` lines; nested lists go inside an `li`. Removing bullets with `list-style: none` can make Safari stop announcing the list: add `role="list"` when the count matters. [75-77, 96]
- `dl` for any name and value pairs: specs, metadata, Q and A, a review step's label and value. [77-78]
- `blockquote` (with `cite` URL) for long quotes, `q` for short inline ones (the browser adds the marks), `cite` for the title of a work, not a person. `figure` and `figcaption` for a self-contained image, chart, table or code that still makes sense if moved. `hr` is a change of topic; a decorative rule is a CSS border. [74, 79-81, 92-93]
- `em` is stress, `strong` importance; `b`, `i`, `s`, `small` keep narrow meanings (keyword, other voice, no longer accurate, legal side note). `mark` only for relevance in context (search hits). `abbr` with `title` is an extra only (touch users cannot hover): define the term in the sentence at first use. [88-94]
- `<time datetime="2026-11-30T18:00+01:00">` for machine-readable dates (two-digit zone offset). `<data value>` ties a machine value to visible text. `wbr` gives a break point inside a long URL or compound word. [94-97]
- No-break space between a first and last name, and inside grouped digits; French punctuation spaces are in `page-grammar.md`. [107]
- Structured data: JSON-LD with schema.org, one `application/ld+json` script per page; validate it, since a missing comma breaks it silently. [103]

## 5. Links

- Root-relative URLs (`/programme/sante`) in Next.js routes; never backslashes or `file://`. [114-122]
- Fragment targets need a stable unique `id`; with a sticky header, add `scroll-margin-top` to the targets. A long page gets a back-to-top link. [124-126]
- New windows confuse; open one only for a real reason (a document beside a form), and say so in the link (visible or screen-reader text). `target="_blank"` is `noopener` by default now. [126-127]
- `tel:` with the full international number in the href and the readable number as link text; `mailto:` exposes the address to spam bots, so prefer a form. [127-128]
- A linked image's alt names the destination, not the picture. [136-137]
- One link color system across the whole site. Links differ from non-links by color and underline, and that style is never reused on something inert; a distinct visited color on long link lists (docs, archives, results); a small icon for external destinations. [113; Balsamiq 47-48]
- **Link text makes sense alone**: never repeated "en savoir plus" or "lire la suite" on cards; add file type and size ("Rapport annuel, PDF, 2,4 Mo"). A short visible label gets a visually hidden suffix, so the accessible name still contains the visible words (2.5.3, 2.4.4). Repeat the same link rarely; never rely on hover for a link state. [ustwo 62; HLO 42-43; Handbook 18, 28]
- **Accessible names say the action**, not the role and not a description: "Passer à l'étape suivante", no "bouton" or "lien" in an `aria-label`; short, since the user hears them all. Buttons for actions, links for navigation; `tabindex="0"` on a clickable image is the dead 2017 fix, use a `button`. [ustwo 48, 51-52; Shrestha 57]
- The `title` attribute reaches neither keyboard nor touch: a short tip is an element linked by `aria-describedby`, shown on hover and focus (Popover API where supported), never carrying meaning alone. [Balsamiq 83]

## 6. Tables

- Tables for tabular data only; `th` for every header (screen readers announce it with each cell), `scope="col"` or `"row"` on each `th`. Design the table simple enough that `scope` suffices; spans make it harder to follow. [163-171]
- `caption` first, as the table's title; a longer description in a wrapping `figure`. `thead`, `tbody`, `tfoot` give print header repetition and styling hooks; `colgroup` and `col` mark column groups. [170-173]
- CSS: `border-collapse: collapse`, `table-layout: fixed` (faster, sized from declared widths), `font-variant-numeric: tabular-nums` for figures. Small screens: scroll with the first column pinned, or stack each row with its headers repeated; hiding columns risks content nobody can reach. [507, 551-553]
- Long data tables: one scroll with a sticky header (`thead th { position: sticky; top: 0 }`) and a filter, since a vanished header row exceeds working memory; real paged URLs only for listings. [HHS 16:6 p.183]

## 7. The accessible baseline

Four groups drive the design: vision (screen readers, magnifiers, zoom), motor (keyboard only, voice, switch), hearing (captions, transcripts), cognitive (clear, simple design, which helps everyone) [62]. Now: WCAG 2.2 AA is the bar, and the European Accessibility Act applies to many commercial sites since June 2025. Native elements first, ARIA only where no native element exists [63]: a div rebuilt as a checkbox, button or accordion header needs `tabindex`, role, name, Enter and Space, state updates and focus styling to reach what `<button>` gives, so count that cost in review. [Gay 71, 139-141]

The WCAG 2.2 AA criteria these patterns break, focus after an action, live regions and the test method are in `accessibility.md`; the keyboard and ARIA contract per widget is in `aria-widgets.md`.

Minimum audit (from the book's Section 508 list, updated):

- Text alternatives for non-text content, by image class (alt depends on the placement; never "image of"):
    1. Decorative, or illustration beside text that already says it: `alt=""`. Alt never says more than the picture shows.
    2. Image carrying a concept (event, person): a short alt, a caption if it needs more. Test: "if I could not use the image here, what would I write instead?" Nothing means `alt=""`.
    3. Functional (icon button, status icon, linked thumbnail): the alt names the function or destination ("Next"), never "button" or "icon". An image link wrapping visible text gets `alt=""` and stays one click target; a bare image link needs a non-empty alt.
    4. Chart, diagram, screenshot: a short alt naming it, plus the full equivalent (a `<table>`, a sentence stating the finding, or `<details>`).
    5. Keep alt under about 125 characters, and decide per placement: a thumbnail beside its title is `alt=""`, the same photo large may need a caption. [Userfocus 86-97]
- Captions and transcripts for media.
- Information never carried by color alone.
- Content readable without the stylesheet, in a logical source order.
- Header cells identified in data tables.
- Script-generated content exposed to assistive tech (live regions for status messages: `accessibility.md`).
- Forms usable with assistive tech, instructions included.
- A skip link and a visible focus ring everywhere; never remove an outline without a replacement.
- Timed actions can be extended: warn before a session expires, with a way to extend it (2.2.1). [HHS 2:7 p.39]
- Nothing flashes more than three times a second.
- Never block zoom (`maximum-scale=1`, `user-scalable=no`). [487-488]

## 8. Performance and hygiene

- Two levers: fewer critical-path bytes and fewer render-blocking resources. Under HTTP/2 and 3 the request count matters little; what blocks first paint does. Third-party widgets (social buttons, ads, embeds) each add scripts, connections and main-thread time. [64-65]
- Now: Core Web Vitals at the 75th percentile, LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less, plus a critical-path budget instead of a page-weight number. Late fonts, images and CSS cause reflow: reserve image space, load fonts with `next/font`. Measurement and budgets: `web-performance.md`. [50-51, 64-66]
- One canonical URL form (Next.js `trailingSlash`), a real 404 page, 301 for moved pages, 410 for removed ones. HTTPS everywhere. [46, 52]
- Validate with validator.w3.org/nu; one stray character (an unclosed tag, a missing bracket) breaks a whole region. Parsing (4.1.1) left WCAG 2.2 as always satisfied, but validating still catches real bugs. File names lowercase with hyphens. [74, 87-89; Handbook 52]
- Scripts: `defer` or modules, `next/script` with a strategy; ship less JavaScript. No `alert()`, `confirm()` or `prompt()`: inline messages, `<dialog>` or the Popover API. `textContent`, never `innerHTML`, for untrusted text; toggle a class or a custom property instead of writing inline styles. [597-599, 625-627]
