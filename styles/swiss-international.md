# Swiss / International Typographic Style

Hierarchy built from a visible grid, flush-left ragged-right text, one neo-grotesque, objective photographs and one signal color. The page is information set exactly, not decorated.

## World it borrows from

The Swiss school of the 1950s-60s: grids taught at Basel and Zurich, Akzidenz-Grotesk, Univers and Neue Haas Grotesk (renamed Helvetica), Josef Muller-Brockmann's posters and his book Grid Systems in Graphic Design, the journal New Graphic Design (1959). Principles (from the style's reference article): a grid under every layout, asymmetry, sans-serif, flush-left ragged-right, photography instead of illustration, the designer as neutral conveyor of content. Ernst Keller's rule: the solution emerges from the content. Today's heirs checked live:
- Experimental Jetset: 14px Courier chrome with Helvetica-style words at huge size, a 2x2 quadrant home page, a live clock, `#00f` as the only color.
- Grilli Type: 72px headline at line-height 0.94, hairline rules, grey secondary nav, specimen panels in flat color.
- Pentagram: Plain / Neue Haas, `#e61428`, `#1a1a1a`, `#767676`, and a grid-overlay token in the stylesheet.
- teenage engineering: black field, light-weight lowercase, a pictogram row for navigation; the instrument-manual cousin of Swiss.

## Character

Exact, objective, ruled, asymmetric, unembellished, dry. Not: airy, soft, friendly.

## Type

| Role | Face | Setting |
| --- | --- | --- |
| Primary (one family) | Hanken Grotesk, Schibsted Grotesk, Archivo (wdth axis), Instrument Sans (wdth axis), Familjen Grotesk (Google); Switzer, General Sans, Supreme (Fontshare) | 400 for text, 500 for emphasis, one display weight 400-500 |
| Mono for data | JetBrains Mono, IBM Plex Mono, Geist Mono | 13px/1.5, `tabular-nums` |

- Avoid Inter as the Helvetica stand-in: it is the template default and reads as SaaS. Choose a grotesque with a visible personality (Schibsted, Familjen) or a width axis (Archivo, Instrument Sans) so a condensed or extended cut can carry one headline.
- Scale is short and locked to the 8px unit: 14 / 16 / 24 / 40 / display. Display `clamp(3.5rem, 2rem + 8vw, 9rem)`, weight 400-500, line-height 0.92-0.96, tracking -0.03em. The contrast display:body is 6:1 or more; that gap is the hierarchy.
- Body 16-18px/1.5, measure 55-65ch, `text-align: left`, `hyphens: manual` in headlines, `text-wrap: balance` on them, `pretty` on text. Never justified, never centered.
- Hierarchy by size and position, not by bold or color. Weight 600+ is for one word, rarely.
- Sentence case. Uppercase only for real acronyms.

## Color

White and black with one signal. Checked contrast:

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| paper | oklch(100% 0 0) | #ffffff | base |
| ink | oklch(14.5% 0 0) | #0a0a0a | 19.80 on paper |
| ink-2 | oklch(52.8% 0 0) | #6b6b6b | 5.33 on paper, 4.63 on panel |
| panel | oklch(95.2% 0 0) | #efefef | rows, specimens |
| signal red | oklch(58.7% 0.231 26) | #e61428 | 4.67 on paper (text ok), 4.06 on panel (large text and fills only) |
| signal blue (alt) | oklch(45.2% 0.313 264) | #0000ff | 8.59 on paper |

