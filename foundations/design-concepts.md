# Design concepts: which system to borrow from, and what it becomes in CSS

Five bodies of thought reach the web in different ways. Pick ONE as the spine of a project, borrow from a second for one specific job, and name both in the direction (see `craft/unslop.md` for the direction step). Mixing all five at once produces the generic "SaaS template" look.

| System | Core bet | Borrow it for | Do not borrow it for |
| --- | --- | --- | --- |
| Apple HIG | Content first, chrome recedes, physical feedback | Product UI, consumer apps, anything touch-first, motion and materials | Dense data tools, brutalist or print-like sites |
| Material 3 | Tokens and roles generate everything | Design systems, theming, multi-brand, big teams, forms-heavy apps | Editorial or expressive marketing sites (looks like an Android app) |
| Rams | Subtract until only function remains | Tools, dashboards, hardware or object brands, docs | Entertainment, anything that sells emotion first |
| Swiss / International | Grid + type + asymmetry carry the whole design | Editorial, portfolios, studios, reports, cultural sites | Playful consumer apps, gamified UI |
| Gestalt | How the eye groups things | Every project, as a check, never as a style | (it is a toolbox, not a look) |

## 1. Apple HIG

Verified against the HIG pages (developer.apple.com/design/human-interface-guidelines: typography, color, layout, materials, accessibility, dark-mode, motion). Motion physics, springs and the eight WWDC principles already live in `motion/principles.md`; this file keeps only the foundation numbers and their web translation.

### The three classic themes (iOS 7 era: clarity, deference, depth), still the best test

- **Clarity**: text is legible at every size, icons are precise, adornment is subtle. Web: body 16-18px minimum (Apple default 17pt, hard floor 11pt), weight 400-600 only (HIG: avoid Ultralight, Thin, Light, especially small), hierarchy from size + weight + space together, never color alone.
- **Deference**: UI helps people understand content without competing with it. Web: nav and toolbars are a thin functional layer over content; full-bleed content extends under translucent bars; no decorative frame around every block. HIG layout: "extend full-screen background content under sidebars, toolbars, tab bars" and separate with a scroll edge effect, not a hard divider.
- **Depth**: layers and motion convey hierarchy and place. Web: base vs elevated surfaces (see color-systems.md, dark mode), a dimming scrim for modal, a push-back of the parent for stacked sheets.

### Numbers the HIG gives (use as defaults)

- Hit target: 44x44 default, 28x28 absolute minimum (iOS). WCAG 2.2 AA says 24x24 CSS px (2.5.8). Use 44 for primary controls, never below 24, and extend with a pseudo-element when the visual is smaller.
- Spacing around controls: about 12 with a visible bezel, about 24 without one.
- Contrast: 4.5:1 minimum; for custom colors in dark mode aim 7:1 on small text (HIG dark-mode page). Text 18pt or bold needs 3:1.
- Text enlargement: support 200%. Spacing in `rem`/`em` so layouts survive it.
- Dynamic Type sizes (Large default): Large Title 34, Title1 28, Title2 22, Title3 20, Headline 17 semibold, Body 17, Callout 16, Subhead 15, Footnote 13, Caption 12 and 11. Ratio between body and the biggest style is only 2:1; the HIG hierarchy is shallow, which is why Apple UI looks calm. Copy this restraint for app screens.
- Reduce Motion: tighten springs (less bounce), track gestures directly, avoid animating depth along z, replace x/y/z moves with fades, avoid animating into and out of blur.

### Materials ("Liquid Glass") translated

- Two layers: a **functional layer** (controls, navigation) that may be glass, and a **content layer** that must not be. Glass in the content layer is the classic misuse.
- Two variants: **regular** (blurs and adjusts luminosity, legible over anything; use for text-heavy popovers, sidebars) and **clear** (very translucent; only over rich photo/video, and add a dark dim layer at about 35% when the background is bright).
- Four standard material thicknesses (ultra-thin, thin, regular, thick): thicker = more contrast for text, thinner = more context. Pick thickness by what sits on top, not by taste.
- Web recipe: `backdrop-filter: blur(16px) saturate(1.4)` over `color-mix(in oklch, var(--surface) 72%, transparent)`, a 1px inner highlight for the edge, solid fallback in `@supports not (backdrop-filter: blur(1px))` and under `prefers-reduced-transparency: reduce`. Text on glass uses the strongest text token, never the muted one. Do not stack glass on glass.
- Slop trap: frosted cards everywhere over a purple blob. Glass earns its place only where content scrolls beneath it (sticky header, floating toolbar, sheet).
- Reference: https://developer.apple.com/design/human-interface-guidelines/materials

