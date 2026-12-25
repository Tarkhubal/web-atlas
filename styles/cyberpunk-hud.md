# Style: cyberpunk HUD

## The world it borrows from

Screens that exist inside a fiction: Blade Runner 2049 consoles, Cyberpunk 2077 signage, Alien's Nostromo CRTs, Ghost in the Shell overlays, Tron grids, Watch Dogs hacker panes. The page is a machine displaying data, not a marketing page with neon paint. Every effect needs a fictional cause: scanlines exist because it is a CRT, text scrambles because it is decrypting, a corner is cut because the panel is stamped metal. An effect with no cause is deleted.

For a real product asked to look futuristic, use `flat-slab-scifi.md` instead: the awarded game and AI sites opened in 2026-12 carry the look with flat colour and cut edges, no neon. Keep it apart from its other neighbours: `sci-fi-clean.md` is a real agency showing real data (no glow, no glitch, no loops); `terminal-mono.md` is a sober developer tool. This file is the fiction pole: dense, dark, cut-cornered, a little hostile.

Sub-genres (pick one with its own ground and accent; contrast of the accent on its ground, computed):

| Sub-genre | Ground | Accent | Density and motion |
| --- | --- | --- | --- |
| Night City (2077) | `#0a0e14` | acid yellow `#fcee0a` (16.0), alert `#ff2a6d` | aggressive, skewed, fast glitch bursts |
| Blade Runner 2049 | `#14100b` | amber `#ff9a3c` (9.0) | sparse, monumental, slow wipes, almost no glitch |
| Nostromo | `#0b0906` | amber `#ffb02e` (10.9), dim `#a89574` (6.7) | chunky CRT type, `steps(n)` everywhere, typewriter |
| Ghost in the Shell | `#12161b` | ice `#9fd8e8` (11.6) | clinical HUD, thin lines, tick marks |
| Tron | `#05070a` | cyan `#00f0ff` (13.7) | pure geometry, lines carry the glow, no text effects |
| Watch Dogs terminal | `#0a0e14` | green `#05ffa1` (14.6) | data-dense, UI-realistic, little ornament |

Cyan plus magenta on navy is the cliche that reads as AI-made, and so are amber on navy and blue on navy (owner, 2026-12-07: "le bleu/ambré sont des couleurs d'ai slop"). The table above is a contrast reference, not a palette to ship: take the palette from a curated source (Color Hunt, `curl -X POST https://colorhunt.co/php/feed.php -d "step=0&sort=popular&tags=dark&timeframe=4000"` returns hex codes in groups of four), pick one off the obvious hues (olive and bone, moss and sand, rust and slate), credit it in a comment, then measure contrast.

## Character words

Mechanical, dense, dark-adapted, procedural, hostile, instrumented, a little broken on purpose.

- The interface is a readout: counters, coordinates, timestamps, node IDs, percentages. In a real product the numbers are real. In a fiction (game, film, event) they are invented but computed from one shared state object, never random per render.
- One protected core task: CTA, form and nav stay still, uncluttered, un-glitched. The chrome may be noisy.
- About 90% dark, calm, static and 10% light, loud, animated. If three things glow in the viewport, one is too many; glow marks something live or interactive.
- Never animate body copy: effects go on titles, field labels, chrome, numbers, borders, backgrounds.
- The look is carried by grid, mono, alignment marks, cut corners and timing, not by the word "neon".

## Type

- Display and UI: a technical condensed grotesque or mono. Free: Chakra Petch, Rajdhani, Oxanium, Barlow Condensed, Sofia Sans Extra Condensed, Michroma; Orbitron only as a one-word wordmark. Data: JetBrains Mono, IBM Plex Mono, Martian Mono, Space Mono, Departure Mono (check each license, load with `next/font`). Two families at most.
- Field labels, nav, buttons, badges: uppercase, `letter-spacing: 0.08em` to `0.18em`, 11-13px. That rule does more sci-fi work than any glow. A label names a value, a control or a status and sits beside or inside it (`NODE 04  ONLINE`); never above a title, never `// SYS.NODE`, `[ SECURE CHANNEL ]` or a numbered section tag.
- `font-variant-numeric: tabular-nums` on every number that changes, or counters jitter.
- Display 48-96px, line-height 1.0-1.1, weight 600-700; body 15-16px/1.55 in `--dim`, untracked.

## Colour

Near-black surfaces with a cool cast, never `#000` (it kills depth). Text is tinted, never pure white. One primary accent, one alert; warn and ok appear only as statuses.

