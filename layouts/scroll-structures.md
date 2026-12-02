# Scroll structures

Scroll is a timeline the reader controls. Use it when the content is a sequence (a process, a history, a before and after, a walkthrough), not to decorate static content. Every structure here must work with no animation: content readable in DOM order, headings present, nothing gated behind scroll position. Pair with `motion/principles.md`, `motion/library-choice.md` (Choreography section), and `craft/polish.md` (durations, frame checks). For effect catalogs with code see `motion/`.

## Ground rules (apply to every form)
1. **Content first, motion second.** Write the page as plain sections that read well unanimated; the animation is an enhancement inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.
2. **Never hijack scroll.** No `wheel` listeners that call `preventDefault`, no custom smooth-scroll libraries that change speed, no `overflow: hidden` on `html/body`. Native scroll keeps keyboard (Space, PageDown, arrows, Home/End), find-in-page, and assistive tech working.
3. **Skimmable.** Each pinned chapter has a real `<h2>`; chapters are listed in a visible index or progress marker the reader can click (anchors); total pinned length at most 3 to 4 viewport heights per idea.
4. **Focus never hidden.** Interactive content inside a pinned stage must be reachable by Tab, and focusing it must scroll it into view; set `scroll-padding-block` for sticky bars.
5. **Reduced motion means no movement, not no content.** Replace transforms with a static layout (stack the chapters, show all states) and keep colour or opacity changes only if gentle.
6. **WCAG 2.2.2:** automatic motion over 5 seconds beside other content needs a pause. Scroll-driven motion is user-initiated, so it passes, but auto-playing loops do not.
7. **Mobile:** sticky stages need `100svh` (not `vh`) and `dvh` for the toolbar; test with the address bar collapsing.
8. **No false bottoms.** People stop where the layout looks like an edge: a heading mid-page was taken for the top, a block of small type or a rule or a background that ends for the bottom, and the link below was never found. Check each long page for a band, rule or colour change that reads as the end, and never put the key link under a small-type block [HHS 6:10 p.77; HLO 42]. A story starts below the first screen, which keeps the P0 task and a visible cue to the next band (see `heroes.md`).

