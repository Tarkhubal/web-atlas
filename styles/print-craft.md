# Style: print craft

## The world it borrows from

Physical print, one process at a time:
- Risograph: two or three soy-ink drums on paper, translucent inks that overprint, halftone dots, 1-2px misregistration, visible grain. Inks (MICA riso list): Fluorescent Pink `#FF48B0`, Blue `#0078BF`, Teal `#00838A`, Yellow `#FFE800`.
- Letterpress: one or two inks, deboss into cotton paper, ink squash at the edges, a slight shadow inside the letter.
- Packaging labels: tins, bottles, jars. A framed rectangle, a name, a weight, lot and date, an ingredients panel, a small seal.
- Apothecary: Santa Maria Novella's page opens "Welcome to the Officina", "Florence, since 1221", wide-set caps, a blackletter logo, a speckled paper ground, ledger rows with hairlines.
- Herbarium sheet: a specimen on paper, a typed label in a corner (binomial in italic, collector, date, locality, accession number), a stamp.
- Stamps and seals: round or rectangular, one colour, rotated, ink uneven.

Rule: choose one process and its ink limit before touching colour.

## Character words

Inked, hand-fed, pressed, ledgered, labelled, slightly off, warm, tactile. Imperfection is specific (misregistration, ink squash), never random distress.

## Type

Typefaces that survive the printing process: a soft old-style, a condensed poster face, a typewriter label face.

- Soft and old-style (Google Fonts, OFL): Fraunces (variable, wght 100-900, opsz 9-144, SOFT 0-100, WONK 0-1; the closest free relative of Recoleta), Young Serif, Gloock, DM Serif Display, Caprasimo (Cooper-like), EB Garamond, Cormorant Garamond and Cormorant SC (apothecary caps), Libre Caslon Text, Sorts Mill Goudy, IM Fell English and IM Fell DW Pica (period letterpress), Old Standard TT. Fontshare (free commercial, check its licence page): Gambetta, Zodiak, Sentient, Erode, Boska.
- Condensed poster: Sofia Sans Extra Condensed (variable), Big Shoulders, Antonio, Oswald, Bebas Neue. Fly By Jing sets its h1 in a condensed uppercase face at 68px/0.95.
- Typewriter label: Courier Prime, Special Elite. Graza uses GT Alpina Typewriter (paid) at 16px for body, Garamond Condensed at 72px/72px with -0.03em for the headline: Courier Prime plus EB Garamond approximates it.
- Blackletter: UnifrakturCook or Pirata One, one word, the logo, never a paragraph.
- Scale: body 17-18px/1.55; display 56-120px, line-height 0.9-1.0, tracking -0.02 to -0.03em; label caps 12-13px, +0.1em (Santa Maria Novella: 48px caps at +0.1em, 28px at +0.08em). Uppercase is legitimate here because stamped labels are uppercase, but not as a tag above a title.
- `font-variant-caps: all-small-caps` with `font-variant-numeric: oldstyle-nums` for ledger and label rows.

## Colour

Commit to the ink set. Avoid the default of beige paper plus sage and terracotta; the inks must come from the process.

| Role | OKLCH | Hex | Contrast on paper |
| --- | --- | --- | --- |
| paper | oklch(0.95 0.025 90) | #f5eedc | base |
| ink | oklch(0.25 0.04 265) | #182135 | 13.9 (blue-black, never #000) |
| ink-soft | oklch(0.42 0.04 265) | #424d63 | 7.3 |
| blue | oklch(0.48 0.17 260) | #1957bb | 5.8, text OK |
| pink | oklch(0.68 0.22 5) | #fe4986 | 2.8: fills and overprint only |
| pink-deep | oklch(0.52 0.20 5) | #bd1359 | 5.3, text OK |
| yellow | oklch(0.88 0.17 95) | #fbd530 | ink on yellow 11.2 |
| teal | oklch(0.55 0.094 190) | #05837e | 4.0, large text only |
| kraft | oklch(0.78 0.07 70) | #d5b087 | ink on kraft 7.9 |

Real brand sets, read from live CSS: Graza ground `#f6e6d9`, text `#3c422e` (8.6:1). Fly By Jing deep green `#046135` with cream `#ffe6a8` (6.2:1), yellow `#fac724`, orange-red `#eb6c44`. Fishwife cream `#fffcf3`.

Rules: paper + ink + at most 2 spot inks per page; tints by halftone, never by opacity ladders; overprint with `mix-blend-mode: multiply` (pink over yellow gives red-orange, blue over pink gives violet); no gradients.

