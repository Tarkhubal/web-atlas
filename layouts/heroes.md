# Hero forms

A hero is the first screen as a whole composition, not a headline plus two buttons. Pick the form from what the product has most of: a thing to see, a list to scan, a sentence to say, a number to prove, a place, a time, a material. Pair with `craft/unslop.md` (pass 6, layout) and `craft/polish.md`. No kicker labels above the title; the title stands alone.

Rules for all forms: the first screen answers "what is this, for whom, what do I do next" in one glance; one primary action; real content (no lorem, no "John Doe"); the whole first screen is composed at 1920x1080 (16:9 first), 1440x900 and 390x844, no dead band. Use `min-height: 100svh` (not `vh`) and `max-width` on text in `ch`.

Full-viewport rule: when the page continues, the top edge of the next band, a heading or a scroll cue stays visible inside the first viewport, or the hero is capped at about 85 to 90svh. A graphic that filled the screen made some people never scroll or suspect more existed, and a rule or blank area near the bottom reads as the end of the page [HHS 14:3 p.155; HLO 42]. A 16:9 frame makes this likelier, not less. Apply it to every `100svh` snippet below. The P0 task and its answer fit in the first screen; scroll stories are fine below it, with a visible cue.

Home as home: a masthead with a tagline that states the purpose in a line (visitors mis-guessed what a site was for), category links weighted by priority, every major content area reachable; inner pages use a quieter, smaller masthead so they are not mistaken for the home [HHS 5:2 p.59, 5:7 p.64]. Half the time, quality judgements used the home page alone: the first screen is the verdict, so polish it first [HHS 5:1 p.58]. Side nav columns stay narrow against the content column even at 1920px: a wide left panel read as content and was used less [HHS 5:5 p.62]. For public-service sites the home is mostly links with short descriptions, large buttons and direct links to other-language versions [HLO 48].

