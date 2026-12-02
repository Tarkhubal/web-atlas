# Grid and space: spacing scales, fluid space, Muller-Brockmann grids in CSS, rhythm, density

Starting spacing values, row heights, radius nesting and app-layout numbers are in `craft/unslop-tokens.md`. This file explains how to derive them as a system, make them fluid, lay them on a real grid, and tune density per site type. Related: `foundations/design-tips.md` (tips 2, 13, 15, 18 are the micro-spacing rules), `motion/principles.md` (Apple part).

## 1. One spacing system, two tiers

**Static scale** for components (inside a button, between icon and label, row gaps): a 4px base with a 2px half-step for tiny things.

```css
:root {
    --space-1: 0.25rem;   /*  4 */
    --space-2: 0.5rem;    /*  8 */
    --space-3: 0.75rem;   /* 12 */
    --space-4: 1rem;      /* 16 */
    --space-5: 1.5rem;    /* 24 */
    --space-6: 2rem;      /* 32 */
    --space-7: 3rem;      /* 48 */
    --space-8: 4rem;      /* 64 */
}
```

**Fluid scale** for layout (section padding, gaps between blocks, page gutters): Utopia generates it from the same step-0 as the type scale, so type and space grow together. Multipliers of step 0: 3xs 0.25, 2xs 0.5, xs 0.75, s 1, m 1.5, l 2, xl 3, 2xl 4, 3xl 6. Verified output (viewport 360-1240, step 0 = 18 to 20px):

```css
:root {
    --space-3xs: clamp(0.3125rem, 0.3125rem + 0vw, 0.3125rem);
    --space-2xs: clamp(0.5625rem, 0.5369rem + 0.1136vw, 0.625rem);
    --space-xs: clamp(0.875rem, 0.8494rem + 0.1136vw, 0.9375rem);
    --space-s: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem);
    --space-m: clamp(1.6875rem, 1.6108rem + 0.3409vw, 1.875rem);
    --space-l: clamp(2.25rem, 2.1477rem + 0.4545vw, 2.5rem);
    --space-xl: clamp(3.375rem, 3.2216rem + 0.6818vw, 3.75rem);
    --space-2xl: clamp(4.5rem, 4.2955rem + 0.9091vw, 5rem);
    --space-3xl: clamp(6.75rem, 6.4432rem + 1.3636vw, 7.5rem);

    /* one-up pairs: jump between neighbours with one token, grows faster than a single step */
    --space-xs-s: clamp(0.875rem, 0.7216rem + 0.6818vw, 1.25rem);
    --space-s-m: clamp(1.125rem, 0.8182rem + 1.3636vw, 1.875rem);
    --space-m-l: clamp(1.6875rem, 1.3551rem + 1.4773vw, 2.5rem);
    --space-l-xl: clamp(2.25rem, 1.6364rem + 2.7273vw, 3.75rem);
    --space-xl-2xl: clamp(3.375rem, 2.7102rem + 2.9545vw, 5rem);
    --space-2xl-3xl: clamp(4.5rem, 3.2727rem + 5.4545vw, 7.5rem);

    /* custom pair: small on phones, large on desktop, skipping steps */
    --space-s-l: clamp(1.125rem, 0.5625rem + 2.5vw, 2.5rem);
}
```

Why it works: a single fixed section padding (80px) is huge on a phone and timid on a 1920 screen; the pair tokens let the same name mean "tight here, generous there". Why pairs: the ratio between neighbouring spaces should itself change with the viewport (Utopia); `--space-s-l` is the way to say "small on mobile, large on desktop".
Use: `padding-block: var(--space-2xl-3xl)` for landing sections (72-120px), `var(--space-l-xl)` for editorial and docs sections (36-60px), `var(--space-s-m)` for app panels (18-30px), and the static scale for everything inside a component.
Slop trap: every section `py-24`, every card `p-6`, every gap `gap-4`. Equal spacing everywhere flattens hierarchy: groups need distance ratios (inside a group at most half the gap between groups).
Reference: https://utopia.fyi/space/calculator

## 2. Rhythm

