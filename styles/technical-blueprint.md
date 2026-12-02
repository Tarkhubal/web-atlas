# Style: technical blueprint

## The world it borrows from

The paper of engineers: ISO/ASME drawing sheets (border frame, title block bottom-right, zone letters and numbers on the edges, dimension lines with arrowheads and extension lines, centre lines, hidden lines, section hatching, leader lines to numbered balloons, a bill of materials, a revision table), cyanotype blueprints (white line on Prussian blue), industrial manuals (NASA Graphics Standards Manual, the New York City Transit standards manual), datasheets and front-panel legends (teenage engineering, US Graphics).

Two modes, pick one:
- Cyanotype: white and pale-blue lines on deep blue, one orange accent. Strong on a dark, product-lit page.
- Drafting sheet: warm white paper, black line, one safety orange. Stronger for reading, shopping and documentation.

## Character words

Measured, labelled, indexed, deadpan, exact, annotated, patient. Every number is a real number: a dimension that is invented and wrong is worse than none.

## Type

Monoline, single-weight lettering as on a drawing; numbers in a mono with tabular figures.

- Labels and headings: Barlow Condensed (400-700), IBM Plex Sans Condensed, Sofia Sans Condensed (variable), Saira Condensed, Antonio (display), Archivo (wdth 62-125). All Google Fonts, OFL.
- Numbers and part codes: B612 Mono (Airbus cockpit face, regular/bold), Share Tech Mono, Chivo Mono, Geist Mono, JetBrains Mono, IBM Plex Mono. `font-variant-numeric: tabular-nums slashed-zero`.
- Body: Barlow or IBM Plex Sans 15-16px/1.55 (never condensed for paragraphs), measure 62-68ch.
- The instrument route (teenage engineering): a light-weight, lowercase grotesk (their te-20 sits at weight 100-300 at 16px/24px), uppercase only on real front-panel legends and units. Free stand-ins: Hanken Grotesk 200-300, Instrument Sans.
- The manual route (standardsmanual.com): bold lowercase grotesk 23-26px with -0.01em, paired with a monospace (Pitch) at 14.6px. Free stand-ins: Archivo or Inter Tight 700 lowercase, Geist Mono.
- Sizes: dimension text 11-12px, title-block cells 12-13px, table 13-14px, h1 `clamp(2.25rem, 4vw + 1rem, 4rem)` at line-height 1.0-1.1, tracking -0.01em on display, +0.02em on small condensed labels.
- Case: sentence case in prose and headings. Uppercase only where the object is uppercase: title-block field names, units, dimension annotations. Never as a tag above a heading.

## Colour

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| ground (cyanotype) | oklch(0.34 0.10 255) | #0b376a | base |
| line | oklch(0.93 0.03 230) | #d5ecf8 | 9.7 on ground |
| line-dim | oklch(0.76 0.06 240) | #8fb7d4 | 5.6 on ground |
| grid | oklch(0.43 0.09 255) | #2b5180 | 1.5, grid only, never text |
| accent | oklch(0.76 0.164 55) | #ff9139 | 5.3 on ground |
| paper (drafting) | oklch(0.97 0.004 90) | #f6f5f2 | base |
| ink | oklch(0.18 0.01 260) | #0f1216 | 17.2 on paper |
| mute | oklch(0.45 0.01 260) | #52555b | 6.9 on paper |
| rule | oklch(0.80 0.005 90) | #bfbeba | 1.7, rules only |
| signal | oklch(0.56 0.184 38) | #c83e00 | 4.65 on paper (paper on signal is the same 4.65) |

teenage engineering's own palette, read from its CSS: `--te-black #0f0e12`, `--te-white #f5f5f5`, `--te-orange #f05a24` (6.2:1 on black), `--te-yellow #fab413`, `--te-blue #0071bb`, `--te-green #006837`, `--te-red #b81d13`, greys `#e5e5e5 #ccc #b2b2b2 #a1a7af #767676 #4d4d4d #272727`. One accent per screen; colour codes meaning (orange = the thing you act on).

## Layout and grid

- The page is a sheet: an inset 1px frame (`inset: 16px` desktop, 8px mobile), content inside it. Optional zone ticks on the frame edge every 96px (columns 1-8, rows A-F), purely as measuring marks, not as headings.
- Grid: 12 columns, 24px gutters, a 24px baseline, a faint 96px grid behind the content (`linear-gradient` at 6-8% line opacity) in cyanotype only.
- The footer is a title block: a bordered grid of cells (project, owner, version, date, sheet, contact) in two rows, bottom-right aligned on wide screens, stacked on mobile.
- Product and listing pages: a large object on seamless ground with 3-6 numbered callouts, and a table beside it. Callout numbers in 20px circles, leader lines at 45 degrees or horizontal-then-diagonal, never curved.
- Section grammar: heading, then a spec table (item, part no., description, value, unit), then notes. Tables use hairlines only between rows that need tracking.
- Mobile: callouts become a numbered list under the image; leader lines hidden.

## Components

- Button: 40-44px tall, 1px border, radius 0, condensed 600 label at 14-15px, sentence case. Primary fills `signal` or `accent`; hover inverts. Active moves 1px down. No shadows.
- Link: ink with a 1px underline, offset 0.2em. A dashed underline means "defined term" at most; hidden-line dashes are a drawing device, not a link style.
- Field: bottom border only, mono value, unit suffix right (mm, kg, V). Label left in a title-block cell style.
- Card replacement: a spec row (part number, name, three key values, price, action) or a BOM table. Item numbers exist only if the list is a real parts list.
- Nav: a sheet index (list of sheets) or a thin strip with the product name left, items right; sticky, 48px.
- Dimension component (SVG):

