# Reveals and masks

clip-path, mask-image, and `@property` driven gradients. Timing and curves: `craft/polish.md`. Trigger wiring (scroll, view transition): `scroll-driven.md`, `view-transitions.md`.

## Support

- `clip-path` basic shapes: Baseline widely available since January 2020 (MDN). `inset()`, `circle()`, `ellipse()`, `polygon()`, `path()`; `shape()` is the responsive successor to `path()` (percentages, custom properties). `shape()` support was not confirmed in this session: gate it with `@supports (clip-path: shape(from 0 0, line to 1px 1px, close))` and fall back to `polygon()`.
- `@property`: Baseline newly available since July 2024 (web.dev). Registered `<color>`, `<length>`, `<number>`, `<angle>` custom properties animate, which plain gradients cannot (browsers treat gradients as images).
- `mask-image` unprefixed: all current engines; keep `-webkit-mask-image` only if you target old Safari.

## 1. Clip-path wipe (the workhorse)

What: reveal by animating the visible area: `inset(0 100% 0 0)` to `inset(0)`.
Why it works: no pixel moves, so the image does not slide or distort; the picture is "uncovered", which reads as editorial and precise. Compositing cost is low for small areas but clip-path animation is a paint operation in many engines: measure on large hero images.
Use: image reveals, section dividers, curtain on a heading block, scroll-scrubbed headline.
Not: dozens of cards, text paragraphs.

```css
.image-reveal {
    clip-path: inset(0 0 0 0);
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .image-reveal {
            animation: uncover linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 70%;
        }

        .image-reveal img {
            animation: settle linear both; /* counter-scale: the image settles while it opens */
            animation-timeline: view();
            animation-range: entry 0% entry 70%;
        }
    }
}

@keyframes uncover { from { clip-path: inset(0 0 100% 0); } }
@keyframes settle { from { scale: 1.12; } }
```

Interpolation rule: both ends must use the same shape function and the same vertex count (`polygon` to `polygon` with equal points). `inset()` to `inset()` is the safest; `inset(... round 12px)` animates the corner radius too.

Variants:

- Circle from a point (click origin): `clip-path: circle(0 at var(--x) var(--y))` to `circle(150% at var(--x) var(--y))`. Used for theme toggles and view-transition reveals; set `--x/--y` from the pointer event.
- Diagonal wipe: `polygon(0 0, 0 0, 0 100%, 0 100%)` to `polygon(0 0, 120% 0, 100% 100%, 0 100%)`.
- Adam Argyle's transition.style catalog is built on clip-path transitions (page lists it as "easy transitions with clip-path"; fetch showed only that line).

Slop trap: every image on the page wipes in from the left on a 1 s timer. Pick the hero image or one gallery, once.

## 2. Mask-image gradients (soft edges, feathered wipes)

What: `mask-image: linear-gradient(...)` with a registered position: a feathered reveal and fades at scroller edges.
Why it works: a feathered edge reads as light or fog, not as a hard cut; masks also fade scroll containers without an overlay div that breaks on any background.

```css
@property --p {
    syntax: "<percentage>";
    inherits: false;
    initial-value: 120%;
}

/* Opaque up to (--p - 20%), fully transparent from --p: a 20% feather travelling left to right.
   At --p: 120% everything is opaque, at 0% everything is hidden. */
.feathered {
    mask-image: linear-gradient(to right, #000 calc(var(--p) - 20%), transparent var(--p));
}

@media (prefers-reduced-motion: no-preference) {
    .feathered { animation: feather 1.1s cubic-bezier(0.2, 0.7, 0, 1) both; }
}

@keyframes feather { from { --p: 0%; } }
```

Swap `animation-timeline: view()` for the time-based animation to scrub it with scroll.

Edge fade for a horizontal scroller (also used in `components/marquee`): `mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)`.

## 3. Animated angles: conic and linear gradients with `@property`

```css
@property --angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
}

.sweep {
    background: conic-gradient(from var(--angle), var(--ink) 0 8%, transparent 8% 100%);
}

@media (prefers-reduced-motion: no-preference) {
    .sweep { animation: spin 6s linear infinite; }
}

@keyframes spin { to { --angle: 360deg; } }
```

Good uses: a radial progress ring (`conic-gradient(var(--accent) var(--p), var(--track) 0)` with `--p` as a registered `<percentage>`, animate to the value), a one-time sweep highlight, a hand of a clock, a loader that is part of the product's metaphor.
Slop trap: the rotating conic gradient border (rainbow or purple-blue) around a card or a button. It is the most recognisable AI-landing-page glow. If you want an edge accent, use a static 1 px ring `box-shadow: 0 0 0 1px color-mix(in oklch, var(--ink) 12%, transparent)`.

Independent colors (web.dev `@property` article): register each color stop as `<color>` and animate them with different timings; the gradient changes as a mesh, not as a slider. Use at low chroma on a calm surface, never as full-bleed saturated rainbow.

