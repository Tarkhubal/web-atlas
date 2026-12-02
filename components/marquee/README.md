# Marquee

Infinite horizontal lane, pure CSS, server component (no `"use client"`).

```tsx
<Marquee duration={36} label="Clients">
    <span>Atelier Noire</span>
    <span>Northwind</span>
    <span>Kiln &amp; Co</span>
</Marquee>
```

## How it works

- Two identical groups sit in a `width: max-content` flex track. The track translates by `-50%`, which is exactly one group, so the loop is seamless.
- `min-width: 100cqw` on a group (container query unit) makes short content still fill the lane. Without it a 3-item list leaves a hole.
- The clone is `aria-hidden` and `inert`: screen readers read the list once and links in the clone are not focusable.
- Edge fade is a `mask-image`, not an overlay, so it works on any background.

## Speed

Duration is per loop, so speed = group width / duration. For about 60 px/s on a 1800 px group use `duration={30}`. Measure on a real viewport; do not copy 40s blindly.

## Accessibility and motion

- Reduced motion: the base CSS is a static wrapping list. Animation only exists inside `prefers-reduced-motion: no-preference`.
- Hover and `:focus-within` pause it. That is not enough for WCAG 2.2.2 when the content is essential and moves more than 5 seconds: add a pause button (a client component toggling `animation-play-state`), or keep the marquee decorative (logos with a text list elsewhere).
- RTL flips the direction through `:dir(rtl)`.

## Do not use when

- The content is the main message of the page. People do not read moving text; put the sentence in the flow.
- You have 3 logos. A static row is calmer and cheaper.
- Two marquees run in the same viewport in opposite directions: that is the slop version. One lane, slow, at a section boundary.

## Verified

Headless Chromium, 1440 px wide, 4 items, 10 s loop: frame at 9.99 s matches frame at 0 within 1 px, so the loop is seamless. Short content spreads with `space-around` to fill the lane; use `justify-content: flex-start` if you prefer tight spacing and a longer item list. Not checked in Safari or Firefox.
