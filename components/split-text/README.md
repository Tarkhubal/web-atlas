# SplitText

Word or grapheme slide-up through a clip mask. Server component: the split happens at render time, the animation is CSS.

```tsx
<SplitText as="h1" text="Bread, slowly, since 1962" />
<SplitText as="h2" text="Three ovens, one rule" trigger="view" />
```

## Accessibility pattern (the part most copies get wrong)

- The real sentence appears once in a visually hidden span. The split spans sit in an `aria-hidden` wrapper. Do not put `aria-label` on a `span` or `h1` copy of split markup: it is unreliable on generic elements, and heading text must stay real text.
- Find-in-page and text selection use the visible split spans; copy gives the words in order because words are separated by real spaces.
- Split by graphemes (`Intl.Segmenter`, Baseline widely available since April 2024), never `text.split("")`: `split("")` cuts emoji and combining accents in half.
- Never split Arabic, Devanagari or other joined scripts by character, it breaks shaping. `unit="words"` only there.

## Motion and fallback

- Reduced motion or no animation support: plain visible text. Initial hidden state exists only through the animation's `from` keyframe.
- `chars` mode loses kerning between letter pairs (each is an inline-block). Fine at display sizes with tracking you set yourself, visible on tight serif headlines. Prefer `words`.
- `trigger="view"` scrubs with scroll and needs `animation-timeline: view()`; without it the text just shows.
- Cost: one DOM node per word or letter. Keep it to headlines (under about 60 characters), never body copy.

## Do not use when

- Every heading on the page does it (slop). One hero line and one section line is the limit.
- The H1 is the LCP element and the animation delays it. 45 ms stagger over 6 words finishes in about 1.1 s; cut `--split-stagger` for longer lines.
- You need true per-line masks: lines are only known after layout, which needs JS (GSAP SplitText `type: "lines"` or a `ResizeObserver`). Per-word masks give a similar read for headlines.

## Tune

`--split-stagger` (45ms), duration 800ms and curve `cubic-bezier(0.2, 0.7, 0, 1)` live in the CSS. Keep the total under 1.2 s.
