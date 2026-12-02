# StickyChapters

Scrollytelling skeleton: chapters of text scroll on the left; one visual stays pinned on the right and cross-fades to the matching chapter. CSS only, server component, each visual rendered once.

```tsx
<StickyChapters
    label="How a loaf is made"
    chapters={[
        { id: "mix", title: "Mix", body: <p>...</p>, visual: <Image ... /> },
        { id: "proof", title: "Proof", body: <p>...</p>, visual: <Image ... /> },
        { id: "bake", title: "Bake", body: <p>...</p>, visual: <Image ... /> },
    ]}
/>
```

## How it works

1. `.root` is a 2-column grid. Each chapter text gets its own grid row of at least `100svh`.
2. Every text sets `view-timeline-name: var(--tl)` where `--tl` is `--chapter-N`, passed inline.
3. `.root` declares `timeline-scope: var(--scope)` (all the names), so the visuals, which are siblings and not descendants of the texts, can read them.
4. All visuals sit in one area spanning all rows and are `position: sticky; top: 0; height: 100svh`. Each animates opacity 0, 1, 1, 0 over `cover` of its own chapter's timeline: a cross-fade with the neighbours.

## Support

Needs `timeline-scope` and `view()`: Chrome/Edge 116+ for linked timelines, Safari 26, Firefox 159 for scroll-driven animations (check `timeline-scope` there; the `@supports (timeline-scope: --a)` gate decides at runtime, so a browser without it gets the fallback). The scroll-driven-animations polyfill does not handle linked timelines, so no polyfill here.

## Fallback and accessibility

- Fallback (unsupported, under 56rem wide, or reduced motion): a normal column, each text then its visual. Content order in the DOM is the reading order in every mode.
- Hidden visuals are only faded, so give images useful `alt` text; the pinned layer is not `aria-hidden` and screen readers read every chapter in order.
- `pointer-events: none` on the stacked visuals: use it for imagery, not for interactive widgets. For an interactive pinned panel, make a single client component and drive it with `useScroll`.

## Tune

- Chapter height `100svh` on `.text`: shorter (70svh) for less scroll per chapter; more chapters than 5 or 6 needs a progress indicator.
- Fade window: the `35%, 65%` keyframes. Wider plateau, shorter blend.

## Do not use when

The visuals do not change per chapter (then it is just a sticky aside), or the content is a feature list: three cards in a row read faster than 300svh of scroll. Use it for a process that has a real order, where the image must change with the text.

## Verify

Checked in headless Chromium at 1440x900 with plain HTML and this CSS (3 chapters): the visual stays pinned and swaps to chapter 1 and 2 at the matching scroll offsets. Not checked: Safari, Firefox, CSS Modules hashing in a real Next build, the mid-blend frames. Verify those in your project.
