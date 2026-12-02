# CSS craft: text, color, backgrounds, state

The small CSS decisions that decide whether type and color hold up, beyond the scales in `typography.md` and the palettes in `color-systems.md`. Motion timing is in `craft/polish.md` and `motion/`. Source: Jennifer Robbins, *Learning Web Design*, 5th edition (O'Reilly 2018), chapters 11 to 13 and 18 (printed pages in brackets), updated where the book is dated ("now").

## 1. Fonts

- **Stacks**: first choice, a close metric match, then `system-ui` (or `ui-monospace`) and the generic keyword. Now: WOFF2 only, self-hosted through `next/font`, which also sets `size-adjust` on the fallback to stop layout shift; the book's multi-format `@font-face` and hosted-font advice are obsolete. [263-267]
- **Real styles only**: load the weights you use, `font-synthesis: none` so the browser never fakes bold, italic or small caps. On a variable font `font-weight` takes any value in range and `font-stretch` a percentage; `font-variation-settings` only for custom axes. [264, 274-276]
- **`font-size-adjust`** matches the fallback's x-height to the web font, so a swap does not change apparent size (all current engines). [279]
- **The `font` shorthand resets** everything it omits, line-height and weight included, and silently overrides earlier rules: longhands in components. [276-277, 281]

## 2. OpenType and numerals

- `font-variant-numeric: tabular-nums` for prices, tables, counters and clocks (digits stop jittering); `oldstyle-nums` in running serif text; `slashed-zero` for codes; `diagonal-fractions` and `ordinal` where the font has them. [278-279]
- **Small caps for runs of three or more capitals** (acronyms, times) so they do not shout in body text: `font-variant-caps: all-small-caps`, only with a font that has real small caps. [275, 278]
- Kerning and ligatures are on by default; any non-zero `letter-spacing` drops ligatures, which is right for tracked capitals. [278-279]
- `font-feature-settings` only for stylistic sets and character variants (`"ss01"`, `"cv11"`): a second declaration replaces the whole first list, so merge them in one or compose through custom properties. [279-280]

## 3. Lines and words

- **Unitless line-height always**: `em` or `%` values inherit as a fixed length, so a large heading under `line-height: 1em` on body gets cramped lines. [287-288]
- `text-indent` or paragraph spacing, not both; a hanging indent needs matching padding. [288-289]
- `text-align: start` and `end` follow the writing direction. Left-aligned is the default for UI and narrow columns (uneven word gaps and rivers hurt readers with learning difficulties); justification is an editorial exception, only with `hyphens: auto`, a correct `lang` and a wide column, and still check the rag by eye [ustwo 71]. `text-wrap: balance` for headings, `text-wrap: pretty` for paragraphs (Chromium and Safari; harmless elsewhere). `overflow-wrap: anywhere` for long URLs and emails, plus `min-width: 0` in a flex child. [289, 294, 302]
- **`text-transform`**: `capitalize` is not title case (it raises "of" and breaks "McDonald"), and casing is locale-aware, so set `lang` (Turkish dotted i, German sharp s). Keep source text in normal case: screen readers, search and copy-paste read the source. Tracked capitals take about 0.05 to 0.12em in `em` units; letter-spacing also adds space after the last letter, so centred tracked text drifts left: pad the other side by the same amount. [291-295]
- `hanging-punctuation` is Safari only: an enhancement. [294]

## 4. Links and decoration

- Body-copy links keep an underline, or reach 3:1 against the surrounding text plus another cue (WCAG 1.4.1). Tune with `text-decoration-thickness`, `text-underline-offset`, `text-decoration-skip-ink`. Never underline what is not a link. [290-291]
- State order `:link`, `:visited`, `:focus`, `:hover`, `:active`; `:visited` accepts only color changes, for privacy, so never hang anything important on it. Give `:visited` a distinct color on long link lists (docs, archives, search results) so readers see what they opened. `:focus-visible` for keyboard rings; hover effects inside `@media (hover: hover)`; `:any-link` for both link states. [317-318]
- `text-shadow` is an enhancement with small values (about 0.05em); over a photo a gradient scrim behind the text is more reliable. [293-294]
- Lists: `::marker` now takes color, size and content, `@counter-style` builds custom counters; the book's "bullets cannot be styled" is outdated. [296-298]
- `::before` and `::after` carry decoration only; screen readers may read them, so decorative content gets an empty alternative (`content: "/" / ""`). `initial-letter` makes real drop caps (not in Firefox yet: an enhancement). [320-322]
- Attribute selectors with the `i` flag (`a[href$=".pdf" i]`) mark file types and external links without extra classes. [323-324]

## 5. Color and opacity

- Write `rgb(200 178 230 / 0.5)` or `oklch(...)`; `rgba()` and `hsla()` are legacy aliases. HSL lightness is not perceptual, so build steps in OKLCH, derive tints with `color-mix(in oklch, ...)` or relative color syntax, theme with `light-dark()` and `color-scheme`. Wide-gamut `display-p3` after an sRGB fallback. [304-311]
- **Opacity against alpha**: `opacity` fades the element and all its children and creates a stacking context, and a child cannot be more opaque than its parent. An alpha color fades one paint only. Alpha for tinted surfaces and text, opacity for fades. Measure contrast on the faded result. [315]
- `color` also colors borders that have no color of their own and SVG using `currentColor`. A background on `html` or `body` paints the whole canvas. [311-313]

## 6. Backgrounds and gradients

- **Always a background color** close to the image's average under a background image, so text stays readable while it loads or if it fails. [326-327]
- `background-origin` sets where positioning starts, `background-clip` where painting stops; the four-value position (`right 2rem bottom 2rem`) anchors to an edge. [328-333]
- The `background` shorthand resets omitted parts (a later `background: green` wipes an image); size after position with a slash (`center / cover`); the first layer listed is on top, so a scrim gradient comes before the photo. [338-340]
- `background-attachment: fixed` repaints on scroll and fails on iOS: a fixed pseudo-element layer instead. [335-336]
- **Gradients**: interpolate in OKLCH (`linear-gradient(to right in oklch, ...)`) to avoid the grey middle between saturated colors; fade to the same hue at alpha 0 rather than `transparent`. Stops cannot transition: register colors with `@property`, or fade an overlay's opacity. Animate a layer's transform or opacity, never a large radial gradient. [340-347]
- **Banding**: large soft gradients (dark hero fades, full-viewport radials) band on 8-bit panels. Dither with a static grain layer (an SVG `feTurbulence` tile at 2-4% opacity, `mix-blend-mode: overlay`, `pointer-events: none`) or shorten the gradient span. Never put grain or texture under running text. [ustwo 140]
- `@import` serializes downloads: import CSS in layouts and components and let the build bundle it, with `@import url(x.css) layer(name)` or an explicit `@layer` order. [349-351]

## 7. Motion details from the book

- UI state changes take 0.2 to 0.3s; 0.1s feels snappy, 1s sluggish, and a delay on press feedback makes a control feel broken. [519, 526]
- A pressed button moves about 3px down and loses part of its shadow on `:active`; a hover lift scales slightly with a larger, lighter shadow, from a thumbnail made of a larger source. [526, 532-533]
- Individual `translate`, `rotate` and `scale` properties avoid repeating a whole transform chain in the hover state, where a missing function silently resets. [531-532]
- 3D: `perspective` on the parent, 300 to 1500px (lower is more dramatic), `backface-visibility: hidden` for card flips. [534-536]
- Keyframes: `animation-fill-mode: forwards` keeps the end state, `backwards` shows the first frame during a delay; make the first keyframe an acceptable static fallback. `steps()` for sprite frames. [537-541]
- Devtools animation inspectors slow animations down to tune timing. [541]
