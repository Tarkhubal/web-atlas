# Color systems: OKLCH ramps, palettes from a world, semantic tokens, dark mode, contrast

This is the system layer: how to build and name colors so a whole site stays coherent in light and dark. For critiquing a finished palette use `color-critique.md`; for starting neutrals, accent rules and the 60/30/10-style budget use `craft/unslop-tokens.md`. Every hex below was computed from the OKLCH value (sRGB gamut, checked in-gamut) and every contrast was computed, not guessed.

## 1. OKLCH in five facts

Source: Evil Martians, "OKLCH in CSS" (evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl), plus the CSS Color 4 spec and a conversion script run for this file.

1. `oklch(L C H / alpha)`: L 0-1 (use decimals, `%` breaks inside `calc()` and relative colors), C 0 to about 0.37 (0 = grey; the real maximum depends on hue and lightness), H 0-360.
2. L is perceptual: two colors with the same L look equally light whatever the hue. HSL's L does not (yellow at 50% is far lighter than blue at 50%). This is why one lightness ladder can serve every hue, and why contrast is predictable.
3. Hue stays blue when you change L or C (unlike CIE LCH, which drifts toward purple in blues).
4. It addresses P3 and wider; sRGB-only formats cannot. Write an sRGB-safe value first and bump chroma inside `@media (color-gamut: p3)`. Out-of-gamut values get clipped by the browser, sometimes shifting hue; keep chroma below the sRGB ceiling when you need an exact brand match.
5. Hue anchors for sRGB primaries (computed): red 29, orange 71, yellow 110, green 142, cyan 195, blue 264, magenta 328. Evil Martians' rough guide: red 20, yellow 90, green 140, blue 220-260, purple 320.

Maximum in-sRGB chroma (computed), by hue and lightness. It explains why "same chroma everywhere" fails:

| Hue | L 0.4 | L 0.6 | L 0.8 | L 0.9 |
| --- | --- | --- | --- | --- |
| 30 red | 0.160 | 0.240 | 0.114 | 0.052 |
| 90 yellow | 0.080 | 0.122 | 0.162 | 0.128 |
| 130 green | 0.106 | 0.160 | 0.214 | 0.242 |
| 200 teal | 0.068 | 0.102 | 0.136 | 0.126 |
| 250 blue | 0.112 | 0.168 | 0.104 | 0.050 |
| 290 violet | 0.226 | 0.234 | 0.108 | 0.052 |

Blues and violets collapse at light tints, yellows and greens collapse at dark shades. A ramp therefore needs a chroma curve (a hump), not a constant.

## 2. Building a ramp (12 steps)

Use the Radix 12-step role map (radix-ui.com/colors/docs/palette-composition/understanding-the-scale): 1-2 app and subtle backgrounds, 3 component background, 4 hover, 5 pressed or selected, 6 subtle border (non-interactive), 7 subtle border (interactive), 8 strong border and focus ring, 9 solid fill (most saturated), 10 solid hover, 11 low-contrast text, 12 high-contrast text. Radix guarantees steps 11 and 12 reach APCA Lc 60 and Lc 90 on step 2; step 9 takes white text except for sky, mint, lime, yellow and amber, which take dark text.

A blue ramp built with that method, hue 255, chroma capped at 95% of the gamut ceiling (computed; checks below hold):

```css
:root {
    --blue-1: oklch(0.985 0.006 255);  /* #f8fafe */
    --blue-2: oklch(0.965 0.015 255);  /* #edf4fe */
    --blue-3: oklch(0.935 0.028 255);
    --blue-4: oklch(0.905 0.044 255);
    --blue-5: oklch(0.870 0.061 255);
    --blue-6: oklch(0.830 0.082 255);
    --blue-7: oklch(0.780 0.106 255);
    --blue-8: oklch(0.710 0.140 255);
    --blue-9: oklch(0.560 0.175 255);  /* #1473d7  solid, white text 4.71:1 */
    --blue-10: oklch(0.510 0.160 255);
    --blue-11: oklch(0.460 0.142 255); /* text on blue-2: 6.49:1, Lc 77 */
    --blue-12: oklch(0.280 0.070 255); /* text on blue-2: 13.2:1, Lc 94 */
}
```

