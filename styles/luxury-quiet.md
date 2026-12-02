# Luxury, quiet

Fashion, hotels, watches, perfume: the page speaks softly. Small light type, huge pictures, very few words, one action per screen, slow motion. The effect comes from what is withheld.

## World it borrows from

Boutique windows, gallery walls, hotel lobbies, the printed lookbook. Checked live:
- The Row: Basic Commercial at 13px/21.45 (1.65), `#1c1b1b` on white, nav in sentence case at 13px, a widely spaced wordmark centered over a full-bleed black-and-white portrait, a plain white country dialog with 1px-bordered selects and a black rectangular button.
- Bottega Veneta: one regular face at 14px/22, a serif wordmark centered, small light nav (menu left, search and bag right), a muted full-bleed photograph, underlined text buttons.
- Aman: Lyon Display serif with Whitney and a sans, bone `#f3eee7`, ink `#313131`, hairline `#dad9d7`, spaced wordmark centered, Menu left and a black Reserve rectangle right.
- Patek Philippe: Lora body at 16/26 (`#2e2e33`), Open Sans Light 40/48 uppercase headings, a menu-wordmark-utilities header over a museum photograph.
- Rolex: Helvetica Now Text with weight 300 navigation.

## Character

Hushed, measured, unhurried, tactile, withheld. Not: gold, regal, or emptiness used as a shortcut for taste.

## Type

| Role | Face (free) | Setting |
| --- | --- | --- |
| Display, Didone temperament (fashion) | Bodoni Moda (Google; opsz 6-96) | 400, opsz 96, `clamp(2rem, 1.2rem + 3vw, 4rem)`, line-height 1.1, tracking -0.01em |
| Display, humanist (hotels, wine) | Newsreader (opsz); Sentient, Gambetta, Erode (Fontshare) | 300-400, same sizes, tracking -0.005em |
| Display, sans (The Row temperament) | Hanken Grotesk 300, Manrope 300, Jost 300 (Futura-like); Switzer Light (Fontshare) | 300, tracking 0 |
| Body, UI | Hanken Grotesk or Figtree | 400, 14-15px/1.7, measure 36-44ch |
| Wordmark | Same sans at 500 or the Didone | 18-22px, uppercase, tracking 0.28em: it is a logo, not a kicker |

- Headlines are small relative to the canvas (32-64px); the picture is the loud element.
- Nav and captions 13px at weight 400 minimum on light grounds; light weights (300) from 20px up. Never `#999` on white: 13px text must still reach 4.5:1.
- Sentence case. Uppercase tracked only for the wordmark and the nav items if the brand already does it.
- Avoid Cormorant Garamond plus Montserrat: it is the generated "luxury" pairing.

## Color

White, ink and a metal that is a line, not a gradient.

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| paper | oklch(98.6% 0.002 85) | #fbfaf9 | base |
| ink | oklch(18% 0.004 60) | #131110 | 18.06 |
| ink-2 | oklch(45% 0.006 60) | #585452 | 7.18 |
| rule | oklch(88% 0.004 80) | #d9d7d4 | 1.38: hairlines only |
| metal line | oklch(58% 0.045 70) | #8c765d | 4.14: borders, hover rules, never text |
| metal text | oklch(45% 0.05 70) | #675136 | 7.18 |
| night bg | oklch(13% 0.004 60) | #080706 | base |
| night text | oklch(90% 0.012 70) | #e3ddd6 | 14.93 |
| night dim | oklch(66% 0.01 70) | #96918c | 6.45; metal line on night 4.66 |

The photography supplies the color. Bone or cream grounds (Aman) work only when the pictures are warm; otherwise use the cool-neutral paper. No gold gradient, no foil effect, no 2-color gradient. Dark mode is a gallery at night, not a theme toggle gimmick.

## Layout and grid

