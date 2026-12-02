# Choosing the animation tool, curve and choreography in a Next.js app

Pick the cheapest tool that can do the job. Ordering: CSS, then WAAPI, then Motion, then GSAP. Lenis is a separate question (it changes how scrolling feels, not what animates). Never add a library for what a CSS transition does. Whether a thing should animate at all, and how long: `craft/polish.md` and `review.md` "The gate". Why a tool drops frames: `performance.md`.

## Decision table

| Need | Use | Why |
| --- | --- | --- |
| hover, focus, press, state toggles | CSS transitions | zero JS, server component safe |
| entrance on load, keyframe loops, marquees | CSS `@keyframes` | idem |
| entry of an element that mounts or opens, no JS state | CSS `@starting-style` | interruptible, no library (`pointer-and-cursor.md` section 6) |
| predetermined motion that must stay smooth while the page loads or navigates | CSS animation or WAAPI | compositor, unaffected by a busy main thread (`performance.md`) |
| reveal on entry, progress bars, parallax, pinned stages | CSS `animation-timeline` (`scroll-driven.md`) | compositor, no listener, gated by `@supports` |
| route and shared-element transitions | React `<ViewTransition>` (`view-transitions.md`) | declarative, no library |
| one-off imperative animation (play on click, cancel, reverse) | WAAPI `element.animate()` | built in, 0 KB, returns a controllable `Animation` |
| animate an element out on unmount (exit) | Motion `AnimatePresence`, or `<ViewTransition exit>` | CSS cannot hold a removed node |
| layout animations (reorder, expand, FLIP) | Motion `layout`, or view transitions | tracking positions by hand is the bug farm |
| springs that follow a finger, drag, gesture hand-off | Motion | interruptible velocity-preserving springs |
| long timelines with labels, many targets, SVG morph, `lines` split | GSAP | sequencing and plugins are its job |
| pinned and scrubbed sequences across many sections, with snap | GSAP ScrollTrigger, if CSS ranges are not enough | pin, scrub, snap, `matchMedia` |
| inertial smooth scrolling | Lenis | only if the brand needs it |

## What each costs

- CSS: nothing. Works inside server components and with the page JS disabled.
- WAAPI: nothing to ship. Needs a client component (or a ref in a client island). `ScrollTimeline` / `ViewTimeline` exist as JS constructors for scroll-driven WAAPI (Chrome article).
- Motion (motion.dev), figures from its bundle-size guide (gzip, Rollup): the `motion` component about 43 kB; `LazyMotion` with the `m` component just over 5 kB for the first render plus features loaded later (`domAnimation` +24 kB for animation, variants, exit, tap/hover/focus; `domMax` +38 kB adds drag and layout); `useAnimate` mini 3.3 kB (WAAPI only), hybrid 23 kB (sequences, motion values). Its scroll API uses native `ScrollTimeline` when available and falls back to JS; scroll-triggered `whileInView` uses a pooled IntersectionObserver.
- GSAP: the core plus plugins load on demand per plugin (`gsap/ScrollTrigger`, `gsap/SplitText`); bundle sizes were not stated in the docs fetched, measure with your analyzer. GSAP, including the formerly paid plugins, is free under Webflow (README and announcement). The license is revocable and carries conditions (tools that let users build animations); read it. ScrollTrigger needs explicit cleanup in React (`useGSAP` from `@gsap/react`, which reverts on unmount) and `gsap.matchMedia()` for responsive and reduced-motion branches.
- Lenis: MIT, "a few KB", wraps native scroll, so `position: sticky` and native scrollbar accessibility keep working. Known caveats from its README: anchor links need `anchors: true`, nested scrollers need `data-lenis-prevent`, Safari is capped at 60 fps, smooth scroll stops over iframes. `respectReducedMotion` is on by default (lerp forced to 1); do not turn it off.

## Server and client boundaries