| Role | OKLCH | Hex | Contrast on bg / panel |
| --- | --- | --- | --- |
| void | oklch(12.7% 0.009 254) | #05070a | base |
| bg | oklch(16.2% 0.014 258) | #0a0e14 | base |
| panel | oklch(19.4% 0.018 260) | #10151d | base |
| raised | oklch(22.9% 0.022 257) | #161d27 | base |
| line | oklch(32.8% 0.030 253) | #2a3644 | 1.6 / 1.5: hairlines only, not text or control borders |
| text | oklch(91.8% 0.022 244) | #d8e6f2 | 15.2 / 14.4 |
| dim | oklch(70.7% 0.038 250) | #8fa3b8 | 7.5 / 7.1 |
| faint | oklch(61.4% 0.040 248) | #72879c | 5.2 / 4.9: micro-labels |
| signal (cyan) | oklch(87.0% 0.148 203) | #00f0ff | 13.7 / 13.0 |
| alert (magenta) | oklch(65.3% 0.242 10) | #ff2a6d | 5.4 / 5.1 |
| warn | oklch(93.1% 0.197 105) | #fcee0a | 16.0 / 15.2 |
| ok | oklch(88.1% 0.206 158) | #05ffa1 | 14.6 / 13.8 |

The source's low text `#4d5f73` measures 2.95:1, under 4.5 for the 10-11px micro-labels it served; `faint` replaces it. Glow is layered, low opacity, large radius, and is not contrast: measure after the scanline and noise overlays are composited (`scripts/contrast.mjs`). Status is never color alone: add a word.

## Layout and grid

- Visible structure: a faint background grid (`repeating-linear-gradient`, 32-64px, `--grid`), corner brackets, tick marks and crosshairs on at most one hero frame. Marks that measure nothing are slop.
- Cut corners over rounded: `clip-path: polygon(...)` on panels, buttons, inputs; radius 0-2px.
- Off-axis: overlapping panes, one element bleeding off an edge, one diagonal (2-8 degree skew or a slanted divider). Never center everything.
- 16:9 at 1920, a cockpit in three columns: navigation left (240-280px), content centre (text at 60-75ch), telemetry right (300-360px). The right rail holds optional readouts; the main action stays centre or left.
- A thin fixed status bar on top (real clock, link state). A bottom ticker at most once, paused on hover and under reduced motion.
- Parts: cut-corner panel, log window, live-row table, gauge or radial meter, spectrum or waveform, status pill, skewed CTA, notched input, modal that boots open.
- Phone: one column, one-line status bar, no brackets or ticker, panels keep their cut corners.

## Components

Hairline border on a cut corner needs a second clip, since `clip-path` also clips `border`:

```css
.panel {
    --cut: 10px;
    position: relative;
    isolation: isolate;
    padding: 16px 20px;
    background: var(--line);
    clip-path: polygon(0 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% 100%, var(--cut) 100%, 0 calc(100% - var(--cut)));
}

.panel::before {
    content: "";
    position: absolute;
    inset: 1px;
    z-index: -1;
    background: var(--panel);
    /* 0.6px less cut keeps the diagonal edge 1px thick like the straight ones */
    clip-path: polygon(0 0, calc(100% - var(--cut) + 0.6px) 0, 100% calc(var(--cut) - 0.6px), 100% 100%, calc(var(--cut) - 0.6px) 100%, 0 calc(100% - var(--cut) + 0.6px));
}
```

- Panel: header row (title left, status word with dot right), body (`dl` of values), footer (timestamp). The title is the first thing; nothing sits above it.
- Button: 44px, 1px signal border, transparent, uppercase 13px. Hover: border brightens plus `--glow-md` in 80-120ms; press `steps(3)` in, 160ms out. Primary: signal fill, `--bg` text (13.7:1). Skew a wrapper `skewX(-8deg)` and the label `skewX(8deg)` back.
- Field: notched like the panel, mono 14px, 1px bottom line. Focus is stronger than default: 2px signal outline, 3px offset, glow, 6px corner ticks.
- Status pill: dot plus word (ONLINE, STANDBY, BREACH) in the status color.
- Nav: uppercase row; hover slides a `[` `]` pair in around the label (pseudo-elements, `translate`), or an underline draws with `scaleX` and a `transform-origin` swap.
- Table: dense 36px rows, tabular numbers right-aligned, hover as a background step, new rows enter with the scan reveal.

## Motion

