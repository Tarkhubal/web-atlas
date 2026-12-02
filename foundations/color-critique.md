# Color critique: measure a palette, judge it, fix it in OKLCH

A critique says what a viewer will feel, proves it with numbers, and gives the exact change. "The orange is a bit much" cannot be acted on; "C 0.21" without a reason cannot be trusted. Every finding carries both. To build a palette and its tokens, see `color-systems.md`; this file judges one that exists, on a page, a mock or a token list.

All values are OKLCH: L lightness (0 black, 1 white, even across hues), C chroma (0 grey, about 0.32 at the sRGB limit), H hue angle. "Vividness" is C as a share of the most chroma sRGB allows at that L and H, so a dark teal and a bright yellow can both be 100% vivid.

## 1. Route first: what is the visual for?

The same color is right in one place and wrong in another: a 25% neon accent makes a poster and is noise on a settings screen. Pick the route, then apply only its column.

- Stops the scroll or sells one idea: poster, hero art, ad, cover, social post: GRAPHIC.
- Expresses a brand, then leads to one action: landing, marketing site, onboarding, paywall, email: LANDING. A full-bleed hero follows GRAPHIC rules, the rest of the page LANDING.
- Used again and again to read, find and act: app screen, dashboard, settings, feed, form: APP.
- Only colors (a palette, tokens): PALETTE. Judge it once per route it will live in. Never judge proportion from an assumed split: lay the palette on a stand-in screen (section 3) and measure that.

| | GRAPHIC | LANDING | APP |
| --- | --- | --- | --- |
| Job | one impression; accent marks the subject | brand feeling in the first viewport, then the way to the CTA | reading, finding, state; content brings its own color |
| 60/30/10 | 60 field, 30 second color, 10 accent; an accent that is the subject's own color may take up to 30, out of the 30 | in every viewport; the 10 is the CTA plus one highlight | 60 background, 30 surfaces and text (both neutral), primary <= 10 |
| Loudest thing | the subject | hero subject, then the CTA | the primary action, what changed, or the key data |
| Chroma | pop: accent >= 80% of its ceiling; calm brief: muted band | surfaces below the hero C <= 0.06 | surfaces C <= 0.03; full chroma only on small interactive parts |
| Text floors (APCA) | copy that must be read: 60 small, 45 large; display type may be texture | body 75 (60 least), CTA label 60 | body 75 (60 least), secondary 60, icons and borders 30 |
| Freedom | clashes, glow, gradients, neon when the subject motivates them | color blocking by section, duotone photos | primary and status colors only |
| Usual failures | accent small, pale or off the subject; two loud colors; everything mid-grey | palette stops at the fold; CTA color spent on decoration; ungraded photos | brand color on large surfaces; several accent hues; two neutral temperatures; pale grey text; meaning by color alone |

Then one line of intent: "A <route> for <what, for whom>, meant to feel <two or three mood words>; the eye should land on <subject, offer or CTA>." Mood words come from the brief or the category; if absent, infer them and say so. When the brief and the design disagree (a craft brand drawn as a blockbuster poster), name both, judge against the brief, give a direction for each. Mood words set the targets (section 6); in an APP only the hue and temperature column applies.

## 2. Look before judging

Write down two things.
- Content or designed. Content colors (photo, product, skin, food, sky) are facts unless they can be graded or reshot. Designed colors (fields, type, UI, overlays) are the levers. Emoji and icon glyphs are designed in place but fixed in color, and change by platform.
- What each designed color claims to be: a material (paper, wood, stone), a light (sun, neon, glow), print ink, or UI paint. That claim sets how vivid it may be (section 6, material ceilings).

## 3. Measure

