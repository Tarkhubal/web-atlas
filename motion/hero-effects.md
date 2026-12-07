# Hero effects

Live effects on a hero that arrive one step at a time, each on top of the last, biggest change last: grain gradient, prism glass, depth-map parallax, background text, brush stroke, bend, god rays. Slop-prone: `craft/unslop.md` deletes parallax, glass and grain by default. This file is the exception, for a hero whose direction names a photographed subject, place or material (`layouts/heroes.md` form 17) and where each effect fills something the page lacks. Pair with `motion/liquid-glass.md` for a draggable glass tile. Numbers below come from blind tests of award-style heroes, each step judged against the step before it, at 1440 px wide.

## Rules

1. **State 0 is a finished page**: real business, clear in a second, already good. An effect cannot rescue a weak page.
2. **Each effect fills a gap.** Never over a finished photograph or over the type (a halftone over the photo read as "a muddy blob", window light on a wall already in sun as "an overlay"). Effects go in the backdrop, the light, the depth or empty space.
3. **They stack.** A later step never covers or cancels an earlier one (a dither that cancels the halftone, a stroke painted over the background text).
4. **Biggest change last**, ranked by how much of the frame changes at 390 px. Small: prism, bend, thin clouds, a small inscription. Medium: grain gradient over the backdrop, a giant word behind the subject. Large: depth parallax (zoom 0.1 to 0.28), god rays flooding the scene, a stroke that becomes the subject. A dependent effect comes after what it needs (rays after clouds).
5. **Visible within a second at 390 px**, or it does not count. A 30 px drift and a 4 px dither read as nothing.
6. **One idea per step**, named for what you see ("Brush stroke", not "motion blur"). Two effects only when they are one change in the world: the sun coming out (rays and their caustics), weather arriving (sky and clouds).
7. **No JS, no WebGL and reduced motion all show a finished page.** Effect layers are created by the script (never a base `opacity: 0` in CSS), every shader sits behind a feature check, reduced motion jumps to the last state and freezes whatever drifts. Pointer parallax is desktop only (`components/depth-photo/`).

## Pick

Read the hero in four lines first: subject, backdrop, light, the brand's world. Walk once and take every line that applies. Fewer than three: add in this order, background text, grain gradient, rays from a light the photo already shows.

```
Photographed subject that can be cut out?
+- yes: depth parallax, plus
|   plain wall or studio backdrop -> grain gradient (multiplied, texture stays)
|   open sky -> clouds
|   light that can come from behind or above -> god rays
|   a quarter of the frame empty beside it -> background text
|   glass belongs to the brand (optician, glassworks) -> prism
+- no, a scene (sea, mountains, city) -> clouds, whole-photo parallax, god rays
+- no photo, a sheet or print -> background text, bend, brush stroke
```

More than three: drop prism first, then the smallest. Brush and bend only on sheet, print or type-led pages: a stroke on a photo breaks rule 2, a bent photograph of a scene reads as "a curved monitor or a can label". Prism is the weakest: it lost to the page without it in every form tried ("window blinds", "a third texture behind her face", ribs over a flat wall "refract nothing").

## The ladder

Each effect is `apply(p)`, `p` 0 = page before, 1 = page after. Idempotent: set state from `p` alone, never by adding to the last call. Keep the whole ladder under 5 s (0.6 s wait, 0.7 to 1.0 s a step, 0.4 s gap): longer counts as moving content (WCAG 2.2.2). Colour and light ease with `soft` (light that snaps looks switched), things that slide in with `swift`.

```ts
export type Effect = { name: string; dur: number; ease: (u: number) => number; apply: (p: number) => void };

export const part = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

function bezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    return (x) => {
        let t = x;
        for (let i = 0; i < 8; i++) {
            const d = (3 * ax * t + 2 * bx) * t + cx;
            if (Math.abs(d) < 1e-6) break;
            t -= (((ax * t + bx) * t + cx) * t - x) / d;
        }
        return ((ay * t + by) * t + cy) * t;
    };
}
export const soft = bezier(0.45, 0, 0.2, 1);
export const swift = bezier(0.2, 0.8, 0.2, 1);

export function playLadder(effects: Effect[], delay = 600, gap = 400): () => void {
    effects.forEach((fx) => fx.apply(0));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        effects.forEach((fx) => fx.apply(1));
        return () => {};
    }
    let stopped = false;
    const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
    const run = (fx: Effect) => new Promise<void>((done) => {
        const t0 = performance.now();
        const step = (now: number) => {
            const u = Math.min(1, (now - t0) / (fx.dur * 1000));
            if (!stopped) fx.apply(fx.ease(u));
            if (u < 1 && !stopped) requestAnimationFrame(step);
            else done();
        };
        requestAnimationFrame(step);
    });
    void (async () => {
        await wait(delay);
        for (const fx of effects) {
            if (stopped) return;
            await run(fx);
            await wait(gap);
        }
    })();
    return () => { stopped = true; };
}
```