Method for any hue: keep the lightness column, set chroma to `min(target, 0.95 * ceiling(L, H))`. For yellow, lime and amber, move step 9 to L 0.80-0.88 and pair it with dark text. Rules:
- Same hue across the ramp, or one directional drift as it darkens while chroma rises: warm hues turn toward red, cool hues toward violet, at most 8 degrees and +0.02 C per step. Darkening by lightness alone gives muddy shades; a navy that leans a little more violet than its sky gives rich darks. Never zigzag (one step greener, the next more purple: typical of HSL ramps). Comment any drift in the tokens.
- Define the shades up front; do not generate hover colors with arbitrary "darken 10%" (Refactoring UI: avoid lighten/darken functions, they create nearly identical shades). Use steps, or a documented `color-mix` rule (section 7).
- Neutrals are ramps too: chroma 0.004-0.014 at the brand hue (or its complement), same 12 roles. Computed example, hue 255: step 1 `oklch(0.99 0.004 255)`, 2 `0.975`, 3 `0.955`, 4 `0.93 0.008`, 5 `0.905`, 6 `0.88`, 7 `0.84`, 8 `0.75`, 9 `0.60`, 10 `0.55`, 11 `0.45 0.014`, 12 `0.24 0.014`. Never ship chroma 0 greys next to a colored brand.
- Count (Refactoring UI, refactoringui.com/previews/building-your-color-palette): greys 8-10 shades, one or two primaries of 5-10 shades, accents only as needed (danger, warning, success, categories). Trust the eyes over the numbers when a step looks wrong, and then fix the table, not the one use.

Slop trap: the Tailwind-default indigo-500 (about `oklch(0.585 0.204 277)`) plus a gradient to violet. It is the median color of generated UI. Derive the hue from the subject (section 3).

## 3. Deriving a palette from a world

Procedure (feeds the "world" step of `craft/unslop.md`):
1. Name the world in one concrete place, not a mood. "A salt marsh at low tide in Brittany", not "calm and natural".
2. List five material things in it and give each a color you can picture: wet mud, samphire green, pale overcast sky, rusted oyster-rack iron, bleached driftwood.
3. Assign roles: the **neutral** is the commonest surface (mud and driftwood, warm grey-green, chroma 0.004-0.014); the **accent** is the rarest saturated thing (samphire green or rust); the **signal colors** come from the world too, not from a library.
4. Convert to OKLCH, then fix L per role from the ladder (backgrounds above 0.95 or below 0.25; text 0.20-0.30 in light, 0.90-0.95 in dark; solids 0.45-0.60 so white or near-black text reaches 4.5:1).
5. Test the pair of extremes: darkest text on lightest surface, accent on surface, accent with its `on-` color, every state.

Worked example, salt marsh (all computed):

| Token | Light | Dark |
| --- | --- | --- |
| bg | `oklch(0.975 0.008 100)` #f8f7f1 | `oklch(0.19 0.012 150)` #101511 |
| surface | `oklch(0.995 0.004 100)` #fefdfa | `oklch(0.23 0.014 150)` #181f19 |
| sunken / raised | `oklch(0.945 0.01 100)` #eeede6 | `oklch(0.27 0.016 150)` #212922 |
| line | `oklch(0.88 0.012 110)` #d8d8cf | `oklch(0.34 0.02 150)` #313b33 |
| text | `oklch(0.24 0.025 140)` #192217, 15.3:1 | `oklch(0.93 0.012 110)` #e8e9e0, 13.7:1 |
| text-2 | `oklch(0.42 0.025 140)` #465144, 7.8:1 | `oklch(0.85 0.014 120)` #cccfc5, 10.7:1 |
| text-3 (meta) | `oklch(0.52 0.02 140)` #636c61, 5.1:1 | `oklch(0.77 0.015 130)` #b1b6ac, 8.1:1 |
| accent (samphire) | `oklch(0.48 0.105 150)` #286e3c, white text 6.2:1 | `oklch(0.78 0.085 150)` #90c79b, 9.5:1 on bg |
| on-accent | `oklch(1 0 0)` | `oklch(0.20 0.03 150)` #0c1a0f, 9.4:1 |
| accent-soft | `oklch(0.93 0.04 150)` #d6f0da | `oklch(0.30 0.045 150)` |
| signal (rust) | `oklch(0.52 0.14 40)` #a94620, 5.5:1 | `oklch(0.74 0.11 45)` #e5946f, 7.7:1 |
| danger | `oklch(0.52 0.19 28)` #be241f, 5.7:1 | `oklch(0.74 0.13 25)` #f28881, 6.9:1 |
| focus ring | `oklch(0.55 0.15 250)` #0f74c5, 4.5:1 | `oklch(0.78 0.12 250)` #7abdff, 9.3:1 |