Scripts live in `<atlas>/scripts/` and run on plain node 22+ (browser as in `cdp.mjs`).

    # facts from the rendered page: text pairs, control edges, area shares, every painted color
    DESKTOP=1440 node <atlas>/scripts/dom-colors.js <url> > /tmp/dom.json
    COLOR_ROOT=".pricing" node <atlas>/scripts/dom-colors.js <url> > /tmp/dom.json   # one component
    node <atlas>/scripts/color-check.mjs --dom /tmp/dom.json    # areas in OKLCH, each text pair vs its floor, controls vs Lc 30

    # any palette: OKLCH, hex, gamut, then every pair: hue gap, dL, dE, APCA Lc, WCAG ratio, dE under deuteranopia and protanopia
    node <atlas>/scripts/color-check.mjs '#0B1026' 'oklch(0.85 0.05 250)' '#B8F01E'

`dom-colors.js` also pastes whole into a devtools console (set `window.COLOR_ROOT = "<selector>"` first to judge one component). The DOM gives what pixels cannot: text/surface pairs at rendered size with opacity applied, gradient-text stops, placeholders, switch and checkbox boundaries, colored shadows. It cannot see emoji, icon fonts or photos: judge those from the screenshot. `color-check.mjs` exits 1 when a text pair is below its minimum.

Screens to look at (phone and desktop, `shot.mjs` takes a JS step and shoots after it):

    node <atlas>/scripts/shot.mjs <url> /tmp/grey "document.documentElement.style.filter='grayscale(1)'"
    node <atlas>/scripts/shot.mjs <url> /tmp/deut "document.body.insertAdjacentHTML('beforeend','<svg width=0 height=0><filter id=cvd><feColorMatrix type=matrix values=\"0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0\"/></filter></svg>');document.documentElement.style.filter='url(#cvd)'"

The grey shot is the value check; the second is deuteranopia (protanopia: the dE column of `color-check.mjs`). Read both PNGs.

Area shares: from `areas` for fields and surfaces. For a bare palette, write a stand-in HTML page with blocks sized by the intended shares plus real text and a button, serve it, and measure that. For art made of photos and illustration, estimate by eye from the shot and say it is an estimate.

The scripts guess; you decide. Content (photos, product) mixes with designed colors in the paints list. A dark subject carried by value never shows as "loud": check it in the grey shot. Confirm every contrast pair you report with `color-check.mjs` on designed values, not on eyeballed pixels.

## 4. Walk the checks in order

A value problem makes hue fixes pointless, and contrast failures outrank taste. Note each finding with its numbers.

