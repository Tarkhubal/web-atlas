# Text and type in motion

Components: `components/split-text`, `components/marquee`. This file covers the editorial and product versions (the FUI scramble/decrypt/boot-text system is separate). Timing rules: `craft/polish.md`; stagger values across several elements: `library-choice.md` "Choreography".

## 1. Split reveals

What: headline words (or lines) slide up from behind a clip mask, staggered 40 to 60 ms.
Why it works: the mask makes the motion read as typesetting (text emerging from a baseline), not as a fade. A per-word stagger gives the sentence a reading rhythm.
Use: one hero line, one section statement per page, a quote. Under about 60 characters.
Not: body copy, every heading, anything people read daily (dashboards).
Slop trap: every H2 on the page splits per letter with a bounce.

Implementation notes (full code in `components/split-text`):

- Mask per word, not per line: lines are known only after layout. Per-word masks look the same on a headline and need no JS. For true line masks use GSAP SplitText `type: "lines"` or measure with `ResizeObserver` and re-split on resize.
- Mask clips descenders. Pair `padding-block: 0.12em` with `margin-block: -0.12em` on the mask.
- `translate: 0 110%` in `from` only; the CSS animation is the whole thing, no JS.
- Stagger through `animation-delay: calc(var(--i) * 45ms)` for on-load; through `animation-range` offsets for scroll-linked (delay does nothing on a scroll timeline).
- Keep `text-wrap: balance` on the root: words are inline-block with real spaces between, so wrapping and balancing still work.
- Total animation under 1.2 s. A hero H1 is often the LCP: do not delay it by seconds.

### Accessibility of split text

- Screen readers read each inline-block span as a separate chunk, sometimes letter by letter. Fix: the real text in a visually hidden span, the split copy in an `aria-hidden` wrapper (done in the component). Keep headings as real text, not `aria-label` on a generic span.
- Split by grapheme with `Intl.Segmenter` (Baseline widely available since April 2024), never `split("")`: it cuts emoji, flags and combining accents.
- Never per-character split joined scripts (Arabic, Devanagari, Thai clusters): shaping breaks. Words only.
- Character mode loses kerning between pairs and ligatures (`fi`). Acceptable on display sizes with deliberate tracking; avoid on tight serif headlines.
- Reduced motion: the animation sits inside `prefers-reduced-motion: no-preference`; the base is plain visible text.
- Find-in-page and selection work on the visible split copy; verify copy order in your browser.

GSAP SplitText is free since GSAP became free under Webflow (GSAP README and Webflow announcement); the license is revocable and has restrictions for tools that let users build animations, read it before shipping. Needs a client component and cleanup (`revert()`).

## 2. Variable-font axis animation

What: animate `font-weight`, `wdth`, `opsz`, or a custom axis (`GRAD`, `slnt`) with scroll or time.
Why it works: weight changes feel like the letterforms breathing, a motion only type can do. Scroll-linked weight on one display word is distinctive; hover weight changes on nav links are a layout bug (text reflows; `craft/polish.md` forbids them).
Use: one hero word, an oversized section title, a display-font specimen page.
Not: UI text, body, links, anything beside other text that would reflow.

```css
@font-face {
    font-family: "Fraunces"; /* any variable font with a wght axis */
    src: url("/fonts/Fraunces-VF.woff2") format("woff2");
    font-weight: 100 900; /* declare the range or the axis is clamped */
    font-display: swap;
}

.display {
    font-family: "Fraunces", serif;
    font-weight: 300;
    inline-size: 9ch; /* fixed box: width changes with weight must not push neighbours */
    white-space: nowrap;
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .display {
            animation: heavier linear both;
            animation-timeline: view();
            animation-range: entry 10% cover 40%;
        }
    }
}

@keyframes heavier {
    to { font-weight: 800; font-variation-settings: "SOFT" 100; }
}
```

Trap list: weight changes affect advance widths, so animating it re-lays out text every frame (layout cost, not compositor). Contain it: one short element, fixed `inline-size`, `contain: layout`. Axes that keep advance width (some `GRAD` axes by design) are cheaper and safe next to other text. Declare the axis range in `@font-face` or the browser clamps it. Subset the font and keep only used axes: variable files are 2 to 4 times larger.

## 3. Counting numbers done right

Rules: the real final number is in the DOM from the first byte (SEO, screen readers, no-JS). The count is decoration on top, once, 600 to 900 ms ease-out, on first view only, `tabular-nums` so digits do not jitter, and skipped under reduced motion. Do not count figures people compare or need to read quickly (prices, balances).

CSS-only, integer counter with a registered property:

```css
@property --n { syntax: "<integer>"; inherits: false; initial-value: 0; }

.stat {
    font-variant-numeric: tabular-nums;
    counter-reset: n var(--n);
}

.stat__live::after { content: counter(n); } /* visual only */

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .stat {
            --n: 1240; /* final value */
            animation: count linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 80%;
        }
    }
}

@keyframes count { from { --n: 0; } }
```

