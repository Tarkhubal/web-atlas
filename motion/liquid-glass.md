# Liquid glass

A draggable glass tile on a hero that bends the real photo and headline under it. Four looks, each measured frame by frame from reference clips: prism warp, deep dome, clear crystal, frost veil. Slop-prone: `craft/unslop.md` says frosted glass needs something meaningful behind it and refraction needs a subject to bend. So: only on a hero with a photo or big type underneath, one tile, never a grid of glass cards, never over a flat background (glass over nothing is a pale blob). Pair with `motion/hero-effects.md`; the other effects there go in the backdrop, the glass goes on top.

The engine is `liquid-glass.js` (WebGL 2, no dependency, MIT, about 1,500 lines) with its `liquid-glass.d.ts`. Both ship in `components/liquid-glass/`: copy them from there next to the component that uses them (not `public/`: the component imports the file). Never re-tune a look by eye: its numbers are measured, and a re-tuned look stops being that look.

## The four looks

Lengths are shares of the tile's side.

| Look | What it does to the page under it | Pick it when |
| --- | --- | --- |
| `prism` | The middle third is true. The outer third on each side bends toward the centre, red most and blue least, so edges fan into a rainbow at the rim | The glass is the showpiece over big type with hard light and dark edges |
| `dome` | Heavy blur (9.6%) in the middle, the rim shows the page sharp and bent like crystal's rim. It does not magnify: letters look bigger only because they are that blurred | A thick, soft object over a photo, nothing under it needs reading, and the headline's upright strokes are at least 11% of the tile |
| `crystal` | The middle 62% is exactly true. The outer 19% squeezes the page, its outermost 8% shows the band just inside it again, mirrored: letters bend hard at the rim | People must read what is under the glass |
| `frost` | Even blur (4.1%), no bend at all | Text or buttons sit on the glass, or it goes over live UI |

```
What is the glass for?
+- Text or controls sit ON it -> frost
+- Something must stay readable THROUGH it -> crystal
+- Decoration over big type
|   +- type on flat or dark ground -> prism
|   +- upright strokes at least 11% of the tile (black weight, set very large) -> dome
|   +- anything else -> frost
+- Cannot say -> frost, or prism if the page exists to impress
```

Why: the looks differ in what survives. Frost keeps what is on it legible by removing the detail behind it; crystal keeps what is under it legible by bending only the rim; prism and dome trade legibility for spectacle. Dome blur is 9.6% of the tile, and narrower strokes melt into it: Bodoni Moda 800 set very large is 12% and reads as soft shapes, Inter 700 at the default tile size is 8% and turns into a flat block. Most headlines come out 7 to 11%.

## Route

```
What does the glass move over?
+- A hero: photo or gradient, scrims, headline text -> WebGL route (all four looks)
+- Live UI: forms, buttons, scrolling lists, video, maps, iframes -> frost veil in CSS (below)
+- Both on one page -> WebGL on the hero, CSS frost on the live UI
```

Why: a browser never hands a script the page's pixels, so WebGL can only bend what the engine redraws into its canvas. CSS `backdrop-filter` blurs live content, which is frost veil. Never promise prism, dome or crystal over live UI.

## Mark the hero

Plain HTML: `data-glass="<look>"` on the hero element and the script at the end of `<body>`; it attaches itself. Options as attributes: `data-glass-mode`, `data-glass-size`, `data-glass-at="x,y"`.

```html
<section data-glass="crystal">
    <img data-glass-layer src="photo.jpg" alt="" crossorigin="anonymous">
    <h1 data-glass-layer>Clear crystal</h1>
    <nav>...</nav>
</section>
<script src="liquid-glass.js"></script>
```

React and Next.js: no `data-glass` attribute (it would attach twice); attach on mount, destroy on unmount; the file starts with `'use client'`. Tested under React 19.3 StrictMode in a development build, unmounted before the engine loaded, and with `tsc --strict`.

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Glass, Look } from "./liquid-glass.js";

export function GlassHero({ look, children }: { look: Look; children: ReactNode }) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const hero = ref.current;
        if (!hero) return;
        let glass: Glass | undefined;
        let gone = false;
        import("./liquid-glass.js") // sets window.LiquidGlass
            .then(() => window.LiquidGlass.attach(hero, { look }))
            .then((attached) => {
                if (gone) attached.destroy();
                else glass = attached;
            })
            .catch((error: unknown) => console.error(error));
        return () => {
            gone = true;
            glass?.destroy();
        };
    }, [look]);

    return <section ref={ref}>{children}</section>;
}
```

- `data-glass-layer` on the photo (an `<img>`, or the element with the CSS background), on every scrim over it, and on each text block the glass should bend. The page's and the hero's own backgrounds are always drawn.
- Leave nav, buttons and inputs unmarked: they stay above the glass and keep their clicks, the tile slides under them. Marked text cannot be selected (links inside it work).
- When marked text, images or styles change later (rotating word, carousel, dark-mode switch), call `glass.refresh()` after each change or leave that element unmarked: the marked element is invisible, so without a refresh the page keeps showing the old one. A resize or a font load redraws by itself.
- The engine sets `isolation: isolate` on the hero (and `position: relative` if static) and puts its canvas at `z-index: -1`. In the frosted fallback the tile floats over everything in the hero and clicks pass through it.
- The tile is decoration: no keyboard path moves it, so nothing the visitor needs may depend on it. Where WebGL 2 is missing, a cross-origin photo has no CORS, or the engine finds a paint it cannot redraw, the page keeps its own DOM and shows a frosted CSS tile, with the reason in the console. Never a wrong redraw.

What the redraw covers: backgrounds (colours, `url()` pictures, linear and radial gradients, sized, positioned, repeated), `<img>`, text with shadows and strokes, gradient-clipped text, one uniform solid border, outer box shadows, opacity, blend modes, filters. Safari's canvas has no filters, so the engine redoes brightness, contrast, saturate, grayscale, sepia, invert, opacity and hue-rotate by hand; `blur()` or `drop-shadow()` make Safari fall back. Fix a fallback from this table:

| The page has | Do |
| --- | --- |
| `blur()` or `drop-shadow()` filter on a marked element | Bake it into the picture, or use a marked overlay (a `div` with a semi-transparent background) |
| A cross-origin photo | Host it same-origin, or `crossorigin="anonymous"` plus `Access-Control-Allow-Origin` |
| Something behind the hero that is not its own or an ancestor's background (fixed layer, canvas, video) | Move it into the hero as a marked element; the glass cannot see it |
| A `::before` or `::after` overlay on the hero | Make it a real element and mark it, or it paints over the glass |
| Underline, SVG icon, pseudo-element, mask, rotation, inset shadow or uneven border inside a marked element | Move that part out of the marked element; unmarked, it sits above the glass |
| `font-feature-settings` or `font-variation-settings` on the headline | `normal` on the marked text |
| Headline with a width axis (`font-stretch` not 100%) | Load only the width the headline uses: Safari's canvas stretches the normal one |
| Video or animated background under the glass | Keep the glass off it: the redraw is a still |
| Page opened from `file://` | Serve over http; Chrome treats the photo as cross-origin |