One signal per site, used for at most one thing per screen (the active item, the single action). A flat second color is acceptable as a full-width panel behind photography or specimens (Grilli's mint panel), never as text. Dark variant: ink as background, paper as text, same signal brightened to oklch(68% 0.19 26) (#f75d57, about 6.3:1 on ink).

## Layout and grid

- 12 columns, 24px gutters, 24-40px margins; base unit 8px; every block height and gap a multiple of 8. Text columns span 4 or 5 of 12; the unused columns are the design.
- Asymmetry rule: the headline sits in cols 1-8, the explanation in cols 9-12 or 7-10 starting on the headline's cap-height line. Top-align by the first line's cap height, not the box.
- Logo and navigation top-left in one text row (Grilli: "Grilli Type  Fonts  Custom"); utilities right. Or a sticky left rail of 3 cols with the index and a scrolling right area of 9.
- Lists, indexes and archives are ruled rows on a subgrid, not cards: title cols 1-6, category 7-9, year 10-12, `border-top: 1px solid var(--ink)`.
- Large areas of empty paper are allowed, but anchored to the left grid line; never a centered void.
- Dev aid: render a 12-column overlay (`aria-hidden`, `pointer-events: none`) under `?grid` so reviewers see what is aligned.

## Components

- Links: ink, underlined (`text-underline-offset: 0.2em`); external or action links add a trailing arrow glyph. Hover: invert colors (ink background, paper text), no transition.
- Buttons: a rectangle, 1px ink border, 0 radius, 16px text, 48px high; the primary is filled ink. A second color only for one primary per page.
- Fields: bottom border 1px, label above at 14px ink-2, error text in signal red plus an icon-free sentence ("Enter a valid email").
- Cards: replaced by ruled rows and image modules locked to grid cells (4:5 or 3:2, 0 radius).
- Nav: text list; the current page is marked by underline plus `aria-current="page"`. Footer: the address, contact and legal in four grid columns at 14px, same alignment as the page.
- Functional ornament: a live local-time clock (Experimental Jetset has one) earns its place only when it says something about the work.

## Motion

Instant is the default. Color inversions 0-100ms; image or list reveals 240ms `cubic-bezier(0.2, 0, 0, 1)` on `clip-path: inset(0 0 100% 0)` to `inset(0)`, once, never replayed; page change a hard cut or a 200ms cross-fade. Nothing floats, scrolls independently or loops. Reduced motion: remove the clip reveal, keep inversions.

## Imagery

Objective photographs: product, architecture, process, portrait against a plain ground; black and white or flat color, cropped to grid modules, no rounded corners, no shadows, no overlays of text. Diagrams and specimens as images of the work. Licensed sources: Unsplash, Pexels, Wikimedia Commons PD, museum CC0 (Rijksmuseum, Met Open Access), credited in a credits file. No illustration, no AI images, no gradient fills.

## References

- https://www.experimentaljetset.nl : the quadrant home, mono chrome plus huge grotesque words, one blue.
- https://www.grillitype.com : headline at 0.94 line-height, hairline rules, specimen panels, grey secondary nav.
- https://www.swisstypefaces.com : black-and-white pages with exact accent colors (`#c8f200`, `#ff0072`), body 18/28.
- https://www.pentagram.com : Neue Haas style headings, `#e61428`, grid overlay token, project index as a ruled grid.
- https://teenage.engineering : pictogram nav, lowercase light type on black, instrument-manual precision.

## Fits and fails

Fits: designer, architect and studio portfolios, type foundries, galleries, institutions, conferences, annual reports, transit and wayfinding, data indexes, documentation hubs with a strong identity. Fails: kids, wellness, food, hospitality, heavy marketplaces, anything that needs warmth to convert.

## Slop traps

- Inter, grey `#666` text, lots of centered white space and a thin border: that is "minimal SaaS", not Swiss. Real Swiss has size contrast, rules, left alignment and a signal color.
- A fake grid: three equal cards on 12 columns that nothing else aligns to.
- Numbered section tags ("01 / Work") and tracked uppercase labels; Helvetica at weight 300 everywhere; a random red dot.
- Hairlines on every element; borders on cards; the same type size for everything.

## Starter tokens

```css
:root {
    --paper: oklch(100% 0 0);
    --ink: oklch(14.5% 0 0);
    --ink-2: oklch(52.8% 0 0);
    --panel: oklch(95.2% 0 0);
    --signal: oklch(58.7% 0.231 26);
    --font-sans: "Schibsted Grotesk", "Helvetica Neue", Arial, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, monospace;
    --u: 8px;
    --cols: 12;
    --gutter: 24px;
    --margin: clamp(16px, 3vw, 40px);
    --step-body: 1.0625rem;
    --step-display: clamp(3.5rem, 2rem + 8vw, 9rem);
    --t-fast: 100ms;
    --ease: cubic-bezier(0.2, 0, 0, 1);
}

.grid {
    display: grid;
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    column-gap: var(--gutter);
    padding-inline: var(--margin);
}

.row {
    display: grid;
    grid-template-columns: subgrid;
    grid-column: 1 / -1;
    padding-block: calc(var(--u) * 2);
    border-top: 1px solid var(--ink);
}

.row:hover {
    background: var(--ink);
    color: var(--paper);
}

h1 {
    font: 500 var(--step-display) / 0.94 var(--font-sans);
    letter-spacing: -0.03em;
    text-wrap: balance;
    grid-column: 1 / span 8;
}
```

Pair with `foundations/design-laws.md` (alignment, proximity) and `craft/polish.md` for the details table.
