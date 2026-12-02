# Sci-fi, calm (space agency and instrument panel)

The restrained pole of sci-fi: a real organization showing real data. Black or daylight-white fields, one grotesque, one mono for numbers, hairline frames, a single signal color used for live values. For the other pole (neon, glitch, scanlines, boot sequences, cut corners, CRT) use `styles/cyberpunk-hud.md`; nothing here repeats it.

## World it borrows from

Mission control and test-range communication: launch pages, flight telemetry, instrument manuals, the 1975 NASA Graphics Standards Manual (Richard Danne and Bruce Blackburn, reissued 2015: Helvetica, one red, rigorous grids; the reissue's product page was not fetchable here, the history comes from press coverage). Studied live:
- SpaceX: black field, text `#f0f0fa`, D-DIN headline "Go For Orbit" at 60/72 uppercase with 1.2px tracking, copy and a 1px-outline button bottom-left over a vignetted photo, Roboto Mono for data.
- Starlink: NeoDIN 700 at 84/88, body 16/24, buttons as `rgba(255,255,255,0.2)` fills with 6px radius.
- NASA Eyes: Inter and Public Sans with DM Mono, `#f7f5f4` paper, `#58585b` grey, `#f64137` red, `#1c67e3` blue.
- HUDS+GUIS (an archive of screen interfaces from film): the archive site itself is white with orange `#ff6300`, Rubik 300 and 15/25.5 body; the content shows what real FUI work looks like.
- teenage engineering: instrument-manual diagrams, off-white `#f1f2f2` and ink `#231f20`, lowercase light type.

## Character

Calibrated, deadpan, procedural, exact, dark-adapted. The interface reports; it never performs.

## Type

| Role | Face (free) | Setting |
| --- | --- | --- |
| Display | Barlow or Barlow Semi Condensed (Google, OFL; DIN-like road-sign proportions) | 500-600; `clamp(2.5rem, 1.5rem + 4vw, 4.5rem)`; line-height 1.1; tracking 0.01em; uppercase allowed at 40px and up only |
| UI and body | Public Sans (Google; NASA Eyes uses it) or IBM Plex Sans | 400, 15-16px/1.5 |
| Data | DM Mono, B612 Mono (drawn for cockpit displays), Martian Mono (wdth axis), Geist Mono | 13px/1.4, `tabular-nums`, units in the dim color and 85% size |

- Numbers always tabular and right-aligned; one decimal convention per page; units attached with a thin space (`12.4 km/s`).
- Labels live beside or inside their value, sentence case. Never place a small tracked caps label above a title; the SpaceX uppercase nav is the only uppercase, and it is navigation.
- Avoid Orbitron, Exo 2 and Oxanium as defaults: they are the costume.

## Color

Two themes from one token set. Night is the default for launch and mission pages, day for data tools.

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| night bg | oklch(13.9% 0.008 256) | #07090c | base |
| night panel | oklch(17.6% 0.014 258) | #0d1117 | base |
| night line | oklch(30% 0.012 250) | #292e34 | frames, not text |
| night text | oklch(95.8% 0.013 286) | #f0f0fa | 17.61 |
| night dim | oklch(70.8% 0.023 266) | #9aa1b0 | 7.69 on bg, 7.30 on panel |
| live signal | oklch(82.3% 0.087 215) | #7fd4e8 | 11.85 |
| caution | oklch(81.3% 0.165 75) | #ffb020 | 10.90 |
| alert | oklch(64.4% 0.219 28) | #f64137 | 5.44 on bg |
| day bg | oklch(97.1% 0.003 49) | #f7f5f4 | base |
| day text | oklch(22.2% 0 0) | #1b1b1b | 15.85 |
| day dim | oklch(46.1% 0.005 286) | #58585b | 6.52 |
| day signal | oklch(54.5% 0.202 260) | #1c67e3 | 4.71 |
| day alert | oklch(64.4% 0.219 28) | #f64137 | 3.37: icons and large text only on day |

Rules: signal color only on a live value, the active tab or the one action; status is never color alone (add a word or a glyph). Gradients only as a photo vignette. No glow, no colored shadow.

## Layout and grid

- 12 columns, 24px gutters; data modules snap to 3, 4 or 6 columns with identical heights per row; 8px base.
- Hero: a full-bleed photograph or render, vignette to the background color (`linear-gradient(to top, var(--bg) 0, transparent 55%)`), text block bottom-left on cols 1-6 (SpaceX pattern): headline, one sentence with a date, one button.
- Status strip under the header: UTC clock, mission phase, link status; it is real data or it does not exist.
- Instrument panel: label-value rows (`dl` with `display: grid; grid-template-columns: 1fr auto`), hairline row dividers, mini timeline as inline SVG with tick marks every 10 units.
- Corner registration ticks (8px L marks) on at most one hero frame; frames elsewhere are plain 1px lines at 0-2px radius.
- Tables: dense (36px rows), sticky header, numbers right-aligned.

## Components

- Button: `border: 1px solid oklch(95.8% 0.013 286 / 0.5)`, transparent, 0 radius, 14px label, 44px min height; hover fill 10% of text color (`color-mix(in oklch, var(--text) 10%, transparent)`); primary is solid text-on-bg inversion. Focus: 2px signal outline, 3px offset.
- Link: dim text that goes to full text on hover, 1px underline offset 0.2em.
- Field: mono, 1px bottom line, inline label to the left on desktop, above on phone; error as a sentence plus caution glyph.
- Panel (replaces cards): header row (name, status word with dot), body (values), footer (timestamp). No shadow, no blur.
- Nav: text row, 14px, `letter-spacing: 0.06em` allowed; current item underlined. Footer: legal, contact, one row.

## Motion

Motion shows data changing, nothing else. Counters tween once when entering view, 700ms `cubic-bezier(0.2, 0, 0, 1)`; the clock ticks each second; a value that updates flashes its background to `--signal` at 12% and fades over 400ms; a trajectory or timeline draws via `stroke-dashoffset` bound to `animation-timeline: view()` inside `@supports`, with a static full line as fallback; panels enter with 8px rise and 240ms fade, once. No loops, scanlines, glitch or parallax. `prefers-reduced-motion: reduce`: final values immediately, no flash, no draw.

## Imagery

Mission photography and engineering imagery: NASA media is generally public domain (check each item's credit), ESA offers many CC BY-SA IGO items, Wikimedia Commons PD, Unsplash and Pexels for space and terrain; credit all. Technical line drawings as 1px-stroke SVG with dimension ticks; blueprint grids only behind a real drawing. Dark photos get a gradient vignette, never a star-particle canvas. No AI images, no glowing orbs, no holograms.

## References

- https://www.spacex.com : text bottom-left over a vignetted photo, outline button, uppercase DIN headline.
- https://www.starlink.com : DIN-like display at 84px with calm paragraphs and translucent button fills.
- https://eyes.nasa.gov : day-theme instrument tokens (red `#f64137`, blue `#1c67e3`) with DM Mono.
- https://www.hudsandguis.com : archive grid of real FUI work; library of motion and layout ideas to translate, and a white site with a single orange accent.
- https://teenage.engineering : manual-style diagrams and light lowercase type on black.

## Fits and fails

Fits: aerospace, satellites, earth observation, research institutes, scientific instruments, robotics and hardware, observability and infra products, flight and logistics tracking, simulation tools. Fails: kids, food, lifestyle, fashion, luxury, editorial, anything whose promise is warmth.

## Slop traps

- Cyan on navy with a glow, Orbitron headings, "SYSTEM ONLINE" lines, blinking carets.
- Fake telemetry: 99.99% uptime, 10x faster. If a number is not real, remove it.
- A starfield canvas behind everything; glass panels; three icon cards.
- Monospace uppercase tracked everywhere: it flattens hierarchy.
- HUD brackets on every box; random scrolling hex.

## Starter tokens

```css
:root {
    color-scheme: dark light;
    --bg: oklch(13.9% 0.008 256);
    --panel: oklch(17.6% 0.014 258);
    --line: oklch(30% 0.012 250);
    --text: oklch(95.8% 0.013 286);
    --dim: oklch(70.8% 0.023 266);
    --signal: oklch(82.3% 0.087 215);
    --caution: oklch(81.3% 0.165 75);
    --alert: oklch(64.4% 0.219 28);
    --font-display: "Barlow", "Helvetica Neue", Arial, sans-serif;
    --font-ui: "Public Sans", system-ui, sans-serif;
    --font-data: "DM Mono", ui-monospace, monospace;
    --radius: 2px;
    --t-fast: 120ms;
    --t-enter: 240ms;
    --ease: cubic-bezier(0.2, 0, 0, 1);
}

@media (prefers-color-scheme: light) {
    :root {
        --bg: oklch(97.1% 0.003 49);
        --panel: oklch(100% 0 0);
        --line: oklch(86.1% 0 0);
        --text: oklch(22.2% 0 0);
        --dim: oklch(46.1% 0.005 286);
        --signal: oklch(54.5% 0.202 260);
    }
}

.readout {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px 24px;
    font: 400 0.8125rem/1.4 var(--font-data);
    font-variant-numeric: tabular-nums;
}

.readout dt {
    color: var(--dim);
}

.readout dd {
    margin: 0;
    text-align: right;
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .trajectory path {
            stroke-dasharray: 1;
            stroke-dashoffset: 1;
            animation: draw linear both;
            animation-timeline: view();
            animation-range: entry 10% cover 60%;
        }
    }
}

@keyframes draw {
    to {
        stroke-dashoffset: 0;
    }
}
```

The `path` needs `pathLength="1"`. Pair with `craft/polish.md` (tabular numbers, frame-by-frame verify) and `motion/principles.md`.
