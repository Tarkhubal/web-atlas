# Reveal

Fade-and-rise on entry, driven by a CSS `view()` timeline. Server component, no IntersectionObserver.

```tsx
<ul className={grid}>
    {items.map((item, i) => (
        <Reveal as="li" key={item.id} index={i % 3}>
            <Card {...item} />
        </Reveal>
    ))}
</ul>
```

`index` is the position inside one row, not the position in the whole list: `i % columns`. A 40-item list with `index={i}` would make item 40 wait for a range that starts 240% in.

## Why this version is safe

- The invisible start state lives only inside `@supports (animation-timeline: view()) and (animation-range: ...)` and `prefers-reduced-motion: no-preference`. If either fails, content is visible. The usual JS version hides content first and hopes the script runs.
- Checking `animation-range` as well as `animation-timeline` filters partial implementations (advice from the Chrome modern-web-guidance scrollytelling guide).
- Content already on screen at load is past its entry range, so `both` fill shows it finished: no flash of hidden content above the fold.
- `entry 0%` to `entry 55%` is scroll-linked, so it scrubs: scrolling back un-reveals it. That is the honest behaviour of this API. If you want play-once, use `animation-trigger` (Chrome 145+, Chromium only) or an IntersectionObserver client component.

## Tuning

- `--reveal-shift`: 1.25rem. Larger than 2rem reads as a slide-in, which is slop on body content.
- `--reveal-step`: 6%. Row stagger through range offset; do not use `animation-delay`, it means nothing on a scroll timeline.
- Reveal containers (a card, a figure, a section block), never every paragraph.

## Do not use when

- The element is the LCP image or the H1: do not hide the largest paint behind a scroll range. The above-the-fold rule above shows it at once, but still prefer no reveal there.
- Everything on the page reveals. Pick 1 to 3 moments (see `motion/scroll-driven.md`).
- Product UI that people use daily: no entrance at all.
