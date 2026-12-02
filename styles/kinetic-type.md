# Style: kinetic type

## The world it borrows from

Type specimens and posters: foundry sites that sell a font by letting you drag its axes (v-fonts.com, Axis-Praxis, Dinamo), film title cards (A24's 400px headline cropped by the viewport), protest posters and type-led studio sites (Velvetyne's home is giant script lettering behind a bold statement). Typography is the main visual, so the page needs no hero image. Movement is the second voice: a weight, a width or a position that changes with the reader, never an effect for its own sake.

The usable version: real headings, real text, readable at every scroll position, safe under zoom, still when asked to be.

## Character words

Loud, exact, elastic, editorial, confident, poster-like, a little cheeky. Contrast of scale is the main tool: 10x between the biggest and smallest text on the screen.

## Type

Choose a variable face with axes worth moving. Every file below is on Google Fonts (OFL) unless noted; axes read from the Google metadata.

- Width and weight: Roboto Flex (wdth 25-151, wght 100-1000, opsz 8-144, plus GRAD), Anybody (wdth 50-150, wght 100-900), Archivo (wdth 62-125), Saira (wdth 50-125), Mona Sans and Hubot Sans (wdth 75-125, wght 200-900), Bricolage Grotesque (opsz 12-96, wdth 75-100, wght 200-800), Sofia Sans Extra Condensed (wght 1-1000), Big Shoulders (opsz 10-72, wght 100-900).
- Character axes: Fraunces (SOFT 0-100, WONK 0-1, opsz 9-144, wght 100-900), Recursive (MONO 0-1, CASL 0-1, CRSV, slnt, wght 300-1000), Shantell Sans (BNCE -100 to 100, INFM, SPAC), Geologica (SHRP, slnt), Funnel Display, Climate Crisis (a YEAR axis 1979-2050 that melts the letters).
- Pixel and dot variable faces: Bitcount Prop Single (ELSH, ELXP, wght), Doto (ROND, wght 100-900), Tiny5 (BLED, JITT, ROND, wdth, wght), Handjet, Workbench (BLED, SCAN), Kode Mono, Martian Mono (wdth 75-112.5).
- Open-source foundries: Collletttivo (collletttivo.it): 16 typefaces, all OFL, some variable (Aujournuit, Sinistre, Halibut, Sprat). Velvetyne (velvetyne.fr): Interlope, Karrik and others, free and open (check each licence file). Fontshare: Satoshi, General Sans, Switzer (variable, free commercial use, read the licence page).
- Choosing: v-fonts.com lists 377 variable fonts with axis sliders and a licence filter; Axis-Praxis (axis-praxis.org) is a browser playground; variablefonts.io is the primer. Paid specimens (Dinamo's Monument Grotesk, Pangram Pangram's Neue Montreal) are references, not assets.
- Sizes: display `clamp(3rem, 4rem + 12vw, 16rem)` (mixing rem keeps text zoom working), line-height 0.8-0.95, tracking -0.04em (A24: 400px/0.8, -0.05em; Pitch: 180px/144px, -0.04em; Dinamo: 74px/0.9 uppercase); body 17-18px/1.5. Contrast ratio between the largest and body text at least 8x.

## Colour

One ink, one paper, one signal. Computed and checked:

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| paper | oklch(0.96 0.012 95) | #f4f2e9 | base |
| ink | oklch(0.15 0.01 90) | #0d0b07 | 17.5 on paper |
| mid | oklch(0.50 0.012 90) | #66635c | 5.3 on paper |
| signal | oklch(0.54 0.20 30) | #c92516 | 5.0 on paper; paper on signal 5.0 |
| night | oklch(0.15 0.01 90) | #0d0b07 | dark surface |
| bone | oklch(0.94 0.012 95) | #edebe2 | 16.5 on night |
| signal-dk | oklch(0.70 0.192 35) | #fe6742 | 6.8 on night |

L'Etude (letude.group) sets headings in a deep ultramarine `#012094` with `#151515` text, weights at fractional values (500, 550, 650): a variable face used as a dial rather than as bold/regular. Black on cream, one red, works for editorial. Colour does not carry the idea; motion and scale do.

