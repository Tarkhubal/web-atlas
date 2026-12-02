# Neo-brutalist

Flat saturated fills, 2px black borders, hard offset shadows with zero blur, honest controls, system or blunt grotesque type. Two modes: raw (browser defaults, almost no CSS) and neo (the stylized version). Both stay usable only if the structure underneath is conventional.

## World it borrows from

Brutalist architecture's exposed concrete, translated to the web by archives like Brutalist Websites (monospace 13px on `#eee`, links as they come), then softened into "neo" by product sites. Checked live:
- Gumroad: paper `#f4f4f0`, ABC Favorit at 96/96 weight 400, one accent `#ff90e8`, 1px black lines, a black filled CTA with no radius, outlined 3D coins as illustration.
- neobrutalism.dev (a React component kit): DM Sans 700 at 60/75, `#dcebfe` field with a 70px graph-paper grid, yellow `#facc00` banner, `#5294ff` button with a 2px border and an offset shadow, star-shape stickers.
- Partake Foods: saturated pastel fills with offset shadows under buttons: the playful food variant.
- motherfuckingwebsite.com: the argument for raw HTML (default serif, blue links, reflows everywhere).
- NN/g "Neobrutalism" article: the usability rules used below (2-3 colors, 24-32px padding, headlines about 2x body, hover by underline or color shift, no decorative faces in paragraphs, hierarchy kept visible).

## Character

Blunt, loud, tactile, candid, stacked. Not: rebellious for its own sake, chaotic. Each decoration is a structural part (a border, a shadow, a fill) not a texture.

## How to keep it usable

1. Conventional skeleton: top nav, one H1, real headings, a visible primary button, a footer with the usual links. Disorder lives in the surface, not the structure.
2. Hard shadows mean "clickable". Static content gets a border only. If everything casts a shadow nothing is a button.
3. Black text on every colored fill. White text only on black.
4. Two fills plus paper plus ink. A third fill only for status (error red).
5. Focus is stronger than hover: 3px black outline, 3px offset, on any control; keyboard order equals visual order.
6. Body type is neutral and 17-18px; the loud face is for headlines under 12 words.
7. Targets at least 44px; padding 24-32px around dense bordered shapes.

## Type

| Role | Face | Setting |
| --- | --- | --- |
| Display | Archivo (Google, wdth 62-125, weight 800, use `font-stretch: 125%`), Bricolage Grotesque 800, Cabinet Grotesk 800 or Clash Display (Fontshare), DM Sans 700 | `clamp(3rem, 1.5rem + 7vw, 7rem)`, line-height 0.95, tracking -0.03em |
| Body | System: `system-ui, -apple-system, "Segoe UI", sans-serif`; or DM Sans 400 | 17-18px/1.55, measure 70ch |
| Mono | `ui-monospace, "SF Mono", Menlo, monospace`; or Space Mono, DM Mono | 14px/1.5 for data, code and metadata |
| Raw mode | `Times New Roman, serif` and `Courier New`: the browser default is the design | 18px/1.4 |

Headline roughly twice the body at minimum; no condensed or decorative faces in paragraphs. Never uppercase tracked tags above titles; if a status chip is needed, set it in sentence case inside a bordered box.

## Color

Paper, ink and two fills. Contrast is black on fill.

| Role | OKLCH | Hex | Black text on it |
| --- | --- | --- | --- |
| paper | oklch(96.6% 0.005 106) | #f4f4f0 | 19.05 |
| ink | oklch(0% 0 0) | #000000 | base |
| yellow | oklch(87.9% 0.162 91) | #ffd23f | 14.54 |
| pink | oklch(79.9% 0.170 335) | #ff90e8 | 10.41 |
| blue | oklch(77.8% 0.113 259) | #8bb8ff | 10.40 |
| mint | oklch(82.5% 0.150 159) | #5fe3a1 | 12.99 |
| error red | oklch(69.1% 0.199 24) | #ff5c5c | 6.94 |
| blue field | oklch(93.5% 0.030 254) | #dcebfe | 17.36 |

Raw-mode links keep `#0000ee` (8.52 on paper) and visited `#551a8b` (9.99). Choose one fill as the brand and one as the support; rotate them by section band, not by card. Do not use yellow on cyan or any pair that fails 4.5:1 (NN/g flags it).

## Layout and grid

- 12 columns but readable: 24px gutters, content width 1600-1760px (16:9 first), sections as full-width bands separated by a 3px black rule, alternating paper and one fill.
- Asymmetry is mild: a 7/5 split, a sticky left column with the headline, a table that runs edge to edge. Hero: left-aligned headline plus a working form or button, not a collage.
- Real tables and definition lists are the strongest raw move: 2px borders, sticky header, zebra by fill, no row shadows.
- Graph-paper background (`70px` grid at 6% black) is allowed once, in the hero only.
- One sticker (a rotated tag at most -3deg, static) per page, never overlapping text.

