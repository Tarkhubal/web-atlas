# Style: playful toy

## The world it borrows from

Objects you press: handheld consoles, toy buttons, cartridges, sticker sheets, board-game boxes, kids' audio boxes, arcade cabinets. The page behaves like a thing with a mechanism: buttons have depth and travel, toggles click, items sit on shelves. Playdate (a yellow handheld with a crank) is the clean example: the device photo is the hero, a tilted sticker says what is new, the nav items carry small pixel icons.

This is not "friendly SaaS with rounded corners". It needs a physical idea and a limited palette.

## Character words

Chunky, tactile, springy, loud-but-ordered, sticker-flat, a bit cheeky, generous hit areas. Outlines are drawn, shadows are hard, colours are few.

## Type

Heavy, round-shouldered, wide-open letterforms; big sizes; short lines.

- Display and UI (Google Fonts, OFL): Fredoka (wght 300-700, wdth 75-125), DynaPuff (wdth/wght 400-700, puffy), Gabarito (400-900), Grandstander (100-900, picture-book feel), Baloo 2, Nunito (to 1000), Rubik (soft corners), Bricolage Grotesque (opsz 12-96, wdth 75-100, quirky), Onest, Lexend (reading-friendly for children). Bagel Fat One, Lilita One, Chango, Titan One: display-only, one headline, never UI.
- Variable playfulness: Shantell Sans has `BNCE` (bounce, -100 to 100), `INFM` (informality 0-100) and `SPAC` axes: set `font-variation-settings: "BNCE" 40, "INFM" 60` on a hero line to get hand-set irregularity without a script font.
- Fontshare options: Satoshi, General Sans, Switzer (clean bodies to pair with a chunky display).
- Real sites: Playdate sets Roobert at weight 800, h2 68px/1.0, hero line 57px/62.7px weight 700. Gumroad uses ABC Favorit at 96px/96px -0.4px. Tonies uses Wonder at 700 for 32px titles. PostHog uses a custom RoundHog at 800 for 36px/40px with -0.025em.
- Scale: body 18px/1.5 (never below 16px), UI labels 16-18px at 600-700, h1 `clamp(2.75rem, 7vw, 6rem)` at 0.95-1.0, h2 36-48px. Tracking -0.02em on display, 0 elsewhere. Sentence case; never all-caps body.
- Word length wins: 3-7 words per heading. Numbers in `tabular-nums` for scores and prices.

## Colour

3 colours plus ink on any screen, each with a fixed job (yellow = go, red = stop or danger, blue = info). Computed and checked:

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| cream | oklch(0.96 0.025 95) | #f7f2df | base |
| ink | oklch(0.20 0.01 90) | #181611 | 16.1 on cream |
| yellow | oklch(0.85 0.164 85) | #ffc42d | ink on yellow 11.4 |
| red | oklch(0.62 0.21 33) | #e9411f | 3.6 on cream: fills only; ink on red 4.5 |
| red-ink | oklch(0.50 0.19 30) | #b71c0e | 5.9 on cream, text OK |
| blue | oklch(0.50 0.14 255) | #2063b0 | 5.4, cream on blue 5.4 |
| green | oklch(0.62 0.15 150) | #2e9e52 | ink on green 5.3 |
| purple | oklch(0.45 0.248 295) | #6700cc | cream on purple 7.7 |
| pink | oklch(0.82 0.136 340) | #fea0e0 | ink on pink 9.7 |

Playdate's own tokens, read from its CSS: `--brand-yellow #ffc833`, `--device-yellow #fbc651`, `--screen-black #312f28`, `--screen-white #b1afa8`, `--red #ef5023`, `--purple #6c00ff` (white on it 6.8), `--blue #306fb6`, `--green #2c7d46`, `--aqua #00a88a`, stage grey `#7a8085`. Gumroad: ground `#f4f4f0`, black outlines, hot pink coins. Tonies: ground `#f4f1ed`, red `rgb(210 0 15)`, deep blue `rgb(35 45 123)`.

Never put text on yellow in white. Backgrounds are flat or a single soft radial for the stage (Playdate grey with a light centre); no multi-stop gradients.

## Layout and grid

- Stage layout: one big object in the middle of a flat colour field, a headline under or over it, stickers rotated 4-8 degrees over its corners. Not a centred stack of equal cards.
- Collage rhythm: panels with different widths, overlaps of 16-32px over section edges, one rotated element per screen section.
- Shelf: products or levels on a single horizontal line with `scroll-snap-type: x mandatory`, a 6px "shelf" bar under them. Level-select: nodes on a path, big touch targets.
- Cards replaced by panels, cartridges or tickets: 2px ink outline, 20-28px radius, hard shadow `4px 4px 0 var(--ink)`, a notched corner with `clip-path`.
- Grid: 8px base, gutters 16-24px, container 1600-1760px (16:9 first), large radius math (inner radius = outer radius minus padding).
- Hit areas: 48px minimum, 56-64px for children's products. Spacing between targets 12px or more.

## Components