1. **Value.** The grey shot still shows the subject, headline and CTA. The focal element holds the biggest lightness step in its neighbourhood. GRAPHIC and LANDING designed colors span >= 0.3 in L (a GRAPHIC's two regular colors >= 0.4 apart). Trap: value mush, everything between L 0.45 and 0.70, typical of generated mid-tone gradients. The eye reads lightness before hue; hue-only differences vanish for colour-blind viewers and in glare. Skip the span for APP screens.
2. **One loudest thing.** Two loud spots >= 45 deg apart in hue, the second at >= 70% of the first's weight, compete and both lose. A loud spot on something unimportant (badge, decoration, frame edge) is a conflict too. Fix: multiply the competitor's C by 0.6 or move its L toward its surround. Keep the accent for what it marks: once it also decorates headings and icons, it stops meaning "act here".
3. **60/30/10.** One family holds 50-70%, the next 20-35%, the accent 5-15% (route table for exceptions). Two families near equal, or nothing above 45%, means nothing leads. Light accents (L >= 0.85) weigh as much on half the area of dark ones. Families: the accent with every shade of its hue at half its chroma or more; other hues in 30 deg families, split light/dark when one spans > 0.35 in L; neutrals (C < 0.025) as light or dark. Content (the product photo) is its own family.
4. **Hue relations.** Gaps in OKLCH degrees. Far hues (>= 90 deg) that touch need a second difference: dL >= 0.2, or the weaker at <= 60% of the stronger's vividness (compare vividness, not raw C: a full green has far less C than a full magenta). Two vivid far hues at one lightness make their shared edge shimmer. Colors that never touch (status colors, separate tags) do not vibrate. Far hues bring energy, close ones (<= 45 deg) calm.
5. **Pop or harmony.** Accent >= 1.8x the next hue family's chroma is pop; <= 1.5x is harmony; between is undecided, which is the problem. Loud harmony (all at C 0.12-0.20) reads playful, quiet (C <= 0.08) calm. Route defaults: GRAPHIC pop (harmony for a calm brief), LANDING pop in the hero and harmony below, APP harmony with a small primary. A pop accent needs a reason (it is the subject, the subject's light, or the action) and an echo (within 35 deg, C >= 0.03: its throw on nearby surfaces, a deeper shade in the shadows, a low-chroma version in the type or neutrals). Without an echo it floats. Mixing logics ("out of place"): pop-strength color in muted earth tones or pastels.
6. **Material and light.** No color is more vivid than what it claims to be (ceilings, section 6). A glow needs a source in the frame, a falloff and the light's color on nearby surfaces; a uniform halo reads as a filter. A colored shadow is a glow and works only if the casting object is that color. Real shadows are dark: black at low opacity or a deep shade of the surface hue, even in dark mode. Flag: accent >= 2.5x as vivid as its own hue family elsewhere on the page.
7. **Temperature.** The largest designed area sets it and matches the promise. Warm (red, orange, yellow, warm neutrals) reads cosy, appetising, energetic; cool (green to blue) calm, fresh, clinical. A hot accent on a cold field is classic drama; a cold field under a warm promise (bakery, hospitality) feels off. One light: a cold stock photo on a warm page looks pasted in.
8. **Neutrals.** Greys, creams and blacks (C < 0.025) lean toward the palette (C 0.005-0.025, hue of the dominant color, accent or light), come from one family, number three at most, and all lean one way. Muted brand colors above C 0.025 (sage, oat) are not neutrals. Text on a coloured field is that hue at L <= 0.30 and C 0.03-0.06, or the palette's own ink, or near-white on a dark enough field; never a stray black. Pure black or white fields beside saturated color look harsh unless the style is stark editorial.
9. **Families, peers, ramps.** Count hue families (colors >= 30 deg apart with C >= 0.04): GRAPHIC <= 3, LANDING <= 4 plus status colors, APP one primary plus status. Peers (tags, chart series, equal-rank titles) share one L and one C; blues and greens read louder than reds at the same HSL lightness. A ramp holds its hue or moves it one way as it darkens while gaining chroma (see `color-systems.md` section 2); a zigzag is a mistake. Near-duplicates merge: dE < 0.035, < 0.02 in an APP, where surface steps of 0.02-0.07 L are deliberate layering.
10. **Text and UI contrast.** Route floors from the table, plus 15 for text under 12 px. Controls that only their shape identifies (switch track, checkbox, field edge, icon-only button) need Lc 30 on the boundary; a button with a text label is identified by its label. Placeholder and disabled text may go lower but must look deliberate. Under APCA, text lives where `color-systems.md` section 6 table says: between surface L 0.68 and 0.75 no text reaches Lc 60, so move the surface.
11. **Colour-blind safety and meaning.** The accent keeps dE >= 0.07 from its field under deuteranopia. In an APP nothing is signalled by color alone: status colors come with an icon or label. If two colors collapse, separate by >= 0.15 L, or move the hue along the blue-yellow axis, and add a shape cue.

## 5. Gradients, overlays, blending

- Write gradients `in oklch`: a straight sRGB path goes grey in the middle, worst between far hues.
- Ease every scrim (smoothstep stops), see `craft/polish.md` scrims.
- No plain two-stop diagonal gradient as a background: it is the most default-looking background. Use solid fields, light falling off from a visible source, or gradients inside type and masks. Add 1-2% noise to large dark gradients so they do not band.
- Light on color: translucent white over a colored surface looks chalky. `mix-blend-mode: plus-lighter` brightens and saturates instead; `plus-darker` is WebKit-only, hard-code its result elsewhere. Put `isolation: isolate` on the component so the blend stays inside.