In React, call it in a `useEffect` after mount and return its stop function. To check one state by eye, add a dev-only `?state=n` that calls `apply(1)` on the first n effects and skips the play.

Layer order, bottom to top: backdrop photo, backdrop effects (gradient, clouds, rays), text behind the subject, the cut-out subject, front effects (glass pane, stroke), the interface. The interface type never moves with the picture. A layer that drifts runs past the hero (`inset: -6%`) by more than its drift.

## 1. Grain gradient

What: the backdrop takes the colours of the brand's light, with film grain: pale sand deepening to amber, a dusk sky. When: a plain wall, studio backdrop or new sky behind a cut-out. Over a textured wall, multiply so texture and shadows stay; as a new sky, normal blend under the subject. Slop trap: a grade over the photograph, a gradient into near-black under the subject's shadow, the subject's own skin hue right behind the head.

CSS version, no WebGL. The grain is still on purpose: moving grain shimmers and reads as noise.

```css
.sky {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(120% 90% at 12% 0%, #fbf1dc 0%, transparent 62%),
        linear-gradient(165deg, #f1d59b 0%, #e2ad5e 55%, #c98a3e 100%);
}

.sky::after {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.6;
    mix-blend-mode: soft-light;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

Reveal it as a circle growing from where the light comes (x, y as fractions of the hero; `clip-path` and `opacity` stay on the compositor):

```ts
export function bloom(el: HTMLElement, x: number, y: number, p: number): void {
    const { width, height } = el.getBoundingClientRect();
    const far = Math.hypot(Math.max(x, 1 - x) * width, Math.max(y, 1 - y) * height);
    el.style.opacity = String(part(p, 0, 0.5));
    el.style.clipPath = p >= 1 ? "none" : `circle(${p * far}px at ${x * 100}% ${y * 100}%)`;
}
// { name: "Grainy gradient", dur: 0.85, ease: soft, apply: (p) => bloom(sky, 0.9, 0.08, p) }
```

Numbers that passed (a portrait on a pale wall): four stops from pale sand `#fbf1dc` behind the head to amber `#c98a3e` at the foot; the clean page is the same wall desaturated (`saturate(0.12) brightness(1.24)`), so the step reads as "the wall gets its colour". On open sky keep noise under 0.4 (speckle at full size); multiplied into a texture it hides.

Shader version for shape control: `GrainGradient` from `@paper-design/shaders-react@0.0.82` (Apache-2.0, keep its LICENSE and NOTICE): `colors={["#fbf1dc", "#f1d59b", "#e2ad5e", "#c98a3e"]} colorBack="#c98a3e" shape="corners" softness={1} intensity={0.2} noise={0.75} scale={1.1} rotation={180} speed={0}`. Shapes: wave, dots, truchet, corners, ripple, blob, sphere. A new sky behind a cut-out: colors `#f3dcb4 #c9c7bd #7f9db6 #3e6488`, rotation 200, intensity 0.25, noise 0.25.

## 2. Prism glass

What: a framed pane of reeded glass in the scene, bending what lies behind it into ribs. When: glass belongs to the brand, beside the subject (never over a face or the type), over a backdrop with strong edges; never the last step. Bright, sharp edges behind it are what ribs need.

```tsx
<FlutedGlass
    image="/img/wall-under-pane.webp"
    size={0.62}
    distortion={0.78}
    distortionShape="prism"
    shape="lines"
    blur={0.03}
    edges={0.08}
    shadows={0.45}
    highlights={0.3}
    grainMixer={0.06}
    grainOverlay={0.04}
    colorShadow="#4a2a14"
    colorHighlight="#fff3d6"
    style={{ position: "absolute", right: "8%", width: "22%", height: "76%" }}
/>
```