Notice: no pure grey, no pure black or white text, the accent's chroma goes down in dark (0.105 to 0.085, about 20%), and the neutral hue (100-150) is shared with the accent so the surface feels like the same place.

## 4. Semantic tokens

Two tiers (primitives like `--blue-9`; semantic roles like `--accent`) and, only where needed, a third for component tweaks. Components read semantic tokens only, so a theme is a re-map. Copy Material's pairing rule: every fill token has its own `on-` token, so contrast is a property of the pair.

Minimum set: `--bg`, `--surface`, `--surface-raised`, `--sunken`, `--line`, `--line-strong`, `--text`, `--text-2`, `--text-3`, `--accent`, `--accent-hover`, `--accent-soft`, `--on-accent`, `--signal`, `--danger`, `--success`, `--warning`, `--focus`, `--scrim`, `--shadow-color`. Full implementation with `@layer`, `data-theme` and no flash is in tokens-in-nextjs.md.

```css
:root {
    color-scheme: light dark;
    --bg: light-dark(oklch(0.975 0.008 100), oklch(0.19 0.012 150));
    --surface: light-dark(oklch(0.995 0.004 100), oklch(0.23 0.014 150));
    --text: light-dark(oklch(0.24 0.025 140), oklch(0.93 0.012 110));
    --accent: light-dark(oklch(0.48 0.105 150), oklch(0.78 0.085 150));
    --on-accent: light-dark(oklch(1 0 0), oklch(0.2 0.03 150));
}
```

`light-dark()` is Baseline widely available since May 2024 (MDN), needs `color-scheme` to include both, and works for colors (and images in newer engines). Use it for color tokens; shadows, blur and radii still need a normal override.

## 5. Dark mode the right way

Apple's dark-mode page and Refactoring UI agree: dark mode is its own design, not an inversion.
- **Elevation by lightness**: base surface darkest, raised surfaces lighter (0.19, 0.23, 0.27 above). Apple calls these base vs elevated backgrounds. Shadows hardly show on dark; replace them with a surface step plus a 1px line at about 8% white, and keep a faint shadow for separation over images.
- **Not pure black, not pure white**: bg L 0.16-0.22, text L 0.90-0.95. OLED-black is a deliberate special case (immersive media), not the default. Soften white content images slightly so they do not glow (Apple).
- **Chroma down 20-30%, hue the same**, and raise L of accents so they stay readable.
- **Text needs more lightness than the ratio suggests.** APCA shows light-on-dark body at Lc 60 needs L about 0.77 on a 0.23 surface, even though a lower L already passes WCAG 4.5:1 (section 6).
- **Borders and dividers get weaker, not stronger**, but still 3:1 for form controls (WCAG 1.4.11).
- **Images and logos**: provide a dark variant or put on a surface; `filter: brightness(0.9)` on photos at most. Apple: darker details in illustrations vanish, adjust them.
- **Switching**: respect `prefers-color-scheme`, offer a toggle with three states (system, light, dark) and store the choice; Apple warns against an app-specific appearance that fights the system. Animate theme changes briefly (150-200ms background and color only) and not at all on first paint.
- **Related media queries**: `prefers-contrast: more` (near-solid backgrounds, stronger borders), `prefers-reduced-transparency: reduce` (drop `backdrop-filter`, use opaque surface), `forced-colors: active` (keep borders and focus visible, use system colors), `color-gamut: p3`.
- Slop trap: automatic `filter: invert(1) hue-rotate(180deg)`, or dark mode that is the light palette with `#000` and `#fff` swapped.

## 6. Contrast: WCAG 2 and APCA

