# Tokens

Starting values for each pass. When the project already has a good system, keep its values and only fix how they are used. These are starting points, not a house style, so let the direction move them.

## Spacing scale

4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128

- Inside a control: 4 to 12
- Between related items, like rows in a list: 2 to 8
- Between groups, like a label and its list or two cards: 12 to 24
- Between sections: 32 to 64, landing sections 80 to 128
- Padding by density: compact panels and sidebars 16, cards 20 to 24, page edges 24 to 32
- Row heights: 32 compact, 36 default, 40 to 44 or more on touch, the size a finger hits without aiming
- Hero: 96 to 128 from the navigation to the headline on desktop, 48 to 64 on mobile

## App layout

- Sidebar 240 to 280 wide, content fluid with page padding 24 to 32, capped around 1600 to 1760 (16:9 screens first).
- Top bar or page header 56 to 64 tall.
- Navigation rows 32 to 36, gap 2 to 4, section labels 24 above and 8 below.
- Stat cards in a row share one height, usually 3 or 4 compact cards per row on desktop, numbers only.
- The main chart spans at least two thirds of the content width and is 280 to 360 tall. A second data block next to it is a list or table, narrower, not another chart.

## Neutral ramps

For apps and dashboards use graphite, or a ramp just as grey, for every surface. For landing pages pick the ramp whose tint matches the world in the direction. Warm suits paper, wood, food, craft and anything human. Ink suits night, sky, water and anything technical. You can tint your own ramp the same way, keeping saturation very low, so a surface never reads as a color on its own.

### Dark

| Role | Graphite | Warm | Ink |
| --- | --- | --- | --- |
| Deepest surface, like a sidebar | #0f0f10 | #12110f | #07080d |
| Page background | #141415 | #161513 | #0b0d14 |
| Card | #19191b | #1c1a18 | #11141c |
| Raised, like an active row or input | #232325 | #262421 | #1a1e28 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #ededed | #efe9de | #eef0f5 |
| Secondary text | #a1a1a6 | #aaa398 | #a3a9b8 |
| Muted text and icons | #85858b | #8a847a | #7a8296 |

### Light

| Role | Graphite | Warm | Ink |
| --- | --- | --- | --- |
| Page background | #fafafa | #f7f4ee | #f5f7fa |
| Card | #ffffff | #fdfbf7 | #ffffff |
| Raised, like an active row or input | #f4f4f5 | #efe9df | #eceff4 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #171717 | #1f1b16 | #111827 |
| Secondary text | #525252 | #5e554a | #4b5565 |
| Muted text and icons | #737373 | #7b7266 | #6b7487 |

Muted text is for meta and captions only and stays near 4.5 to 1 on its surface. Body text uses primary or secondary.

### Your own ramp in OKLCH

Three numbers set a ramp from the world in the direction:

- **H, the tint:** the hue of the world's main material, the same on every role. Paper, wood, food, craft and skin sit near H 60 to 85. Night, sky, water and anything technical sit near H 250 to 270. A world with no material of its own gets graphite: any H at C 0.004 or less.
- **C, how much tint:** 0.003 to 0.014 on dark surfaces, 0.002 to 0.006 on light ones, up to 0.02 on text. Never above 0.02 on a surface. Light surfaces get less, because the same chroma shows more near white.
- **L per role:** page 0.19 dark and 0.975 light; card 0.215 and 0.995 (half the page's C); raised 0.255 and 0.945; deepest surface (a sidebar) 0.16 dark; hairline is primary text at 8%; primary text 0.94 and 0.22; secondary 0.72 and 0.44; muted 0.645 and 0.52.

With these steps muted text keeps 4.6:1 or more on every surface, secondary 6.3:1 and primary 13:1 in both modes. Move L only after measuring again: muted text is the first thing to fall under 4.5:1. The surface steps are what make cards and raised rows read without borders. A warm light page is the cream default of generated screens: use the warm light ramp only when the world really is paper, food, craft or skin.

## Status colors

Fit success, warning and error to the page's palette; a stock green and red on a tinted page reads as borrowed.

1. **Hue:** stay in the band people read without thinking: success H 140 to 160, warning H 70 to 90, error H 20 to 35. Within the band, turn toward the palette's own hue by up to 15 degrees when that keeps the meaning. Real-world meanings win: a delay can be amber on a blue page, and an error never turns blue to match a blue brand.
2. **Lightness and chroma:** take the accent's L and C, or start from L 0.55, C 0.13 on light pages and L 0.74, C 0.12 on dark ones; lower C toward 0.10 in calm worlds.
3. **Check:** a status mark keeps 3:1 against its surface, status text 4.5:1 (on light pages L 0.50 or darker for text set in the color itself).

Fallback when the palette gives nothing: positive #4cc38a on dark and #16a34a on light, negative #e5484d on dark and #dc2626 on light.

## Several hues

A chart, a set of tags or a map that needs several hues gets one L and one C and a changing H, so none looks heavier than another. Shades of one hue change L and keep H, with C eased off near white and black. A second theme of the same palette changes H and keeps L and C.

## Accent

- Keep a real brand color. A violet to blue or any other hue to hue glow gradient is slop, not a brand color, unless the user says otherwise.
- Without a brand color, take it from the world. Warm worlds suit amber, coral or ember orange (H 30 to 70). Cool worlds suit cobalt, teal or a clear sky blue (H 200 to 260). Natural worlds suit moss or sage (H 120 to 150). Avoid the purple to blue family unless the brand really is purple.
- Text on the accent reaches 4.5 to 1 contrast. Darken the accent (lower L, keep H and C) or use dark text when it does not. The accent set as text on a light page needs the same 4.5:1: use a darker shade of it there.
- The accent covers a few percent of the screen, like the primary action, the selection and one key figure.

## Buttons

- Hero buttons 44 to 48 tall, navigation buttons 32 to 36, padding 16 to 20 on the sides.
- Primary on dark: an off white from the ramp with dark text, or the accent. Primary on light: the primary text color as a fill with white text, or the accent.
- Secondary: the raised surface with a hairline, primary text.
- A soft top highlight like `inset 0 1px 0 rgba(255,255,255,0.12)` on dark buttons gives depth without a glow.
- All states of one control share one box size (same border width, transparent when not drawn, same padding), so selecting or disabling it moves nothing. [ustwo 101]

## Type families

Names go stale: the families every model reaches for are the template look. Walk this each time, then use the table only as a starting list (`foundations/typography.md` has the wider one):

1. Write the character from the direction as two or three concrete words.
2. Find the type the product's world already uses: the lettering on its objects, paperwork, signs and screens. That is where a face with a reason comes from.
3. Write down the first family that comes to mind and any family you would pick for any project. Rule both out.
4. Use one family, or two that are clearly distinct (a serif with a sans, a wide display with a plain text face). A second family gets one job, like headlines or figures.
5. Check it at the real size: figures need tabular numbers, the interface face needs a 400 and a 500 weight, and every glyph the copy uses must exist.

All of these are free, and a partner can come from any row.

| Character | Interface family | Optional partner |
| --- | --- | --- |
| Precise, technical, calm | Geist, Inter, IBM Plex Sans | Geist Mono, IBM Plex Mono, JetBrains Mono for figures and meta |
| Warm, friendly, human | Instrument Sans, DM Sans, Figtree | Newsreader or Young Serif for the hero headline only |
| Editorial, literary, crafted | Inter or Instrument Sans for the interface | Newsreader, Gloock or Fraunces for headlines |
| Playful, bold | Space Grotesk, Bricolage Grotesque | a mono for small labels |

A display serif belongs to large headlines only, never to labels or buttons.

## Type scale

| Use | Size | Line height | Weight |
| --- | --- | --- | --- |
| Small labels, meta, counts | 12 | 16 | 400, mono welcome |
| Secondary text, captions | 13 to 14 | 20 | 400 |
| Body, nav items | 14 to 15 | 20 to 22 | 400 to 500 |
| Logo wordmark | 16 to 18 | 1 | 500 to 600 |
| Hero subhead | 18 to 20 | 28 to 30 | 400, secondary color, at most 36rem wide |
| Card figures | 28 to 32 | 1 | 500, tabular |
| Page title | 28 to 36 | 1.15 | 400 to 500 |
| Hero headline | 56 to 72 desktop, 36 to 44 mobile | 1.02 to 1.08 | 400 to 500 |

Letter spacing is 0 for anything under 16px, slightly positive like 0.01em is fine for small muted text. Display text from 40px can go to -0.02em, and from 56px to -0.03em.

## Radius

| Element | Radius |
| --- | --- |
| Keycap, tag, small button | 4 to 6 |
| Row, input, button | 8 to 10 |
| Card | 12 to 16 |
| Panel or window | 14 to 20 |

Nested radius: inner = outer - padding - border width, never below 4. A 16px card with 8px padding holds items with an 8px radius.

## Icons

One set, at one size (16 or 18px) and one stroke that matches the text beside it (about 1.5px next to 400 to 500 weights), in the muted or secondary text color, in an icon box of one width, 8 to 10px from its label. Pick the set by the character: rounded ends for soft products, square ends and sharp corners for exact ones. lucide is the stand-in when nothing fits; lucide at its default stroke in every project is the tell, so choose on purpose (Phosphor, Tabler and Remix all have other weights and corners).

## Depth

- Dark: surface steps plus a hairline. An active row can carry `inset 0 1px 0 rgba(255,255,255,0.12)` as a top highlight.
- Light: `0 1px 2px rgba(0,0,0,0.05)` for small things. Floating ones stack faint layers whose offset and blur double, because one big blur reads as a smudge:

        box-shadow:
            0 2px 2px rgb(0 0 0 / 0.04),
            0 4px 4px rgb(0 0 0 / 0.04),
            0 8px 8px rgb(0 0 0 / 0.04),
            0 16px 16px rgb(0 0 0 / 0.04);

    Tint them toward the ramp's H, or toward the field's color when a surface floats over one. A window or object floating over an image may keep a soft neutral shadow, also on dark.
- One light direction per project: every shadow, inner highlight and inset uses the same offset angle (top-down is the safe default: x offset 0, y only). Keep the offsets as tokens (`--shadow-y`) so a pasted component cannot bring its own angle. [ustwo 135]

## Motion

Curves: ease-out `cubic-bezier(0.32, 0.72, 0, 1)` for anything entering or leaving, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` for anything already on screen that moves or resizes, the `ease` keyword for hover and color. Never ease-in alone: a slow start reads as lag. No bounce on everyday UI. The full decision trees are in `polish.md`.

| Use | Duration |
| --- | --- |
| Hover, press, toggles | 120 to 180ms |
| Tooltips | 125ms |
| Menus, popovers, selects | 150 to 250ms, from scale 0.95 and growing out of their trigger |
| Modals, drawers, sheets, toasts | 200 to 300ms |
| Entrances, layout changes | 300 to 500ms |
| Stagger between items | 40 to 60ms, at most six items |

- Rise distance on enter: 6 to 12px. Exits run 20 to 30% shorter than their entrance.
- Press: scale to 0.97 over 150ms, never below 0.95. Surfaces wider than 200px (cards, rows) change background instead, because 3% of a wide surface is a jump.
- Hover only where a real pointer hovers: `@media (hover: hover) and (pointer: fine)`.
- Transition color, background, border, opacity and transform only.

## Right to left

Rules for screens in Arabic, Persian, Urdu or Hebrew, or any screen with `dir="rtl"`. Read this before the passes; where it differs from them, it wins. Most right-to-left slop is a left-to-right screen with the words swapped: fix the direction first, then run the passes.

### Direction

- The root carries `dir="rtl"` and the right `lang` (`<html lang="ar" dir="rtl">`). Without them the browser aligns text left, picks the wrong fallback fonts and breaks punctuation at line ends.
- Logical properties everywhere so the layout flips by itself: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`. A hard `left`, `right`, `ml-*`, `mr-*` or `text-left` breaks in the other direction.
- The whole screen mirrors: sidebar on the right, logo top right, the primary action of a pair first from the right, back arrow pointing right. Progress bars, sliders and steppers fill from the right.
- Never flip a container with `transform: scaleX(-1)`: it mirrors the text inside.

### Icons and mixed text

- Mirror icons that show direction or order: back and forward arrows, breadcrumb chevrons, undo and redo, list indent, reply, send, sidebar toggle. Keep real objects and universal signs: play and pause, clock, checkmark, search glass, phone, download arrow, logos, anything with Latin letters.
- Mirror on the icon only: `[dir="rtl"] .icon-directional { transform: scaleX(-1) }`, or use the opposite icon of the set.
- Latin words, numbers, code, emails and links inside an Arabic sentence go in `<bdi>` (or `unicode-bidi: isolate`), so `v2.1` does not drag the punctuation around it.
- Signed numbers like `+12%` go in `<bdi dir="ltr">`, or the sign jumps to the far side. What people typed (names, titles, searches) goes in `<bdi>`; put `dir="auto"` on an inline element, never on a table cell or block.
- Fields for email, URLs, phone numbers and codes stay `dir="ltr"` with `text-align: end`.

### Numbers and type

- One digit system per screen: Western (0 to 9) for North Africa and technical products, Arabic-Indic for the Gulf, Egypt and traditional or religious ones, Persian forms when Persian comes first. Never mix. Format with `Intl.NumberFormat` (`"ar-EG"`, `"ar-SA"`, or `"ar"` with `numberingSystem: "latn"`), never by hand. Keep `tabular-nums`; a column of figures aligns to its end, the left edge.
- Choose a family drawn for the script, with real weights and a Latin partner from the same design, so mixed lines keep one texture. A Latin family falling back to a system Arabic font gets fake bold and fake italic. Walk the steps in Type families with the script's own lettering as the world: a Naskh face for literary, traditional or religious products; Urdu reading text in a Nastaliq face.
- Cairo or Tajawal on every element at every weight is the Arabic default nobody chose: keep it only as a real brand.
- Letter spacing on Arabic is always 0, display sizes included: tracking pulls joined letters apart. No capitals, no italic: hierarchy from size, weight and color.
- Arabic looks smaller than Latin at the same size: body 15 to 17, captions no smaller than 13. Dots and vowel marks sit above and below the line: line height 1.6 to 1.8 for body, 1.3 to 1.4 for headings.
- No justified interface text, no tatweel (U+0640) stretching words. Align to the start.

### Copy and quotations

- Arabic punctuation (comma U+060C, semicolon U+061B, question mark U+061F): no space before, one after. Pick one quote style and keep it.
- The Copy pass holds: no exclamation marks, no greeting headline, no period on labels and buttons, short labels. Arabic hype counts as hype (revolutionary, magical, amazing, limitless, the best ever, at the press of a button, AI-powered): say what the thing does. Copy that reads translated, with English word order or a different register in every label, is rewritten in one register: Modern Standard Arabic for most products, a dialect only when the brand really speaks it.
- Quranic verses, hadith, poetry and other quotations are copied exactly from a verified source with their marks, never rewritten, cut mid-verse or invented. Placeholder scripture gets real text from a source the user names, or an empty slot and a note in the report. Set it in a face made for reading it (a mushaf font for Quranic text), apart from the interface family, with no gradient, glow, outline or animation. A verse ends with the end-of-ayah mark U+06DD and its number in the screen's digits, never a glowing pill.

---

Part of unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Keep this credit in copies and adaptations. OKLCH ramp recipe, status colors, several-hues rule, type-choosing steps, icon-set rule, layered shadows and the Right to left section adapted from charles-unslop by Charles Liu (MIT repository; the skill itself CC BY 4.0).