Mechanical and digital, never organic: no bounce, no soft fade, no gentle scale. Things snap, step, scan, decrypt, misfire.
1. Reveal by scan, not fade: a `clip-path` wipe with a lit edge.
2. Quantized time: `steps(n)` for flickers, counters, glitches (8-12 fps).
3. Snap and settle: near-linear travel (`cubic-bezier(0.6, 0, 0.05, 1)`), then a 1-2px correction (`cubic-bezier(0.16, 1, 0.3, 1)`).
4. Sequence: stagger 30-60ms; a panel boots frame, brackets, labels, data, glow.
5. Failure is feedback: errors tear and RGB-split, success is clean and instant.
6. A glitch is a burst: on hover, mount or state change, or a random 6-15s interval, finite iterations.

| Interaction | Duration | Easing |
| --- | --- | --- |
| Hover | 80-120ms | snap |
| Press / toggle | 60ms in, 160ms out | `steps(3)` in, settle out |
| Panel or modal open | 280-400ms, children staggered | settle |
| Section reveal on scroll | 400-600ms, 40ms stagger | settle |
| Glitch burst | 150-400ms, one iteration | `steps(2-6)` |
| Decrypt | 500-700ms under 12 characters, up to 1200ms for a title | linear, 30-50ms per frame |
| Route change | 500-800ms | wipe or shutter, not a crossfade (`motion/view-transitions.md`) |

Idle life, inside the atlas limits (`motion/principles.md` Loops; nothing loops beside text people read): at most two ambient loops in view, each 4-12s with an opacity delta under 5%, paused off-screen and on `document.hidden`, and a pause control when one runs past 5s.

Scan reveal with a lit leading edge. The hidden state lives only in the keyframes, so content shows without JS:

```css
@media (prefers-reduced-motion: no-preference) {
    .boot > .inner {
        animation: scan-in 360ms cubic-bezier(0.6, 0, 0.05, 1) backwards;
        animation-delay: calc(var(--i, 0) * 40ms);
    }

    .boot::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(var(--signal), var(--signal)) top / 100% 2px no-repeat;
        animation: beam 360ms cubic-bezier(0.6, 0, 0.05, 1) both;
        animation-delay: calc(var(--i, 0) * 40ms);
    }
}

@keyframes scan-in {
    from { clip-path: inset(0 0 100% 0); }
}

@keyframes beam {
    to { translate: 0 100%; opacity: 0; }
}
```

`.boot` is a plain `position: relative` wrapper and the clip runs on its child: `inset()` cannot interpolate into a panel's own `polygon()`, it would flip at once.

Glitch burst on a title. The real text stays in the element; the two copies are decorative and carry an empty alt text:

```css
.glitch { position: relative; }

.glitch::before,
.glitch::after {
    content: attr(data-text);
    content: attr(data-text) / "";
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
}

.glitch::before { color: var(--alert); }
.glitch::after { color: var(--signal); }

@media (prefers-reduced-motion: no-preference) {
    .glitch:is(:hover, :focus-visible, .burst)::before,
    .glitch:is(:hover, :focus-visible, .burst)::after {
        animation: tear 280ms steps(4, end) 1 both;
    }

    .glitch:is(:hover, :focus-visible, .burst)::after { animation-delay: 40ms; }
}

@keyframes tear {
    0% { opacity: 1; clip-path: inset(10% 0 70% 0); translate: -3px 0; }
    50% { clip-path: inset(55% 0 20% 0); translate: 3px 0; }
    100% { opacity: 0; clip-path: inset(0); translate: 0 0; }
}
```

Decrypt, the best return in the style. The final text stays in the HTML; the scramble is an `aria-hidden` mirror and the real text is clipped away meanwhile (`.is-decrypting > :not([aria-hidden]) { position: absolute; clip-path: inset(50%); }`):

```ts
const GLYPHS = "!<>-_\\/[]{}=+*^?#0123456789ABCDEF";
const pick = (): string => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export function decrypt(el: HTMLElement, ms = 600, frame = 40): void {
    const final = el.textContent ?? "";
    if (final === "" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mirror = document.createElement("span");
    mirror.setAttribute("aria-hidden", "true");
    el.append(mirror);
    el.classList.add("is-decrypting");
    let frames = Math.ceil(ms / frame);
    const timer = window.setInterval(() => {
        const done = Math.floor((1 - frames / Math.ceil(ms / frame)) * final.length);
        mirror.textContent = final.slice(0, done) + Array.from(final.slice(done), (c) => (c === " " ? c : pick())).join("");
        if (--frames >= 0) return;
        window.clearInterval(timer);
        mirror.remove();
        el.classList.remove("is-decrypting");
    }, frame);
}
```