- **WCAG 2.x is the legal and testable gate**: text 4.5:1 (3:1 at 24px or 18.66px bold), UI components and meaningful graphics 3:1 (1.4.11), focus indicator at least 3:1 (1.4.11; 2.4.13 at AAA also asks 2 CSS px thickness, 3:1 against the unfocused state [Handbook 106]) and never obscured by sticky bars (2.4.11).
- **WCAG 3 has no contrast algorithm yet.** Adrian Roselli (April 2026, adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html): the draft says the algorithm is "yet to be determined", APCA was removed from the July 2023 draft, and WCAG 3 is years away. Ship against WCAG 2; do not claim "WCAG 3 compliance".
- **Use APCA as a second opinion**, because the WCAG ratio overstates contrast for dark colors (4.5:1 near black can be hard to read). APCA lightness contrast Lc (git.apcacontrast.com, "APCA in a nutshell"): Lc 90 preferred body text; 75 minimum for body text (18px/400 or 16px/500); 60 minimum for content text that is not body (24px/400, 16px/700); 45 headlines and large text (36px/400); 30 placeholders, disabled; 15 the floor for any discernible element. The Lc table is a draft, polarity (dark text on light vs the reverse) matters, and it is not an accessibility standard.
- **Example where they disagree (computed)**: dark theme meta text `oklch(0.66 0.015 130)` on `oklch(0.23 0.014 150)` passes WCAG at 5.4:1 but is only Lc 42, too weak for 14px captions; raising L to 0.77 gives 8.1:1 and Lc 60. In light mode the same job is done at L 0.52 (5.1:1, Lc 72).
- A pragmatic gate: WCAG 4.5:1 on all text, APCA at least Lc 60 for any text under 24px, Lc 75 for paragraphs, Lc 45 for headlines at 36px or more, 3:1 for control boundaries and focus.
- **Where text can live under APCA, on neutral surfaces** (computed by the 0.98G-4g formula; `scripts/color-check.mjs` prints Lc for any pair):

    | Text | Reaches Lc 75 | Reaches Lc 60 | Reaches Lc 45 |
    | --- | --- | --- | --- |
    | white | surface L <= 0.58 | <= 0.68 | <= 0.77 |
    | near-black | surface L >= 0.84 | >= 0.75 | >= 0.66 |

    Between surface L 0.68 and 0.75 no text reaches Lc 60: move the surface, not the text. These cut-offs sit higher than the old WCAG habit ("dark text above L 0.6") because APCA credits white text more. Text under 12 px: make it bigger, or add 15 to its floor (APCA climbs steeply below 14 px). The boundary of a control that only its shape identifies (switch track, checkbox, field edge, icon-only button) needs Lc 30; a button with a text label is identified by its label.
- **Contrast lives in the lightness gap.** Chroma and hue barely move it, so raising chroma to "make it pop" fixes nothing. Moving L alone keeps the hue but changes loudness: darkening raises vividness (the gamut ceiling shrinks toward black), a full-chroma color lifted toward white reads as neon. When vividness rises by 0.1 or more, lower C with L.
- **Black on white**: dark text on a plain light ground read up to 32% faster than light on dark in an old low-resolution study, and a textured ground read slower [HHS 11:1]. A tinted near-black at 12:1 or more satisfies both this and "no pure #000". Never lay noise, grain or photo texture under running text.
- **Dark styles stay allowed**; for long reading blocks on public-service and plain-language pages prefer dark text on a plain light ground (low-literacy readers [HLO 45]). A long reading page in a dark style offers a light theme and keeps body weight and contrast up. Contrast decides.
- **Screens used in sun** (field apps, a timetable on a bus stop): check on a phone in bright light and aim at 7:1 on body and meta text; decoration may stay lower, since AAA everywhere can hurt the design. [ustwo 79, 80]
- Text on a colored fill: use the fill's own `on-` token or step 12 of that ramp, never grey on color. On a field of another hue, text is that hue at L 0.30 or less and C 0.03-0.06, not a stray black. CSS `contrast-color()` returns black or white using WCAG 2 math; Baseline newly available in 2026 (Chrome 147, Firefox 146, Safari 26 per web.dev/caniuse), so guard it with `@supports` and keep an `--on-accent` fallback.
- Color is never the only signal (HIG, WCAG 1.4.1): errors get an icon and text; red/green and blue/orange pairs are the hard cases. About 8% of men and 0.5% of women have a colour-vision deficiency, mostly in the green range [HHS 3:4; ustwo 77]. Add a second encoding to every series, state and legend (icon, label, pattern, position); widen lightness gaps and avoid pairing a light spectrum-end color with a dark mid-spectrum one. Test in Chrome DevTools, Rendering, "Emulate vision deficiencies" (protanopia, deuteranopia, tritanopia, achromatopsia, blurred vision): everything must still read in the achromatopsia view.
- Status marks keep the pairing users read: warning amber with a triangle, info blue with a circle, success green with a tick, error red with a cross. Recolour inside the family, never swap the shape. [ustwo 13]

