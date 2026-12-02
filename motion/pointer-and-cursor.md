# Pointer and cursor effects

Magnetic buttons, spotlights, tilt, custom cursors. Most of these are decoration that appears in templates; a few earn their place. Frequency rule (`review.md` "The gate"; Emil Kowalski, "You Don't Need Animations": hover effects in lists feel slower, not richer): keep these on marketing and showcase surfaces, never in product UI people operate all day. Sections 1 to 4 are pointer effects; section 6 is the motion of the surfaces a pointer opens.

## Ground rules (apply to all)

1. Gate every pointer effect: `@media (hover: hover) and (pointer: fine)` in CSS, or `matchMedia` in JS. Touch gets the plain element and the normal `:active` press (`scale(0.96)`).
2. Keyboard parity: whatever hover changes (spotlight, lift), `:focus-visible` gets an equivalent static state. The focus ring is never replaced. Content that appears on hover or focus (spotlight cards with text, tooltips, hover cards) is dismissible with Esc, hoverable and persistent (1.4.13); native `popover` gives Esc and light dismiss, hand-built cards need all three [Handbook 64].
3. Reduced motion: no tilt, no magnetism, no follower lag. A static hover color change stays.
4. No React state per `pointermove`: write CSS custom properties with `style.setProperty` inside `requestAnimationFrame`. State updates at 60 to 120 Hz re-render the tree.
5. The effect must be additive: the element works, is readable and is clickable with it off.

## 1. Spotlight (cursor-lit surface)

What: a radial gradient follows the pointer inside a card or grid, brightening borders and surface.
Why it works: it gives a flat dark surface material, light that obeys the pointer. Subtle (6 to 12% lightness change) it feels like depth; loud it is the "glow" tell.
Use: a pricing or docs grid on a dark page, a command palette. Not: light pages, mobile, more than one spotlight in view.

```tsx
"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./spotlight.module.css";

export function SpotlightCard({ children }: { children: ReactNode }) {
    const frame = useRef(0);

    const onMove = (event: PointerEvent<HTMLDivElement>) => {
        const el = event.currentTarget;
        const { clientX, clientY } = event;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
            const box = el.getBoundingClientRect();
            el.style.setProperty("--x", `${clientX - box.left}px`);
            el.style.setProperty("--y", `${clientY - box.top}px`);
        });
    };

    return (
        <div className={styles.card} onPointerMove={onMove}>
            {children}
        </div>
    );
}
```

```css
.card {
    position: relative;
    isolation: isolate;
}

@media (hover: hover) and (pointer: fine) {
    .card::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        opacity: 0;
        transition: opacity 200ms ease-out;
        background: radial-gradient(
            360px circle at var(--x, 50%) var(--y, 50%),
            color-mix(in oklch, var(--accent) 14%, transparent),
            transparent 70%
        );
    }

    .card:hover::before { opacity: 1; }
}

.card:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
```

Slop trap: purple glow following the cursor over every card in a bento grid. Pure-CSS cousin: `:has(:hover)` on a grid to dim siblings (`.grid:has(.card:hover) .card:not(:hover) { opacity: .6 }`), no JS.

## 2. Magnetic element