### When to borrow Apple
Consumer product pages, mobile web apps, anything with gestures or sheets, hardware-style launch pages (large type, one idea per scroll step, generous space). Not for dense admin tools: the HIG's soft hierarchy hides information density.

## 2. Material Design 3

Verified from material-web token files (v0.192) on GitHub. m3.material.io renders with JS: read it through headless Chromium (`scripts/cdp.mjs`), and fetch its figures from their `lh3.googleusercontent.com` URL with the size suffix set to `=w900`, since the lazy `currentSrc` is a 40px placeholder and clip screenshots come back blank.

- **Roles, not colors.** Every color is a role: `primary / on-primary / primary-container / on-primary-container`, same for secondary, tertiary, error; surfaces `surface-dim, surface, surface-bright, surface-container-lowest/low/(base)/high/highest`; `on-surface, on-surface-variant, outline, outline-variant, inverse-surface, scrim, shadow`. The pairing rule (every fill has its own `on-*`) is the thing to steal: it makes contrast a property of the token pair.
- **Tonal palettes.** Each key color expands into tones 0-100 (HCT space, close cousin of OKLCH); light theme uses mid-dark tones for fills and tone 90-100 for containers, dark theme flips them. Elevation in dark mode is a lighter surface-container, not a bigger shadow.
- **Type scale: 15 roles** (display, headline, title, body, label x large/medium/small). Defaults, size/line-height in px: display 57/64, 45/52, 36/44; headline 32/40, 28/36, 24/32; title 22/28, 16/24, 14/20; body 16/24, 14/20, 12/16; label 14/20, 12/16, 11/16. Weights: regular for display/headline/title-large/body, medium for title-medium/small and labels. Line-height ratios run 1.12 at display to 1.5 at body.
- **Motion tokens.** Easing: standard `cubic-bezier(0.2, 0, 0, 1)`, standard-decelerate `(0, 0, 0, 1)`, standard-accelerate `(0.3, 0, 1, 1)`, emphasized-decelerate `(0.05, 0.7, 0.1, 1)`, emphasized-accelerate `(0.3, 0, 0.8, 0.15)`, legacy `(0.4, 0, 0.2, 1)`. Durations in 50ms steps: short1-4 = 50/100/150/200, medium1-4 = 250/300/350/400, long1-4 = 450/500/550/600, extra-long1-4 = 700/800/900/1000. Rule worth keeping: enter with a decelerate curve, exit with an accelerate curve and a shorter duration.
- **State layers** (M3 spec, recalled, not re-fetched): hover about 8% of the on-color over the fill, focus and pressed about 10%, dragged 16%. On the web: `color-mix(in oklch, var(--fill), var(--on-fill) 8%)`.

### Applying type (m3.material.io/styles/typography/applying-type, read 2026-11-30 with its 29 figures)

- **Each role has one job.** Display: short important text or numerals, on large screens. Headline: short high-emphasis text on small screens, the main regions. Title: medium emphasis, secondary regions (app bar name, category header, card title). Body: long passages. Label: text inside components and captions; a button is label-large (14/20, medium).
- **Expressive faces stop at headline.** The figures use Bagel Fat One and Anton for display and headline, always with leading and tracking retuned; titles only "with caution", body and labels never. Set the optical size when the face has one.
- **Web typesetting is the box model.** On the web the line-height is the text box and CSS half-leading centers the text in it; spacing is measured from box edges (a list row in the figure: 16 above, 16 between, 20 below; a text field: 8 above the input, 4 to the helper text). Baseline-to-baseline specs are Android's method: convert them, do not copy the numbers. `text-box: trim-both cap alphabetic` (typography.md) is the way to get baseline-true alignment on the web; pick one model per project.
- **Leading:** about 1.2 for title, headline and display, about 1.5 for body and label. Too tight breaks the flow, too loose and lines stop reading as one block.
- **Tabular figures** in tables and values that change (clocks, timers, counters): the figure shows proportional digits drifting in a right-aligned column and a clock jumping as `1` replaces `0`.
- **Contrast:** 3:1 for large text, 4.5:1 for small. M3 draws the line at 18sp; keep the WCAG line (24px regular, 18.66px bold), which is stricter.
- **Text color roles:** `on-surface` by default, `on-surface-variant` for secondary text. Links take `primary` (`tertiary` to make them quieter) and are always underlined.
- Not to copy from the figures: the lavender baseline surfaces and Roboto everywhere, which read as a stock Android app, and the small uppercase publisher tag above the "Eastern Times" card title, which the atlas bans as an eyebrow.

