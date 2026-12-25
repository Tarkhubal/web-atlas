# Style: flat-slab sci-fi

Default choice for "futuristic" or "cyberpunk" on a product site. Full-bleed blocks of flat colour, cut like machined plates, around one physical 3D object. Fiction, CRT and HUD work stays in `cyberpunk-hud.md`; an agency showing live data stays in `sci-fi-clean.md`.

## World it borrows from

Game and AI sites of the 2020s, opened 2026-12-25:

- https://artificialanalysis.ai: the footer is one flat violet slab, its top edge steps down with a diagonal.
- https://www.cyberpunk.net: full-bleed flat yellow against black, stepped and torn edge, 88px display. No glow on the page itself.
- https://www.marathonthegame.com: flat acid panels, table-like footer, hazard stripes, 123px display on 15px text.
- https://www.anduril.com: black and grey slabs, image cells, 45px titles.

What they share: the colour block is the section, the edge is the ornament, the type is huge, the text is short. None needs a glow, a scanline or a glitch to read as the future.

## Character

Machined, blunt, exact, heavy, quick. Parts that close on each other.

## Type

One cut-cornered display face with weight (Chakra Petch 700, Oxanium, or the brand's own), at `clamp(3.5rem, 8.4vw, 10.5rem)`, line-height .84, tracking -0.045em. Section titles of one or two words. One plain grotesque for text at 1.1 to 1.6rem. No monospace needed.

## Colour

- Two dark grounds a step apart (void and plate), then one loud flat colour used as a whole section, once or twice per page.
- One cold or pale slab at most, only if the product has a cold subject.
- Ink on a loud slab is near-black, tinted with the slab hue: 7:1 or more. Secondary ink stays over 4.5:1.
- Order the slabs so the loud one never touches another loud one.

## The seam

The top edge of a slab rises over the previous block on part of its width. The percentages are registered, so the scroll can slide them.

```css
@property --seam-a { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
@property --seam-b { syntax: "<percentage>"; inherits: false; initial-value: 40%; }

.slab {
    --step: clamp(26px, 3vw, 58px);
    --run: calc(var(--step) * 1.62);
    position: relative;
    isolation: isolate;
    margin-top: calc(-1 * var(--step));
}

.slab::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--face);
    clip-path: polygon(
        0 var(--step),
        calc(var(--seam-a) - var(--run)) var(--step),
        var(--seam-a) 0,
        var(--seam-b) 0,
        calc(var(--seam-b) + var(--run)) var(--step),
        100% var(--step),
        100% 100%,
        0 100%
    );
}

.slab[data-seam="left"]::before { --seam-a: -10%; --seam-b: 36%; --from-a: -10%; --from-b: 4%; }
.slab[data-seam="middle"]::before { --seam-a: 30%; --seam-b: 66%; --from-a: 6%; --from-b: 20%; }
.slab[data-seam="right"]::before { --seam-a: 62%; --seam-b: 110%; --from-a: 96%; --from-b: 110%; }

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .slab { view-timeline: --slab block; }

        .slab::before {
            animation: seam-close linear both;
            animation-timeline: --slab;
            animation-range: entry 0% entry-crossing 70vh;
        }
    }
}

@keyframes seam-close {
    from { --seam-a: var(--from-a); --seam-b: var(--from-b); }
}
```

- The clip sits on `::before`, never on the section: a clipped section cuts focus rings and popovers.
- Change the side at each section. The same step, smaller, returns on plates and on the recommended price cell.
- `clip-path` repaints: fine on one edge per screen, not on fifty cards.

## The object

One physical thing taken from the brand or the product, built in code, that returns in another state further down (exaload: the logo cube, then the same cube in ice). Each state is tied to something real: a block slides out for the service named beside it, ice melts with the number that sets the price.

- Assembly: parts come in from their own side and grow on the way, so none crosses the core or shows cut by the canvas edge.
- Mount after first paint, run on screen only, cap the pixel ratio, lower the resolution when frames run late.
- Keep a still rendered from the live scene for screens without WebGL. Do not paint it while the scene loads: it shows the end of the assembly before its start.

## Sections that fit

Board of plates of uneven size with a small live scene each; a working demo on the loud slab; a two-sided panel (what you see, what we see); prices as one strip of cells; a footer that is itself a slab with the last call to action.

## Slop traps

- Special corners on the first and last plate of a row that can wrap: the last one lands alone on line two with the wrong cut. Give every plate the same shape, and cap the row width so it breaks evenly (3 + 2, never 4 + 1).
- 16:9 only shots: add 1280x1024, 1560x1012 and 3440x1440, that is where rows wrap and lists cross a slanted cut.
- A prop from another world (a taped paper note) in a flat page: it reads as unfinished, not as a wink.
- Glow, glitch, scanlines, corner brackets, fake coordinates: they bring back the generic look.
- A seam on every small card.
- The same seam side twice in a row: it reads as a repeated background image.
- A loud slab with long text. Put the caveats in the questions.
- At 2560px, giant titles over 14px text: small sizes must grow too.

## Used by

- `web.exaload` home page, 2026-12-25 (`cases/exaload-home.md`).
