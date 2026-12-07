# WebGL scene host: poster first, three tiers, one canvas, readable text over it

What: one persistent three.js canvas fixed behind the whole site, mounted once in the root layout, that never sits on the loading path: an AVIF poster rendered from the scene is the first paint and the LCP image, the engine chunk loads after the first idle period, and the poster fades only once the canvas has drawn a frame. Three tiers decide what each device gets. Built on a portfolio, 2026-12-05/06 ("Orbital": Earth lit by the real sun, a camera flying between sections, see `camera-flight.md`).

Use when the scene carries meaning that a still cannot (live data, a real sun, a flight that maps the page). Not for decoration behind reading text: the awarded WebGL portfolios studied (Lusion, Harma, Robin) keep the heavy scene to an index, a carousel or the hero. Slop trap: a counter loader gating the page, a starfield canvas, a scene that runs at full speed behind a paragraph, no fallback but a grey box.

## DOM contract

The page and the scene talk through attributes only, so each side can be built and checked alone.

| Attribute | Set by | Meaning |
| --- | --- | --- |
| `[data-station="earth"]` | page section | a section the camera docks at (camera-flight.md) |
| `[data-station-anchor]` | element inside a station | the scene object must land on this element's centre |
| `[data-band]` | page block | an opaque block: when it covers the viewport, skip rendering |
| `.scene-poster` | `<picture>` in the hero | the still under the canvas |
| `.scene-fallback` | inline art (SVG, picture) | stands in for a 3D object; hidden, not removed, when the scene takes over |
| `html[data-scene=full\|lite\|poster]` | host | the tier |
| `html[data-scene-ready]` | host | the canvas has drawn its first frame |
| `html[data-still]` | pause toggle | freeze ambient motion (WCAG 2.2.2) |
| `html[data-poster-capture]` | host, `?poster=<id>` | capture mode for rendering posters |

## Tier gate

```ts
type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function hasWebGL2(): boolean {
    try {
        const gl = document.createElement("canvas").getContext("webgl2");
        gl?.getExtension("WEBGL_lose_context")?.loseContext(); // do not keep a probe context alive
        return gl !== null;
    } catch {
        return false;
    }
}

/** poster: reduced motion, saveData or no WebGL2; full: wide fine-pointer screen, 8 GB or unknown; lite: the rest. */
export function sceneTier(): "full" | "lite" | "poster" {
    if (typeof window === "undefined") return "poster";
    const nav: NavigatorHints = navigator;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData === true || !hasWebGL2()) return "poster";
    const wide = matchMedia("(min-width: 900px) and (pointer: fine)").matches;
    return wide && (nav.deviceMemory ?? 8) >= 8 ? "full" : "lite";
}
```

`deviceMemory` exists in Chromium only: a missing value means unknown, not low. Defaulting it to 4 sends every Firefox and Safari desktop to lite. Lite on this build shows the hero object only, then the inline fallbacks take over; phones get the canvas in the top 56svh, `position: absolute`, so it scrolls away with the hero and never sits behind text.

## Poster under the canvas

The server picks the poster (here day or night from the real sun, `camera-flight.md`), so the first paint already matches what the scene will draw:

```tsx
<picture className={`scene-poster ${styles.poster}`}>
    <source media="(max-width: 899px)" srcSet={`${poster}-780.avif`} type="image/avif" width={780} height={946} />
    <img src={`${poster}-1920.avif`} width={1920} height={1080} alt="" fetchPriority="high" />
</picture>
```

```css
.scene-poster { position: absolute; inset: 0; z-index: -3; pointer-events: none; }  /* canvas is -2 */
:root[data-scene-ready] .scene-poster { visibility: hidden; }
@media (prefers-reduced-motion: no-preference) {
    :root[data-scene-ready] .scene-poster { opacity: 0; transition: opacity 600ms var(--ease-out), visibility 0s linear 600ms; }
}
@media (min-width: 900px) {
    :root[data-scene="full"][data-scene-ready] .scene-fallback { visibility: hidden; } /* no reflow at hand-off */
}
.stage { position: fixed; inset: 0; z-index: -2; pointer-events: none; contain: strict; }
.stage[data-off] { opacity: 0; } /* pages with no station */
```