## 6. Reference numbers

**Real palettes, measured Nov 2026.** Sanzo Wada's *Dictionary of Color Combinations* (348 combinations, harmony): median lightness span 0.36, 60% span >= 0.3, only 14% under 0.15; 70% contain a pair >= 90 deg apart (median widest gap 128 deg), yet of 327 pairs >= 120 deg apart only 8% are both vivid (C >= 0.12) and within 0.1 L; the median far pair differs by 0.24 L and the weaker has 64% of the stronger's chroma; the strongest color is a median 1.26x the next, only 12% reach 1.8x. Award-style landing heroes (21, pop): the two regular colors are one dark and one light, >= 0.4 L apart (median 0.48), usually one real color and one near-neutral (17 of 21); the accent is the most vivid color at >= 80% of its hue's ceiling (about 0.20, greens and teals about 0.15), sits 120-180 deg from every regular color with C >= 0.04 (75 deg minimum) and lives on the subject.

**Material chroma ceilings** (things photographed in ordinary light; lit by a colored light they take the light's chroma):

| Claims to be | C up to |
| --- | --- |
| wood, coffee, leather, stone, sand, skin | 0.11 |
| foliage, sky, sea | 0.15 |
| clay, brick, rust, terracotta, autumn leaves | 0.16 |
| fruit, flowers, feathers, minerals | 0.25 |
| light sources (sunset, fire, neon, LEDs), plastics, screens, spot inks | the sRGB ceiling |

**Mood targets** (defaults for when a brief gives mood words; a design may break them on purpose, then say so instead of correcting it). Value span is across designed colors, not text against its surface.

| Mood | Value | Chroma | Hue and temperature |
| --- | --- | --- | --- |
| calm, quiet, soft, minimal | span 0.3-0.5; field L >= 0.9 or <= 0.25 | band <= 0.08, accent <= 0.15 | one hue family plus tinted neutrals, or analogous (<= 45 deg) |
| bold, energetic, sporty | span >= 0.6 | accent >= 80% of ceiling | far accent 120-180 deg, hot against cold |
| playful, youthful | span >= 0.4 | 2-3 hues at C 0.12-0.20, L within 0.1 | wide hue spread, no muddy mid-tones |
| luxury, premium, nightlife | dark field L <= 0.25, or quiet light field with one deep color | field <= 0.05; one rich accent (gold H 80-95, C 0.10-0.14, or one jewel tone) | warm metallics or jewel tones, few hues |
| natural, craft, heritage | span 0.3-0.6 | band 0.03-0.12, nothing above 0.15 | warm earth (H 30-100), olive, muted green-blue, warm neutrals |
| clean, clinical, technical | light field L >= 0.95 | one primary at 0.12-0.18 | cool (H 200-270) with cool-tinted greys |
| retro, editorial, print | cream or newsprint L 0.90-0.95, C 0.02-0.04 | spot inks 0.10-0.18 | 2-3 inks, no glows or gradients |
| dramatic, cinematic | span >= 0.7 with deep darks | one light color at high chroma | hot light against cold shadow |

**Finding a new palette.** Start from something real (a product photo, a material, a film still, a painting, a classic combination; Werner's *Nomenclature of Colours* names every color after where it occurs in nature). One scene under one light gives its colors a shared undertone. Measure the reference, keep its real proportions, fit it to 60/30/10 and the route, then grade 5-10% toward the light or accent color to glue it.

**The wheel caveat.** The painter's RYB wheel pairs red-green, blue-orange, yellow-violet; the RGB/HSL wheel red-cyan, green-magenta, blue-yellow; OKLCH puts blue (about 265) opposite yellow-amber (85-100) and red (about 30) opposite teal-cyan (about 195). Never say "complementary" without the OKLCH gap in degrees and the L and C gaps; those decide what the eye sees.

## 7. Fix

Change one channel per fix; two only when the finding names two problems.

    What is wrong?
    - Cannot be read or seen, or flat in greyscale: move L (the smaller element; move the surface when it sits at L 0.68-0.75)
    - Too loud, out of place or synthetic for what it claims to be: lower C, keep L and H
    - Two lights, wrong mood, temperature clash: turn H 10-25 deg, or grade the whole design 5-10% toward one color
    - Nothing leads, or the accent is too big or small: change areas (crop, scale, what carries the color), not colors

- Give exact values as OKLCH and hex, and verify them with `color-check.mjs` before writing them down.
- Never fix by adding a color. Never fix contrast by raising chroma: contrast lives almost entirely in the lightness gap. A lightness-only repair keeps hue but not loudness: darkening raises vividness (the ceiling shrinks toward black), lifting a full-chroma color toward white reads as neon; when vividness rises by 0.1 or more, lower C along with L.
- GRAPHIC: fix a weak accent by committing harder (bigger, purer, on the subject), never by toning it down. APP: take color away before adding any.
- Preview the top two fixes: on a live page inject the CSS overrides and re-shoot (truer than recoloring pixels); for a palette, re-render the stand-in screen per palette.
- When intent is unclear or a fix costs something the design may want, give 2-3 directions, each a full measured palette: keep the pop and make it belong, go harmonious, or move the accent. If the accent is the subject's own color in a photo, keep it in every direction. State each direction's cost.
- Calibrate against defaults: near-black field with one acid-green or vermilion accent, and cream field with a terracotta accent, are among the commonest looks of generated pages (as of Nov 2026), and "commit harder" can land on either. When the brief leaves color free and a fix lands there, say so in that direction's cost and add one that does not. When the brief or brand asks for the look, keep it.

## 8. Write the critique

Open with the intent line in italics, then:

- **Verdict:** two sentences: what the color does well, and the biggest problem. If asked whether someone else's critique is right, answer point by point right after it (agree, disagree, partly), each with a number.
- **Keep:** 1-3 things that work and why, so fixes do not break them.
- **Fix:** ranked by impact, 1-6, real problems only. Each: what you see (numbers) -> why viewers feel it (the principle, plain words) -> exact change -> cost. Anything that stops reading or operating (copy or a control under its floor) comes first.
- **Directions:** optional, 2-3 palettes with hex and one line each.
- **Numbers:** a compact table of color, role, area share, OKLCH, plus the contrast pairs you quote.

Plain words. The first time, say "lightness (value)" and "chroma (how pure the color is)". When APCA and WCAG disagree on a pair, give both, say which you judged by (APCA models how a pair reads; WCAG is the contract) and why.

- Weak: "The colors clash." Strong: "The red badge and the green button sit 140 deg apart at almost the same lightness (L 0.62 and 0.64), both near full chroma, so their edges shimmer and neither leads. Darken the green to oklch(0.48 0.15 150) #1F7A43: the pair becomes a light/dark step, the button still reads green, and the badge stays loudest, which is right because it is the alert."
- Weak: "Use a warmer palette." Strong: "The field is a cold grey-blue (oklch 0.92 0.02 250) while every photo is warm wood and skin (H 50-70), so page and pictures look lit by two lights. Warm the field to oklch(0.93 0.018 75) #F1EADF and grade the photos 6% toward it. Same calm, one light; it costs a little of the clean-tech feel."

## 9. Check before sending

- Every finding has numbers, a reason and an exact fix, or is an explicit "keep". Nothing added to reach a count.
- Every contrast pair was confirmed with `color-check.mjs`, not read off pixels.
- Every rule applied belongs to the visual's route.
- Every color quoted comes from the page's own values (`dom-colors.js`) or the design file.
- Every area claim comes from a measured page or stand-in, or is labelled an estimate.

Adapted from charles-color-analysis by Charles Liu (MIT).