## Layout and grid

- Off-axis on purpose: 12 columns, content anchored left, labels and stamps off the grid by a rotation of 2-4 degrees (max 4 rotated items per screen).
- Colour blocks: full-bleed sections in one spot ink with a paper-coloured band between, like separate print runs.
- Ledger rows (Santa Maria Novella): full-width rows, 1px hairline, caps in a serif, chevron at the right, 56px tall. Use for navigation, stockists, ingredient lists, FAQ.
- Label frame: a panel with `border: 1px solid ink` and an inner `outline: 1px solid ink; outline-offset: -6px` (double rule), corner ornaments optional.
- Product page as a specimen sheet: the photo plate left (60%), a typed label card right (name, species or variety, origin, lot, date, price as accession data).
- Editorial grid (Kinfolk: 8 columns, 16px margin, 10px gutter, serif deck headings at 50px/52px uppercase -0.5px).
- Mobile: single column; rotations drop to 1 degree; the specimen label goes under the photo.

## Components

- Button: 44px, ink border 2px, radius 2px, paper fill, label in the label face. Hard offset shadow `3px 3px 0 var(--pink-deep)` (a second ink, not a blur). Press: translate(2px, 2px) and shadow 1px. Primary: ink fill, paper text.
- Link: ink text, underline 2px, `text-underline-offset: 0.18em`; hover paints a highlighter band `linear-gradient(transparent 55%, var(--yellow) 55%)` with multiply.
- Field: a form blank, label left, a 1.5px ink underline, value in the serif; focus: underline becomes 3px pink-deep.
- Card replacement: a tin or bottle label (framed panel, name, weight, lot, tiny seal), or a stamped ticket.
- Nav: text row in label caps or small caps, centred wordmark acceptable (labels are centred objects), a stamp-style cart count.
- Footer: a colophon: typefaces used, inks printed, paper stock, stockists as a ledger, address as a label.
- Stamp and ink roughness (one per page):

```css
.stamp {
    color: var(--pink-deep);
    border: 2px solid currentColor;
    padding: 0.4em 0.9em;
    rotate: -6deg;
    mix-blend-mode: multiply;
    filter: url(#rough);
}
```

```html
<svg width="0" height="0" aria-hidden="true">
    <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
    </filter>
</svg>
```

## Motion

Physical, short, once.
- Stamp: opacity 0 to 1 and scale 1.12 to 1 in 140ms `cubic-bezier(0.3, 0, 0, 1)` when first seen, rotation held.
- Ink wipe for a headline: `clip-path: inset(0 100% 0 0)` to `inset(0)` over 420ms ease-out, once.
- Hover lift on labels: translateY(-2px), shadow offset +1px, 120ms.
- Never: looping float, parallax, sparkle, wobble, grain animation, bounce.
- `prefers-reduced-motion`: elements appear at their final state; keep the static rotation.

## Imagery

- Product photography on a flat spot-colour ground, hand-held shots, cannery or maker documentation. Graza's hero is a hand holding the bottle; keep real hands.
- Duotone via CSS: grayscale image, `mix-blend-mode: multiply` over a spot-ink block, optional halftone dot mask (`radial-gradient` 6px).
- Illustration: botanical plates and engravings from public domain (Biodiversity Heritage Library, Wikimedia Commons plates such as Flora Danica; verify each file, credit author, licence, URL), or commissioned linework in the page's two inks.
- Paper grain: an SVG `feTurbulence` noise tile at 6-10% under multiply, once on the sheet. It lies over the pictures and display type so they print as one sheet; over body text it stays at the low end and contrast is measured through it (see "Print techniques on screen", grain).
- No AI illustration, no glossy 3D, no photo of a stock "rustic table".

## Print techniques on screen

A page reads as printed through four mechanisms, each tied to a real process: the plate, the ink, the grain, the registration. Type stays live HTML throughout; the look sits in the layer, never baked into an image of text.