What: a button drifts a few pixels toward the cursor when it is near, returns on leave.
Why it works: a small pull (max 6 to 10 px) signals "this is clickable" earlier than hover.
Use: one primary call to action on a showcase page. Not: more than one per view, form controls, anything in a toolbar, small targets (the moving hit area makes it harder to click: Fitts's law).

Rules: move the visual layer, keep the hit area still (wrap: outer static link, inner `span` translates). Clamp to 8 px. Ease back with a CSS transition of 300 ms on leave, no transition while moving. Same `hover/fine` gate. Wire it with the same `setProperty` pattern as above (`--tx`, `--ty`, then `transform: translate(var(--tx), var(--ty))`).

Slop trap: every nav link and every card is magnetic; the page feels loose and the targets wander.

## 3. Tilt

What: `perspective(800px) rotateX() rotateY()` follows the pointer over a card, max 4 to 6 degrees.
Why it works: only when there is a physical object (a card, a poster, a product) to tilt; it reads as holding it.
Use: a single hero object, a trading card, a poster. Not: text cards (text rendered on a rotating plane blurs), grids.
Rules: max 6 degrees, reset on leave over 400 ms, never tilt under reduced motion, keep `backface-visibility: hidden`, optional glare layer at low opacity. Slop trap: a grid of 3D-tilting glass cards.

## 4. Custom cursors

Three kinds, in descending order of defensibility:

1. CSS `cursor:` with an image or the `cursor-*` keywords: legitimate, accessible, zero JS (`cursor: url("/cursor.svg") 4 4, auto`). Always give a fallback keyword. Max 32 px; hotspot set explicitly.
2. A contextual label follower ("Drag", "View", "Play") that appears only over a specific media area (a draggable slider, a project image) and keeps the native cursor visible or hides it only there. Use it when the label states an action the pointer cannot otherwise discover.
3. A site-wide replacement dot with lag that hides the native cursor: this is the slop version. It adds latency to the most basic control, breaks over iframes and native widgets, ignores text cursor over inputs, and does nothing for touch. Do not hide the native cursor on interactive elements or text.

If you build kind 2: `pointer-events: none`, `position: fixed`, positioned with `translate` from a rAF loop (not `left/top`), `lerp` factor 0.15 to 0.25, hide under `hover: none` and reduced motion, and make the hovered target also keyboard-focusable with a visible state (the label cannot be the only affordance). Mounted only on the one section that needs it, as a client component.

## 5. Touch and fallback summary

| Effect | Touch | Reduced motion | Keyboard |
| --- | --- | --- | --- |
| Spotlight | none | still fine (no travel), keep it subtle | `:focus-within` ring |
| Magnetic | none | none | normal focus ring |
| Tilt | none (or gyro: no) | none | none |
| Label cursor | none, label shown inline | none | the target is focusable and labelled |

Never ship a hover-only reveal of information or a control: touch users cannot hover. Any content revealed on hover must also reveal on focus and be present on touch.

## 6. Anchored surfaces: popover, tooltip, modal, toast

What: the surfaces a pointer or a click opens. They are occasional, so they animate, briefly, and they come out of what opened them. Values (verify the `@starting-style` pieces in your build, they are all-engine since Firefox 129):

- Enter from `scale(0.95)` plus `opacity: 0`, never `scale(0)`. `transform-origin` at the trigger, not the center. A modal is not anchored to a trigger and stays centered.
- Transitions, not keyframes: opening and closing can be fired twice in a second, and a transition retargets from where it is. `@starting-style` gives the entry without JS; the exit uses `allow-discrete` so `display` and the top layer wait for it.
- Curves and tokens: `library-choice.md` "Curves and springs".

```css
.menu[popover] {
    transform-origin: var(--origin, top left); /* set from the trigger's rect in JS, or by the library */
    transition:
        opacity 200ms var(--ease-out),
        transform 200ms var(--ease-out),
        display 200ms allow-discrete,
        overlay 200ms allow-discrete;
}

.menu[popover]:not(:popover-open) { opacity: 0; transform: scale(0.95); }

@starting-style {
    .menu[popover]:popover-open { opacity: 0; transform: scale(0.95); }
}
```

| Surface | Duration | Start | Notes |
| --- | --- | --- | --- |
| Menu, select, small popover | 150-250 ms | `scale(0.95)` + fade, origin at trigger | grows out of what you clicked |
| Tooltip | 125 ms | `scale(0.97)` + fade, origin at trigger | after one is open, neighbors open at 0 ms |
| Modal | 250 ms | `scale(0.96)` + fade, centered | fade the backdrop on the same curve and duration, one surface |
| Toast | 300 ms | `translateY(100%)` + fade, `@starting-style` | exits through the edge it came from |

Tooltip chain: the first one waits for the hover delay (it prevents accidental opens); once one is open, set `data-instant` on the toolbar for a short grace period and give `[data-instant] .tooltip { transition-duration: 0ms }`. Skipping both delay and animation makes the whole toolbar feel faster. Modals and tooltips opened from the keyboard keep their short fade, never a travel.

Accordion: the one surface that animates a layout property (`performance.md`): height plus opacity, 200 ms, `overflow: hidden`, measured height, never `auto`. A toast stack that reflows is a trial-and-error pair (opacity against height), with no formula: tune on a recording, look again the next day.

Spring follower (only for decorative pointer tracking: a spotlight, a parallax card): interpolate the position through a spring or a lerp of 0.15 to 0.25 instead of tying it to the pointer. Anything functional (a drag, a slider) tracks 1:1 (`gestures.md`).

## References

- https://emilkowal.ski/ui/you-dont-need-animations (when not to animate hover and frequent actions; read for this file)
- No other external reference was fetched for sections 1 to 5; the spotlight, magnetic and tilt patterns are common techniques, not copied from one page. Test in your build before relying on the numbers.

Section 6 adapted from animate by Emil Kowalski (MIT).
