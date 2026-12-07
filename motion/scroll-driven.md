# Scroll-driven animation (CSS)

Durations, curves and when to animate at all: see `craft/polish.md` and `review.md` "The gate". Stagger values for groups: `library-choice.md` "Choreography". This file is the technique and the code. Components built from it: `components/scroll-progress`, `components/reveal`, `components/sticky-chapters`.

## Support (checked 2026-11-28)

- `animation-timeline: scroll() / view()`, `animation-range`: Chrome and Edge 115, Safari 26, Firefox 159. MDN marks `animation-timeline` Baseline 2026 "newly available" (since October 2026). Sources: Chrome for Developers article (badges), web.dev "New to the web platform in October" (Firefox 159), MDN.
- `timeline-scope` (named timelines across siblings): Chrome 116+, Safari 26. Firefox: not confirmed, gate it with `@supports`.
- `animation-trigger` / `timeline-trigger` (scroll-triggered, time-based): announced for Chrome 145, Chromium only. Treat as enhancement.
- Off-main-thread: scroll-linked animations of `transform` and `opacity` run on the compositor (Chrome article). Do not animate `width`, `height`, `top`.

## Mental model

- `scroll()` ties progress to a scroller's position: `animation-timeline: scroll(root block)`. Arguments: scroller `nearest | root | self`, axis `block | inline | x | y`.
- `view()` ties progress to an element crossing its scroller: starts when the first pixel enters, ends when the last pixel leaves.
- Duration is meaningless: use `animation-duration: auto` (or omit it), `linear` easing, and put the easing in the keyframes if you want one. A curved easing on a scrubbed animation feels like lag.
- Declare `animation-timeline` and `animation-range` AFTER the `animation` shorthand, which resets them (WebKit and Chrome guides both stress this).
- Ranges for `view()`: `cover` (default, whole crossing), `contain` (fully inside, or fully covering), `entry`, `exit`, plus `entry-crossing`, `exit-crossing`. Each bound is `name offset`: `animation-range: entry 10% cover 40%`. Same name 0% to 100% shortens to `entry`.
- Use the Scroll-driven Animations Tool from Bramus (scroll-driven-animations.style) to drag the ranges visually; do not guess percentages.
- With `contain`, the first keyframe is not applied before the range starts; add `backwards` fill (Josh Comeau).

## 1. Progress bar

Full component in `components/scroll-progress`. Core:

```css
.bar {
    transform-origin: 0 50%;
    transform: scaleX(0);
    animation: grow linear both;
    animation-timeline: scroll(root block);
}

@keyframes grow {
    to { transform: scaleX(1); }
}
```

Use on long reading pages. Slop trap: a progress bar on a three-screen landing page.

## 2. Reveal on entry, done right

Component: `components/reveal`. Rules that separate it from a 2019 AOS clone:

1. The hidden start state exists only inside `@supports (animation-timeline: view()) and (animation-range: entry 0% entry 100%)` and `@media (prefers-reduced-motion: no-preference)`. Otherwise content is visible. (Chrome scrollytelling guide: check `animation-range` too to filter partial support.)
2. Move 16 to 24 px and fade, `entry 0%` to `entry 50-60%`: it finishes while the element is still in the lower half, so people read a settled element.
3. Reveal blocks (card, figure, section column), never every paragraph or every list item of a long list.
4. Stagger by range offset (`entry calc(var(--i) * 6%)`), not `animation-delay`: delay does nothing on a scroll timeline. `--i` is the index in the row.
5. It scrubs: scrolling up reverses it. That is a feature of scroll-linked motion. For play-once use `animation-trigger` (Chrome 145+) or a client IntersectionObserver (code in `reveals-and-masks.md` 5d); a scroll reveal on every section of a page seen daily fails `review.md` "Remove what the interface does not need".

Slop trap: everything fades up from 40 px with 100 ms stagger. Reference for tasteful ranges: Bramus "Image Reveal Effects" demo at https://scroll-driven-animations.style/.

## 3. Parallax that is not slop

Parallax is the most common cause of vestibular complaints (Josh Comeau and the WebKit guide both gate it behind `prefers-reduced-motion`). Rules:

- One layer moves, inside a fixed frame. The frame (`overflow: clip`, fixed aspect ratio) is what the eye reads as stable; the image inside travels 5 to 10% of its height.
- Move with `translate`, scale the image to 1.15 so the edge never shows.
- Never parallax text, never several layers at different speeds.
- Disable under reduced motion and, usually, under 48rem (phones have little scroll room per frame).

```css
.frame {
    overflow: clip;
    aspect-ratio: 16 / 9;
    view-timeline: --frame block; /* or put the animation on the child and use view() */
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .frame img {
            height: 115%;
            width: 100%;
            object-fit: cover;
            animation: drift linear both;
            animation-timeline: --frame;
            animation-range: cover;
        }
    }
}

@keyframes drift {
    from { translate: 0 -6.5%; }
    to { translate: 0 0; }
}
```

Slop trap: a full-viewport hero with three floating layers and a mouse-follow tilt. It looks like every 2021 agency template.

## 4. Sticky pinning

Pin = a tall wrapper plus a `position: sticky; top: 0` child. The wrapper's own timeline is the scrub track.

```css
.story { height: 300svh; view-timeline: --story block; }

.story__stage {
    position: sticky;
    top: 0;
    height: 100svh;
    overflow: clip;
}

@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .story__headline {
            animation: scrub linear both;
            animation-timeline: --story;
            animation-range: contain; /* pinned span: wrapper covers the viewport */
        }
    }
}

@keyframes scrub {
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0); }
}
```

