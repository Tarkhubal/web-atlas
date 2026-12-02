# Gestures: drag, swipe, sheets, momentum

Anything a finger or pointer drags, flings, holds or dismisses. A gesture is direct manipulation: while the pointer is down the UI is the pointer; once it lifts, physics finishes the motion. Curves and spring defaults: `library-choice.md` "Curves and springs". Frame problems while dragging: `performance.md`.

## Build or use what exists

A bottom sheet done right needs momentum dragging, overlay opacity tied to progress, velocity-aware dismissal, focus trapping and Escape to close: weeks of edge cases. For a sheet or drawer use a library that already has them (Base UI `Drawer`, or Vaul if the project has it); keep the project's own when it exists. Hand-roll only what no library covers: a swipe card, a bespoke drag. Native `<dialog>` or `popover` is the base for a modal or menu that does not need a drag.

## Two phases

```
Is the pointer down?
|-- yes -> TRACK: position maps 1:1 to the pointer. No easing, no duration, no spring.
`-- no  -> RELEASE: physics finishes it. A spring seeded with the release velocity,
           or a CSS transition when the component is CSS-only. Never a keyframe.
```

Mixing the phases up is the first cause of a gesture that feels wrong.

### Track

- 1:1 means 1:1. Drive position from a motion value or direct `transform` writes, never a spring or a transition: the element would trail the finger like something dragged through syrup. Turn the CSS transition off while dragging (`[data-dragging] { transition: none; }`).
- Write `transform` on the dragged element, never a variable on a parent (restyles every descendant; `performance.md`).
- No React state per `pointermove`.
- Rubber-band at edges: past a boundary the element moves a fraction of the distance (Motion `dragElastic` about 0.2), not a dead stop. Resistance says "nothing further" physically; a hard wall feels like a collision.

### Release

- Custom drags finish with a spring seeded with the gesture's velocity, so the element leaves the finger at the speed it moved. A fixed-duration ease makes every fling land identically, which reads as fake.
- Dismiss on distance or velocity: past about 40 to 50% of the travel, or a flick over a short distance. Velocity is `Math.abs(distance) / elapsedMs`, dismiss above about 0.11 px/ms. A distance-only threshold makes flicks feel ignored.
- Bounce belongs to the end of a drag only: a drag applies force, so a slight overshoot on release feels physical (bounce 0.1 to 0.3, more for smaller elements). The same element closed by a button gets none.
- Snap-back is fast. A slow return reads as the UI disagreeing with the user in slow motion.

## Interruptible or broken

The user must be able to catch a sheet mid-close and drag it back. Springs keep their velocity when retargeted; CSS transitions retarget from the current value; `@keyframes` restart from zero and cannot be caught (a toast library's first CSS enter keyframe made toasts jump when a second arrived). No keyframe on anything a gesture can touch.

## Linked values

The overlay fades and the page behind scales while the sheet moves. Derive them from the drag value, never from separate animations:

```tsx
const y = useMotionValue(0);
const overlayOpacity = useTransform(y, [0, drawerHeight], [1, 0]);
```

One source keeps the overlay exactly as faded as the sheet is dismissed, mid-gesture and on reversal. Two animations drift apart the moment one is interrupted. Without a library, write both from the same `pointermove` handler (`--progress` on the sheet root is acceptable: it is one write on a small tree, not a per-item variable).

## Motion drag

```tsx
const y = useMotionValue(0);

<motion.div
    drag="y"
    style={{ y }}
    dragConstraints={{ top: 0 }}
    dragElastic={0.2}
    dragMomentum={false}
    onDragEnd={(_, info) => {
        if (info.offset.y > threshold || info.velocity.y > 500) dismiss();
        else animate(y, 0, { type: "spring", duration: 0.5, bounce: 0.2, velocity: info.velocity.y });
    }}
/>
```

`dragMomentum` is on by default: right for a flung card, wrong for a simple reposition, and off here because `onDragEnd` hands the release to its own spring. `dragConstraints` takes a ref or a bounds object.

## Vanilla swipe-to-dismiss (no library)

What: a card or sheet dragged down; velocity or distance dismisses; otherwise it snaps back. Pointer capture keeps the drag alive outside the element, a second finger is ignored, rubber band above the origin. The release uses a CSS transition (interruptible, but it does not inherit velocity: when it must, use Motion's spring above).

```tsx
"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./swipe-dismiss.module.css";