### Plate: a scan sunk into the paper
- What: an engraving, plate or line drawing with its own paper lifted to pure white, multiplied into the page paper, so nothing on the sheet is whiter than the paper. When: botanical plates, engravings, duotone line art. Slop trap: a white box behind the art, a drop shadow under it, a cut-out floated on a flat colour.
- Prepare the file: crop inside the plate mark (no border line, no caption); levels so the paper is `#fff` edge to edge (a grey strip along one side means the crop caught the plate mark); old colour has faded, so raise density 1.1-1.3 and chroma 1.08-1.16 and stop before reds clip; paint out signatures, plate numbers, fold lines and a scrap of the next figure, since on screen they survive as ghosts and read as carelessness. No colour enters the page that is not in the plate.
- The image is at least 2x its displayed width. Crop into it (`object-fit: cover` plus `object-position` on the focal point) so the subject fills the frame; at its natural size inside the frame a plate reads as clip art. A pale plate on much paper never holds a sheet: pick one with near-black darks.

```css
.sheet {
    position: relative;
    isolation: isolate;
    background: var(--paper);
}

.plate {
    mix-blend-mode: multiply;
}
```

`isolation: isolate` keeps the blend inside the sheet. Multiply over a dark ground gives black: on a dark sheet print light ink with the normal blend and keep it solid.

Blacks of a photograph never reach `#000` in print. Lift them with a blend layer, no filter:

```css
.picture { position: relative; }

.picture::after {
    content: "";
    position: absolute;
    inset: 0;
    background: #111;
    mix-blend-mode: lighten;
    pointer-events: none;
}
```

### Ink: type that sits on paper
- What: printed black is a warm near-black, a little uneven, its edge slightly spread. Flat `#000` type reads as a screen. When: display type and stamps, 3 elements at most. When not: body copy (readability and the cost of re-rasterising a filter on every resize). Slop trap: one heavy filter on everything, or on small type.
- Match the filter to the size: display type takes a rough edge plus 6-10% uneven density and rare pinholes; a mottle strong enough for a stamp turns a 200px letter to cloud and lets a colour field show through. Light ink on a dark sheet takes the normal blend with a solid at 82-100%; a multiply filter that starves the solid turns it grey on black.

```html
<svg width="0" height="0" aria-hidden="true" focusable="false">
    <filter id="ink" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="0.55" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feGaussianBlur in="d" stdDeviation="0.22" result="b" />
        <feComponentTransfer in="b" result="s"><feFuncA type="linear" slope="1.5" intercept="-0.2" /></feComponentTransfer>
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="10" result="m" />
        <feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.30 0 0 0 0.80" result="ma" />
        <feComposite in="s" in2="ma" operator="in" />
    </filter>
</svg>
```

```css
.ink {
    color: var(--ink);
    mix-blend-mode: multiply;
    filter: url(#ink);
}
```

The first half wobbles and rounds the edge by 0.55px; the second multiplies the alpha by a cloud of 80% density plus or minus 30% at about 20px.

### Grain: one texture that ties the sheet together
- What: one fine grain over picture, display type and paper, so they print as one sheet. Numbers measured on printed posters: film grain on photos and dark grounds has a deviation of about 4/255 in clumps of 2-3px; paper tooth about 3/255. Eased on bright saturated colour (full strength on near-black and grey, about 0.66 on a dusk navy, about 0.55 on a red), because the same specks read as salt and pepper on a bright field. When: a page with a print process behind it (riso, letterpress, scanned plate). Slop trap: grain on flat colour with no process, a moving grain, speckle PNG distress.
- Static, always: moving grain shimmers and reads as noise. The paper itself is never one flat colour: a cloud at about 240px, mottle at 30px and fine tooth at 1.5px, all within 1-2% lightness. The CSS version (data-URI `feTurbulence` tile) is in `motion/hero-effects.md` section 1; lay it once over the sheet at 6-10%, `mix-blend-mode: multiply` on paper and `soft-light` on a dark sheet, and keep the low end over body text.
- Measure text contrast through the grain (`scripts/contrast.mjs`), and mask the grain off the reading column if body text drops under 4.5:1.

### Registration: ink layers a hair off
- What: each ink is its own pass, so a flat colour sits 1-2px off the black key line, and overlaps mix (pink over yellow gives red-orange, blue over pink violet). When: a flat colour shape or a word in the second ink. When not: small type (it blurs), more than one offset direction. Slop trap: random jitter per element, a different offset on each shape: a press has one drift.

```css
.ink-a { color: var(--pink); mix-blend-mode: multiply; }

.ink-b {
    color: var(--blue);
    mix-blend-mode: multiply;
    translate: 1.6px -1.1px;
}

@media (max-width: 40rem) {
    .ink-b { translate: 1px -0.7px; }
}
```

### Live type on the sheet
- Type hangs from a corner of bare paper (`tl`, `tr`, `bl`, `br`) and grows away from it, so moving a block is one class. Never over the plate itself.