```tsx
<p className={styles.stat}>
    <span className={styles.sr}>1,240 loaves a week</span>
    <span aria-hidden="true" className={styles.live} /> {/* ::after shows the counter */}
</p>
```

Caveats: CSS counters have no thousands separator or decimals; for `1,240` or `3.7` use JS (`Intl.NumberFormat` and `requestAnimationFrame` writing `textContent`, in a small client component). Scroll-linked means it scrubs back when scrolling up, which is odd for numbers: prefer on-first-view JS with `IntersectionObserver` and `once`. Motion's `animate(0, n, { onUpdate })` or GSAP do it in a few lines; do not add a library for this alone.

Digit-strip odometer (server component, keeps separators and decimals): each digit is a 0-9 strip already resting on its value, a hidden copy of the glyph holds width and baseline, and a scroll-driven roll brings the strips up from 0, the last digit last. Built on a portfolio (2026-12-03, fixed 2026-12-06).

```tsx
<span className={`${styles.odometer} num`}>
    <span className="sr-only">{value}</span>
    <span className={styles.visual} aria-hidden="true">
        {[...value].map((char, k) => DIGITS.includes(char) ? (
            <span key={k} className={styles.digit} style={{ "--d": Number(char), "--k": k } as CSSProperties}>
                <span className={styles.strip}>{DIGITS.map((d) => <span key={d}>{d}</span>)}</span>
                <span className={styles.ghost}>{char}</span>
            </span>
        ) : <span key={k} className={styles.plain}>{char}</span>)}
    </span>
</span>
```

```css
.digit { position: relative; display: inline-block; clip-path: inset(0 -0.05em); }
.ghost { visibility: hidden; }
.strip { position: absolute; inset: 0 0 auto; display: flex; flex-direction: column; translate: 0 calc(var(--d) * -10%); }
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        /* The timeline follows the number's own box, never the strip. */
        .visual { view-timeline: --odometer; }
        .strip {
            animation: roll linear both;
            animation-timeline: --odometer;
            animation-range: entry calc(20% + var(--k) * 10%) cover calc(14% + var(--k) * 3%);
            animation-timing-function: var(--ease-out-expo);
        }
    }
}
@keyframes roll { from { translate: 0 0; } }
```

Failed first: `animation-timeline: view()` on the strip itself. The strip is ten digits tall, so its view range runs ten times longer than the number's, and figures docked in the lower half of the screen sat mid-roll. Negative clip insets on the vertical axis show the neighbour digits: clip only sideways.

## 4. Scramble / decode text

Use only for short labels (under about 12 characters), once, 500 to 700 ms, left to right lock-in, final text in the DOM from the start (the scramble writes to an `aria-hidden` overlay or runs on a non-semantic element), skipped under reduced motion. Right for a terminal, hacker, or crypto product where it is the metaphor; slop everywhere else (the "hacker headline" on a bakery).
## 5. Marquees

Component: `components/marquee` (two groups, `translateX(-50%)`, `inert` clone).

- Seamless loop requires the clone and the track animating exactly one group width.
- Speed is distance over time: choose px/s (40 to 80 for logos, 20 to 40 for large type) and compute `duration = groupWidth / speed`.
- WCAG 2.2.2: moving content longer than 5 s that starts automatically needs a pause mechanism when it is essential. Hover and focus pause help, a visible pause button satisfies.
- Static fallback under reduced motion: a wrapping list, not a frozen lane.
- Big-type marquee between sections works as a hard visual break; a logo lane works as a trust strip. Two or more lanes at once is slop.
- Scroll-linked variant (translate follows scroll direction): needs JS or `scroll()` timeline on `root`; it makes progress, not a loop. Use only for one band.

## 6. Line masks and clip text

- Per-line reveal: `overflow: clip` wrapper plus inner `translate: 0 100%`; line detection needs JS.
- Text fill wipe: `background: linear-gradient(90deg, var(--ink) 50%, var(--muted) 50%) 100% 0 / 200% 100% text; color: transparent; background-position` animated; keep the unfilled color above 4.5:1 and do not use it on body. See `reveals-and-masks.md`.
- Text wrap: `text-wrap: balance` for headings and `pretty` for body, Baseline widely available since March 2024 (balance applies only to blocks of a few lines: about 6 in Chromium, 10 in Firefox).

## Sources

- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap
- https://web.dev/blog/at-property-baseline (`@property`, Baseline newly available July 2024)
- https://codepen.io/jh3y/pen/eYbYydG (Jhey Tompkins, "Responsive Animated Text Reveals with CSS Scroll-Driven Animations"; title seen in search, page returned 403 to the fetch tool, code not read)
- https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- https://webflow.com/blog/gsap-becomes-free (SplitText now free)
