# Pastel, soft and friendly

Pale color-blocked surfaces, large radii, chunky friendly type, real faces, and a deep tinted ink so the pastels never carry the text. For kids, wellness, food and drink, pets, community and learning products.

## World it borrows from

Toy packaging, ice-cream shops, picture books, children's audio and learning apps, DTC drinks and snacks, wellness apps. Studied live:
- Vibe (vibebevvy.com): canvas `#fff1e7`, ink `#1f0229` (plum, not black), a 177px heavy soft serif (VC Henrietta) over a photo, a lilac marquee band, a yellow pill CTA.
- Wispr Flow: bg `#fffeeb`, EB Garamond 96/91 at -0.03em, Figtree UI, a lilac `#f0d7ff` button with a 2px `#1a1a1a` border and 12px radius. Useful for the lilac plus dark outline; it is also exactly the cream-serif default to avoid copying whole.
- House of Honey: a peach field with ink `#331917`, extended heavy caps against an italic script "of".
- Tonies: warm greys `#f0ebe6` and `#e2dbd2`, sky `#78acc8`, a red `#d2000f`, product on a soft ground, rounded Wonder face.
- Sago Mini: SagoMiniRounded, saturated orange `#fb7938`, pink `#f669bd`, teal `#51bdb5`, ink `#55504f`, a photo of two children laughing: kids' brands run saturated, the pastel is the surface.
- Headspace: Apercu with `#0040ea` blue, `#ffce00` yellow and `#f9f4f2` ground: calm through large radii and illustration, not through washed color.

## Character

Rounded, gentle, playful, snackable, trustworthy. Not: dreamy, glossy, cutesy by default.

## Avoiding the AI default

The generated "soft" look is cream paper, sage, terracotta and mustard, an italic serif and a pill button. Instead:
1. Base is not cream: use a cool or tinted canvas (ice, lilac-white) or pure white.
2. Pastels are spread around the hue wheel at the same lightness and chroma (L 91-95%, C 0.05-0.09); that sameness is what makes them a family. Do not mix earth tones.
3. The ink is a deep tint (aubergine, plum, ink-navy), never brown or pure black.
4. One saturated accent for the single action.
5. A defined world: a snack, a bedtime, a breathing exercise. Name it before choosing colors.

## Type

| Role | Face (free) | Setting |
| --- | --- | --- |
| Display (wellness, family) | Fraunces with SOFT 100, WONK 1 (Google, OFL), weight 650-700, opsz 72-144 | `clamp(2.75rem, 1.5rem + 6vw, 6.5rem)`, line-height 0.95-1.0, tracking -0.02em |
| Display (food, snacks) | Caprasimo, Bagel Fat One, Young Serif; Chillax, Melodrama (Fontshare) | one weight, tracking 0 to -0.01em, one line per phrase |
| Display (kids, learning) | Gabarito 700-800, Baloo 2, Shantell Sans (axes BNCE, INFM, SPAC), Bricolage Grotesque (opsz, wdth) | wdth 90-100, tracking -0.01em |
| Body, UI | Figtree, Nunito Sans, Rethink Sans or Onest | 400, 17-18px/1.6; buttons 600 17px |

Fredoka for everything is the kids-site slop; use one rounded face for one job. Sentence case throughout; no uppercase tags above titles.

## Color

Checked on the ice canvas. All pastels are surfaces; text on them is ink.

| Role | OKLCH | Hex | Contrast with ink |
| --- | --- | --- | --- |
| canvas | oklch(97.5% 0.012 250) | #f1f8ff | ink 15.24 |
| ink (aubergine) | oklch(25% 0.07 300) | #27183e | base |
| ink-2 | oklch(42% 0.05 300) | #514765 | 8.04 on canvas |
| lilac | oklch(91% 0.05 300) | #e6dafe | 12.30 |
| peach | oklch(91% 0.05 55) | #fdd9c2 | 12.34 |
| mint | oklch(92% 0.07 165) | #b9f4d9 | 13.22 |
| butter | oklch(95% 0.09 100) | #fcf1aa | 14.23 |
| sky | oklch(91% 0.05 235) | #c2e7fe | 12.56 |
| pink | oklch(91% 0.05 355) | #fed4e3 | 12.24 |
| jam (single accent) | oklch(50% 0.19 10) | #b4144a | 6.25 on canvas; white on jam 6.69 |

Use 3 pastels per site (plus canvas), not 6: pick two neighbors and one opposite. A pastel against the canvas is about 1.2:1, so any control that needs identifying (inputs, secondary buttons) gets a 1.5px ink border (3:1 or more per WCAG non-text contrast). Never text in a pastel color, never pastel on pastel. Dark mode: ink as canvas `oklch(20% 0.05 300)`, pastels at L 70-78% as accents, text `oklch(95% 0.01 300)`.

## Layout and grid