This corrects a first sketch (poster as the stage's `background`, canvas at `opacity: 0` until ready): a CSS background is found late by the preload scanner, while an `<img fetchPriority="high">` is the LCP candidate from the first byte. The host also fades the canvas in with WAAPI (`host.animate([{ opacity: 0 }, { opacity: 1 }], 600)`) in the same frame `onReady` fires, which is the frame the canvas holds when the browser paints next.

## Host component (client, in the root layout)

- `useEffect` once: read the tier, write `data-scene`, return early on `poster`. Then `requestIdleCallback` (a `setTimeout(1)` fallback for Safari) and only if the page has a `[data-station]`: `import("./engine/core/createScene")`. A failed import leaves the poster and fallbacks; nothing else breaks.
- A second effect on `usePathname()`: if the engine runs, call `handle.route()`; if it never started (first page had no station), wait for `document.activeViewTransition?.finished`, then a frame, then start when the new page has a station.
- Live data polled every 60 s while the tab is visible, plus once on `visibilitychange` if the last poll is older; a payload that fails a type guard reads as "no data", never as zero.
- A `MutationObserver` on `html[data-still]` freezes the scene from the site's pause button.

## Loop on demand

Render only when something changed: the frame callback returns whether it wants another frame, and the loop sleeps until `invalidate()` (scroll, pointer, resize, data).

```ts
export function runWhileVisible(el: Element, frame: (dt: number) => boolean): { invalidate(): void; stop(): void } {
    let intersecting = false, awake = true, stopped = false, handle = 0, last = 0;
    const tick = (now: number): void => {
        handle = 0;
        const dt = last === 0 ? 0 : Math.min((now - last) / 1000, 0.1);
        last = now;
        awake = frame(dt);
        schedule();
    };
    function schedule(): void {
        if (stopped || handle !== 0) return;
        if (intersecting && awake && document.visibilityState === "visible") handle = requestAnimationFrame(tick);
        else last = 0;
    }
    const io = new IntersectionObserver((entries) => { intersecting = entries.some((e) => e.isIntersecting); schedule(); });
    io.observe(el);
    const onVisibility = (): void => {
        if (document.visibilityState !== "visible" && handle !== 0) { cancelAnimationFrame(handle); handle = 0; last = 0; }
        schedule();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return {
        invalidate() { awake = true; schedule(); },
        stop() { stopped = true; cancelAnimationFrame(handle); handle = 0; io.disconnect(); document.removeEventListener("visibilitychange", onVisibility); },
    };
}
```

Frame-rate independent damping inside the frame: `value += (target - value) * (1 - Math.pow(0.88, dt * 60))`, snapped to the target under `1e-3` so the loop can sleep.

## Cost guards

- Pixel ratio `min(devicePixelRatio, 1.75)` on full, `1.5` on lite. Over each window of 60 rendered frames, if the mean frame takes more than 20 ms, multiply the render scale by 0.85, down to 0.6. Never scale back up within a visit (it would oscillate).
- `webglcontextlost`: drop `data-scene-ready` (the poster and fallbacks come back by CSS). Restore once; on a second loss stop the loop for the visit.
- One canvas, `antialias: true`, `alpha: true` with a transparent clear, so the page colour shows through where the scene draws nothing.

## Luminance clamp: readable text over a live scene

Text over a moving scene cannot be checked once; make it impossible to fail. Every fragment shader ends through `zoneClamp`, which caps luminance inside the text column (here the left 48% from 900px) to linear 0.027 (OKLCH L 0.30), so cream text keeps at least 4.5:1 whatever the camera shows.

```glsl
uniform vec4 uZone;       // x0, y0, x1, y1 in viewport fractions, y up
uniform float uZoneCeil;  // 0.027
uniform vec2 uViewport;   // drawing buffer size in px
vec3 zoneClamp(vec3 c) {
    vec2 p = gl_FragCoord.xy / uViewport;
    float e = 0.06; // soft edge outside the box: the whole box gets the full clamp
    float k = smoothstep(uZone.x - e, uZone.x, p.x) * (1.0 - smoothstep(uZone.z, uZone.z + e, p.x))
        * smoothstep(uZone.y - e, uZone.y, p.y) * (1.0 - smoothstep(uZone.w, uZone.w + e, p.y));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return mix(c, l > uZoneCeil ? c * (uZoneCeil / l) : c, k);
}
// main(): gl_FragColor = vec4(zoneClamp(color), 1.0); #include <colorspace_fragment>
```

Share one uniforms object across materials (`{ ...zoneUniforms, uLand: ... }`) and update `uViewport` from `renderer.getDrawingBufferSize()` on every resize and render-scale change. Scaling the colour keeps hue and saturation: the object reads as itself in shadow, not as a grey patch. Result on the build: `contrast.mjs` at 0 failures over the live scene at every station.

## Posters rendered from the live scene

Never a generated image. `?poster=<id>` puts the host in capture mode: full tier, a frozen instant, the camera parked on one station, `html[data-poster-capture] body > *:not([data-scene-canvas]) { visibility: hidden; }`, and `nextjs-portal { display: none; }` (the dev overlay landed in the first posters). A script shoots `/?poster=<id>` with `shot.mjs` at 1920x1080 and on the phone, then steps the AVIF quality down with sharp until each file fits its budget (80 kB wide, 35 kB phone) and writes the checked buffer as is.

## Checks

- WebGL off: launch Chromium with `--disable-webgl --disable-3d-apis` (`CHROME_BIN` pointing at a wrapper script) and shoot every page: poster and fallbacks must read alone.
- `scripts/frames.mjs` slows CSS and WAAPI only; the canvas keeps real time. Film a flight with `--rate 1 --every 40 --count 25`.
- Reduced motion: tier `poster`, no engine request in the network panel.