- **Line-height is the unit.** Every Layout builds space from `1rem * line-height` (https://every-layout.dev/rudiments/modular-scale/): with 1rem text on 1.5 leading, the base unit is 1.5rem; 3rem and 4.5rem are its multiples. Use the `lh` and `rlh` units (baseline since 2023) for block spacing that tracks the text: `margin-block: 1lh` between paragraphs, `padding-block: 2lh` around a quote.
- **Do not chase a pixel baseline grid on the web.** In print, a baseline grid ties every element to a shared line pitch. On a fluid page with images and variable type that demands brittle magic numbers. Keep the principle (heights of blocks are whole multiples of a small unit) with a coarse unit: `--rhythm: 0.5lh`, images with `aspect-ratio`, components with `min-block-size` in multiples of the unit.
- **Paragraph spacing**: Butterick: either a first-line indent of 1-4x the font size OR 4-10pt between paragraphs, never both. On the web use `margin-block-start: 1lh` on `p + p` (flow) or no gap with `text-indent: 1.5em` for fiction-like prose. Long reads take 1 to 1.5 `lh` between paragraphs, UI text blocks 0.5 to 1 `lh` [ustwo 70].
- **Heading space**: more above than below, at least 2:1 (tip 15); 48px above and 8px below as a start; zero the top margin of the next sibling.
- **Stacked text**: space equals the smaller text's size (tip 18).
- **Optical alignment**: `text-box: trim-both cap alphabetic` (Baseline newly available August 2026, wrap in `@supports`) removes the half-leading above caps, so a heading's cap-top sits exactly on the grid line and button labels center truly.

## 3. Grids: Muller-Brockmann, translated

Primary source read: the 1981 essay "Grid and Design Philosophy" (excerpt, CUNY City Tech PDF). Muller-Brockmann treats the grid as an ordering system that clarifies and concentrates, "the will to systematize, to clarify". His book offers grids from 8 to 32 fields; the poster "musica viva" uses a grid 4.5 fields wide and 4 deep (field = module, a repeated unit separated by gutters). Terms: margin, gutter, flowlines, module. Rules worth carrying to the web (my translation of his method, not his wording):

1. **A grid is decided once and applies everywhere.** Pick the column count and gutter at project level and give them tokens; every section, image and text block starts and ends on a column line.
2. **Module = text lines.** Choose field height as a whole number of text lines plus a gutter of one line. On the web: columns are fluid, but the gutter equals the fluid space token that the text uses (`--space-s`), and row heights are `lh` multiples where possible.
3. **Use more columns than you fill.** A 12-column grid whose content uses 5/7 or 4/8 splits yields asymmetry with a clear logic; the empty columns are part of the composition (Swiss).
4. **Not every item is a card.** Align text blocks to the grid at different spans (text 5 cols, caption 3 cols offset by 1, image 7 cols) instead of equal boxes.
5. **Break the grid on purpose, once.** One full-bleed image or an oversized headline crossing columns is a decision; random overlaps are noise.

Page grid with a full-bleed rail, a content area and a margin-notes rail, using named lines:

```css
.page {
    --gutter: var(--space-s);
    --pad: clamp(1rem, 4vw, 3rem);
    display: grid;
    grid-template-columns:
        [full-start] minmax(var(--pad), 1fr)
        [content-start] repeat(12, [col] minmax(0, 6rem))
        [content-end] minmax(var(--pad), 1fr) [full-end];
    column-gap: var(--gutter);
}
.page > * { grid-column: content; }
.page > .bleed { grid-column: full; }
.page > .wide { grid-column: col 2 / span 10; }
.page > .text { grid-column: col 3 / span 6; max-inline-size: 65ch; }  /* 6 columns, capped at the reading measure */
.page > .note { grid-column: col 10 / span 3; }
```

Fallback: below 48rem set `.page { display: block; padding-inline: var(--pad); }` (a media query is fine for page chrome).
Subgrid keeps card internals aligned across a row (Baseline since late 2023):

```css
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); gap: var(--space-m); }
.card { display: grid; grid-row: span 3; grid-template-rows: subgrid; row-gap: var(--space-2xs); }
/* title, body and action rows now align across all cards */
```

Slop trap: `max-w-7xl mx-auto` with three equal cards, centered everything, identical gap. A site with a grid shows its alignment axes: the same left edge for headline, text, rules and first image.

## 4. Every Layout primitives, as short CSS

Every Layout (every-layout.dev) replaces breakpoints with intrinsic layouts. The six that cover most pages:

```css
/* Stack: vertical rhythm by owl selector */
.stack { display: flex; flex-direction: column; }
.stack > * + * { margin-block-start: var(--stack-gap, var(--space-s)); }
.stack > .push { margin-block-start: auto; }          /* push last item down in a tall card */

/* Center: the reading column */
.center { box-sizing: content-box; max-inline-size: var(--measure, 65ch); margin-inline: auto; padding-inline: var(--pad); }

/* Cluster: tags, buttons, meta; wraps naturally */
.cluster { display: flex; flex-wrap: wrap; gap: var(--space-xs); align-items: center; }

/* Sidebar: wraps to a column when the main part would get too narrow */
.with-sidebar { display: flex; flex-wrap: wrap; gap: var(--space-m); }
.with-sidebar > :first-child { flex-basis: 16rem; flex-grow: 1; }
.with-sidebar > :last-child { flex-basis: 0; flex-grow: 999; min-inline-size: 50%; }

/* Grid: columns as many as fit, never narrower than 16rem */
.auto-grid { display: grid; gap: var(--space-m); grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); }

/* Switcher: row above a threshold, column below, with no media query */
.switcher { display: flex; flex-wrap: wrap; gap: var(--space-m); }
.switcher > * { flex-grow: 1; flex-basis: calc((40rem - 100%) * 999); }
```

Add `Cover` (min-height 100svh, one centered child, header and footer pinned: `grid-template-rows: auto 1fr auto`), `Frame` (`aspect-ratio: 16 / 9; object-fit: cover`) and `Reel` (horizontal scroll with `scroll-snap-type: x mandatory`).

Container queries for components that live in different widths (cards in a main column vs a sidebar):

```css
.card-host { container: card / inline-size; }
@container card (min-width: 28rem) {
    .card { grid-template-columns: 8rem 1fr; }
}
```
Use media queries for page chrome (nav collapse, page grid) and container queries for components; avoid device-named breakpoints. Typical chrome breakpoints: 40rem (640), 64rem (1024), 80rem (1280).

## 5. Touch, hit areas, gutters

- Hit area: 44x44 default, never below 24x24 (WCAG 2.2, 2.5.8: 24px targets pass only when 24px circles centred on them do not overlap); about 12 around a bezeled control, about 24 around unbezeled ones (HIG accessibility page). Enlarge with `::before { content: ""; position: absolute; inset: -0.5rem; }` rather than visual padding. At least 8px between neighbours (about 7mm contact area, 2mm apart); an adult thumb pad is about 25mm wide, so primary thumb controls (bottom bar, main CTA) are wide, not only tall [ustwo 50].
- Page gutter `--pad: clamp(1rem, 4vw, 3rem)`; page frame 1600-1760px for apps and landing (16:9 screens, 1920 wide, are the reference; 1200px frames leave dead bands), 65-75ch for reading, 2-3 columns of 20-28rem for galleries.
- Safe areas on mobile web: `padding-inline: max(var(--pad), env(safe-area-inset-left))` and `padding-block-end: env(safe-area-inset-bottom)` for fixed bars; use `100svh` and `100dvh` instead of `100vh`.

## 6. Density by archetype

| Archetype | Section padding | Gap in lists | Row / control height | Measure | Columns | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Landing, marketing | `--space-2xl-3xl` (72-120) | `--space-m` (27-30) | 44-48 CTA | 55-65ch | 12 grid, 5/7 or 6/6 splits | one idea per viewport, big type contrast |
| Editorial, journal | `--space-xl-2xl` (54-80) | `--space-s-m` | 40 | 60-66ch, margin notes | 12, text 6 cols | leading 1.6, drop caps rare, pull quotes break the grid |
| Portfolio, studio | very large page margins, tight gutters 8-16 | 8-16 | 40-44 | n/a | 6-12, mixed spans | image-led; text is small and exact |
| Documentation | `--space-l-xl` (36-60) | `--space-s` | 32-36 | 70-80ch + sticky 240-280 sidebar | 3: nav, text, TOC | scannable, code blocks |
| App, dashboard | 16-32 panels | 4-12 | 32 compact, 36 default | n/a | sidebar 240-280 + fluid | line-height 1.4 at 13-14px, tabular numbers |
| E-commerce | `--space-l-xl` | 16-24 | 44 for add to cart | 55ch product text | 2-4 product columns | consistent card heights via subgrid |
| Data table | 0, dense | 0 | 28-32 | n/a | n/a | zebra or hairlines, right-aligned numbers |

Dense is not cramped: shrink padding in whole steps of the static scale and keep the ratio of 2:1 between group distance and in-group distance. Calm is not empty: increase the contrast of scale and weight, not only the whitespace.

Generous space is a tone choice on marketing pages. Scanning, search and data pages run denser: higher density went with faster scanning and unchanged accuracy, people prefer moderate white space but search just as fast, and too much separation forces scrolling [HHS 6:7]. Side panels (right rail) hold optional material only: required content and the main action stay centre or left, and on institution and public-service sites nothing required goes in a right rail, where it is missed or taken for advertising [HLO 12, 94, 95; HHS 6:3].

## 7. Checks

- Every edge sits on a column line; draw the grid in DevTools (`outline` on `.page > *`) and look for strays.
- Resize 320 to 1920 with zoom 200%: no horizontal scroll, no clipped text, no overlapping tap targets. A page never scrolls on two axes at 320 CSS px (WCAG 1.4.10; data tables, maps and toolbars are exempt); a Reel rail is fine when bounded, labelled and partly clipped so it reads as scrollable [ustwo 46].
- Also review at 1280x720 (a 1920x1080 laptop at 150% scaling): still 16:9, and the first size where a 1600px frame, sticky headers and two-column sidebars break; add it next to 1920x1080 and 1440x900 [primer 26-27].
- Section padding differs between at least two section types; gap values come from tokens only.
- No `100vh` for full-height hero (`100svh`), no fixed `px` for gutters, no `margin` on a component root (parents own spacing, `stack` does it).
- Nested radii: inner radius equals outer radius minus the padding (see unslop tokens).