## Size and place

- Leave the size at its default: the smaller of 28.17% of the hero's shorter side and 2.6 times the cap height of the headline, clamped to 96 to 360 px. Each look shows only through what it bends at the rim (19% for crystal and dome, 32% for prism), so the letters must fill at least 38% of the tile. With 48 to 84 px headlines the tile comes out 96 to 150 px: for a bigger glass, enlarge the headline, never the tile alone.
- It rests on the upper right of the headline, half over the type. Move it with `at` (fractions of the hero) only to keep it off a face or product, or onto ground its look needs:
    - `crystal`: dark ground behind light type (or light behind dark) wherever the tile travels. On flat pale paper it shows only by its thin rim and vanishes at phone size.
    - `dome`: letters in strong contrast with the ground (cream Bodoni Moda 800 on dark water), besides the 11% strokes.
    - `frost`: a busy photo behind it. Never frost over frost, fog or noise: nothing to stand out against.
    - `prism`: hard light and dark edges under the rim. A soft photo gives muddy fringes.

## Motion

| `mode` | Use it for |
| --- | --- |
| `drag` (default) | Press the tile and drag it |
| `follow` | A lens that follows the mouse on desktop and glides home when it leaves; touch still drags |
| `demo` | A showcase: one lap round the headline every 4.6 s until someone grabs it. Loops beside type, so never on a content page; stays still under reduced motion |

Never change the motion numbers: press to 0.945, lift to 1.044, landing squash 0.965, tilt 0.142 degrees per unit of sideways speed, at most 3.25 degrees. The feel is the point.

## Frost veil in CSS

For live UI, or as the fallback you ship yourself. Set `--side` to the element's shorter side in px; every length is the measured look's, scaled to it. Remove the element's own background, border, border-radius and box-shadow (or load this CSS after the page's): any one of them covers the veil.

```css
.liquid-frost {
    --side: 280px;
    border-radius: calc(var(--side) * 0.2311);
    background: rgb(255 255 255 / 0.059);
    -webkit-backdrop-filter: blur(calc(var(--side) * 0.0411));
    backdrop-filter: blur(calc(var(--side) * 0.0411));
    box-shadow:
        inset 0 0 0 calc(var(--side) * 0.008) #fff,
        inset 0 calc(var(--side) * -0.0195) calc(var(--side) * 0.0255) rgb(255 255 255 / 0.551),
        inset 0 calc(var(--side) * 0.0088) calc(var(--side) * 0.0152) rgb(255 255 255 / 0.903),
        0 calc(var(--side) * 0.1241) calc(var(--side) * 0.184) rgb(0 0 0 / 0.172),
        0 calc(var(--side) * 0.0238) calc(var(--side) * 0.0335) calc(var(--side) * 0.0026) rgb(0 0 0 / 0.11);
}

/* No backdrop-filter: a milkier tile keeps what sits on it readable. */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .liquid-frost {
        background: rgb(255 255 255 / 0.55);
    }
}
```

It frosts whatever is painted behind it; its content stays live. Text on it keeps 4.5:1 against the frosted result, measured (`scripts/contrast.mjs`). Tested in Chrome; Playwright's Firefox and WebKit builds do not paint `backdrop-filter` in screenshots on any page, so say the blur is unchecked in Safari and Firefox unless you looked.

## Check before handing over

1. `DESKTOP=1 node <atlas>/scripts/shot.mjs <url> <prefix>` and the phone run: read the frames. Inside the tile, letters bend at the rim (prism, dome, crystal) or blur evenly (frost). Under a dome they must still show as soft shapes: a flat gradient block means the letters are too close in tone to the ground.
2. At 390 px the tile's rim stands out from the page. If not, change the ground under it (above), never the look's numbers.
3. Console clean: no fallback reason printed. The redraw must match the page: a different page under the glass means a marked element carries a paint the engine redid wrong.
4. Drag it by mouse and by touch: it presses, lifts, tilts and lands. Under reduced motion `demo` stays still.

Adapted from charles-liquid-glass by Charles Liu (MIT). Looks measured from clips by Divan Raj.