`image` is a crop of the backdrop exactly as it lies under the pane, cut at build time, so the ribs bend the real wall. Rib width: `size = (200 - paneWidthPx / ribPx) / 195`. Make it an object: a dark frame edge with a 1.5 px sunlit line on the lit side, a soft shade beside it, the photo's own perspective. It slides in from the frame's edge, 0.7 s, `swift`. Never over anything that moves (parallax, drifting clouds): a still crop under a moving world shows a still world. The source repaints the texture from the live layer every frame; skip the pane rather than build that.

## 3. Depth-map parallax

What: the photo becomes a 3D scene; the subject comes forward and turns with the pointer against a still backdrop. Ship `components/depth-photo/` (WebGL 2, the `<img>` stays underneath). Numbers: shift 6% of the width (2% read as nothing), zoom 0.1 to 0.28 about the subject's base (this is what reads in a still), layers not in the photo (clouds, sky) drift 2 to 5% the other way. The type never moves (two critics asked).

- Shift 5.5% on a subject with no relief of its own "slides like a cut-out": keep relief inside the depth map.
- Backdrop within about two shifts of the subject bends with it. Smooth backdrops (sky, wall) hide it; rain, brick and leaves curl. Fixes in order: shift 0.03 and zoom at most 0.1; a narrower depth ramp; a clean plate of the backdrop with the cut-out moving over it.
- A cut-out on a new backdrop (a product on a generated sky) goes on a layer that covers the whole hero, so it has room to move and grow; leave room above it for the zoom.
- Where the photo's frame crops the subject, that edge stays past the hero's edge at the largest move: a straight slice in open sky gives the cut-out away.
- The source drifted on phones in a slow figure of eight. The atlas does not (looping motion beside text, 2.2.2): a phone shows the plain photo, so this is not a phone-visible step. Rank it by the desktop frame.

## 4. Background text

What: words from the brand appear behind the subject: an inscription on the sheet, a giant word behind a cut-out. The text layer sits between backdrop and cut-out; ink on paper multiplies. It arrives the way it was written, a wipe along the reading direction, 0.7 s, linear:

```ts
// left to right; top to bottom is inset(0 0 ${(1 - p) * 100}% 0)
const wipeIn = (el: HTMLElement, p: number): void => {
    el.style.clipPath = p >= 1 ? "none" : `inset(0 ${(1 - p) * 100}% 0 0)`;
};
```

- One line of real words in the brand's language (a motto, place, date, name). A calligraphy school used a four-character Japanese motto and a cinnabar seal pressed once the column was written.
- A giant word: set it as if the subject stepped in front afterwards, evenly spaced. The subject hides at most one letter of a word that stays readable (the middle V of VIVID). Never open a gap in the word for the subject (reads as type that stops for a head). When it grows with the subject, it passed every blind test ("type and image lock into one poster").
- Never a wall of repeated words ("wallpaper" that competes with the stroke), never a brush font for calligraphy.
- With a bend: the text sits on its own layer above the sheet, inside the flat middle.

## 5. Brush stroke

What: one stroke painted in a single move, fast where light, slow where it presses, lifting off dry; the ink stays. Sheet, print and type-led pages only. Source: a keyed picture of real brushwork (a scan of ink on paper where darkness becomes alpha, so dry streaks stay) laid along its path, plus a brush-tip layer riding the front of the ink. Cheap version: the picture on its own layer with `mix-blend-mode: multiply` so the ink soaks into the paper, revealed by a `clip-path` wipe along the stroke's direction (`wipeIn` above), 0.95 s, `linear` (the pace is in the picture).

- Never AI-generated strokes (atlas rule): scan your own or leave the slot empty and report it. Never a brush font ("critics spot it at once").
- Clear of everything earlier, and where nothing moves under it (on a bent sheet, inside the flat middle).
- A brush shown rests by the stroke's dry end ("so the brush didn't make the mark" at 130 px away), or lifts out of the frame.
- Never droplets or splatter ("clip-art splatter"), glossy highlights ("wet acrylic, not ink in paper"), a ruler-straight cut at one end.

## 6. Bend

What: a sheet (scroll, poster, label, ticket) curls away at both ends, edges bending in perspective, the middle flat. The source rolls a still picture of the sheet in WebGL (about 100 lines; the atlas has no equivalent): zone 0.22 and perspective 0.9 of the sheet's length, angle 80; turned-away ends fade toward the colour behind the sheet, never a flat brown ("dirt or a recessed box"). Each end pulls in about a third of its zone: make the sheet that much wider than the type column. A small change at 390 px, never the last step. Skip it unless the sheet is the subject.

