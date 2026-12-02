# Editorial serif

A site that reads like a printed magazine, literary journal or broadsheet: type does the work, rules and columns replace boxes, color is ink plus one correction red.

## World it borrows from

Print journalism and book publishing: masthead, standfirst (the 20-30 word deck under a title), byline, folio, caption and credit line, column rules, pull quotes, marginalia. Studied live:
- Works in Progress: Editor serif headlines at 48/62 over a GT America Mono Light chrome, paper `#fff7f4`, 1px black bars, a tinted panel (`#cee0dc`) overlapping a full-bleed photo for the title card, one color per topic.
- Stripe Press: ink `#191715` on paper `#e8e7e0`, a marquee of titles in Ivar Headline italic, a 3D book viewer inside a rounded painting.
- Aeon: serif display 72/72 at weight 600, sans 16/22.4 for UI, a color per channel (`#0c796e` philosophy, `#930b51` psychology).
- Rest of World: Moderat Bold 28/30.8 headlines, GT Sectra body, Input Mono 12px for metadata.

## Character

Patient, inked, accountable, bookish, argued. Not: warm, cozy, tasteful (the cream-and-terracotta default).

## Type (all free, self-host with `next/font`)

| Role | Face | Setting |
| --- | --- | --- |
| Display | Fraunces (Google, OFL; axes opsz 9-144, SOFT, WONK) | 600, opsz auto, SOFT 0, WONK 0; `clamp(2.5rem, 1.2rem + 5vw, 5.5rem)`; line-height 1.0; tracking -0.02em |
| Display, alt | Gloock (Google, one weight, high contrast); Gambetta, Sentient, Erode (Fontshare) | 400; same sizes, tracking -0.01em |
| Text | Newsreader (Google, opsz 6-72) or Source Serif 4 or Literata | 400, 20px/1.55, measure 62-66ch, oldstyle nums |
| UI, bylines | Instrument Sans or Hanken Grotesk | 500, 14px/1.4, tracking 0.01em |
| Metadata | DM Mono or Geist Mono | 400, 13px/1.4, sentence case, `tabular-nums` |

- Scale: text 14 / 17 / 20 / 25, then jump 2x or more for headlines (36 / 56 / 88). Contrast of size is what makes it read as editorial; a 1.2 ratio for everything reads as a blog template.
- Body: `hyphens: auto; hyphenate-limit-chars: 6 3 2; text-wrap: pretty`. Headlines and decks: `text-wrap: balance`. Quotes: `hanging-punctuation: first` (Safari) with a negative `text-indent` fallback.
- Numbers: `font-variant-numeric: oldstyle-nums` in prose, `lining-nums tabular-nums` in tables.
- Drop cap once per article, never per section: `@supports (initial-letter: 3) { p.lede::first-letter { initial-letter: 3; font-family: var(--font-display); } }` and a float fallback.
- Italic is real here (Fraunces/Newsreader italics are drawn, not slanted): use for titles of works and for one display accent word per page at most.
- Mono is for dates, read time and datelines placed after the title or beside the byline. Do not copy Stripe Press's bracketed mono captions above titles; that is the kicker trope.

## Color

Neutral paper with a faint warm cast, ink, one correction red, plus optional topic panels. Checked contrast:

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| paper | oklch(96.5% 0.004 95) | #f4f3f0 | base |
| paper-2 (panels) | oklch(92.5% 0.006 95) | #e7e6e2 | base |
| ink | oklch(21% 0.008 80) | #1a1814 | 15.97 on paper |
| ink-2 (decks, captions) | oklch(42% 0.01 80) | #504d47 | 7.59 on paper, 6.74 on paper-2 |
| correction red (links hover, one highlight) | oklch(50% 0.19 27) | #b7191c | 5.97 on paper, 5.31 on paper-2 |
| rule soft | oklch(82% 0.008 90) | #c6c4be | 1.57: decoration only, never the sole separator of text |
| topic lilac panel / ink | oklch(90% 0.04 285) / oklch(32% 0.12 275) | #dbdbf8 / #24286e | 9.67 |
| topic mint panel / ink | oklch(90% 0.04 175) / oklch(28% 0.045 170) | #c4e7dc / #0d3025 | 10.78 |
| night paper / ink / red | oklch(17% 0.006 80) / oklch(92% 0.006 90) / oklch(70% 0.17 27) | #110f0d / #e6e4e0 / #f66d62 | 15.06 / 6.63 |

Topic colors: one panel tint plus one dark ink per section (Works in Progress and Aeon both do it); at most 4, never gradients. Cool or white paper is equally valid; choose cream only when the photography is warm.

## Layout and grid