```tsx
import { useId } from "react";

export function Dimension({ width, label }: { width: number; label: string }) {
    const arrow = useId();
    return (
        <svg width={width} height="28" role="img" aria-label={label} className="dim">
            <defs>
                <marker id={arrow} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse">
                    <path d="M0 0 L8 4 L0 8 z" fill="currentColor" />
                </marker>
            </defs>
            <line x1="0" y1="2" x2="0" y2="26" stroke="currentColor" vectorEffect="non-scaling-stroke" />
            <line x1={width} y1="2" x2={width} y2="26" stroke="currentColor" vectorEffect="non-scaling-stroke" />
            <line x1="1" y1="20" x2={width - 1} y2="20" stroke="currentColor" markerStart={`url(#${arrow})`} markerEnd={`url(#${arrow})`} />
            <text x={width / 2} y="14" textAnchor="middle" className="dim-text">{label}</text>
        </svg>
    );
}
```

## Motion

Drawing, not animating.
- Line draw-on once when first visible: SVG paths with `pathLength="1"`, `stroke-dasharray: 1; stroke-dashoffset: 1` to 0 over 700ms `cubic-bezier(0.3, 0, 0, 1)`; callouts fade in 120ms with 60ms stagger after the line.
- Scroll-linked variant: `animation-timeline: view()` with `animation-range: entry 10% cover 40%`, wrapped in `@supports (animation-timeline: view())`.
- Cross-highlight: hovering a table row lights its callout and vice versa, 100ms.
- Never: parallax, spinning 3D parts, idle jitter, glowing lines. Dimension values never count up.
- `prefers-reduced-motion`: lines and callouts rendered in final state.

## Imagery

- Photographs of the real object on seamless ground, lit from one side, plus an exploded view if one exists. Vector line art at one stroke weight (1px, `vector-effect: non-scaling-stroke`), never mixed with 3D renders.
- Public-domain sources for drawings and archive material: NASA imagery, Wikimedia Commons patent drawings (check each file's licence, credit author and URL). Do not generate blueprints with AI.
- Texture: none. A faint grid is the texture; no film grain, no paper noise.

## References (looked at, with live computed styles)

- https://teenage.engineering : black ground, lowercase light grotesk, front-panel legends as feature lists ("on/off", "line out", "tempo sync out"), part-number-like names (EP/BC), terse specs. Take the voice and the legend-as-features move.
- https://www.standardsmanual.com : NYCTA bold lowercase headings plus Pitch mono, black ground, orange-red action. Take the lowercase heading plus mono pairing.
- https://www.vitsoe.com : Univers Next Pro 17px/24px body, 32px/40px bold headings, 16:9 crops, black buttons with 3px radius, 1px `#c2c2c2` fields, calm declarative copy. Take the drafting-sheet restraint.
- https://usgraphics.com/typefaces/berkeley-mono/ : a datasheet link, part code `TX-02`, colour-chip strips in the header, yellow tag chips, hard `2px 2px` shadows. Take the datasheet framing.
- https://oxide.computer : boxed "FIG. 1" caption beside the hardware photo and a leader line from the terminal panel to the machine. Take the leader line; put captions beside or under images.
- https://nothing.tech : dot-matrix display face (Ndot, NType82) with Geist Mono for fields. Take the idea of one machine-made face as the signature.

## Fits and fails

Fits: hardware and audio gear, furniture and tools, industrial and B2B component catalogues, aerospace and EV, architecture and engineering firms, parametric and CAD tools, technical documentation, infrastructure products with a physical side. Fails: food, wellness, kids, emotional nonprofits, any SaaS with no object, system or measurement to annotate.

## Slop traps

- A cyan neon grid with glowing lines and "scanning" animation (that is `styles/cyberpunk-hud.md`, not this).
- Gibberish labels: "FIG 01", "REV A", "SHEET 1/1", coordinates and serial numbers that mean nothing.
- A blueprint of a house or gears behind a SaaS hero; a "blueprint font" for headings.
- Uppercase tracked mono tags above every section (banned), numbered section tags like "01 / Specs".
- Dashed or dotted lines used as ornament; arrows on every card.
- Dimensions that do not match the object, or a spec table with placeholder values.

## Starter tokens

```css
:root {
    --paper: oklch(0.97 0.004 90);
    --ink: oklch(0.18 0.01 260);
    --mute: oklch(0.45 0.01 260);
    --rule: oklch(0.8 0.005 90);
    --signal: oklch(0.56 0.184 38);

    --font-label: "Barlow Condensed", "IBM Plex Sans Condensed", sans-serif;
    --font-body: "Barlow", "IBM Plex Sans", system-ui, sans-serif;
    --font-num: "B612 Mono", "Geist Mono", ui-monospace, monospace;
    --frame-inset: 16px;
    --grid: 24px;
    --stroke: 1px;
    --radius: 0;
    --dur-draw: 700ms;
    --dur-ui: 100ms;
    --ease-draw: cubic-bezier(0.3, 0, 0, 1);
}

[data-sheet="cyanotype"] {
    --paper: oklch(0.34 0.1 255);
    --ink: oklch(0.93 0.03 230);
    --mute: oklch(0.76 0.06 240);
    --rule: oklch(0.43 0.09 255);
    --signal: oklch(0.76 0.164 55);
}

@media (prefers-reduced-motion: reduce) {
    :root { --dur-draw: 0ms; --dur-ui: 0ms; }
}
