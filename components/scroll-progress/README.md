# ScrollProgress

A 3 px bar that scales with page scroll. No JavaScript, no scroll listener, server component.

```tsx
// app/layout.tsx
<body>
    <ScrollProgress />
    {children}
</body>
```

Style it with custom properties on `body` or the component's parent: `--scroll-progress-color`, `--scroll-progress-height`.

## How it works

`animation-timeline: scroll(root block)` maps the root scroller position to 0-100% of a `scaleX(0)` to `scaleX(1)` animation. Scale on `transform`, never `width`, so it stays on the compositor (Chrome for Developers recommends this for the same reason).

## Support and fallback

Chrome/Edge 115, Safari 26, Firefox 159 (Baseline newly available, October 2026). The whole bar is inside `@supports (animation-timeline: scroll())`, so older browsers show nothing instead of a frozen bar. A page that does not overflow leaves the animation inactive and the bar at zero.

## Accessibility

- `aria-hidden`: it duplicates the scrollbar, it is not content. Do not announce progress.
- Reduced motion: kept, because it is a 1:1 mapping of the user's own scroll, not motion. Hide it in `prefers-reduced-motion` only if the design treats it as decoration.
- Contrast: against a light and a dark section the bar needs 3:1 (non-text). Use a color that survives both, or `mix-blend-mode: difference` with care.

## Variants (copy, do not add props)

- Progress of one article: put `view-timeline: --article block` on the `<article>` and animate with `animation-timeline: --article; animation-range: contain` (with `timeline-scope` on a shared ancestor if the bar is outside).
- Vertical rail in a sticky sidebar: same animation, `scaleY` and `transform-origin: 50% 0`.

## Do not use when

The page is short, or a reading-time bar sits on a landing page where nothing is read: it adds chrome with no job. Useful on long articles, docs, case studies.