const FLICK = 0.11; // px per ms
const RATIO = 0.4; // share of the height that dismisses

const rubber = (x: number, size: number) => (1 - 1 / ((x * 0.55) / size + 1)) * size;

export function SwipeDismiss({ onDismiss, children }: { onDismiss: () => void; children: ReactNode }) {
    const drag = useRef<{ id: number; y: number; t: number } | null>(null);

    const onDown = (e: PointerEvent<HTMLDivElement>) => {
        if (drag.current) return; // second finger
        drag.current = { id: e.pointerId, y: e.clientY, t: e.timeStamp };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging = "";
    };

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const dy = e.clientY - d.y;
        const h = e.currentTarget.offsetHeight;
        const shown = dy < 0 ? -rubber(-dy, h) : dy;
        e.currentTarget.style.transform = `translateY(${shown}px)`;
    };

    const onUp = (e: PointerEvent<HTMLDivElement>) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        drag.current = null;
        const node = e.currentTarget;
        delete node.dataset.dragging;
        const dy = e.clientY - d.y;
        const speed = dy / Math.max(e.timeStamp - d.t, 1);
        if (dy > node.offsetHeight * RATIO || speed > FLICK) {
            node.style.transform = "translateY(100%)";
            node.addEventListener("transitionend", onDismiss, { once: true });
        } else {
            node.style.transform = "";
        }
    };

    return (
        <div
            className={styles.sheet}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
        >
            {children}
        </div>
    );
}
```

```css
.sheet {
    touch-action: pan-x; /* the browser keeps horizontal pans, the drag owns vertical */
    transition: transform 300ms var(--ease-drawer);
}

.sheet[data-dragging] { transition: none; }

@media (prefers-reduced-motion: reduce) {
    .sheet { transition-duration: 1ms; } /* still fires transitionend */
}
```

Traps: under reduced motion keep the tracking (the user produces that motion) and drop the travel animation; `transitionend` never fires when the transform did not change, so check `speed` and distance before waiting on it. A sheet must also close from the keyboard (Escape and a visible close button): the gesture is the extra path.

## Sheets with CSS only

Use the curve that mimics the iOS sheet: `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) over 500 ms on a full-width sheet attached to the screen edge. It is steep at the start, so 500 ms still feels snappy and lands with a spring-like settle. 500 ms exceeds the 200 to 300 ms of a floating panel: a small floating drawer (not touching an edge) runs about 200 ms on `cubic-bezier(0.165, 0.84, 0.44, 1)`. The sheet is one entity: height changes and content crossfades share its timing family, since one slow sub-animation breaks the whole.

Mark interactive children (a button, a horizontal chip row that scrolls on its own axis) so pressing them does not start the drag: `data-base-ui-swipe-ignore` in Base UI (set it to `x` on a horizontal scroller so vertical drags still move the sheet), `data-vaul-no-drag` in Vaul.

## Spatial consistency

An element dismisses in the direction it entered. A toast that slides up from the bottom swipes down to dismiss: entry and exit share one axis, which makes the gesture felt without instruction. A gesture along an axis the element never moved on has to be learned.

## Hold gestures are asymmetric

Hold-to-delete and press-and-hold run `linear` during the hold: the fill visualizes time passing, and time is linear, any curve lies about what is left. On early release, snap back fast with `ease-out`. The deliberate phase is slow and honest, the cancel instant. Symmetric timing here is a bug. Recipe in `reveals-and-masks.md` section 5d.

## Touch checklist

- Test on a real phone through the dev server's local IP: trackpad simulation lies about touch, and a 60 Hz desktop hides the opacity roughness a 120 Hz phone shows.
- Hit targets at least 44 by 44 px; grow a small visual target with an invisible `::before` hitbox, not with layout.
- `touch-action` on the drag axis, or native scrolling fights the gesture.
- Hover effects behind `@media (hover: hover) and (pointer: fine)`: touch fires phantom hovers on tap.
- A "weird" spring is usually fixed by more `damping`; a stuttering gesture is a performance problem (`performance.md` first), then record it and scrub frame by frame.

Adapted from gestures and animate by Emil Kowalski (MIT).