- Tile mosaic on a 12-col grid with 12px gaps: tiles of unequal spans (7/5, 4/4/4 only when the content is truly equal), each a pastel fill with `border-radius: 28px` and 24-32px padding; images inside tiles use inner radius = outer - padding (28 - 12 = 16px) so curves nest.
- Hero: headline left (cols 1-7), one photo tile right with a big radius, one primary button. Not a centered stack, not a blob behind.
- Sections as stacked sheets: a full-width fill with 40px top corners over the previous one; straight dividers, no waves.
- Reading blocks 60ch; plenty of padding (96-120px between sections desktop, 64px phone).
- Sticky bottom bar on phone for the main action if the product has one (start, buy, play).

## Components

- Button primary: ink fill, canvas text, 52px high, `border-radius: 999px` (soft and human: full pill is justified here, say so in the code comment), padding 0 28px; hover mixes 12% lilac in; press `scale(0.98)` 120ms. Secondary: transparent, 1.5px ink border. A jam fill is for one single conversion button.
- Link: ink, 2px underline in jam at offset 0.2em; hover thickens to 3px.
- Field: white, 56px, radius 16px, 1.5px ink border; label above 15px 600; focus `outline: 3px solid var(--jam); outline-offset: 2px`.
- Tile (card replacement): fill only, no border, no shadow; hover moves to the next-darker pastel step by `color-mix(in oklch, var(--pastel) 92%, var(--ink))`.
- Chips and tags: pastel fill, ink text, sentence case, 8px radius, 32px high; never glowing, never emoji.
- Nav: text 17px 500, current item underlined with a pastel band (`text-decoration-color`, thickness 0.5em, `text-decoration-skip-ink: none`).
- Footer: ink fill with canvas text and one pastel accent; the usual link columns.

## Motion

Soft means ease, not bounce. Defaults 200-320ms `cubic-bezier(0.22, 1, 0.36, 1)`; tiles rise 12px and fade once on entry (stagger 60ms, max 6 items); press feedback 120ms. A small overshoot (`cubic-bezier(0.34, 1.4, 0.64, 1)`) only on press-release for kids' products. Breathing or pulsing elements only when the product really is a breathing exercise (honor the object); no ambient wobble, no floating blobs, no parallax. `prefers-reduced-motion: reduce`: no rise, opacity only at 120ms.

## Imagery

Real people in daylight laughing, cooking, playing (Sago Mini's hero is the model), one consistent grade, subject large. Spot illustration in one line weight with flat pastel fills: Open Peeps and Open Doodles (Pablo Stanley, CC0), unDraw (free license). Product shots on a flat pastel. Optional 3-5% grain overlay only if a large flat fill bands on a monitor. Sources: Unsplash, Pexels (credit each). No AI images, no 3D blobs, no mesh gradients.

## References

- https://vibebevvy.com : plum ink on peach, heavy soft display type over a photo, a pastel marquee band.
- https://www.houseofhoney.com : a peach field with dark ink and a display face that does one loud thing.
- https://www.tonies.com : warm neutral tiles, product on soft ground, rounded face, restrained red.
- https://sagomini.com : a kid-world palette and rounded type; laughing-children photography.
- https://www.headspace.com : calm through radii and illustration with a defined saturated palette.
- https://wisprflow.ai : lilac button with a dark outline; read it as the template to move away from.

## Fits and fails

Fits: children and family, wellness and meditation, food and drink DTC, pets, education, community and gift apps. Fails: finance, legal, security and enterprise tools, luxury, industrial and technical documentation, anything whose message is risk.

## Slop traps

- Purple-to-pink mesh gradients, blurred blobs, glass cards, sparkle emoji, "Hey there!".
- Cream plus sage plus terracotta plus an italic serif; five unrelated pastels at different lightness.
- Every element a pill and every tile the same size; three pastel cards with emoji.
- Pastel text, low-contrast chips, uncontrasted inputs that vanish on the canvas.

## Starter tokens

```css
:root {
    --canvas: oklch(97.5% 0.012 250);
    --ink: oklch(25% 0.07 300);
    --ink-2: oklch(42% 0.05 300);
    --lilac: oklch(91% 0.05 300);
    --peach: oklch(91% 0.05 55);
    --mint: oklch(92% 0.07 165);
    --jam: oklch(50% 0.19 10);
    --r-outer: 28px;
    --pad-tile: 12px;
    --r-inner: calc(var(--r-outer) - var(--pad-tile));
    --font-display: "Fraunces", Georgia, serif;
    --font-body: "Figtree", system-ui, sans-serif;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

h1 {
    font: 700 clamp(2.75rem, 1.5rem + 6vw, 6.5rem) / 0.98 var(--font-display);
    font-variation-settings: "SOFT" 100, "WONK" 1;
    letter-spacing: -0.02em;
    text-wrap: balance;
}

.tile {
    padding: calc(var(--pad-tile) * 2);
    border-radius: var(--r-outer);
    background: var(--lilac);
    color: var(--ink);
    transition: background-color 200ms var(--ease);
}

.tile:hover {
    background: color-mix(in oklch, var(--lilac) 92%, var(--ink));
}

.tile img {
    border-radius: var(--r-inner);
}
```

Pair with `foundations/color-critique.md` for the pastel set and `craft/unslop.md` pass 2.
