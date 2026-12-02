# Artistic and experimental

Art-led sites: a shader, a drivable world, a type specimen as a landscape, an anti-grid collage. The experiment is allowed to be the page, but a plain path to the content always exists next to it.

## World it borrows from

Creative coding (Codrops tutorials, shader studies), gallery and exhibition sites, studio portfolios built on WebGL, game-like portfolios. Checked live:
- Bruno Simon's portfolio: a Three.js world you drive. The usable path is the model: WASD or arrows, mobile gestures, gamepad all documented in a Controls panel, an "I'm stuck!" respawn button, and a text menu (Home, Options, Controls, Achievements, Behind the scene) that works without driving.
- Studio Blunt: a header switch "Projects: List / Grid / 3D" on a `#e7e5e1` ground with Brockmann at 14px. The same content in three views, text first.
- Lusion: a loading counter into a scroll-driven 3D story, but the DOM header (Home, About us, Projects, Let's talk, Menu), the 12-project list, the address and newsletter are all plain text links.
- Stripe Press: a 3D book you can open inside a rounded painting, with a normal catalog marquee and cart chrome: WebGL as one object, not the whole site.
- Awwwards "Experimental" category (https://www.awwwards.com/websites/experimental): a current directory of what jurors reward; browse it for ideas, then apply the path rules below.

## Character

Inventive, tactile, deliberate, strange, precise. Not: noisy, glowy, "futuristic". A concept you can say in one sentence without styling words ("the page is a record you scrub") or it is only an effect.

## Keep a usable path (non-negotiable)

1. Real content and navigation are DOM: `h1`, `nav`, links, text. The canvas is `aria-hidden="true"` and decorative or interactive-on-top.
2. A view switch like Studio Blunt's: Scene / List, remembered in the URL (`?view=list`). Default to List on `(pointer: coarse)`, `prefers-reduced-motion: reduce` and when WebGL2 is missing.
3. A "Skip the scene" link is the first focusable element. Controls are documented on the page (Bruno Simon's panel) and have keyboard parity.
4. No blocking loader: text and nav show at once; a counter is branding, capped at about 2 seconds, with a skip.
5. Every state has a URL (deep links, back button works). Use the View Transitions API for view changes.
6. Performance: lazy-load the scene (`next/dynamic` with `ssr: false`), cap DPR at 1.75, pause on `document.hidden` and when offscreen, render one still frame for reduced motion. Budget about 1.5MB gzip for the scene chunk.
7. Never put reading text on an animating field: give it a solid plate with 4.5:1.

## Type

| Role | Face (free) | Setting |
| --- | --- | --- |
| Display (width axis as motion) | Anybody (wdth 50-150, wght 100-900), Bricolage Grotesque (opsz, wdth), Unbounded, Syne 800 (Google) | `clamp(3rem, 1rem + 12vw, 14rem)`, line-height 0.85-0.95, tracking -0.04em; animate `font-variation-settings: "wdth"` |
| Display, serif | Fraunces italic (WONK 1), Bluu Next, Daubenton (Velvetyne; check each licence file) | one weight, big size, tight leading |
| Text | Instrument Sans or system-ui | 16-18px/1.5, measure 60ch |
| Mono | Fragment Mono, Martian Mono (wdth), Geist Mono, DM Mono | 13px/1.4, tabular |
| Velvetyne | Sporting Grotesque, Terminal Grotesque | libre fonts, credit the designer as the foundry asks |

Scale contrast 1 : 3 : 12 (body, subhead, display); extreme jumps are the style. Rotate only display lines, at most +/-4deg; text stays horizontal. A variable axis moving with scroll or pointer (`animation-timeline: scroll()` on `wdth`) is a better "effect" than a glow.

## Color

The artwork supplies color: extract two colors from the central piece and replace these defaults. Defaults: a blue-black void, a warm paper, one hot signal, an optional highlighter.

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| void | oklch(13% 0.025 280) | #060611 | base |
| paper | oklch(95.5% 0.008 100) | #f1f0ea | 17.65 on void |
| dim | oklch(68% 0.02 280) | #9597a5 | 6.96 on void |
| signal | oklch(64% 0.21 38) | #ef4c00 | 5.47 on void; 3.22 on paper (large text only) |
| signal dark | oklch(50% 0.17 35) | #af2f09 | 5.69 on paper |
| acid | oklch(91% 0.2 118) | #d6f231 | 15.94 on void; void text on acid 15.94 |

Two-ink thinking: one ground, one figure, one signal. No glow, no blur halo, no purple-pink wash.

## Layout and grid

- Anti-grid, with an invisible system: choose one alignment line (left edge at 8vw) that something always touches; sizes from the 1:3:12 scale; gaps from 8px multiples.
- Overlap without absolute positioning: `.stack { display: grid } .stack > * { grid-area: 1 / 1 }`, then `translate` and `z-index` offsets. DOM order stays reading order.
- Type over image is allowed for display lines only; body copy sits in clear paper areas.
- A page can be a single canvas plus a fixed text rail (nav top-left, view switch top-right, a credits line bottom), the rest drawn by the scene.
- On phone, linearize: one column, the scene shrinks to a 4:5 hero, the List view is the default.

## Components

- Nav: text links, 14px, always visible; the Menu overlay may be theatrical but is reachable by keyboard and closes with Escape.
- View switch: a radio group (`role="radiogroup"` with three buttons using `aria-pressed`), labels "Scene", "List", "Grid".
- Buttons: bare text with a 1px underline or a 1px outlined rectangle; hover moves one letter-spacing step or the `wdth` axis, 160ms.
- Fields: underline fields, 56px high, `outline: 2px solid var(--signal)` on focus; a numeric readout of any scrubbed value beside the control.
- Cards: none; projects are lines in a list that reveal a media preview on hover and focus, and are links on touch.
- Footer: addresses, email and newsletter as text (Lusion does), no canvas.

## Motion

Slow fields, quick controls. Time uniforms scale 0.05-0.2 of seconds; pointer smoothing is framerate-independent damping, `value += (target - value) * (1 - Math.exp(-6 * dt))`; scroll progress from CSS `animation-timeline: scroll()` where possible; view changes with `document.startViewTransition` over 450ms `cubic-bezier(0.16, 1, 0.3, 1)`. Custom cursors only for `(pointer: fine)`, never the sole indicator of a link. No scroll-jacking, no autoplay sound, no motion on text that must be read. Reduced motion: freeze the time uniform, ignore the pointer, show a still.

## Imagery

Generative output from your own code (shader, canvas, SVG), dithered or halftoned photographs (own, or open-access artworks: Met Open Access, Rijksmuseum, Art Institute of Chicago and Cleveland Museum of Art publish CC0 images; credit anyway), CC0 3D assets (Poly Haven). Treatments: threshold, dither, duotone via SVG `feColorMatrix`. No AI images. A shader that earns its place has a concept (a record, a tide, a printing plate), a limited palette and a still that stands alone.

```glsl
#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_time;   // seconds * 0.1; frozen when motion is reduced
out vec4 o;

float h(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_res.y;
    float v = 0.5 + 0.5 * sin(uv.x * 6.0 + u_time) * cos(uv.y * 5.0 - u_time * 0.7);
    float d = step(h(floor(gl_FragCoord.xy / 3.0)), v);   // 3px noise dither, two inks
    o = vec4(mix(vec3(0.024, 0.024, 0.067), vec3(0.945, 0.941, 0.918), d), 1.0);
}
```

## Scene gate (React, strict TS)

```tsx
"use client";

import { useSyncExternalStore } from "react";

type SceneMode = "scene" | "static";

const REDUCED = "(prefers-reduced-motion: reduce)";
let webgl2: boolean | null = null;

function hasWebgl2(): boolean {
    webgl2 ??= document.createElement("canvas").getContext("webgl2") !== null;
    return webgl2;
}

function subscribe(onChange: () => void): () => void {
    const media = window.matchMedia(REDUCED);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

function getSnapshot(): SceneMode {
    return window.matchMedia(REDUCED).matches || !hasWebgl2() ? "static" : "scene";
}

export function useSceneMode(): SceneMode {
    return useSyncExternalStore(subscribe, getSnapshot, () => "static");
}
```

Render the List view when the mode is `static`, and mount the canvas component only when it is `scene`.

## References

- https://bruno-simon.com : controls documented, text menu, "I'm stuck" respawn, a world that is also a portfolio.
- https://studioblunt.com : the same work in List, Grid and 3D from a header switch.
- https://lusion.co : 3D storytelling with a plain DOM header, project list and footer contacts.
- https://press.stripe.com : one 3D object inside a normal shop.
- https://www.awwwards.com/websites/experimental : directory of current experimental sites.
- https://tympanus.net/codrops/ : tutorials with source for the shader and layout techniques.

## Fits and fails

Fits: art and design studios, galleries and exhibitions, musicians and labels, festivals, creative-dev portfolios, experimental publishers, launches where the experience is the product. Fails: checkout, health, government, documentation, anything search-critical unless the DOM carries the content, low-power and accessibility-critical contexts.

## Slop traps

- A purple-pink aurora or fluid shader behind a centered "creative developer" headline; a floating glass torus or chrome blob; a galaxy of particles.
- A cursor trail, a custom cursor on touch, scroll-jacking, a 0-100 counter that blocks content for 6 seconds.
- Dark plus neon purple plus glow; 200px headlines at low contrast; everything draggable.
- "Experimental" with no concept: if you cannot say the idea without styling words, delete the effect.

## Starter tokens

```css
:root {
    --void: oklch(13% 0.025 280);
    --paper: oklch(95.5% 0.008 100);
    --dim: oklch(68% 0.02 280);
    --signal: oklch(64% 0.21 38);
    --acid: oklch(91% 0.2 118);
    --font-display: "Anybody", system-ui, sans-serif;
    --font-body: "Instrument Sans", system-ui, sans-serif;
    --font-mono: "Fragment Mono", ui-monospace, monospace;
    --edge: 8vw;
    --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
    --t-view: 450ms;
}

body {
    background: var(--void);
    color: var(--paper);
    font: 400 1.0625rem / 1.5 var(--font-body);
}

.stack {
    display: grid;
}

.stack > * {
    grid-area: 1 / 1;
}

h1 {
    font: 800 clamp(3rem, 1rem + 12vw, 14rem) / 0.9 var(--font-display);
    font-variation-settings: "wdth" 100;
    letter-spacing: -0.04em;
    margin-inline-start: var(--edge);
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: scroll()) {
        h1 {
            animation: widen linear both;
            animation-timeline: scroll(root);
            animation-range: 0 60vh;
        }
    }
}

@keyframes widen {
    to {
        font-variation-settings: "wdth" 150;
    }
}
```

Pair with `motion/performance.md` (frame budget), `motion/principles.md` and the `craft/unslop.md` moment test.