- Motion, GSAP, Lenis and any hook (`useScroll`, `useGSAP`) require `"use client"`. Put the boundary on the smallest leaf: a `<RevealOnEnter>` client component around children, not a client layout.
- Children passed to a client component from a server component stay server-rendered. `<Motion.div>{serverContent}</Motion.div>` keeps the content out of the client bundle; only the wrapper ships.
- Motion documents a server-friendly entry (`import * as motion from "motion/react-client"`) so `motion.div` can render from a server component without turning the whole file client-side; verify against your installed version.
- Load heavy libraries only below the fold: `next/dynamic` for the component, or dynamic `import("gsap/ScrollTrigger")` inside `useEffect` after the section mounts. A hero animation that needs GSAP on the critical path delays LCP interactions.
- Use one animation system per effect. Motion and GSAP both writing `transform` on the same element fight; CSS `translate` and `scale` properties on one side and `transform` on the other avoid collisions.
- Wrap React code so cleanup always runs (`useGSAP`, `gsap.context().revert()`, `animation.cancel()`): Strict Mode double-mounts effects in dev and leaks timelines.

## When each wins

CSS only wins for everything listed in the first rows; it is the default for 90 percent of marketing motion, and the only choice that survives disabled JS. Always start here, and write the `@supports` plus reduced-motion path first.

WAAPI wins for a single click-triggered effect that needs `finish()`, `reverse()` or `commitStyles()` and no dependency; also the best way to drive a CSS-less keyframe from a computed value (`el.animate({ translate: [from, to] }, { duration: 300, easing: "cubic-bezier(.2,.7,0,1)", fill: "both" })`).

Motion wins when the interface has UI state: exiting components, reorder lists, a drag that must hand velocity to a spring, shared layout across components in an SPA. Use `LazyMotion` + `m` + `domAnimation` to cut the bundle to the 5 kB + 24 kB range, or the 3.3 kB mini `animate` for plain tweens. It also drives `useScroll` values to CSS variables when you need smoothing (`useSpring`) that CSS ranges cannot give.

GSAP wins on showpiece pages: orchestrated 20-second timelines, SVG morphs, line-split text with masks, scroll sequences with scrub and snap over many pinned sections, or when a motion designer hands you a GSAP timeline. Do not use it for fades and hovers, and do not ship it on an app dashboard.

Lenis wins only when the concept is a slow, inertial, cinematic site (portfolio, product launch) and the team will test sticky, anchors, modals (stop it while a dialog is open), and keyboard scroll. Otherwise native scroll plus CSS scroll-driven animation is faster, safer and now supported in all three engines (Baseline newly available since October 2026). A smoothed wheel on a content site is a tell, not a feature.

## Minimal client islands

WAAPI, one click, cancellable, reduced-motion safe:

```tsx
"use client";

import { useRef } from "react";

export function PulseButton({ label }: { label: string }) {
    const ref = useRef<HTMLButtonElement>(null);

    const play = () => {
        const el = ref.current;
        if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
            [{ scale: 1 }, { scale: 0.96 }, { scale: 1 }],
            { duration: 220, easing: "cubic-bezier(0.2, 0.7, 0, 1)" },
        );
    };

    return <button ref={ref} onClick={play}>{label}</button>;
}
```

Motion, lazy features and a presence exit (about 5 kB + 24 kB per the sizes above):

```tsx
"use client";

import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

export function Toast({ open, children }: { open: boolean; children: ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation} strict>
                <AnimatePresence>
                    {open && (
                        <m.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 12 }}
                            transition={{ duration: 0.2, ease: [0.2, 0.7, 0, 1] }}
                        >
                            {children}
                        </m.div>
                    )}
                </AnimatePresence>
            </LazyMotion>
        </MotionConfig>
    );
}
```

The `motion/react-m` import path is from Motion's bundle guidance as I recall it; confirm the exact export in your installed version, it was not in the page fetched here.

## Reduced motion across tools

- CSS: `@media (prefers-reduced-motion: no-preference)` around the enhancement.
- Motion: `<MotionConfig reducedMotion="user">` at the root of the client island.
- GSAP: `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => { ... })`.
- Lenis: leave `respectReducedMotion` on.
- WAAPI: check `matchMedia("(prefers-reduced-motion: reduce)").matches` before `animate`.

## Curves and springs

Built-in CSS easings are too weak for deliberate motion. Take these as tokens, or a curve from easing.dev or easings.co; never hand-roll one, never invent a parallel set when the project already has tokens:

```css
:root {
    --ease-out: cubic-bezier(0.23, 1, 0.32, 1); /* enter, exit, any response */
    --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); /* on-screen movement and morphs */
    --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1); /* iOS-like sheet, steep start */
}
```

- Entering or exiting: `--ease-out`. Moving on screen: `--ease-in-out`. Hover and color: `ease`. Constant (marquee, progress, hold fill): `linear`. Never `ease-in` on UI: `ease-out` at 200 ms feels faster than `ease-in` at 200 ms.
- Transitions, not keyframes, for anything a user can fire twice in a second: a transition retargets from the current value, a keyframe restarts from zero.
- Exit the way it entered: a toast that slid in from the bottom leaves through the bottom.
- Springs for drag with momentum, interruptible gestures and decorative pointer tracking: `{ type: "spring", duration: 0.5, bounce: 0.2 }` (easier to reason about) or `{ mass: 1, stiffness: 100, damping: 10 }` (more control). Bounce 0.1 to 0.3, and none in most UI: it belongs to drag release and playful moments. Pointer tracking interpolates through `useSpring` or a lerp, never tied directly to the pointer (direct looks artificial, no momentum).
- `translate` percentages are relative to the element's own size; prefer `translateY(100%)` to a hardcoded offset.
- Never drive a child's transform from a CSS variable on the parent (`performance.md`).

## Choreography

Several elements moving on one event: decide what moves, in what order, how much they overlap, and what stays still. Agents choreograph by adding (every child gets `delay: i * 0.1`, the panel slides in and then its items trickle in): each piece is smooth, and the person waits for the performance to end. Good choreography cuts moving parts and runs the rest in parallel; sequence only when order carries meaning.

Rules:

1. One entrance per container. If the panel slides in, its content is already there; never animate a parent and stagger its children.
2. No stagger on high-frequency or keyboard-triggered UI (menu rows, command palette, tab content, list rows opened many times a day): they appear together, or not at all.
3. A uniform stagger (same delay, distance, duration and easing) is a metronome, the way `linear` easing is to one element. Vary by importance.
4. Choreography never blocks interaction: whatever is visible is clickable at once.
5. Every sequence survives interruption: a re-trigger mid-flight stops the running animations first, never stacks (hover out halfway, click Next twice, switch menus while one opens).

### Cast, then relate

Give each moving element a role before writing any timing:

| Role | Treatment |
| --- | --- |
| Lead: the one thing to notice (title, new view, the item acted on) | moves first, travels most, stays longest |
| Support: follows the lead (subtitle, CTAs, the rest of the list) | shorter, smaller motion |
| Decoration: pills, badges, accents, dividers | fade only, or nothing |
| Static: everything else, containers whose content animates | does not animate |

Two leads means a hierarchy problem motion cannot solve. Most groups shrink here: a panel with eight items becomes one move.

Per pair of moving parts:

```
Same visual object or same moment?        -> TOGETHER: same start, same timing family.
Else, does order carry meaning?           -> no: TOGETHER (order without meaning is delay).
Would both at once look broken?           -> yes: SEQUENCE (second starts as the first ends, or just before).
                                          -> no: OVERLAP (a stagger).
Child motion you cannot control (shared layout)? -> CARRY: animate the parent, children ride along.
```

- Together: an element that leaves stops taking space the moment it is removed, so siblings close the gap while it fades (Motion `AnimatePresence mode="popLayout"`; without a library set it `position: absolute` at its current offset, then animate it out). A view swap in one container is a crossfade, old out while new in, not a stack. Sub-animations of one component share one timing family: a drawer opening in 500 ms then resizing in 200 ms reads as two objects; inner content may use a lighter curve of the same family, not a different one.
- Overlap (stagger): product UI 30 to 80 ms between items, total under about 300 ms; stagger the first handful and let the rest arrive with the last. Marketing and first-run moments take 100 to 150 ms steps on 0.5 to 0.6 s entrances and read as a wave. Order follows importance, not DOM order; title and first paragraph share beat 0. Vary distance too (lead travels furthest, support less, decoration none), with delays that shrink as the group goes on. Direction follows reading order or the cause (outward from the point the user touched).
- Sequence only when overlap would look wrong: two dense views in a container that changes size in both axes (old leaves before new starts, `mode="wait"`); one element visibly passing through another (show the front face when the items have almost landed); cause and effect (a checkbox square draws, then the check starts just before it ends, both `forwards`). Hand off with a slight overlap: that turns a queue into one gesture.
- Sync secondary motion to the moment that matters (the click, not the hover that came first); accents land in the last 20% of the lead (`times: [0.7, 0.9]`). A repeat action skips the buildup.