```css
.hang {
    position: absolute;
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-width: 64%;
}

.hang.tl { inset: var(--inset) auto auto var(--inset); align-items: flex-start; text-align: left; }
.hang.br { inset: auto var(--inset) var(--inset) auto; align-items: flex-end; text-align: right; }
.hang.br .caps { margin-right: -0.26em; } /* tracked caps keep a trailing space: cancel it so the edge is true */
```

- The plate's date and process pick the face (see Type), one family per piece. Poster scale from the sheet: title capitals 5-7% of the sheet width, small caps 2.2% so they read on a phone, margins 5-6%.
- Every word is a checkable fact from the record (the imprint, the label, the plate number). Never the same value or the same credit on two pieces of one set: one repeated value ("73") and one repeated credit made two stamps read as templated.

### Checks before it ships
- Walk each frame edge of the picture at 2x for slivers and scan residue (a neighbour's petal, a grey strip).
- At 330px wide, name the one peak in a glance; the lead subject must read as itself.
- A set of pieces differs in structure, not only in colour: two cards on one skeleton read as one template.
- Read every printed fact against its source.

Adapted from charles-create-graphics by Charles Liu (MIT).

## References (looked at)

- https://www.graza.co : peach ground `#f6e6d9`, olive text, typewriter body, condensed Garamond display, lime pill button, hand-held product video.
- https://www.smnovella.com : Garamond Premier caps at +0.1em, paper with speckle texture, ledger-row navigation, blackletter logo, "Florence, since 1221".
- https://eatfishwife.com : Recoleta plus Albert Sans on cream `#fffcf3`, a full-screen saturated blue promo layer with a cluster of flat, outlined illustrated stickers (lemon, flower, tin, cherry) sitting at its bottom edge. Take the single-ink ground plus sticker cluster.
- https://flybyjing.com : deep green with cream and chili-red, condensed uppercase display, pack photography on terracotta plinths. Take colour and type; ignore its sale banner stack.
- https://kinfolk.com : editorial serif deck at 50px with an 8-column grid; the print-magazine route.
- https://www.creativeboom.com/work/charming-risograph-prints-of-food-and-drink-packaging-from-around-the-world/ : riso food and drink packaging, saturated pink on yellow, type as image. Under Consideration FPO has a risograph archive: https://underconsideration.com/fpo/archives/print-method/risograph

## Fits and fails

Fits: food, drink, tinned goods, bakeries, apothecary, botanical and herbal brands, skincare with a heritage story, craft makers, small presses and bookshops, zines, record labels, festivals, a museum shop. Fails: fintech, SaaS dashboards, B2B infrastructure, anything needing dense data tables or precise tools. Stays workable on e-commerce if the product grid stays calm.

## Slop traps

- Cream background, sage green, terracotta and a serif: the post-AI "artisan" default. Name the ink set instead.
- Fake distress: random speckle PNG over everything, coffee stains, torn edges, "vintage" filters on photos.
- A stamp on every section, five rotated stickers, handwritten script font as a body accent.
- Grain as a trend layer on a flat colour with no print process behind it.
- Centred serif hero over a stock bakery photo; "Handcrafted with love" copy.
- Uppercase tracked labels above every heading (banned); botanical emoji; gradient washes.

## Starter tokens

```css
:root {
    --paper: oklch(0.95 0.025 90);
    --ink: oklch(0.25 0.04 265);
    --ink-soft: oklch(0.42 0.04 265);
    --blue: oklch(0.48 0.17 260);
    --pink: oklch(0.68 0.2 5);
    --pink-deep: oklch(0.52 0.2 5);
    --yellow: oklch(0.88 0.164 95);
    --kraft: oklch(0.78 0.07 70);

    --font-display: "Fraunces", "Young Serif", Georgia, serif;
    --font-label: "Courier Prime", "Special Elite", ui-monospace, monospace;
    --font-body: "EB Garamond", "Libre Caslon Text", Georgia, serif;
    --fs-body: 1.0625rem;
    --lh-body: 1.55;
    --rule: 1px solid var(--ink);
    --radius: 2px;
    --offset: 3px;
    --tilt: -3deg;
    --dur-stamp: 140ms;
    --dur-wipe: 420ms;
    --ease: cubic-bezier(0.3, 0, 0, 1);
}

@media (prefers-reduced-motion: reduce) {
    :root { --dur-stamp: 0ms; --dur-wipe: 0ms; }
}