## 1. Split by content weight
Not 50/50. The side with more information gets 7 or 8 of 12 columns; the thin side holds one fact or action. Why: unequal weight gives the eye a start and an end.
Use when: one dominant artifact plus a short statement. Avoid: when both halves are equally heavy (then use form 3).
Slop trap: two equal columns, text left, stock mockup right.
```css
.hero { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(1rem, 4vw, 4rem); align-items: end; min-height: 100svh; }
@media (width < 48rem) { .hero { grid-template-columns: 1fr; } }
```
Ref: Linear opens on headline plus a real product screenshot of one issue with activity feed and properties sidebar (https://linear.app).

## 2. Product-as-hero
The real UI, with real data, is the hero; the headline is a caption beside it. Why: the visitor evaluates the actual thing in 3 seconds. Use when the product is a screen. Avoid for hardware, services, anything with no honest screen.
Slop trap: floating dashboard card with fake blurred charts and a glow. Use one specific record ("DRV-8852 Faster app launch") with plausible comments and states.
```css
.hero { display: grid; grid-template-columns: 1fr; }
.hero__product { grid-area: 2 / 1; inline-size: min(100% , 80rem); margin-inline: auto; border: 1px solid var(--line); }
```
Ref: https://linear.app (first screen: headline, subhead, one issue screenshot).

## 3. Index-as-hero
The first screen is the list of the things the site has: rows of date, title, tag, linked. No pitch. Why: for sites whose value is breadth (studio, archive, press), the list is the pitch. Use when there are 6+ real items. Avoid with 2 to 3 items.
Slop trap: a list styled as cards with icons. Keep rows: one baseline, tabular numbers, hover shifts a single column.
```css
.index { display: grid; grid-template-columns: 6ch 1fr auto 8ch; column-gap: 1rem; }
.index > a { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; padding-block: .5rem; border-block-end: 1px solid var(--line); }
```
Ref: https://artemiilebedev.com opens on a "Currently building" list (industry tag, year, client) with a project counter; Stripe Press library list (https://stripe.press).

## 4. Sentence-as-hero
The headline is a sentence with slots that are links. Why: it states scope and navigates at once. Use for multi-discipline orgs. Avoid for single-offer products.
Slop trap: gradient word in the middle of a centered sentence. Make slots plain underlined links in the same type.
```css
.sentence { font: 500 clamp(2rem, 1rem + 5cqi, 5rem)/1.05 var(--display); text-wrap: balance; max-inline-size: 18ch; }
.sentence a { text-decoration: underline .06em; text-underline-offset: .12em; }
```
Ref: Pentagram: "We design everything for everyone" with two rows of discipline and sector links (https://www.pentagram.com). Are.na: "Are.na is" followed by two sentences (https://www.are.na).
Variant, computed sentence: the sentence is the answer, recomputed per request on the server (`await connection()` in Next 16), e.g. "Ce soir, le ciel est vraiment noir de 18 h 53 à 21 h 24." with the raw values in a ledger rail beside it. Use when the visitor's question has a daily answer (sky, tides, opening, snow, queue). Write every branch (no answer today, past tense after the event, next day after midnight) before styling. Built in `les-veilleurs` (2026-11-28).

## 5. Data-as-hero
One true number or a ticking count at display size, with its unit and date. Why: a checkable number is the strongest copy. Use only for a number you can source. Never invent one.
Slop trap: three stat tiles with icons, "10k+ users". Use one figure, a unit, a source line.
```css
.figure { font: 400 clamp(5rem, 22cqi, 18rem)/.85 var(--display); font-variant-numeric: tabular-nums; letter-spacing: -.04em; }
```
Ref: Are.na prints its age as "15 years and 111 days" in the hero; Artemii Lebedev shows "6 Ongoing Projects" (links above).
Variant, the live number inside the statement: a sentence at display size whose one slot is a real number fetched per request ("Mon code tourne sur 2 478 serveurs Discord.", a developer portfolio, 2026-12-03). Server renders it with `revalidate: 60`, a client island polls a same-origin route each minute and rolls only the digits that change; when the API fails the line says "plus de 2 400" from a hand-checked floor, with a note saying so. Digit strip without baseline trouble: each digit is an inline-block holding a `visibility: hidden` copy of the glyph (width and baseline) and an absolute 0-9 column translated by `digit * -10%`, clipped with `clip-path: inset(0 -0.05em)`, never `overflow` (an inline-block with overflow other than visible takes its bottom edge as baseline). Negative vertical insets let the neighbour digits peek.

## 6. Form-in-the-material
The form (search, quote, address, calculator) sits inside the image or field it concerns, not beside it. Why: removes the picture-panel-plus-form-column default. Use for a single task: check a domain, book a table, price a parcel. Avoid with 6+ fields.
Slop trap: card form floating over a blurred photo. Let the input take the display size and the result appear in place.
```css
.hero { display: grid; place-items: center; background: var(--material) center / cover; }
.hero input { font-size: clamp(2rem, 6cqi, 5rem); inline-size: min(100%, 14em); background: transparent; border: 0; border-block-end: 2px solid; }
```
Ref: none verified; closest rule is `craft/unslop.md` pass 6.

## 7. Full-bleed photo with anchored text
Photo edge to edge, text pinned to one corner on a solid or gradient-free scrim area; the photo has a crop that works at both ratios. Why: the photo is the content; anchoring leaves the subject free. Use for places, food, people. Avoid when the photo is generic stock. Credit the photo (license and URL) in the code.
Slop trap: centered text over darkened stock. Anchor bottom-left, set `object-position` to the subject, check 4.5:1 on the text area.
```css
.hero { position: relative; display: grid; align-content: end; min-height: 100svh; padding: var(--gap); }
.hero > img { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; object-fit: cover; object-position: 60% 40%; }
.hero > * { position: relative; }
```
Ref: Delta Cafes opens with a photo plus one headline per slide ("Delta, coffee with heart.") (https://deltacafes.com/en). Avoid its three-slide autoplay; one slide, static.

## 8. Ticker or live strip
A single line of live or dated facts (local time, last release, stock, tide) under or inside the headline. Why: proves the thing is alive. Use when the data is truly live. Avoid decorative marquee (WCAG 2.2.2: moving content over 5 s needs a pause).
```css
.strip { display: flex; gap: 2rem; font: 500 .8125rem/1 var(--mono); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: no-preference) { .strip__track { animation: scroll 40s linear infinite; } .strip:hover .strip__track, .strip:focus-within .strip__track { animation-play-state: paused; } }
```
Ref: live clocks in the footers of https://artemiilebedev.com and https://www.unbelievablycrap.com.

## 9. Timeline start
The page opens on the first dated entry of a vertical timeline (origin, v1, founding year) and the hero is the top of the scroll. Why: chronology is the structure, so the first screen is a position in it. Use for history, changelog, projects. Avoid for a product with no history.
```css
.timeline { display: grid; grid-template-columns: 8ch 1fr; column-gap: 2rem; }
.timeline time { position: sticky; top: 1rem; align-self: start; font-variant-numeric: tabular-nums; }
```
Ref: Delta Cafes "Since 1961" history row; Linear's dated changelog entries (links above). See `scroll-structures.md`.
Variant, the day as the timeline: a shop's daily schedule (oven batches, departures, tide slots) as rows of `time | item | state`, plus one range input "you arrive at": each row's state is recomputed for that time (later, fresh, available, gone), with a strike drawn on gone rows (`::after` scaleX 0 to 1, 220ms) and one stamp for the fresh state. Rows are plain HTML with their times, so the board reads without JS; the range is `hidden` until the script runs, and motion is gated by an `is-ready` class added two frames after the first render so nothing plays on load. Use when visitors ask "what will be left when I get there". Slop trap: a countdown or a fake "live" badge; the states must come from data. Built in `fournil-marceau` (2026-11-28).

## 10. Map-first
The first screen is the map or plan with the content as a list overlay or side panel. Why: for places, location is the query. Use for venues, routes, stores. Avoid when there are 1 to 2 addresses: write the address.
Slop trap: default tile map with a floating blur card. Style tiles to the palette, label only the points that matter, list is the accessible equal of the map.
```css
.hero { display: grid; grid-template-columns: minmax(20rem, 28rem) 1fr; min-height: 100svh; }
.hero__list { overflow: auto; } .hero__map { position: sticky; top: 0; block-size: 100svh; }
```
Ref: none verified.

## 11. Object carousel with counter and keys
The hero is a row of the real objects (books, packs, records) with "3 of 21" and keyboard keys shown. Why: a catalog is the offer; keys make it fast. Use for a small catalog (under 30). Needs real arrow-key and button access, no autoplay; if one rotates anyway, a pause button, and a live region only while it has focus. Never hide the only copy of key content in slides: also add single-pointer prev and next buttons, since swipe alone fails 2.5.1 [Handbook 41].
```css
.rail { display: grid; grid-auto-flow: column; grid-auto-columns: min(70vw, 24rem); gap: 1rem; overflow-x: auto; scroll-snap-type: x mandatory; }
.rail > * { scroll-snap-align: start; }
```
Ref: Stripe Press first screen cycles all 21 books with a "1 of 21" counter; keys B, M and Esc (https://stripe.press).

## 12. Cover frame (head, centre, foot)
Three bands: a short header strip, a vertically centered statement, a short foot strip with the secondary facts. Why: the strips frame the statement and hold what would otherwise float. This is Every Layout's Cover.
```css
.cover { display: flex; flex-direction: column; min-block-size: 100svh; padding: var(--gap); }
.cover > * { margin-block: var(--gap); } .cover > :first-child { margin-block-start: 0; } .cover > :last-child { margin-block-end: 0; }
.cover > .centre { margin-block: auto; }
```
Ref: https://every-layout.dev/layouts/ (the Cover illustration; code is in the paid edition).

## 13. Overlap composition
Two or three elements share grid cells and overlap on purpose: type over the edge of an image, a caption crossing a photo. Why: overlap makes depth without shadows. Use with 1 strong image and 1 strong word. Avoid on small screens: stack and drop the overlap.
```css
.hero { display: grid; grid-template-columns: repeat(12, 1fr); }
.hero__img { grid-column: 4 / -1; grid-row: 1 / span 6; }
.hero__title { grid-column: 1 / 8; grid-row: 4 / span 3; z-index: 1; }
```
Ref: Jen Simmons, Study of Overlap (https://labs.jensimmons.com/).

## 14. Vertical spine
A rotated title or label runs along the left edge in `writing-mode: vertical-rl`; the content sits in the remaining column. Why: uses the vertical axis, makes a signature. Use for one word, never for sentences. Slop trap: rotated small caps label (banned as a kicker); keep it the real title at display size.
```css
.spine { writing-mode: vertical-rl; rotate: 180deg; font: 500 clamp(4rem, 14vh, 10rem)/1 var(--display); }
```
Ref: Jen Simmons, writing-mode studies (https://labs.jensimmons.com/).

## 15. Text wraps the image shape
Body text flows around a cut-out circle or polygon of the subject via `shape-outside`. Why: text and image share one outline. Use with a true cut-out photo you have the license for. Avoid for rectangular photos.
```css
.hero__fig { float: inline-start; inline-size: 40%; shape-outside: circle(50%); clip-path: circle(50%); shape-margin: 1rem; }
```
Ref: Jen Simmons shapes studies: Tomato, Egg, Grapes (https://labs.jensimmons.com/).

## 16. Document-as-hero
The page opens as the artifact itself: a ledger sheet, a spec page, a manual spread, a receipt. Why: the format proves the craft. Use when the product's world is a document type. Slop trap: a skeuomorphic paper texture with a drop shadow; use the real structure (rules, columns, numerals) in flat color.
```css
.sheet { display: grid; grid-template-columns: [margin] 8ch [body] 1fr; max-inline-size: 70rem; margin-inline: auto; font-family: var(--serif); }
.sheet > h1 { grid-column: body; font-weight: 500; }
```
Ref: Are.na is set as a plain numbered document in its hero (link above).

## 17. Poster subject (the subject leaves the frame)
One striking subject, big enough that the frame crops it or one long part of it (silk, ribbon, cable, light rays, glass tubes, a splash, petals) sweeps off an edge, under one named light, on a quiet textured field, with big type tied to the subject. Why: a poster reads in one glance, and the type and the picture lock into one object. Use for products, places, people and culture with a real photographed subject; effects from `motion/hero-effects.md` go on top (grain gradient, rays, depth parallax). Avoid for SaaS (use form 2), for a subject with no photograph (leave the slot empty and report it: never an AI-generated image), and for a list or a number.
Slop trap: a whole product floating mid-frame with a margin all round in even light (a catalogue shot); a product glowing in an empty dark field; a small figure in a wide scene; a flat digital field; fire or lava as decoration.

Composition rules, each from a failure:
- **One subject, cut or sweeping.** Either the frame crops it, or one long part crosses the frame and leaves. Motion works when shot as a poster: one dancer mid-leap filling the frame on a plain field or stage. Never a small figure in a wide scene. A live 3D subject (a planet, a product model) counts when the poster is rendered from that scene (`motion/webgl-scene-host.md`); beside a text column at 16:9 it stays whole (radius 0.30 of the height, centre at 0.76-0.80 of the width ends at 0.97), so the crop comes from the phone layout, where it fills the top half alone.
- **A named light.** Pick one and write where it falls; light nobody named comes out soft and even, the catalogue look.

| Light | For | Gives |
| --- | --- | --- |
| Two coloured gels, one each side | faces, glossy products, technology | colour that models the shape; the stronger gel is the accent |
| God rays through haze | wellness, hospitality, craft | shafts the subject stands in; the light carries the accent |
| Hard on-camera flash | fashion, food, anything mid-splash | frozen motion, crisp cast shadow, real skin |
| The product's own glow as the only light | products that light up or sound | a dark field lit by the subject; give the glow a shape that crosses the frame, never a halo round a centred product |
| One stage spot on a dark stage | dance, theatre, music | the figure lit, the stage falling to dark |
| Light through the accent material | glass, liquid, silk, petals | the accent glowing from inside |
| High sun, hard shadows | outdoors, sport, travel | deep sky, crisp shadows, water or snow catching light |

- **A quiet field of a real material from the brand's world**: limewash, handmade paper, plaster, linen (wellness, craft, hospitality); brushed aluminium, fluted glass, matte ceramic (technology); enamel, risograph ink, waxed paper, glazed tile (food); studio paper with a cast shadow, vinyl, velvet (fashion); snow grain, sandstone, rubber (sport); halftone print, gallery plaster (culture). Flat colour is the first thing that looks generated.
- **Type tied to the subject.** Choose by what the subject does:

```
Gives off light (sun, screen, neon, molten metal) -> its light falls on the letters, the lit word takes the accent
Sweeps across the frame (silk, ribbon, cable, dancer) -> passes in front of some letters, behind others
Made of a striking material (gold, chrome, glass, liquid) -> the material runs into the letters, or one word takes its colour
Stands still and carries the page (portrait, sculpture) -> the headline sits clear of it, big, one word in the accent
None of these -> one giant word behind it, split in two colours by a shape from its world
```

- **Type face by trade.** Calm, luxury, craft: high-contrast serif, light weight. Technology, hardware: wide extended heavy sans in two colours. Tools, software, agencies: heavy grotesk in sentence case, last word in the accent. Food, drink, festivals: one ultra-condensed giant word split in two colours by a shape. Fashion, dance, culture: tall condensed italic serif, the subject between its words. Sensual products (audio, fragrance, beauty): a script word in the accent over a refined serif.
- **Type behind the subject, evenly spaced.** Set the headline as if the subject stepped in front afterwards: with the subject removed the letters sit at even, tight spacing. Never open a gap for a head. The subject hides at most one letter of a word that stays readable (the middle V of VIVID), so make the letters about the subject's width; an L that loses its foot reads as I. A letter in front of the subject by accident reads as a mistake.
- **One bold accent on the subject, 15 to 30% of the frame.** 120 to 180 degrees around the wheel from the other two colours (75 at the very least), the most vivid colour on the page, spilling from the subject's own light, paint or material onto one headline word. The field keeps at most 55% of the accent's chroma (about 0.11 under a 0.2 accent): a cobalt wall behind an orange sun makes two loud colours and neither leads. Hot against cold pops hardest: orange on navy, gold on midnight, pink on black, lemon on slate. A two-colour subject halves the accent; a thin line or small object of it leaves the page flat. Two exceptions: tonal (the accent is the light itself in the field's colour family, at least 1.8 times the chroma and 0.3 lighter than the field) and loud-field (the field is the product's own colour at full strength; the accent differs by 0.2 in lightness and sits on what holds the product).
- **Small type is real and readable.** A wordmark, three to five nav links, one button, at most three captions that each carry information (a date, a spec, a price, a place); slogans in four corners say nothing. Small type reaches contrast 4.5:1 on its ground; an accent-filled button label follows the same rule, else outline it.

Layout names for this form: left-headline (headline fills the left half, subject the right), word-behind (one giant word full width, subject in front), split (headline split across the frame, subject between its words), centred (symmetrical, headline above or below), vertical (headline vertical or on a curve beside the subject), macro (extreme close-up filling the frame, headline over a quiet part of it). The first two are the default of every generator, so across several heroes at most half share a layout.

Build: every layer is HTML and CSS, so the content reads without script; the subject is a real photograph with an alpha cut-out (credited, `foundations/images.md`), the word behind it is live text between the field and the cut-out.

```css
.poster {
    position: relative;
    display: grid;
    min-height: 88svh;
    overflow: clip;
    isolation: isolate;
    background: var(--field);
}

.poster > * {
    grid-area: 1 / 1;
}

.poster__word {
    align-self: center;
    justify-self: center;
    margin: 0;
    font: 800 clamp(6rem, 24vw, 22rem) / 0.8 var(--display);
    letter-spacing: -0.04em;
    color: var(--second);
}

.poster__subject {
    z-index: 1;
    align-self: end;
    justify-self: center;
    inline-size: min(78%, 62rem);
    margin-block-end: -10svh; /* the frame crops it */
}

.poster__ui {
    z-index: 2;
}
```

Check: the stranger names the offer from the picture, the wordmark and the button (nav and button in the trade's own words); a hero that hides what the business sells behind a metaphor fails; at 320 px the accent still reads bold. Ref: none opened; the rules come from award-style hero studies, measured on 21 heroes for the colour formula.
Adapted from charles-hero-mockups by Charles Liu (MIT), composition rules only.
