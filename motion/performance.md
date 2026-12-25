# Motion performance: frame budget, properties, threads

Why a motion drops frames and how to fix it. Whether to animate, curves and durations: `craft/polish.md`. Measuring on a page: `scripts/perf.mjs` on a production build (load, frame times per section and on scroll, GPU ms per canvas), `scripts/frames.mjs` (slowed frame capture), then the DevTools Performance panel.

Performance is not a polish pass applied after the motion is good: 30 fps with the right easing still reads as broken. The developer's laptop is the least representative device the page will meet; the bar is a mid-range phone.

## Symptom table (start here)

| Symptom | Fix |
| --- | --- |
| Animation stutters | Animate `transform` / `opacity`, not `width`, `height`, `top`, `margin` |
| Shadow animation is choppy | Animate `opacity` of a pseudo-element that holds the final shadow, or `filter: drop-shadow()` (Chrome composites `filter`; measure elsewhere) |
| Jank only during navigation or loading | Move the motion to CSS or WAAPI so it runs off the main thread |
| Motion `x` / `y` drops frames | Motion 14.2+, or animate the full `transform` string |
| Hand-rolled animation drops frames in React | Write to `ref.current.style`, never to state |
| Drag gets laggier as the list grows | Stop animating an inherited CSS variable; set `transform` on the element |
| Blur transition lags (Safari first) | Animated `blur()` under 20px, 2 to 5px is enough to soften a crossfade |
| Unexpected properties animate | Replace `transition: all` with named properties |
| Element shifts 1px when motion starts or ends | `will-change: transform` on that element, only once you see it |

## Frame budget

60 fps gives 16.7 ms per frame, 120 Hz gives 8 ms (most phones, many laptops): design against 8. One layout pass on a complex page can take over 100 ms, a dozen missed frames. Two things decide the budget: what you animate (cost per frame) and where it runs (what else can block it).

## What you animate: three tiers

| Tier | Properties | Cost |
| --- | --- | --- |
| Composite only | `transform`, `opacity` | cheapest, own layer |
| Paint + composite | `box-shadow`, `border-radius`, `color`, gradients (`@property`) | no re-measuring, a redraw every frame |
| Layout + paint + composite | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width`, `font-weight` | one growing element moves everything near it |

Swap down a tier:

| Instead of | Animate |
| --- | --- |
| `width` / `height` / `padding` to grow | `scale()` (scales children too, keeps the layout slot) |
| `top` / `left` / `margin` to move | `translate`; percentages are relative to the element's own size, so `translateY(100%)` fits any content |
| `display` / `visibility` swap | `opacity`, then `visibility: hidden` at the end so it stops taking clicks |
| `box-shadow` | see the symptom table |
| a sidebar's `margin-left` | `translateX`: the margin re-lays out the whole page 60 times a second |

Layout properties are tolerated for an accordion (no transform equivalent): keep it under 250 ms, measure the content height in JS or use `grid-template-rows: 0fr` to `1fr`, never animate to `auto`. `clip-path` and `filter` are gaining compositor support; treat them as paint until you measured the case (large hero images first).

Weight changes on a variable font re-lay out text each frame: contain it (`text-and-type.md` section 2).

## Where it runs

JavaScript always runs on the main thread. A `requestAnimationFrame` loop competes with hydration, fetches and scripts: when the thread is busy the frame is late.

| Driver | Thread |
| --- | --- |
| JS + rAF (GSAP, Motion layout animations) | main thread, always |
| WAAPI `element.animate()`, Motion `animate()` and `motion/react` components | can be accelerated |
| CSS transitions and keyframes | can be accelerated |
| CSS scroll-driven timelines on `transform` / `opacity` | compositor (`scroll-driven.md`) |

"JS" and "main thread" are not synonyms: a library that hands off to WAAPI can be accelerated, a rAF loop cannot. Reliably accelerated: `transform`, `opacity`. Gaining: `filter`, `clip-path`, `background-color`.

The case to watch is motion that plays while the page does heavy work: page transitions, a tab indicator during navigation, anything beside data fetching or hydration. A Framer Motion shared-layout tab indicator dropped frames on a dashboard exactly while the next route loaded; a CSS animation fixed it. Rule: motion that plays during navigation or loading is CSS or WAAPI.

Motion hands `opacity`, `transform`, `clip-path` and `filter` to WAAPI. Its `x`, `y`, `scale`, `rotate` shorthands are combined into one accelerated transform from Motion 14.2 (earlier: main thread under load; the string form is accelerated in every version):

```tsx
<motion.div animate={{ x: 100 }} />                          {/* 14.2+: accelerated */}
<motion.div animate={{ transform: "translateX(100px)" }} />  {/* accelerated in every version */}
```

Always on the main thread, in every version: `layout` and `layoutId`, `onUpdate`, `transformTemplate`, inertia, values driven every frame by a motion value (drag, `useTransform`). Acceleration is progressive enhancement: browsers decline it under conditions that change between versions (Chrome historically did not accelerate percentage transforms). Keep `translateY(100%)` for unknown sizes anyway: correctness beats a best-effort optimization.

## React: do not animate through state

Libraries animate outside the render cycle. The trap is a hand-rolled loop that calls `setState` per frame: one re-render every 16.7 ms blows the budget alone.

```ts
// one re-render per frame: drops frames
setY(nextY);