- Header: three slots, menu left, wordmark center, utilities right, 72px tall, transparent over the hero, paper after 80px of scroll (300ms background fade). Text labels, not icons alone.
- First screen: one image at 100svh, nothing on it but the header and, bottom-left, one line of text and one link.
- 12 columns with 40px margins; images take 5 to 7 columns; text takes 3 to 4, offset (images cols 1-7, text cols 9-11). Vertical rhythm 160-240px between sections desktop, 96px phone.
- Product grid: 4 columns desktop, 2 phone, 16px gaps, 4:5 images; under each two 13px lines (name, price), left-aligned, no card.
- Product page: scrolling image stack in cols 1-7, sticky details in cols 9-12 (name, price, size select, one black Add to bag, shipping and returns as plain text).
- Dialogs (country, cookies) are as quiet as the page (The Row's country dialog is the model): white, 1px controls, one black button.

## Components

- Button: black rectangle, 0 radius, 52px high, 13px label (sentence case or 0.08em uppercase if the brand does it), 32px padding; hover inverts in 300ms. Text button: a 1px underline at 6px offset that thins on hover.
- Field: 1px bottom line or a 1px box, labels 12px minimum, error as a plain sentence; focus ring 2px ink with 3px offset (visible, not decorative).
- Menu: opens a full-screen overlay, items at 32px light display type, one level at a time, Escape closes, focus trapped and returned.
- Links in running text: ink with 1px underline. Footer: 13px, columns of plain links, a one-line newsletter field, country and language selects; no icons.
- Prices, sizes and stock are always visible; quiet is not hidden.

## Motion

Slow and singular. Entries 700-1000ms `cubic-bezier(0.22, 0.61, 0.36, 1)`; image reveal `clip-path: inset(0 0 100% 0)` to `inset(0)` over 900ms, once; hover image swap as a 600ms opacity cross-fade; menu overlay 400ms fade with items rising 12px and 40ms stagger; header background 300ms. No parallax, no scroll-jacking, no smooth-scroll libraries that change native scrolling, no scale hover above 1.02. `prefers-reduced-motion: reduce`: instant state changes, no reveal.

## Imagery

Editorial photography with one grade: low saturation, natural light, 4:5 portrait and 3:2 landscape, unusual calm crops, product on neutral ground. Unify mixed sources with `filter: saturate(0.85) contrast(1.02)` or full grayscale. Licensed sources: Unsplash and Pexels (credit, file in repo and credits page). No AI images, no stock smiles, no overlays of text on busy photos; place type in clear areas or below.

## References

- https://www.therow.com : 13px type, sentence-case nav, wordmark centered, black rectangular button, quiet dialogs.
- https://www.bottegaveneta.com : a single regular face, serif wordmark, muted full-bleed photograph.
- https://www.aman.com : display serif with a sans, hairline `#dad9d7`, centered wordmark with menu and one Reserve button.
- https://www.patek.com : serif body with light uppercase headlines, centered logo, museum imagery.
- https://www.rolex.com : weight-300 navigation in a Helvetica-family face.

## Fits and fails

Fits: fashion, jewelry, watches, hotels and resorts, perfume, galleries and auction houses, high-end interiors and architecture, wine and spirits, private clubs. Fails: dense catalogs, marketplaces, promo-driven retail, SaaS, kids, emergency or utility services, content where small type is a barrier.

## Slop traps

- Dark background plus gold accent plus Cormorant plus uppercase tracked kickers; "Elevate", "Timeless", "Curated for you".
- Low-contrast grey 12px text; thin type on photos; a 40ch headline column that wastes the screen.
- Parallax everywhere, scroll-jacked reveals, a loader that delays the first image.
- Fake scarcity and countdowns; chat widgets; autoplay video with sound.
- Hairlines, borders and shadows around every product.

## Starter tokens

```css
:root {
    --paper: oklch(98.6% 0.002 85);
    --ink: oklch(18% 0.004 60);
    --ink-2: oklch(45% 0.006 60);
    --rule: oklch(88% 0.004 80);
    --metal: oklch(58% 0.045 70);
    --font-display: "Newsreader", Georgia, serif;
    --font-ui: "Hanken Grotesk", system-ui, sans-serif;
    --step-display: clamp(2rem, 1.2rem + 3vw, 4rem);
    --space-section: clamp(96px, 14vw, 240px);
    --margin: clamp(16px, 3vw, 40px);
    --t-slow: 900ms;
    --ease-quiet: cubic-bezier(0.22, 0.61, 0.36, 1);
}

@media (prefers-color-scheme: dark) {
    :root {
        --paper: oklch(13% 0.004 60);
        --ink: oklch(90% 0.012 70);
        --ink-2: oklch(66% 0.01 70);
        --rule: oklch(30% 0.004 60);
    }
}

body {
    background: var(--paper);
    color: var(--ink);
    font: 400 0.9375rem / 1.7 var(--font-ui);
}

.wordmark {
    font: 500 1.25rem / 1 var(--font-ui);
    letter-spacing: 0.28em;
    text-transform: uppercase;
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .reveal {
            animation: reveal linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 60%;
        }
    }
}

@keyframes reveal {
    from {
        clip-path: inset(0 0 100% 0);
    }

    to {
        clip-path: inset(0);
    }
}
```

Pair with `motion/principles.md` (Apple part: material, restraint) and `craft/polish.md` for 900ms timing checks.