Notes:

- Use `svh` for the stage, not `vh`: mobile browser chrome changes `vh`.
- Sticky breaks if any ancestor has `overflow: hidden | auto | scroll`. Use `overflow: clip` on ancestors.
- A named timeline reaches descendants of the element that declares it. For siblings, declare `timeline-scope` on a shared ancestor (done in `components/sticky-chapters`).
- Horizontal scroll section: same pattern, animate the track with `translate: 0 -> calc(-100% + 100vw)` on `--story` range `contain`. Height of `.story` = track width in `svh`-ish units, so the vertical distance matches. Bramus has a "Horizontal Scroll Section" demo.
- Pins longer than 300 to 400 svh feel like scroll-jacking. Always give a way past: do not trap wheel events, do not combine with snap.

### 4a. Push through a window (pinned zoom into the next section)

What: a full-bleed photo with an opening in it (a skylight, a door, a porthole) pins, scales up around the opening until the sky fills the screen, then dissolves into the next section's background, which matches the sky. Built on a portfolio (2026-12-06) as the night-to-day hand-off.

```css
.stage { position: relative; block-size: 100svh; overflow: clip; }
.photo { object-fit: cover; transform-origin: 49% 50%; } /* measured centre of the opening */
@supports (animation-timeline: view()) and (animation-range: entry 0% entry 100%) {
    @media (prefers-reduced-motion: no-preference) {
        .opening { block-size: 200svh; view-timeline: --opening block; }
        .stage { position: sticky; inset-block-start: 0; }
        .photo { animation: push linear both; animation-timeline: --opening; animation-range: contain 0% contain 100%; }
    }
}
@keyframes push {
    0% { scale: 1; animation-timing-function: cubic-bezier(0.11, 0, 0.5, 0); } /* accelerates like a dolly push */
    85% { scale: 3.6; opacity: 1; }
    100% { scale: 3.6; opacity: 0; }
}
```

- Compute the end scale, never guess it: viewport width over the opening's width on screen at 1920x1080, plus about 15% margin (610 px opening: 1920 / 610 = 3.15, so 3.6). Failed first: `scale: 6` blew the JPEG up past its blocks, and a whole screen of pale sky showed macroblocks at 1920 and 2560.
- Static by default: without support the photo is one plain screen, no pin.
- Failed on phones: a 150svh track pins a 100svh stage for only 50svh; the zoom ended, the stage went transparent and scrolled away blank for about one screen before the next heading. Measure on 390x844 that no screen between the end of the dissolve and the next content is empty.
- Slop trap: a zoom into a photo with no opening (it only enlarges noise), or a sky colour that does not match the next section, so the dissolve shows a seam.

## 4b. Cells that fill in order (a year strip, a calendar, a seat map)

What: many small cells appear one after another while their container crosses the screen. Built on an internship site (2026-11-29, students page: 52 week cells of an apprenticeship year, company weeks in the accent).

```css
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .weeks { view-timeline-name: --year; }
        .week {
            animation: week-in linear both;
            animation-timeline: --year;
            animation-range: cover calc(8% + var(--i) * 0.6%) cover calc(16% + var(--i) * 0.6%);
        }
    }
}
@keyframes week-in { from { opacity: 0; scale: 0.4; } }
```

Each cell gets `style={{ "--i": index }}`. Failed first: `animation-timeline: view()` on each cell. A 20px cell's own entry range lasts 20px of scroll, so every cell popped at once at the bottom edge; one named timeline on the container spreads the order over about 300px. Give the strip a sentence that says what it shows and hide the cells from screen readers.

## 5. Fallbacks (decision order)

1. Purely decorative: no fallback; the `@supports` gate leaves the element static. This is the default.
2. Needs the effect (a scrubbed counter, a state tied to scroll): IntersectionObserver with thresholds 0 to 1 in 0.01 steps, ratio capped at 1, writes the same properties. Add the `scroll-fallback` class from JS before hiding anything, so a failed script leaves content visible (Chrome scrollytelling guide). Not every effect can be rebuilt this way.
3. Do not use the scroll-timeline polyfill: the Chrome guide calls it incomplete, and it cannot do linked timelines.
4. Under `prefers-reduced-motion: reduce`: `animation: none`, final visible state, in every code path (native and fallback).

## Gotchas

- Transforms on the animated subject do not change the range: ranges use the untransformed box (Chrome article), so a `translate` animation will not flicker its own timeline.
- A scroll-driven animation on an element that cannot scroll is inactive: you can read this to detect overflow (Bramus "detect if an element can scroll", https://www.bram.us/2023/09/16/solved-by-css-scroll-driven-animations-detect-if-an-element-can-scroll-or-not/).
- Smooth-scroll libraries that wrap native scroll (Lenis) keep native scroll position, so timelines still work, but test it: Lenis docs do not mention CSS scroll timelines.
- Scroll snap plus scrubbed pins fight each other. Pick one.
- A scroll-driven `transform` with `fill: both` wins over any hover transition on `transform` of the same element, silently (portfolio, 2026-12-03: every image zoom on hover was dead). Put the hover on the individual `scale` or `translate` property: they compose with the animated `transform`.

## Sources

- https://developer.chrome.com/docs/css-ui/scroll-driven-animations (Chrome for Developers)
- https://scroll-driven-animations.style/ (Bramus demos and visualizers)
- https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ (Safari 26)
- https://joshwcomeau.com/animation/scroll-driven-animations (ranges, fill, timeline-scope)
- https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling (fallbacks, reduced motion)
- https://developer.chrome.com/blog/scroll-triggered-animations (animation-trigger)