Ambience as static layers with `pointer-events: none` on one z-index scale: scanlines `repeating-linear-gradient(to bottom, transparent 0 2px, rgb(0 0 0 / 0.12) 2px 3px)`, a radial vignette, grain as one tiled static SVG `feTurbulence` bitmap shifted by `translate` in `steps(8)`, never re-rendered per frame. Animate only `transform`, `opacity`, `filter`, `clip-path`, `stroke-dashoffset`; fake a pulsing glow with the opacity of a pseudo-element, never `box-shadow` in a loop. CSS first; a library only where `motion/library-choice.md` says CSS cannot (pinned, scrubbed HUD sections). Canvas or WebGL (rain, wireframe city) is lazy-loaded off the critical path.

```css
@media (prefers-reduced-motion: reduce) {
    .scanlines, .noise, .flicker, .ticker { display: none; }
}

@media (prefers-contrast: more) {
    :root { --glow-sm: none; --glow-md: none; --dim: var(--text); --faint: var(--dim); --hair: 2px; }
}
```

No flash above 3 per second at high contrast (WCAG 2.3.1), flicker within 5% opacity. Custom cursors never hide the native one from keyboard users.

## Imagery

- The interface is the image: panels, plans, plots, tables with real values; maps and plans from a licensed source (`foundations/images.md`), drawn as 1px SVG.
- Photos: night streets, signage, rain, hardware, from Unsplash, Pexels or Commons, credited. Treat as one-ink duotone (grayscale plus `mix-blend-mode: multiply` over a tinted block) with a vignette to `--bg`; text never sits on the busy part.
- Foreign-script text only when correct and sourced; gibberish kana is slop.
- No AI-generated images, no hologram renders, no stock "hacker in a hoodie".

## References

No live site was opened for this file: it is the owner's cyberpunk skill rewritten as an atlas style. Before using it, run `research.md` on awarded game, film and hardware sites and add what they show here. HUDS+GUIS (hudsandguis.com, studied in `sci-fi-clean.md`) archives real film interfaces to translate from. Film and game sources named by the original: Blade Runner 2049, Cyberpunk 2077, Alien, Ghost in the Shell, Tron, Watch Dogs.

## Fits and fails

Fits: games and studios, esports, film and series launches, music and club nights, a hardware or security product with a fiction behind it, a hackathon, a developer-event microsite, a portfolio that sells world-building. Fails: health, kids, food, public services, anything whose promise is calm or warmth, and long-reading products (docs, articles, checkout), where the HUD stays in the chrome.

## Slop traps

- Glow on everything, cyan and magenta on navy, a purple-pink gradient blob.
- A glitch loop on the headline; permanent high-amplitude glitching.
- Orbitron as body face, hyper-stretched italics, five accents, a `#000` ground.
- `SYSTEM ONLINE`, `ACCESS GRANTED`, scrolling random hex, brackets on every box, tracked mono tags above titles.
- Fake 99.99% uptime on a real product; numbers regenerated each render.
- Animated paragraphs, autoplay audio, a custom cursor with no keyboard fallback.
- Rounded cards, soft shadows, wide whitespace: the wrong genre.

## Starter tokens

```css
:root {
    color-scheme: dark;
    --void: oklch(12.7% 0.009 254);
    --bg: oklch(16.2% 0.014 258);
    --panel: oklch(19.4% 0.018 260);
    --raised: oklch(22.9% 0.022 257);
    --line: oklch(32.8% 0.030 253);
    --grid: oklch(80% 0.08 235 / 0.06);
    --text: oklch(91.8% 0.022 244);
    --dim: oklch(70.7% 0.038 250);
    --faint: oklch(61.4% 0.040 248);
    --signal: oklch(87.0% 0.148 203);
    --alert: oklch(65.3% 0.242 10);
    --warn: oklch(93.1% 0.197 105);
    --ok: oklch(88.1% 0.206 158);

    --glow-sm: 0 0 4px color-mix(in oklch, var(--signal) 60%, transparent);
    --glow-md: 0 0 8px color-mix(in oklch, var(--signal) 50%, transparent), 0 0 24px color-mix(in oklch, var(--signal) 20%, transparent);

    --font-display: "Chakra Petch", "Barlow Condensed", system-ui, sans-serif;
    --font-data: "JetBrains Mono", ui-monospace, monospace;
    --radius: 0px;
    --hair: 1px;
    --t-fast: 100ms;
    --t-base: 280ms;
    --ease-settle: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-snap: cubic-bezier(0.6, 0, 0.05, 1);
    --z-chrome: 20;
    --z-overlay: 90;
}
```