Performance: animating a registered property that feeds a gradient repaints the element each frame (main thread). Keep the element small, keep one running at a time, pause off-screen, and stop it under reduced motion.

## 4. Text fill wipe

```css
.fill {
    --p: 0%;
    color: transparent;
    background: linear-gradient(90deg, var(--ink) var(--p), var(--ink-dim) var(--p)) no-repeat;
    -webkit-background-clip: text;
    background-clip: text;
}
```

Register `--p` as `<percentage>`, animate or scrub 0 to 100%. `--ink-dim` must still meet 4.5:1 on the page background: the text must be readable before and after the wipe. Use on one pull-quote, not on body copy. Forced-colors mode shows `transparent` text: add `@media (forced-colors: active) { .fill { color: CanvasText; background: none; } }`.

## 5. Curtain and block reveals

A solid block that slides over an image and then away: two animations on `::after` (`scaleX 0 to 1` with origin left, then `1 to 0` with origin right) with 60 to 80 ms between; the image is revealed at the mid-point. Reads as print or film titles. Heavy on LCP images: show the image at once under reduced motion and when the block would delay the largest paint beyond about 1 s.

## 5b. Progress that remembers (travel from the last value seen)

What: a progress fill and its marker travel from the value this device saw last time to the current one, once, on load. Explains "you moved forward since your last visit" (goal gradient). Used for the process line of an internship site.

Mechanism: the server renders the final value in a custom property (`style={{ "--p": 0.43 }}`), so the content is right without JS. In `useLayoutEffect` (before paint), read the stored value; if it is lower, set `--p` to it and a `data-moving` attribute that enables the transition, then set `--p` to the final value two frames later. Store the new value. Fill is `transform: scaleX(var(--p))` with `transform-origin: left`; the marker rides a full-width wrapper moved by `translateX(calc(var(--p) * 100%))` (a percentage of its own width, so no measuring and no `left` animation). On phone swap to `scaleY` / `translateY`.

```tsx
useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const stored = Number(localStorage.getItem(key));
    localStorage.setItem(key, String(index));
    if (!(stored >= 0 && stored < index) || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    node.style.setProperty("--p", String(stored / last));
    void node.getBoundingClientRect(); // flush: else the step back itself transitions
    node.dataset.moving = "";
    const f = requestAnimationFrame(() => requestAnimationFrame(() => node.style.setProperty("--p", String(index / last))));
    return () => { cancelAnimationFrame(f); node.style.setProperty("--p", String(index / last)); };
}, [key, index, last]);
```

When: a multi-visit process (a file, an order, a course). When not: a progress people watch fill live (use a plain transition), or a first visit (nothing stored: no motion, no entrance). Slop trap: replaying the travel from 0 on every load, which turns information into a loading animation. The cleanup must restore the final value, else React Strict Mode's double effect leaves the marker on the old station.

## 5c. Two-leaf shutter (the answer behind a plate)

What: two ribbed steel leaves meet at a brass seam over a picture that must stay hidden (a quiz answer, a reward, a daily pick). When the game ends the seam flashes, then the leaves travel out vertically and the picture settles from a slight zoom. Built for a daily hidden-film quiz.

Mechanism: the picture is not in the DOM while hidden (nothing to inspect, nothing to leak), so the motion is an entrance on mount, not a transition: keyframes `leaf-open` (0-25 % stay closed with a glowing seam, then `translate: 0 calc(var(--leaf-dir) * 100%)`) and `poster-settle` (`scale 1.08 -> 1`, brightness back). One custom property per leaf gives the direction, so one keyframe serves both. The static rule for the open state sets the final translate outside any media query, so reduced motion simply shows the leaves gone.

```css
.shutter[data-side="top"] { --leaf-dir: -1; }
.shutter[data-side="bottom"] { --leaf-dir: 1; }
.game:not([data-outcome="open"]) .shutter { translate: 0 calc(var(--leaf-dir) * 100%); }
@media (prefers-reduced-motion: no-preference) {
    .game:not([data-outcome="open"]) .shutter { animation: leaf-open 900ms var(--ease) both; }
}
@keyframes leaf-open {
    25% { translate: 0 0; box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 55%, transparent); }
    100% { translate: 0 calc(var(--leaf-dir) * 100%); box-shadow: none; }
}
```

When: a reveal that is the reward of an action the visitor took. When not: content people came to read (they should never wait for it), or any reveal replayed on each visit: store the outcome and render open next time without motion. Slop trap: a shutter over something already visible elsewhere on the page (the answer sat in the grid below on the first build: draw it from items the page does not show). A wrong-answer shake that retriggers needs two identical keyframes swapped by an attribute (`data-miss="odd|even"`), since re-setting the same animation name does nothing.

## 5e. Developing bath and darkroom door (scroll-driven, no JS)

What: prints come up from the page colour as they enter the screen (a veil over the image fades, the image settles from `scale(1.08)`), and a dark section opens from an inset rounded sheet to full width while it scrolls in. Built for a photographer-developer portfolio (2026-12-03), checked frame by frame on a production build. Composite only: `opacity`, `transform`, `clip-path`.