### Adapt to what changed

Duration scales with distance: a container resizing between views needs the full fade for a big jump, a flicker-free short one for a small jump (`clamp(0.15s, delta / 500, 0.27s)`). Smaller elements need more bounce to read as alive. With a handful of states, hardcode values per transition; a formula only when there are too many to tune.

### Direction and exits

Forward moves content left (new enters from the right), back moves it right; Next and Back sliding the same way contradicts the action. In Motion, pass `custom={direction}` on both `AnimatePresence` and the child, since exits read state when they start. Exits are simultaneous, shorter and simpler than entries: do not reverse-stagger items out. An exit matches its entry (slid in from the right, leaves to the right).

### Attention loops and reduced motion

An idle invitation (a tapping hand, a wiggling icon) waits about 2.5 s for its first run, repeats rarely (about 6 s apart), stops while the user interacts and resumes only after the reset finished (`await Promise.all`). It obeys the 5 s pause rule of `SKILL.md`. Under reduced motion collapse the choreography: drop delays and movement, keep opacity, show the group together; when the sequence is the explanation, jump between frames.

### Code

CSS first, for one-shot entrances: a per-item delay variable with shrinking gaps. `both` keeps late items from flashing their final state; the keyframe has only `from`, so content is visible without the animation:

```css
@media (prefers-reduced-motion: no-preference) {
    .stagger > * {
        animation: enter 600ms var(--ease-out) both;
        animation-delay: var(--delay, 0ms);
    }
}

@keyframes enter { from { opacity: 0; transform: translateY(10px); } }
```

```tsx
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

<div className={styles.stagger}>
    <h1 style={delay(0)}>Title</h1>
    <p style={delay(0)}>First paragraph, same beat as the title</p>
    <p style={delay(120)}>Supporting paragraph</p>
    <div style={delay(200)}>CTAs</div>
</div>
```

Motion, groups that enter and exit with React state: variants with `delayChildren: stagger(0.06, { ease: "easeOut" })` on the parent (non-uniform for free; `from: "center"` or an index radiates from the item touched; older versions use `staggerChildren`), one variant per role (distance and duration), the stagger only sets when each starts. `useAnimate` only when several elements coordinate across several events and you must await completion; it is far harder to maintain than a stagger.

```tsx
<AnimatePresence mode="popLayout" initial={false}>
    {chips.map((chip) => (
        <motion.li
            key={chip.id}
            layout
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
            {chip.label}
        </motion.li>
    ))}
</AnimatePresence>
```

A stable unique `key` is what tells `AnimatePresence` a view left; check it first when an exit does not play. Rapid switching can leave two children mounted: test it. Storyboard format for a sequence: one row per moving element (element, role, start, duration, motion, relationship) before coding, then scrub the recording frame by frame: a wave and a queue look the same at full speed in your head.

Adapted from animate and choreograph by Emil Kowalski (MIT).

## Sources

- https://motion.dev/docs/react-reduce-bundle-size (sizes, `LazyMotion`, `m`, mini `animate`)
- https://motion.dev/docs/react-scroll-animations (`useScroll`, `whileInView`, ScrollTimeline use)
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/ (pin, scrub, snap, matchMedia)
- https://webflow.com/blog/gsap-becomes-free and https://github.com/greensock/GSAP (free plugins, license note)
- https://github.com/darkroomengineering/lenis (README: size, caveats, reduced motion)
- https://developer.chrome.com/docs/css-ui/scroll-driven-animations (`ScrollTimeline` / `ViewTimeline` in WAAPI)
- https://emilkowal.ski/ui/you-dont-need-animations (frequency and speed)