## Components

- Button: `border: 2px solid #000; background: var(--fill); box-shadow: 4px 4px 0 #000; padding: 12px 20px; min-height: 44px; border-radius: 0` (or 6px, one value everywhere). Hover: `translate(-2px, -2px)` and shadow 6px. Active: `translate(4px, 4px)` and shadow 0. Disabled: no shadow, 50% fill, dashed border (dashed here marks "off", a real state).
- Link: ink, 2px underline, offset 0.15em; hover swaps to a highlighter band (`background: var(--yellow)`).
- Field: white fill, 2px black border, 48px high; focus adds the 3px outline plus a pink or yellow 4px shadow. Error: red fill chip under the field with text, not color alone.
- Panel: border only (2px). Add the shadow only if the whole panel is a link.
- Nav: 2px bottom border bar; the current item is a black pill with paper text (Gumroad) and `aria-current`.
- Footer: black band, paper text 16px, link columns; no jokes in the legal links.

## Motion

Mechanical, short, linear: `transition: transform 80ms linear, box-shadow 80ms linear`. Press travels into the shadow (the shadow is the thing being pushed). `steps(2)` for sticker wobbles. A marquee at 40s linear is acceptable if paused on hover, focus and `prefers-reduced-motion`. Never fade, float, blur, ease-in-out or parallax. Reduced motion: no translate, swap fill color on hover instead.

## Imagery

Screenshots and photos framed by a 2px border; photos grayscale with `contrast(1.2)` and `mix-blend-mode: multiply` over a fill for coherence; outlined flat illustration in one line weight (Gumroad's coins); star and flower shapes as inline SVG. Sources: Unsplash, Pexels, own screenshots; credit them. No AI images, no glossy 3D, no gradients.

## References

- https://gumroad.com : the restrained neo mode: one pink, black lines, paper background.
- https://neobrutalism.dev : borders, hard shadows, button states, grid-paper field, in React with Tailwind v4.
- https://www.brutalistwebsites.com : the raw mode: monospace, default links, an archive of 'honest' sites.
- https://www.nngroup.com/articles/neobrutalism/ : the usability brief for the style.
- https://www.partakefoods.com : offset shadows and saturated pastel fills in a food shop.

## Fits and fails

Fits: developer tools, creator and indie products, community and zine sites, record labels, events, student and portfolio sites, internal tools with a personality, documentation. Fails: banking, health records, luxury, long reading, enterprise procurement, anything where trust is signalled by calm.

## Slop traps

- Yellow plus pink plus blue pastel fills with a 4px shadow on every element: the Tailwind-kit default. Pick one brand fill and put shadows only on controls.
- Rainbow cards in a 3-column row; emoji as icons; rotated stickers over headings.
- A glass or gradient layer under hard borders; rounded-2xl with hard shadows.
- Thin type or low-contrast tints: neo-brutalism is high contrast or nothing.
- Chaotic anti-layout that breaks reading order.

## Starter tokens

```css
:root {
    --paper: oklch(96.6% 0.005 106);
    --ink: oklch(0% 0 0);
    --fill: oklch(87.9% 0.162 91);
    --fill-2: oklch(79.9% 0.17 335);
    --error: oklch(69.1% 0.199 24);
    --border: 2px solid var(--ink);
    --shadow: 4px 4px 0 var(--ink);
    --radius: 0;
    --font-display: "Archivo", system-ui, sans-serif;
    --font-body: system-ui, -apple-system, "Segoe UI", sans-serif;
    --font-mono: ui-monospace, "SF Mono", Menlo, monospace;
}

.btn {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 12px 20px;
    border: var(--border);
    border-radius: var(--radius);
    background: var(--fill);
    color: var(--ink);
    font: 700 1rem/1 var(--font-body);
    box-shadow: var(--shadow);
    transition: transform 80ms linear, box-shadow 80ms linear;
}

.btn:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0 var(--ink);
}

.btn:active {
    transform: translate(4px, 4px);
    box-shadow: 0 0 0 var(--ink);
}

.btn:focus-visible {
    outline: 3px solid var(--ink);
    outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
    .btn {
        transition: none;
    }

    .btn:hover,
    .btn:active {
        transform: none;
        background: var(--fill-2);
    }
}
```

Pair with `craft/polish.md` (focus, hit areas) and `foundations/color-critique.md` for the fill pair.