```css
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .develop { position: relative; overflow: clip; }
        .develop > img { animation: develop-scale linear both; animation-timeline: view(); animation-range: entry 0% cover 45%; }
        .develop::after { content: ""; position: absolute; inset: 0; background: var(--develop-from, var(--paper)); pointer-events: none;
            animation: develop-veil linear both; animation-timeline: view(); animation-range: entry 0% entry 70%; }
        .band { animation: band-open linear both; animation-timeline: view(); animation-range: entry 0% entry 70%; }
    }
}
@keyframes develop-scale { from { transform: scale(1.08); } }
@keyframes develop-veil { from { opacity: 0.88; } to { opacity: 0; } }
@keyframes band-open { from { clip-path: inset(0 var(--gutter) 0 var(--gutter) round 24px 24px 0 0); } to { clip-path: inset(0 round 0); } }
```

When: photographs and screenshots shown as prints. When not: text, icons, UI people must read at once. Failed first: a veil range ending at `cover 40%` left images half washed out while fully on screen; end it inside `entry`. Inside a dark band set `--develop-from` to the band colour, else the prints come up from a light veil.

## 5d. Clip-path as an interaction tool

`inset()` is also how small interfaces get exact, synchronized states without animating layout.

Hold to confirm. What: a destructive action where a plain click is too easy to fire by accident. An overlay fills while the button is held, snaps back on early release. Asymmetric on purpose: slow and `linear` while deciding (the fill is a clock, it must not ease), fast on release.

```css
.hold { position: relative; overflow: clip; transition: transform 160ms var(--ease-out); }
.hold:active { transform: scale(0.96); }

.hold__fill {
    position: absolute;
    inset: 0;
    background: var(--danger);
    clip-path: inset(0 100% 0 0);
    transition: clip-path 200ms var(--ease-out); /* release: snappy */
}

.hold:active .hold__fill {
    clip-path: inset(0);
    transition: clip-path 2s linear; /* press: slow and deliberate */
}
```

Complete on the fill's `transitionend` while the button is still pressed (check `:active` with `matches`), not on a separate timer that can drift from what people see. Space and Enter held on a button also match `:active`, but give a plain two-step confirm as the alternative path: a hold-only action excludes people who cannot hold. Gesture side: `gestures.md`.

Tab indicator with a color change. Timing each tab's color transition separately never lands. Duplicate the tab list, style the copy as the active state (own background, own text color), clip it so only the active tab shows, and animate the clip on change: text and background move in perfect sync because one element is being revealed, not two colors interpolated. The copy is `aria-hidden` and `inert`.

```css
.tabs__active-copy {
    clip-path: inset(0 60% 0 20%); /* written from the active tab's offsets */
    transition: clip-path 250ms var(--ease-in-out);
}
```

Play-once reveal on entry (no scroll timeline): `clip-path: inset(0 0 100% 0)` to `inset(0)`, 600 ms `--ease-in-out`, switched by an `IntersectionObserver` setting `data-visible` with `{ rootMargin: "-100px" }` and then `unobserve`. Fire once: re-animating on every scroll-by is an interface fighting its reader. The hidden start state exists only after the script adds a class to the root, so a failed script leaves content visible. Marketing surfaces only.

Masking a crossfade that will not settle. When two states overlap visibly and no easing or duration fixes it, add `filter: blur(2px)` and `opacity: 0.7` to the content for the length of the swap (200 ms, `ease`): the eye stops reading two objects swapping and reads one transformation. Under 20px always (`performance.md`).

WAAPI for a programmatic clip, interruptible, no bundle cost: `el.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }], { duration: 1000, fill: "forwards", easing: "cubic-bezier(0.77, 0, 0.175, 1)" })`.

Adapted from animate by Emil Kowalski (MIT).

## 6. Choosing

| Goal | Technique |
| --- | --- |
| hold to confirm, tab color in sync | clip-path overlay or clipped copy (5d) |
| two overlapping states that read as two objects | 2px blur during the swap (5d) |
| uncover a picture | `clip-path: inset()` + counter-scale of the img |
| soft fog or fade at edges | `mask-image` gradient |
| ring, dial, sweep | `@property` angle or percentage + conic gradient |
| shape morph between states | `polygon()` same vertex count, or `shape()` with `@supports` |
| page-level reveal on navigation | view transition + `clip-path` keyframes on `::view-transition-new(root)` |
| text emphasis | fill wipe on one phrase |

## Sources

- https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path (shapes, Baseline)
- https://web.dev/blog/at-property-baseline (`@property`, independent gradient color animation)
- https://transition.style/ (clip-path transition recipes)
- https://scroll-driven-animations.style/ (Image Reveal Effects demo, Bramus)
- https://developer.chrome.com/docs/web-platform/view-transitions/same-document (reveal via `::view-transition-new`)
