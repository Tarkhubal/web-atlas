# Style: terminal mono

## The world it borrows from

The working surface of people who live in a shell: man pages, `ls -l` listings, diffs, READMEs, commit messages, IDE chrome, spec datasheets (Berkeley Mono's "typeface for professionals" site), early UNIX documentation. The fixed-width grid is the layout engine and the voice is imperative and exact.

Not the movie hacker: no green phosphor rain, no glow. For neon, HUD and sci-fi interface systems use `styles/cyberpunk-hud.md` instead; this file is the sober, usable branch.

## Character words

Exact, dry, tabular, plainspoken, dense-but-calm, a little wry, cooperative. The text itself behaves like output: short lines, real commands, real numbers.

## Type

Monospace carries identity. Use it for headings, nav, buttons, data, code. A proportional face carries paragraphs, otherwise measure and readability collapse.

- Mono (all open, Google Fonts unless noted): Geist Mono (wght 100-900), JetBrains Mono (100-800), IBM Plex Mono, Martian Mono (variable wght + wdth 75-112.5, wide and characterful), Azeret Mono (100-900; Warp sets its h1 in Azeret SemiMono), Red Hat Mono, Spline Sans Mono, Fragment Mono, DM Mono, Space Mono, Kode Mono, Reddit Mono, Chivo Mono, Victor Mono (cursive italics). Commit Mono (OFL, commitmono.com, self-host): author recommends weight 400 on dark and 450 on light. Berkeley Mono is paid; do not ship it unlicensed.
- Body (proportional): Inter Tight, Hanken Grotesk, Instrument Sans, Public Sans, or a serif for editorial warmth: IBM Plex Serif or Newsreader italic (Zed's hero is a light serif italic, 44.8px, wght 340, -0.02em).
- Scale (mono): body 15-16px/1.6, code 13-14px/1.55, h3 20px/1.3, h2 28-34px/1.2 (Warp h2 34px/40), h1 48-64px/1.1 (Warp h1 54px/63.7; Oxide h1 65px/65px with -0.025em).
- Tracking: mono headings -0.01em to -0.03em at 40px+; body 0. Oxide runs body 16px/22px with +0.02em, small 12px/16px with +0.04em: open tracking helps dark-on-dark small text.
- Case: sentence case or lowercase for headings and buttons (Warp buttons read "request early access", "download warp terminal"). Avoid uppercase tracked mono as tags above titles.
- Features: `font-variant-ligatures: none` in prose, `font-feature-settings: "zero" 1, "ss01" 1` only where the face has a slashed zero, `font-variant-numeric: tabular-nums`.
- Measure: `max-width: 68ch` for prose. Use `ch` and `lh` units so the grid follows the font.

## Colour

Beyond green-on-black: choose a tinted graphite or a warm paper, one accent, and use semantic colours only for status. Values computed and checked.

Dark (graphite, Oxide-like neutral with a blue cast):

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| bg | oklch(0.19 0.012 255) | #101419 | base |
| surface | oklch(0.23 0.014 255) | #191d24 | text on it 12.6 |
| line | oklch(0.36 0.016 255) | #383e46 | 1.7 vs bg, hairlines only |
| text | oklch(0.90 0.01 90) | #e0ded7 | 13.7 on bg |
| muted | oklch(0.70 0.015 255) | #989fa8 | 6.9 on bg |
| accent (amber) | oklch(0.80 0.15 75) | #f5ae39 | 9.7 on bg |
| ok | oklch(0.78 0.14 150) | #6fd087 | 9.7 |
| err | oklch(0.72 0.16 25) | #f97770 | 6.9 |

Light (paper, Zed and Warp route): paper oklch(0.97 0.008 95) `#f7f5ef`, ink oklch(0.22 0.02 260) `#151b24` (15.9), muted oklch(0.45 0.02 260) `#4f5661` (6.8), accent oklch(0.48 0.16 255) `#005bb5` (6.1). Zed adds motif colours (orange `#ff5500a6`, yellow `#ffd50059`, blue `#1e69f6`) as dithered accents only.

One accent per screen. Syntax-highlight colours live inside code blocks only and are re-checked at 4.5:1 on `surface`.

## Layout and grid

- Character grid: sizes in `ch` and `lh`. Page = 12 columns (Oxide: `--container-gap: 1rem`, header `3.75rem`), content aligned to column starts, never floated.
- Left-aligned everything. Hero is text plus an artefact: a real command in a panel (Oxide hero: a tabbed `CLI | API | CONSOLE` panel with typed `oxide auth login`, a leader line to the hardware photo). Ghostty hero: one framed window with ASCII art and two buttons.
- Sections separated by hairlines (`1px solid var(--line)`) and spacing in multiples of 1lh, not by background bands.
- Tables are first-class: `ls -l` style rows replace cards (name, kind, size, date, one action). Sticky header, tabular numbers, row hover as background step.
- US Graphics (usgraphics.com) lays Berkeley Mono out as a Swiss datasheet: Univers 14px/21px body, black 1px outlines, `2px 2px 0 #bbb` hard shadows on buttons, colour chips in the header, a dotted rule. Dots there are a deliberate typewriter reference; elsewhere avoid dotted dividers.

## Components

- Button: mono, 1px border, radius 0-4px (Oxide 2px, Ghostty 6px with `#3551f3` 1px border on dark), padding 0.5rem 1rem, lowercase label. Primary = filled `accent` with `bg` text; secondary = outline. No gradients, no glow.
- Link: underline with `text-underline-offset: 0.2em; text-decoration-thickness: 1px`; hover thickens to 2px.
- Field: 1px border, radius 1-2px (Oxide 1px), mono 14px. A `$` or `>` prompt glyph may sit inside the field as a prefix; the caret blinks only in a real focused input.
- Card replacement: a bordered panel with a title row (name left, status right) and a definition list. Window chrome (three dots) only when it frames real output.
- Nav: lowercase text list; search as a command palette opened with `/` or Ctrl+K; copy buttons on every command block.
- Footer: columns of plain links under real headings, version and commit hash, status link. terminal.shop's entire nav is four words: cron, api, readme, faq.
- Code block: `surface` bg, 1px line, radius 4px, copy button, horizontal scroll with visible focus, never wraps mid-token.

## Motion

Terminal motion is discrete.
- Typed or revealed text: `steps(n, end)` at 30-50 chars/s, once, only for a real command demo; the final state must be present without JS and under `prefers-reduced-motion`.
- UI transitions 100-160ms ease-out on colour, border and background only. Panels expand with `grid-template-rows` 0fr to 1fr in 180ms.
- Caret: a solid block, blinks at 1.06s only inside a focused input; no blinking status lines or decorative caret under titles.
- Never move: type size, layout, the grid. No scanline flicker, no CRT curvature, no glow pulse.

## Imagery

- Product screenshots at 2x in a real window frame, dark and light variants matched to the theme.
- Diagrams drawn in SVG with 1px strokes and mono labels; ASCII diagrams only as `aria-hidden` decoration with a text alternative (Ghostty's ASCII ghost, satnaing's ASCII portrait).
- Dither or halftone for photos (Zed uses a dithered blue motif). Photo of hardware lit from one side (Oxide rack on a graphite wash).
- No stock "hacker in hoodie", no code-rain wallpapers, no generated imagery.

## References (looked at, with live computed styles)

- https://oxide.computer : graphite `oklch(0.162 0.01 260)` ground, text `oklch(0.79 0.0011 260)`, Suisse + GT America Mono, 2px-radius buttons, tabbed CLI panel with leader line, hardware photo. Take the neutral ramp and the panel-plus-photo hero.
- https://ghostty.org : `#0f0f11` ground, one framed window, ASCII art, two outlined buttons. Take the restraint.
- https://www.warp.dev : light paper, Azeret SemiMono headings, lowercase mono buttons, hairline frames. Its bracketed figure captions ("[ fig. 1 ]") are a banned pattern here: skip them.
- https://www.terminal.shop : the SSH command is the call to action, comments are the copy, host-key verification is shown. Take "the medium is the product".
- https://zed.dev : warm grey paper, light serif italic headline, dithered motifs, "Est 2021" hairline captions. Take the paper route.
- https://usgraphics.com/typefaces/berkeley-mono/ : Swiss datasheet around a mono specimen. https://charm.land : the opposite pole, saturated purple `#6b50ff`, pink buttons, mascots and a `charm_` wordmark: proof the audience accepts a glamorous skin.
- https://terminal.satnaing.dev : a literal terminal as a portfolio, `help` command, IBM Plex Mono 16px on `#1d2a35`.

## Fits and fails

Fits: developer tools, CLIs, infrastructure, security, open source, docs and changelogs, status pages, technical blogs, indie products for engineers, a developer-audience shop. Fails: wellness, kids, luxury, healthcare, mainstream retail, any audience that reads a mono heading as cold or confusing. As a section skin (docs, API) it can sit inside another style.

## Slop traps

- `#00ff41` on `#000` with `text-shadow` glow, scanlines, matrix rain, "Welcome, hacker".
- A looping typewriter line in the hero, a fake boot log, `[ OK ]` rows, `> _` status lines.
- Mono for every paragraph; uppercase tracked mono labels over titles; box-drawing characters for borders (use CSS borders).
- A dark theme with five gradients and glows because "it is a dev tool".
- Fake terminal windows around a screenshot that is not a terminal.
- Copy that says `sudo` and `grep` as jokes with no product behind them.

## Starter tokens

```css
:root {
    --bg: oklch(0.19 0.012 255);
    --surface: oklch(0.23 0.014 255);
    --line: oklch(0.36 0.016 255);
    --text: oklch(0.9 0.01 90);
    --muted: oklch(0.7 0.015 255);
    --accent: oklch(0.8 0.15 75);
    --ok: oklch(0.78 0.14 150);
    --err: oklch(0.72 0.16 25);

    --font-mono: "Geist Mono", "JetBrains Mono", ui-monospace, monospace;
    --font-body: "Inter Tight", "Hanken Grotesk", system-ui, sans-serif;
    --fs-body: 1rem;
    --fs-code: 0.875rem;
    --fs-h1: clamp(2.5rem, 5vw + 1rem, 4rem);
    --lh-body: 1.6;
    --measure: 68ch;
    --radius: 2px;
    --border: 1px solid var(--line);
    --dur: 140ms;
    --ease: cubic-bezier(0.2, 0, 0, 1);
}

@media (prefers-color-scheme: light) {
    :root:not([data-theme="dark"]) {
        --bg: oklch(0.97 0.008 95);
        --surface: oklch(0.99 0.004 95);
        --line: oklch(0.85 0.01 95);
        --text: oklch(0.22 0.02 260);
        --muted: oklch(0.45 0.02 260);
        --accent: oklch(0.48 0.16 255);
    }
}

@media (prefers-reduced-motion: reduce) {
    :root { --dur: 0ms; }
}