## 7. color-mix() and relative colors

`color-mix(in <space>, A p%, B)` (MDN: default space oklab, baseline since May 2023). Choose the space on purpose: `oklab` for gradients that stay perceptually even, `oklch` when you want the midpoint to keep chroma instead of going grey, `srgb` only to match an old tool (it produces "overly dark or grayish mixes").

```css
.button {
    background: var(--accent);
    color: var(--on-accent);
}
.button:hover { background: color-mix(in oklch, var(--accent), var(--text) 12%); }
.button:active { background: color-mix(in oklch, var(--accent), var(--text) 20%); }
.chip { background: color-mix(in oklch, var(--accent) 10%, var(--surface)); }
.scrim { background: color-mix(in oklch, var(--bg) 72%, transparent); }   /* alpha via transparent */
.line-soft { border-color: color-mix(in oklch, var(--text) 12%, transparent); }
```

Relative color syntax derives a variant from one source token (all current browsers; no `%` inside `calc()`, use decimals):

```css
.link:hover { color: oklch(from var(--accent) calc(l - 0.06) c h); }
.tinted { background: oklch(from var(--accent) 0.95 calc(c * 0.3) h); }
.dark-accent { --accent: oklch(from var(--accent-base) 0.78 calc(c * 0.8) h); }   /* fixed L, 20% less chroma */
```

Use this for states and tints. Do not use it to invent a ramp from one color at runtime without checking contrast: a computed step can leave the gamut or miss 4.5:1; define the 12 steps and test them.

P3 bump with an sRGB fallback:
```css
:root { --brand: oklch(0.62 0.19 145); }
@media (color-gamut: p3) { :root { --brand: oklch(0.62 0.24 145); } }
```

## 8. Checklist

- Every color token is `oklch()`; no hex outside `tokens.css` (enforce with stylelint `color-no-hex`).
- Neutrals tinted toward the brand hue; chroma under 0.015, three neutral families at most, all leaning one way (warm or cool, never both). Muted brand colors above C 0.025 (sage, oat) are hues, not neutrals.
- Fills on tinted or colored surfaces (segmented control, hover, tag background): the main ink at 10% opacity, not a new grey; it takes the tint of what sits behind. Secondary text and borders can be the ink at reduced opacity for the same reason.
- Shadows: black at low opacity, leaning to the ink hue, never colored, in dark mode too. Colored icons and emoji bring hue families of their own and change by platform: monochrome icons in the label color on controls, emoji only inside content.
- Peers (tags, categories, series, equal-rank titles) share one L and one C; near-duplicate tokens (dE under 0.035, under 0.02 in an app) merge into one.
- Hue relations: do not read the wheel as the art-class RYB one. OKLCH puts blue (about 265) opposite yellow-amber (85-100) and red (about 30) opposite teal-cyan (about 195); judge a pairing by its hue gap in degrees plus the L and C gaps (`color-critique.md`).
- One accent used on a small share of the screen; second hue only for signal colors.
- Light and dark each tested for text, meta text, controls, focus, selection, disabled.
- `color-scheme` set; `<meta name="theme-color">` per scheme (tokens-in-nextjs.md).
- Gradients: same hue family, `in oklch` interpolation, never purple-to-blue by default.
- Charts: at most 5 category hues (ten can be told apart, five is the safe maximum [HHS 16:9]) at equal L and C so no series shouts. Direct labels at line ends or SVG `<pattern>` hatching for areas, not a legend of close hues; values on bars when exact reading matters, and a table beats a graph for precise lookup [HHS 14:10, 16:8].
- Quick review count: 3 to 4 hues on the page, neutrals, signal colors and chart series aside [Mumbai 1.2.5]. Institutional or premium brands take a muted accent and one saturated spot; saturated primaries read childish or like a campaign [Jackson 34].

Related files: `color-critique.md` (judging a palette, measuring a page), `craft/unslop-tokens.md` (accent and neutral starting values), `craft/polish.md` (scrims, blends), `scripts/color-check.mjs` and `scripts/dom-colors.js` (OKLCH, APCA and page color facts).

Ramp drift, text-on-color, the APCA surface table, fill and shadow rules and the wheel caveat adapted from charles-color-analysis by Charles Liu (MIT).