## 7. God rays

What: shafts from a source you can name reach across the scene, and what they touch lights up. Own layer, screen-blended, masked to where light can fall. Static CSS version (tested; two periods so it does not look like a sunburst):

```css
.rays {
    position: absolute;
    inset: -4%;
    pointer-events: none;
    mix-blend-mode: screen;
    filter: blur(2px);
    background:
        repeating-conic-gradient(from 150deg at 28% -12%, #ffe6b866 0 0.9deg, transparent 0.9deg 5.3deg),
        repeating-conic-gradient(from 152deg at 28% -12%, #ffd59a55 0 1.8deg, transparent 1.8deg 8.9deg),
        radial-gradient(60% 80% at 28% -12%, #ffe6b855, transparent 70%);
    mask-image: linear-gradient(to bottom, #000 0, #000 25%, transparent 66%);
}
```

Step: `apply: (p) => { rays.style.opacity = String(part(p, 0, 0.6)); }`, 1.2 s, `soft`.

Shader version, `GodRays` from Paper. Sun in air from above the frame: `offsetX={-0.05} offsetY={-0.62} colorBloom="#ffd9a0" colors={["#ffe6b8cc", "#ffd59a99", "#fff4e080"]} density={0.35} spotty={0.25} midSize={0.2} midIntensity={0.8} intensity={1} bloom={0.6}`. Light through water: `scale={1.6} offsetX={-0.2} offsetY={-0.8} colorBloom="#9eeaf2" colors={["#ffffff8c", "#d6fbff73", "#9eeaf255"]} density={0.24} spotty={0.35} midSize={0} intensity={0.95} bloom={0.05}`. `speed` 0, or 0.4 for the first 4 s then 0 (a looping shaft beside text is ambient motion).

- Shafts show where they cross a mid-tone sky, not over white cloud; a source low on one side lit almost nothing.
- Fade before the edges and keep off the headline (rays lifted open water "to a milky haze"): a vertical mask full to 30%, gone by 68%, intersected with a soft hole round the headline. On a phone the headline moves, so the hole moves with it; a full hole took the step away, so dim to 35% there.
- When light should land on the subject (the biggest step in the tests), start from a photo already lit and ship a darkened twin for the earlier states, cross-faded (two stacked images, opacity). Darken the area toward the scene's shadow colour, never black, by about 0.78, with a mask white where the light lands. A photo shot dark cannot be lit this way: painted light is the fake glow critics call out.
- The light needs a reason the page states: "Now you can see the whole iceberg".

## Also

- Halftone dots on a backdrop shape only, never the subject ("a dull grey-and-navy silhouette"). Dither as a ground under small type, cells of 12 px or more (4 px reads as flat colour on a phone), rising from the opposite end to any halftone.
- Type-led hero with no photographed subject, as a light table (portfolio, 2026-12-03): ruled columns drawn down once (`clip-path: inset(0 0 100% 0)` to `inset(0)`, 1.4 s; 4 columns on a phone, 12 were a barcode), two radial safelights drifting 26 s and 34 s behind the type at 0.2 to 0.32 alpha, a 34rem lamp following the pointer by `translate` with a 700 ms transition (fine pointers only), still grain at alpha 0.13 or less (0.28 read as dirt). Masks fade the drifting layers before the hero's bottom edge, or the clip cuts them into a hard band. Loops run past 5 s: a "Figer le fond" button (`aria-pressed`, constant label) sets `html[data-still]` and `animation-play-state: paused`. The empty half of the frame took three crooked prints in paper borders, dealt in 140 ms apart; hovering an index row lifts its print with `.inner:has(.indexLink[data-print="x"]:hover) .print[data-print="x"]`.
- Water caustics over open water read as a swimming pool. Clouds: thin, high, cool, never brighter than the sky behind a white subject, masked off the logo and nav, no wind under a pointer parallax (it smears them).

## Check each step

At 390 px and at 1920x1080: name what changed within a second; is state n+1 better than n as a page, not only different; is everything earlier still there and uncovered; subject in frame and type readable over every effect; with the pointer at the four corners no cropped-edge strip shows and straight lines (rain, a horizon) stay straight. Shoot with `scripts/shot.mjs`, read frames with `scripts/frames.mjs` (`craft/polish.md`).

Adapted from charles-hero-effects by Charles Liu (MIT). Shader presets: Paper Shaders, Apache-2.0.