## Layout and grid

- Type is the layout: words span grid columns (12 columns, `grid-column: 1 / -1` for the word, an 8-column text block offset to column 5), cropped by the viewport edge on purpose (A24, Velvetyne), or stacked in lines of different weights.
- Vertical text for side labels with `writing-mode: vertical-rl`; one per page.
- Optical alignment: trim the font's top and bottom half-leading so huge type sits on the grid.

```css
.display {
    text-box: trim-both cap alphabetic;
}
@supports not (text-box: trim-both cap alphabetic) {
    .display { margin-block: -0.12em; }
}
```

- Fit a word to the container without JS: set `container-type: inline-size` on the wrapper and `font-size: calc(182cqi / var(--chars))` on the word (average advance about 0.55em); round up and test on the widest string.
- Reserve space for axis motion: weight and width change advance widths. Give the line `min-inline-size` equal to its widest state, or wrap it in `contain: layout` with `overflow: clip`, or fix the width and move the axis within it.
- Mobile: short words go 18-22vw, sentences drop to 2.5-3.5rem, long strings may break with `overflow-wrap: anywhere`. Test at 320px and at 200% browser zoom.

## Components

- Button: a text button with a 3px underline or a 1.5px outline pill at 20-24px; the label's weight rises on hover (no layout shift: duplicate the bold label hidden under it with `::after { content: attr(data-label); font-weight: 800; height: 0; visibility: hidden; display: block; }`).
- Link: weight and underline thickness change together, 120ms.
- Nav: a full-viewport menu list at 8-12vw where hover or focus raises one item to wght 900 and dims siblings with `:has()`:

```css
.menu:has(a:hover, a:focus-visible) a:not(:hover, :focus-visible) { opacity: 0.35; }
```

- Fields: inline sentence forms ("I am ___ looking for ___") are legitimate if each blank is a real labelled input.
- Card replacement: an index row: huge title, one line of metadata, an arrow; hairline between rows.
- Footer: a giant wordmark cropped at the bottom edge, plain link columns above it.

## Motion

- Moving axes (`wght`, `wdth`, `opsz`, `SOFT`) over 400-800ms at `cubic-bezier(0.2, 0.8, 0.2, 1)`. Register the axis as a number so it animates:

```css
@property --wght { syntax: "<number>"; inherits: true; initial-value: 400; }
@property --wdth { syntax: "<number>"; inherits: true; initial-value: 100; }

.line {
    font-variation-settings: "wght" var(--wght), "wdth" var(--wdth);
}

@supports (animation-timeline: view()) {
    .line {
        animation: ramp linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 45%;
    }
}
@keyframes ramp {
    from { --wght: 200; --wdth: 62; }
    to { --wght: 800; --wdth: 125; }
}
@media (prefers-reduced-motion: reduce) {
    .line { animation: none; --wght: 800; --wdth: 125; }
}
```

The ramp ends at 45% of cover so the line is at its final weight before it reaches the reading position. scroll-driven-animations.style reports scroll-driven animations reaching Baseline Newly Available in Oct 2026 and loads a polyfill otherwise; keep the `@supports` guard and a static end state.
- Pointer proximity: letters thicken near the cursor (desktop only, a client component, real text preserved):

```tsx
"use client";

import { useEffect, useRef } from "react";

type Props = { text: string; min?: number; max?: number; radius?: number };

export function ProximityText({ text, min = 300, max = 900, radius = 140 }: Props) {
    const root = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = root.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
        const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-ch]"));
        let frame = 0;
        const onMove = (e: PointerEvent): void => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                for (const ch of letters) {
                    const r = ch.getBoundingClientRect();
                    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
                    ch.style.setProperty("--w", String(Math.round(min + (max - min) * Math.max(0, 1 - d / radius))));
                }
            });
        };
        el.addEventListener("pointermove", onMove);
        return () => {
            el.removeEventListener("pointermove", onMove);
            cancelAnimationFrame(frame);
        };
    }, [min, max, radius]);

    return (
        <span ref={root} className="prox">
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {Array.from(text).map((c, i) => (
                    <span key={i} data-ch className="prox-ch">{c}</span>
                ))}
            </span>
        </span>
    );
}
```

