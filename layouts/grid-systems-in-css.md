# Grid systems in CSS

Page structure first, components second. One page grid with named lines; components that sit on it (subgrid) or that adapt to their own width (container queries). All snippets use logical properties and 4-space indentation. Pair with `foundations/` for spacing and type scales.

## 1. The page grid with named lines (breakout system)
One grid on the content wrapper. Every direct child defaults to the reading column and opts into wider tracks by name. Why: one source of truth for margins; full-bleed without negative margins or `100vw`; designers can say "feature" or "full".
Source: Ryan Mulligan, https://ryanmulligan.dev/blog/layout-breakouts/ (code adapted). Rachel Andrew's explainer for the implicit-name trick: https://rachelandrew.co.uk/archives/2017/06/01/breaking-out-with-css-grid-explained/.
```css
.page {
    --gap: clamp(1rem, 6vw, 3rem);
    --full: minmax(var(--gap), 1fr);
    --content: min(65ch, 100% - var(--gap) * 2);
    --popout: minmax(0, 2rem);
    --feature: minmax(0, 6rem);

    display: grid;
    grid-template-columns:
        [full-start] var(--full)
        [feature-start] var(--feature)
        [popout-start] var(--popout)
        [content-start] var(--content) [content-end]
        var(--popout) [popout-end]
        var(--feature) [feature-end]
        var(--full) [full-end];
}
.page > * { grid-column: content; }
.page > .popout { grid-column: popout; }
.page > .feature { grid-column: feature; }
.page > .full { grid-column: full; }
```
Naming a pair `x-start`/`x-end` creates an implicit area `x`, so `grid-column: feature` works. Limit: grid children cannot float (no text wrapping around a floated image); use `shape-outside` inside a single column instead.
Simple variant (Josh Comeau): `grid-template-columns: 1fr min(42rem, 100%) 1fr;` children in column 2, `.full-bleed { grid-column: 1 / -1; }` (https://joshwcomeau.com/css/full-bleed/). If you want viewport padding with that variant, add `padding-inline` on the wrapper and give `.full-bleed` `margin-inline: calc(var(--pad) * -1)`.
Slop trap: `max-width: 1200px; margin: 0 auto` on every section, with full-bleed hacks via `100vw` that cause horizontal scroll.

## 2. Full-bleed without a grid: container query units
When the wrapper cannot be a grid (CMS prose), size the element to the root's content width:
```css
html { container-type: inline-size; }
.full-bleed { inline-size: 100cqw; margin-inline: calc(50% - 50cqw); }
```
`100cqw` excludes the scrollbar, unlike `100vw`. Caveats from https://blog.master.dev/super-simple-full-bleed-breakout-styles/: no margin, border or padding on `html`; nested containers need a custom property for the width; images need an explicit width. Add `@supports (width: 1cqw)` only if you must serve older browsers.

## 3. Asymmetric columns
Use ratios, not equal halves, and let content decide.
- 5/7 or 4/8 for text vs artifact; 3/9 for a label column vs body; 2/10 for an index rail.
- Fluid: `grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);` (`minmax(0, ...)` stops long words from blowing the track).
- Auto-fit with a ceiling: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));`.
- Sparse by design: leave tracks empty with `.` in `grid-template-areas`; empty space is composition, not a bug.
Named areas, flipped with a single string (https://ishadeed.com/article/css-grid-area/):
```css
.card { display: grid; grid-template-columns: 1fr 9rem; grid-template-areas: "content thumb"; }
.card--flip { grid-template-areas: "thumb content"; grid-template-columns: 9rem 1fr; }
.card:has(figcaption) { grid-template-areas: "img img caption" "img img ."; }
```
Areas must be rectangles. Reference experiments with named lines and overlapping placement: https://labs.jensimmons.com/ (Hexagon 5, Study of Overlap).

## 4. Subgrid: align the insides of repeated things
Cards, pricing tiers, form rows, footnotes: children of siblings share the parent's tracks. Source and gotchas: https://www.joshwcomeau.com/css/subgrid/, https://web.dev/articles/css-subgrid.
```css
.cards { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: auto; gap: 1rem 2rem; }
@supports (grid-template-rows: subgrid) {
    .card { display: grid; grid-row: span 3; grid-template-rows: subgrid; row-gap: .5rem; }
}
/* card children: h3 / p / a occupy rows 1, 2, 3 on every card */
```
Gotchas: the subgrid needs `grid-row: span N` (else one row); `gap` is inherited unless overridden; line numbers restart at 1 inside; no `auto-fill` columns in a subgrid; the parent cannot size from the child. Page-level macro grid: define named rows and columns once, then let components place themselves (`grid: subgrid / subgrid`). Support: Chrome 117, Safari 16, Firefox 71.

## 5. Container queries for components
A component adapts to the slot it lands in (sidebar, wide column, modal), not the viewport. Source: https://ishadeed.com/article/css-container-query-guide/.
```css
.slot { container: card / inline-size; }
.card { display: grid; gap: .75rem; }
@container card (min-width: 28rem) { .card { grid-template-columns: 8rem 1fr; } }
@container card (min-width: 44rem) { .card { grid-template-columns: 8rem 1fr auto; } }
.card h3 { font-size: clamp(1rem, .6rem + 2cqi, 1.5rem); }
```
Rules: the container must be a different element than the one being restyled; it needs a width from its layout context or it collapses; use `@media` for page-level changes (nav, columns of the page grid), `@container` for components. Name containers when nested.

## 6. Intrinsic layouts without breakpoints (Every Layout)
Every Layout's primitives are a vocabulary: Stack, Box, Center, Cluster, Sidebar, Switcher, Cover, Grid, Frame, Reel, Imposter (https://every-layout.dev/layouts/). The two worth memorising:
Sidebar: wraps when the main part would drop below 50% (https://every-layout.dev/layouts/sidebar/).
```css
.with-sidebar { display: flex; flex-wrap: wrap; gap: 1rem; }
.with-sidebar > :first-child { flex: 1 1 20rem; }
.with-sidebar > :last-child { flex: 999 1 0; min-inline-size: 50%; }
```
Switcher: row to column at a container threshold, no media query (https://every-layout.dev/layouts/switcher/).
```css
.switcher { display: flex; flex-wrap: wrap; gap: 1rem; --threshold: 30rem; }
.switcher > * { flex-grow: 1; flex-basis: calc((var(--threshold) - 100%) * 999); }
```
Heydon Pickering's holy albatross is the ancestor of Switcher (https://heydonworks.com/article/the-flexbox-holy-albatross/). Use these for rows of 2 to 4 peers; use real grid for page structure.
Stack (vertical rhythm by owl selector): `.stack > * + * { margin-block-start: var(--space, 1.5rem); }`, or `display: grid; gap: var(--space)` when no margins collapse.

## 7. Vertical rhythm and baseline
- Pick a base unit (4px or `.25rem`) and make every spacing token a multiple: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Body: `font-size: 1.0625rem; line-height: 1.55;`. Headings: tighter, `line-height: 1.05 to 1.2`, `text-wrap: balance`. Body paragraphs: `text-wrap: pretty`.
- Use `rlh` and `lh` units to tie spacing to the line grid: `margin-block: 1rlh;` keeps blocks on the baseline when `line-height` is unitless.
- Trim the leading half-line above and below text boxes so cap height aligns to the grid edge, guarded:
```css
@supports (text-box: trim-both cap alphabetic) {
    h1, h2, h3, .button { text-box: trim-both cap alphabetic; }
}
```
- Strict baseline lock across columns (magazine style) is brittle with mixed content; apply to text-only sections and check optically, not by math.
- `font-variant-numeric: tabular-nums` for any column of numbers; align decimals in tables.

## 8. Choosing the layout tool
| Need | Tool |
|---|---|
| Page structure, breakouts | Grid with named lines (1) |
| Prose in a CMS | `cqw` full-bleed (2) |
| Repeated cards that align internally | Subgrid (4) |
| Component reacts to its slot | Container query (5) |
| Row of peers that wraps | Switcher or Sidebar (6) |
| Overlap, collage | Grid placement on shared cells (`grid-area: 1 / 1`) |
| Text around a shape | `shape-outside` (see `heroes.md`) |

## 9. Checks
- No horizontal scroll at 320px; check with a scrollbar present (Windows/Linux) because `100vw` breaks there.
- At 200% zoom the grid collapses to the content column; every breakout class has a narrow-screen fallback (`minmax(0, X)` handles it).
- DOM order equals reading order; use `order` and `grid-area` only for visual changes that keep a sensible tab order.
- Test with `lang` text 40% longer (German, French) and with the longest real title.