// no re-render
ref.current.style.transform = `translateY(${nextY}px)`;
```

Look for state updates inside `requestAnimationFrame`, `pointermove`, `scroll` and drag handlers (`pointer-and-cursor.md` rule 4 uses the same pattern).

## Two traps that look correct

Both use `transform` and still drop frames.

- **Inherited CSS variables.** A drawer's drag got laggy past about 20 items with no re-render: the drag distance was written to a variable that `translateY()` read. Variables inherit, so one write restyles every descendant, and the cost grows with content. Write `transform` on the element itself. A one-shot entrance may set a per-item `--delay` or `--i`; per-frame values may not go through an inherited variable on a large tree. Suspect this whenever a `transform` animation degrades as content grows.
- **Blur.** Animated `filter: blur()` is expensive, worst in Safari: under 20px.

## `will-change`

A browser can hand an animation from CPU to GPU mid-flight, which can shift the element by 1px at the start or end. `will-change: transform` promotes it up front so no hand-off happens.

- Add it only after you see the shift or measured dropped frames: elements animating `transform` or `opacity` are promoted already, so on the common path it does nothing, and every layer costs GPU memory.
- On the element that animates, never `*` or a large container.
- It earns its place on an expensive paint such as a large blurred element: promote it and keep the layer small, since a small layer composites cheaper than a full-screen one.

## CSS or JS?

No rule against JS animation: main-thread motion only suffers when the page is busy during it. The working split: CSS (or WAAPI) for predetermined motion and anything that plays while the page is busy; a spring library for interruptible, gesture-driven or exit motion. Tool choice: `library-choice.md`.

## Diagnosis order

Name the cause before changing code. "Added `will-change`, seems smoother" is not a diagnosis. Work down, ordered by how often each is the cause:

1. Which properties animate? Anything beyond `transform` / `opacity` is the first suspect: layout properties first, then `box-shadow` and `border-radius`, easy to miss. Expand `transition: all` and Motion shorthands into what they actually animate.
2. Does the jank coincide with a busy page (navigation, fetch, hydration, long task)? CSS or WAAPI.
3. Does React re-render per frame (state in rAF, pointer or scroll handlers)?
4. Does it get worse as content grows (inherited variable, too many nodes animating)?
5. Is a CSS variable animated at all, or Motion `x` / `y` / `scale` before 14.2?
6. Any animated `blur()` above 20px?
7. Still shifting or stuttering: `will-change: transform` on the animating element.

Confirm with a recording, not by feel: the Performance panel for dropped frames and long tasks, the Animations panel to slow it down, a mid-range phone over remote debugging. Desktop CPU throttling models a slow CPU, not a weak GPU or a small memory budget. Say which findings you verified from code and which still need a device recording.

Report each finding as `element, file:line, cause (which of the seven), before, after, verified from code or needs device`, layout before paint, busy-main-thread before idle.

Adapted from animation-performance by Emil Kowalski (MIT).

## WebGL that does not freeze the page

Measured on the exaload home page, 2026-12-25: a raymarched block took 84 ms per frame on an integrated Intel chip and 3 ms on the RTX 4070 beside it. Always run `GPU=intel` (or another weak chip) before calling a scene smooth.

- **Do not load a 3D library for one draw call.** A field of points or a fullscreen shader needs about 80 lines of plain WebGL; three costs about 130 KB compressed. To prove the port, seed `Math.random` before the points are made, freeze the scene, and compare both screenshots pixel by pixel. Handle `webglcontextlost` (`preventDefault`) and `webglcontextrestored` yourself: three did it for you.
- **Any question to the driver after a compile waits for its answer**, `getExtension` included. Ask for `KHR_parallel_shader_compile` first, link, then poll `COMPLETION_STATUS_KHR`. In three: `await renderer.compileAsync(scene, camera)` and `renderer.debug.checkShaderErrors = false` in production.
- **The first draw can compile again** (Vulkan). Draw once, `fenceSync`, poll the fence, and only then show the canvas.
- **Never time with `readPixels`**: it held the page for 2 s behind a busy queue. Use `EXT_disjoint_timer_query_webgl2`, read a few frames later, and move the resolution to hold a budget (10 ms at 30 fps). Without the extension, start at 0.6 of the resolution and drop it on late frames.
- **Start late**: after first paint for a hero, on approach (`rootMargin: 150%`) for the rest.
- **`failIfMajorPerformanceCaveat: true`**, with a still picture behind: software rendering takes seconds per frame.
- **Raymarching**: skip rays that miss a bounding box, read 3D noise from a 256px texture (one fetch, green the layer, red the layer above), add noise to the distance only near the surface.