- Button: 56px tall, radius 16px or pill, 2px ink border, a thick bottom edge: `box-shadow: 0 4px 0 var(--ink)`. Hover: translateY(-2px), shadow 6px. Active: translateY(4px), shadow 0, 80ms. Release uses the spring. Label 700.
- Link: ink with a 3px underline in yellow (`text-decoration-color`), offset 0.15em.
- Field: 3px ink border, radius 14px, 56px height, label above in 600. Focus: `outline: 3px solid var(--ink); outline-offset: 3px;` plus a 6px yellow `box-shadow` ring.
- Toggle and checkbox: 32px knob that lands with the spring; checked state also changes shape or icon, not only colour.
- Nav: a pill bar, 5 items max, each icon plus label (Playdate: Games, Dev, Education, Help, Sign In, a purple Shop pill). Mobile: a bottom dock of chunky icons with labels.
- Footer: a big wordmark and one character or object peeking up; three plain columns.
- Sticker: a rotated panel with a thick white edge (`outline: 6px solid #fff`), one per section.

## Motion

Springs on small objects, nothing on structure.
- Spring, 600ms, 12.6% overshoot (damped, zeta 0.55, computed):

```css
:root {
    --spring: linear(0, 0.2 6%, 0.572 11%, 0.889 17%, 1.07 22%, 1.126 28%, 1.106 33%, 1.06 39%, 1.018 44%, 0.993 50%, 0.984 56%, 0.986 61%, 0.992 67%, 0.997 72%, 1.001 78%, 1.002 83%, 1.002 89%, 1.001 94%, 1);
    --dur-spring: 600ms;
}
.pop { animation: pop var(--dur-spring) var(--spring) both; }
@keyframes pop {
    from { scale: 0.6; opacity: 0; }
    to { scale: 1; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
    .pop { animation: fade 120ms ease-out both; }
}
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
```

- Press 80ms linear to the pressed depth; release spring 350-500ms. Toggle 200ms spring. Stagger 40ms across at most 8 items. Squash and stretch (`scale: 1.06 0.94` for 90ms) on landing only.
- Sticker hover: rotate between -2 and 2 degrees, 300ms, once.
- Never: idle bouncing, looping wiggle, spring on layout properties (height, width, top), confetti on routine actions, spring on a block of text.
- Reduced motion: fade 120ms, no rotation, no scale.

## Imagery

- The real product photographed on a flat colour field (Playdate device, Tonies figurines), or flat illustration drawn with a 2px ink outline and flat fills in the palette (Gumroad's coins and characters). One outline weight, one palette, consistent character construction.
- Pixel art or 1-bit screenshots for game products; keep `image-rendering: pixelated` and integer scaling.
- Licensed sources: your own photography; Kenney (kenney.nl, CC0) game art; Unsplash/Pexels photos of real toys with credits.
- No clay-3D blobs, no inflated glossy icons, no AI-generated characters.

## References (looked at, with live computed styles)

- https://play.date : yellow device on stage grey, rotated "Season 3 / GET IT NOW" sticker, Roobert 800, purple pill Shop button, tokens listed above.
- https://gumroad.com : `#f4f4f0` ground, 1px-black-outlined flat illustration, tilted pink coins breaking the page edge, 96px headline, square black button and a bordered search field.
- https://tonies.com : toy figurines as the catalogue, Wonder font, `#f4f1ed` ground, 12px radius controls, red `#d2000f`.
- https://posthog.com : a desktop of icons around the window, RoundHog, warm `#eef0e9`, buttons with a darker bottom edge, a hedgehog mascot. The toy cousin of the retro-OS idea.
- https://www.duolingo.com : feather display font, green `#58cc02`; the reference for a game-like product that stays readable.

## Fits and fails

Fits: games and game studios, kids' products and toys, learning apps for children, hobby hardware, community and creator tools with a friendly tone, event and festival pages for families. Fails: finance, legal, healthcare, security, enterprise B2B, anything where a spring reads as unseriousness. For children, add: no timers or streak pressure as dark patterns, no autoplay audio, a parental area behind a real adult task, check local child-privacy rules.

## Slop traps

- Pastel gradient background with floating 3D clay blobs and a rounded-3xl card: a SaaS page wearing a smile.
- Memphis squiggles, confetti, sparkles and emoji everywhere.
- Bounce on every element, looping wiggles, parallax characters.
- Soft blurred drop shadows with chunky corners; border-radius 24px on everything without an object behind it.
- Comic Sans-like fonts for body text; all-caps buttons; rainbow gradient headings.
- A cute AI mascot with no role in the product.

## Starter tokens

```css
:root {
    --cream: oklch(0.96 0.025 95);
    --ink: oklch(0.2 0.01 90);
    --yellow: oklch(0.85 0.164 85);
    --red: oklch(0.62 0.21 33);
    --red-ink: oklch(0.5 0.19 30);
    --blue: oklch(0.5 0.14 255);
    --green: oklch(0.62 0.15 150);
    --pink: oklch(0.82 0.136 340);

    --font-display: "Fredoka", "DynaPuff", system-ui, sans-serif;
    --font-body: "Nunito", "Lexend", system-ui, sans-serif;
    --fs-body: 1.125rem;
    --fs-h1: clamp(2.75rem, 7vw, 6rem);
    --stroke: 2px solid var(--ink);
    --radius: 20px;
    --radius-pill: 999px;
    --depth: 4px;
    --shadow-hard: 4px 4px 0 var(--ink);
    --target: 56px;
    --dur-press: 80ms;
    --dur-spring: 600ms;
}