- 12 columns, 24px gutters, 40px margins desktop, 16px phone. Article: text in cols 3-8 (62-66ch), sidenotes and figures in cols 9-12 via `grid-column`; below 900px sidenotes become inline blocks under their paragraph.
- Masthead: wordmark left or centered, a 1px-ruled bar below with topics left and Newsletter / Subscribe right (the Works in Progress pattern). A 3px rule above the masthead, 1px rules between sections.
- Front page: lead story across 8 cols with a large image, 4 cols of ranked headlines with vertical 1px rules; below, a 3-up row only when stories are genuinely equal, otherwise a list with varied weights.
- Pull quote breaks the column: display italic at 2x body, spanning cols 2-9, with a 3px ink rule above.
- Vertical rhythm on a 4px base; paragraph spacing 1em, no first-line indent when spacing is used (pick one).

## Components

- Links in prose: ink, `text-decoration: underline; text-underline-offset: 0.18em; text-decoration-thickness: 0.06em`; hover turns the underline red.
- Buttons: a solid ink rectangle, radius 0, 14px sans 500, for Subscribe only; secondary is a text link with an arrow glyph. Focus: `outline: 2px solid var(--red); outline-offset: 3px`.
- Fields: underline-only, 1px ink, label above in sans 14px; inline newsletter row where the button sits inside the field's right edge.
- Cards become story rows: optional 4:3 image, title (display), standfirst (ink-2), byline row, separated by a 1px rule and 24px of space. No shadow, no radius.
- Footer: a colophon with real content (typefaces, editors, ISSN or address), 14px, 3 columns on the grid.

## Motion

Almost still. Links and underlines 160ms `ease-out`; reading progress as a 2px bar via `animation-timeline: scroll(root)` inside `@supports`; page changes by a 200ms cross-fade (View Transitions). One slow exception is allowed, a title marquee at 60s linear, paused on hover, focus and `prefers-reduced-motion: reduce`. Never move body text, never parallax, never fade each section in.

## Imagery

Documentary photographs with caption and credit line (13px mono or sans); public-domain archives (Library of Congress, Rijksmuseum CC0, Wikimedia Commons PD) for history; engravings and halftone for essays; one-ink line portraits like Works in Progress's masthead. Tint photos to the paper with `mix-blend-mode: multiply` over a `--paper-2` block when sources are mixed. No stock people, no AI images. Credit every image in the caption and in a credits file.

## References

- https://worksinprogress.co : title card overlapping a photo, topic colors, mono chrome with serif content.
- https://press.stripe.com : ink-and-paper tokens, the italic title marquee, a product viewer that never hides the catalog.
- https://aeon.co : display serif at 72px with a quiet three-column story row and a color per channel.
- https://restofworld.org : sans headlines over serif body; metadata in mono; pastel panel per section.

## Fits and fails

Fits: magazines, essays, newsletters, long reports, publishers, museum journals, a writer's portfolio, a research lab's output. Fails: dashboards, filter-heavy shops, kids, games, anything whose first job is a transaction.

## Slop traps

- Playfair Display italic plus terracotta plus a cream background plus a centered hero is the generated "editorial" look. Use a headline that is a sentence with a verb, left-aligned, in ink.
- Mono uppercase tags above every title, numbered sections, "Issue 04" decoration.
- Three equal cards under a centered title instead of a ranked story list.
- Drop caps and pull quotes on every page; hairlines on everything; giant margins with a 40ch column that wastes the screen.

## Starter tokens

```css
:root {
    --paper: oklch(96.5% 0.004 95);
    --paper-2: oklch(92.5% 0.006 95);
    --ink: oklch(21% 0.008 80);
    --ink-2: oklch(42% 0.01 80);
    --rule: oklch(82% 0.008 90);
    --red: oklch(50% 0.19 27);
    --font-display: "Fraunces", "Iowan Old Style", Georgia, serif;
    --font-text: "Newsreader", Georgia, serif;
    --font-ui: "Instrument Sans", system-ui, sans-serif;
    --font-meta: "DM Mono", ui-monospace, monospace;
    --measure: 64ch;
    --gutter: 24px;
    --margin: clamp(16px, 4vw, 40px);
    --t-quick: 160ms;
    --ease: cubic-bezier(0.2, 0, 0, 1);
}

@media (prefers-color-scheme: dark) {
    :root {
        --paper: oklch(17% 0.006 80);
        --paper-2: oklch(22% 0.006 80);
        --ink: oklch(92% 0.006 90);
        --ink-2: oklch(72% 0.008 90);
        --rule: oklch(34% 0.006 80);
        --red: oklch(70% 0.17 27);
    }
}

body {
    background: var(--paper);
    color: var(--ink);
    font: 400 1.25rem/1.55 var(--font-text);
    font-optical-sizing: auto;
}

h1 {
    font: 600 clamp(2.5rem, 1.2rem + 5vw, 5.5rem) / 1 var(--font-display);
    letter-spacing: -0.02em;
    text-wrap: balance;
}
```

Pair with: `craft/unslop.md` (audit), `craft/polish.md` (details).