## Support and API recap
Scroll-driven animations (Chrome docs, https://developer.chrome.com/docs/css-ui/scroll-driven-animations): `animation-timeline: scroll()` tracks a scroller; `view()` tracks an element crossing the viewport; `animation-range` limits it (names: `cover`, `entry`, `exit`, `contain`, `entry-crossing`, `exit-crossing`). Animation duration must be `auto` (omit it from the shorthand) and `animation-timeline` is declared after the shorthand. Reported support: Chrome and Edge 115, Safari 26, Firefox 159. MDN module: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations. Interactive demos: https://scroll-driven-animations.style/.
Baseline pattern: element is fully visible by default; the animation only adds the entry.
```css
@keyframes reveal { from { opacity: 0; translate: 0 1.5rem; } to { opacity: 1; translate: 0 0; } }
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 10% cover 30%; }
    }
}
```
Avoid hiding with `opacity: 0` in the base styles: if the timeline is unsupported or the user's script fails, content disappears.

## 1. Sticky storytelling (text scrolls, stage stays)
Two columns: a sticky stage (image, diagram, product state) and a column of text steps. As each step crosses the middle of the viewport the stage changes. Why: one place to look, a changing state, no jumps. Use when each step changes the same object (a process, a map, a diagram). Not when steps are unrelated.
Slop trap: stage swaps between unrelated stock images; steps are tiny cards.
```css
.story { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); column-gap: 4rem; }
.story__stage { position: sticky; top: var(--header-h, 0); align-self: start; block-size: 100svh; }
.story__step { min-block-size: 80svh; display: grid; align-content: center; }
@media (width < 48rem) { .story { grid-template-columns: 1fr; } .story__stage { block-size: 50svh; } }
```
State change without JS: give each step a `view-timeline-name` and drive stage layers with `animation-timeline` and `timeline-scope` on the common ancestor; or use IntersectionObserver in a small client component that sets `data-step` and let CSS react to `[data-step="2"]`. The static fallback shows the stage once and all steps below.
```css
.story { timeline-scope: --s1, --s2; }
.s1 { view-timeline: --s1 block; } .s2 { view-timeline: --s2 block; }
.layer-1 { animation: fade-out linear both; animation-timeline: --s1; animation-range: exit 0% exit 50%; }
```
Gotcha: `position: sticky` stops working if an ancestor has `overflow: hidden/auto`; use `overflow: clip` on ancestors instead.

## 2. Pinned chapters (full-height sections that pin and stack)
Each chapter is a `position: sticky; top: 0` section with `min-height: 100svh`; the next chapter slides over it. Why: gives a deck-like rhythm and a sense of progress. Use for 3 to 6 chapters of one story. Not for long text: the reader cannot reach the text under the covered chapter without scrolling back.
```css
.chapter { position: sticky; top: 0; min-block-size: 100svh; display: grid; align-content: center; background: var(--bg); }
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .chapter > .inner { animation: recede linear both; animation-timeline: view(); animation-range: exit -20% exit 40%; }
    }
}
@keyframes recede { to { scale: .94; opacity: .6; } }
```
Fallback: without support the chapters still stack by `sticky`, which is acceptable; under reduced motion drop `position: sticky` so they scroll as plain sections. Reference of this family: "Stacking Cards" at https://scroll-driven-animations.style/.

## 3. Horizontal section (vertical scroll drives sideways travel)
A tall track with a sticky window; a row inside translates as you scroll. Why: a timeline, gallery or sequence of equal items reads as travel. Use for 4 to 8 equal panels, once per page. Not for text the reader must read in full, and not for forms.
```css
/* Base: a plain native strip, works everywhere and is the keyboard path */
.hscroll__row { display: flex; gap: 2rem; padding-inline: 8vw; overflow-x: auto; scroll-snap-type: x proximity; }
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .hscroll { block-size: calc(var(--panels, 5) * 80svh); position: relative; view-timeline: --h block; }
        .hscroll__window { position: sticky; top: 0; block-size: 100svh; overflow: clip; display: grid; align-items: center; }
        .hscroll__row { inline-size: max-content; overflow: visible; animation: travel linear both; animation-timeline: --h; animation-range: contain 0% contain 100%; }
        @keyframes travel { to { translate: calc(-100% + 100vw - 16vw) 0; } }
    }
}
```
Without support or with reduced motion the base strip stays: a native scrolling row; give it `tabindex="0"` and an `aria-label` so keyboard users can scroll it. Panels are plain content (links, text) in DOM order. Reference: "Horizontal Scroll Section" demo at https://scroll-driven-animations.style/.

## 4. Native scroll-snap chapters
`scroll-snap-type: y proximity` (never `mandatory` on tall content) with `scroll-snap-align: start` on chapters. Why: lands the reader on a chapter start without hijacking. Use for 4 to 8 short chapters each under one viewport. Use `proximity`, not `mandatory`, so tall content and zoom stay reachable. Add `scroll-padding-block-start` for the header.

## 5. Scroll progress and position marker
A thin progress bar (reading progress) or a list marker that follows the current chapter.
```css
.progress { position: fixed; inset: 0 0 auto 0; block-size: 3px; background: var(--accent); transform-origin: 0 50%; animation: grow linear both; animation-timeline: scroll(root); }
@keyframes grow { from { scale: 0 1; } to { scale: 1 1; } }
```
Wrap in the same `@supports` and motion guards. The marker is decorative: duplicate its information in the visible chapter index (`aria-current="location"`).

## 6. Scrollytelling with data
Chart or map stays sticky; steps change highlights or filters. Keep data in HTML (a `<table>` under the chart) so the content survives without the graphic. Drive state with IntersectionObserver in a small client component (`"use client"`) writing a `data-step` attribute; do not recompute the whole chart in JS per frame.
```tsx
"use client";
import { useEffect, useRef } from "react";

export function StepObserver({ children }: { children: React.ReactNode }) {
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = root.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) if (e.isIntersecting) el.dataset.step = (e.target as HTMLElement).dataset.id ?? "";
            },
            { rootMargin: "-45% 0px -45% 0px" },
        );
        el.querySelectorAll("[data-id]").forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, []);
    return <div ref={root}>{children}</div>;
}
```

## 7. Parallax and counter-motion (use sparingly)
Reverse-scrolling columns or a slow background layer. Why: depth. Cost: nausea for some readers, and layout shift risk. Rules: translation under 80px total, only on decorative layers, absent under `prefers-reduced-motion: reduce`, never on text blocks. Reference: "Reverse-Scrolling Columns" and "Window Carousel" at https://scroll-driven-animations.style/.

## 8. Sticky state styling
Know whether an element is stuck without JS: `container-type: scroll-state` on a wrapper and `@container scroll-state(stuck: top)` on a child (Chrome 133; keep the unstuck styling as baseline). See `navigation.md` for the sticky header usage.

## Keep it skimmable: checklist
- The page makes sense with all scroll animations removed: test by adding `* { animation: none !important; }` and checking the layout.
- Total page length under 8 screens for marketing pages unless the content is a story.
- A chapter index with anchors at top or in a sticky side column; on a long page a short clickable list of sections at the top outlines it and serves visitors landing from search [HHS 7:2 p.80].
- Paging against scrolling: no reliable difference once pages load fast. Paged readers built a better picture of the whole and found ideas again more easily; novices preferred paging; scrolling keeps context. About 13% of online time went to scrolling within pages, and older users scroll slower [HHS 8:2-8:4 p.91-92]. For long reference content use chaptered pages or an in-page index; goal-directed lists get real paged URLs, not infinite scroll, so the footer stays reachable. Long data tables stay one scroll with a sticky header and filter.
- Horizontal travel: bounded rails with visible overflow are fine; the page never scrolls on two axes at 320 CSS px (1.4.10).
- Pin length proportionate: 80 to 120svh of scroll per step, not 300.
- Pause nothing on scroll that the user may need to read; no text that only appears mid-scroll and disappears.
- Test: keyboard only (Tab, Space, PageDown, Home/End), reduced-motion on, JS off, 200% zoom, a 360px phone, and screen reader headings list.
- Performance: animate `transform`, `opacity`, `translate`, `scale` only; avoid animating `filter: blur` on large areas; see `motion/performance.md`.