### Editorial treatments (m3.material.io/styles/typography/editorial-treatments, read 2026-11-30 with its 18 figures)

M3's name for the type-led moment of `craft/unslop.md` pass 8: a standalone showcase where type takes over the screen, outside functional layouts and plain flow steps.

- **Three uses only.** Celebrate content (a park name set huge over the hiker photo of an album cover, matched to the mood: narrow and thin for calm, bold italic for lively). Carry the user's voice (a chat reply "NICE" set giant in a heavy condensed face because the user typed it that way). Express one bespoke function (a light slider whose label "On · 80%" widens and thickens with the brightness: the type is the readout).
- **Guard rails.** One token per treatment so similar moments look the same everywhere; tone matched to the task; never two clashing treatments in one layout (the figure's caution: a script first name over a heavy last name); never on labels or text that only informs; never imitating the user's personal theme.
- **Variable axes are the tool,** not a second family. Weight: light only at display sizes, heavy small text gets harder to read (the figure's bold nav labels). Grade (`GRAD`) changes thickness without changing widths or line breaks: use it for emphasis or state that must not reflow (the selected filter chips "Elevator" and "Cats OK" gain grade, the row does not move), and as a small negative grade in dark mode, where the same text looks heavier. Width: narrow fits labels under nav icons, wide carries personality but never in a cramped top app bar. Optical size: match it to the set size; a display opsz used for body text (the Literata figure) reads spindly and spaced out.
- On the web: `font-variation-settings: "GRAD" -25` in a `prefers-color-scheme: dark` or theme block; `font-weight` and `font-stretch` tween in CSS on a variable font, so a slider can drive them through a custom property. Faces with `GRAD`: Roboto Flex, Roboto Serif; check others in the Google Fonts axis registry before relying on it.
- Atlas reading: this backs the "one moment" rule from inside a design system. The moment is behaviour or content set in type (the brightness readout, the user's own word), never a big decorative word above a form.

When to borrow: the role/on-role token model and tonal surfaces for any serious design system (see tokens-in-nextjs.md); the duration ladder if you have no motion scale. Do not borrow: FABs, ripple, the rounded-everything default, filled tonal buttons everywhere. Slop trap: a "Material You" pastel palette generated from one brand color with no decision about which role carries the personality.
Reference: https://github.com/material-components/material-web/tree/main/tokens

## 3. Dieter Rams (Vitsoe, "Good design")

Ten principles (https://www.vitsoe.com/gb/about/good-design): innovative, useful, aesthetic, understandable, unobtrusive, honest, long-lasting, thorough down to the last detail, environmentally friendly, as little design as possible. Web translation:

- **Useful + understandable**: the page explains itself with no onboarding. Each page answers one question; the primary action is visible without scrolling on mobile.
- **Unobtrusive**: neutral tool, room for the user's content. Default to quiet surfaces (low chroma, 1-2 type families) and let one accent do the pointing.
- **Honest**: no fake counters, no "AI-powered" badges on a regex, no stock photo pretending to be the team, no dark patterns. Motion that promises responsiveness but loads slowly is dishonest.
- **Long-lasting**: avoid trend fonts and effects for a brand meant to live for years (system or classic grotesque + one signature detail).
- **Thorough**: the 404, the empty state, focus ring, print stylesheet, `lang` attribute, favicon in dark mode. This is where most AI-built sites fall apart.
- **As little design as possible**: delete before restyling (`craft/unslop.md` subtraction pass). Test: remove an element; if nothing is lost, it was decoration.
- Slop trap: "minimal" that is merely empty: 200px of padding, grey text at 3:1 and no hierarchy. Rams' minimum is precise, with strong typography and exact alignment.

## 4. Swiss / International Typographic Style

Primary source read: Muller-Brockmann, "Grid and Design Philosophy" (1981, excerpt PDF from CUNY City Tech). Key claim: the grid is "an ordering system" and a professional ethos; the designer aims for objective, intelligible, functional work; "Working with the grid system means submitting to laws of universal validity." Principles in web form:

- One grid governs the whole site; every edge aligns to a column or module line. Details in grid-and-space.md.
- **Flush-left, ragged-right** text (never justify without hyphenation; Butterick: always hyphenate justified text), generous white space as an active element.
- **Asymmetry** as a layout engine: a 4/8 or 5/7 split with the heavier side carrying the content, instead of centering. Empty columns are deliberate.
- **Type as image**: one or two sizes carry the page; scale contrast (a 2.5 to 4rem display vs 1rem text) replaces decorative imagery.
- Sans-serif (or one disciplined serif), few weights, objective photography, color as signal (one red, one blue), not decoration.
- Slop trap: "Swiss" that is Inter in black on white with a centered hero. The signature is the asymmetric grid with visible alignment axes and a very big, tight display size. Add rule lines (1px, `currentColor`) that sit exactly on grid lines.
- Reference excerpt: https://openlab.citytech.cuny.edu/langecomd3504fa2019/files/2018/10/MullerBrockmann_Grid_Des-Phil.pdf ; full book: Grid Systems in Graphic Design (Niggli, 1981).

## 5. Gestalt, as a checklist

Each law maps to one CSS decision:

| Law | Web decision | Check |
| --- | --- | --- |
| Proximity | gap inside a group is at most half the gap between groups (8px inside, 24+ between) | squint: groups read without borders; if not, widen the gap between groups, do not add borders [Balsamiq 13] |
| Similarity | same role = same size, weight, color, radius, everywhere | no two styles for one role |
| Common region | a surface or 1px border groups items; use sparingly, proximity first | no card around things already grouped by space |
| Continuity | items on one axis read as a sequence: align left edges, baselines | one left edge per section; in a form one edge for labels and one for inputs of equal width, submit bottom right [Balsamiq 135] |
| Closure | partial shapes (cropped image, cut-off card at the edge of a carousel) imply more; a scroll affordance | the cut-off item is visibly cut |
| Figure/ground | foreground has more contrast and an edge (shadow, step in surface lightness) | sticky bars separate from content |
| Focal point | the one element that differs (size, color, motion) is the one you want clicked | exactly one filled primary per view; weaken the secondary by fill, weight or a plain link, not by color alone [Userfocus 6] |
| Uniform connectedness | a line or a shared background joins steps and timelines | stepper line passes through the nodes |

Slop trap: borders and cards around everything (common region overused), so nothing groups and the page reads as boxes.

### Contrast, repetition, alignment, proximity (CRAP) as a form and card audit

- **Contrast works only when things differ a lot.** Labels and headings of near-equal size and weight read slowly; headings differ by size and weight so they are read first. Never use contrast to hide the legitimate option: a loud Accept and a tiny Reject on a cookie banner is a dark pattern and, in the EU, a legal risk. [Balsamiq 121, Userfocus 7]
- **Repetition has two sides.** Internal: same fonts, icons, headings and lists. External: standard buttons, link colors, search in the usual place; convention beats invention for common elements (Nielsen's law). Group controls by the task they serve (checkout steps, filters of one list), not by component type. [Userfocus 8-10]
- **Alignment cuts errors.** Count the distinct vertical lines: fewer reads simpler. The Florida 2000 butterfly ballot, names either side of one column of holes, sent votes to the wrong candidate: when two lists share a column of controls, each control sits beside its own label. [Userfocus 10, Balsamiq 134]
- **Proximity speeds the scan and builds the visitor's model of the page.** A grouped menu with headings beats an alphabetical pile. [Userfocus 12]
- **Aesthetic-usability.** People judge attractive interfaces as easier to use: a reason to polish, never a substitute for fixing the task. [Userfocus 4]

## Choosing, in one pass

1. Product with tasks and gestures: Apple spine, Material tokens for the system, Gestalt as QA.
2. Studio, publication, culture: Swiss spine, one expressive serif or display for voice, Rams for subtraction.
3. Dev tool or docs: Rams spine, Material roles for tokens, Swiss grid for docs layout.
4. Brand with emotion (food, music, games): none of these as the spine; use a world-based direction from `craft/unslop.md` and borrow only Gestalt and the token model.
Related: `motion/principles.md`, `foundations/design-laws.md`, `foundations/design-tips.md`, `foundations/color-critique.md`, `craft/unslop.md` (tokens.md has radius, shadow and depth starting values).