With `.prox { white-space: nowrap; } .prox-ch { font-weight: var(--w, 400); transition: font-weight 120ms ease-out; }`.
- Cost: animating variable axes reshapes text every frame. Limit to one or two elements per viewport, short strings (under 12 words), and check the performance panel.
- Never animate `font-size` or `letter-spacing` on long text, never scrub text so it is unreadable at rest, never loop a marquee without a pause control.

## Imagery

Little or none: the type is the picture. If an image appears, crop it in a plain rectangle beside the type or use `background-clip: text` on one headline with a solid-colour fallback and a legible stroke. Paper and print textures are optional (see `print-craft.md`). No AI imagery.

## References (looked at, with live computed styles)

- https://a24films.com : 400px/320px grotesk at -20px tracking, cropped, over a full-bleed still. https://pitch.com : 180px/144px Mark Pro Bold, -7.2px tracking.
- https://velvetyne.fr : Interlope at 233px, Karrik at 60px, a script lettering as a backdrop, a statement as the page. Fonts are free and open.
- https://www.collletttivo.it : an orange field with giant black letter fragments, open-source foundry, 16 OFL typefaces, an Ag specimen grid.
- https://v-fonts.com : Zeitung Variable UI, pink `#ff0066` and blue `#3397d9`, weight and width sliders per specimen, licence filter. https://www.axis-praxis.org and https://www.variablefonts.io for axis experiments and the primer.
- https://abcdinamo.com : Monument Grotesk uppercase 74px at 0.9 leading, a font customiser, a live "16 online" count.
- https://letude.group : Indivisible at fractional weights, ultramarine headings.
- https://scroll-driven-animations.style : Bramus's demos for `view()` and `scroll()` timelines, with a polyfill note.
- https://www.awwwards.com/inspiration/variable-font-animation : the element links a CodePen by Michelle Barker (codepen.io/michellebarker/pen/bPEWGK): read its CSS for axis animation.

## Fits and fails

Fits: type foundries, magazines and editorial, studios and agencies, festivals and events, museums and galleries, music, designer portfolios, launch pages with a short message. Fails: dense apps, shops with many SKUs, long forms, health and government (use static weights there), long product names on narrow phones.

## Slop traps

- A different font on every line; a gradient on the text; Inter at 12vw as the whole idea.
- Letters split into spans with no accessible text; scramble or glitch on every link; RGB-split.
- Stroke-only outlined headlines as the sole content (unreadable); outlined repeats are decoration only, `aria-hidden`.
- A marquee that never stops; looping typewriter heroes; pinned scroll sequences of eight screens for one sentence.
- Animated `font-size` (reflow and jank); weights that finish after the reader has gone.
- Huge type with nothing underneath it: no content, no action.
- Uppercase tracked labels over every block (banned).

## Starter tokens

```css
:root {
    --paper: oklch(0.96 0.012 95);
    --ink: oklch(0.15 0.01 90);
    --mid: oklch(0.5 0.012 90);
    --signal: oklch(0.54 0.2 30);

    --font-display: "Roboto Flex", "Anybody", system-ui, sans-serif;
    --font-text: "Hanken Grotesk", system-ui, sans-serif;
    --fs-display: clamp(3rem, 4rem + 12vw, 16rem);
    --lh-display: 0.88;
    --tracking-display: -0.04em;
    --fs-body: 1.0625rem;
    --lh-body: 1.5;
    --measure: 62ch;
    --ease-axis: cubic-bezier(0.2, 0.8, 0.2, 1);
    --dur-axis: 600ms;
}

@media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
        --paper: oklch(0.15 0.01 90);
        --ink: oklch(0.94 0.012 95);
        --mid: oklch(0.72 0.012 90);
        --signal: oklch(0.7 0.192 35);
    }
}

@media (prefers-reduced-motion: reduce) {
    :root { --dur-axis: 0ms; }
}
