# Page grammar: grids, reading, wayfinding, print effects

The working rules of a page that the other foundations do not hold: how a grid is built and broken, how much text against image, how people find their way, how long they look, French typesetting, and which print effects translate to the screen. Grid scales and CSS are in `grid-and-space.md`, type scales and fonts in `typography.md`. Sources: Ambrose and Harris, *The Fundamentals of Graphic Design* (AVA 2009), chapters 2, 4 and 6 and the glossary (PDF page numbers in brackets); a French introductory course "Design graphique, quelques bases" (author unknown, slide numbers). Notes are reworded.

## 1. The grid

- **Anatomy** [63]: column, gutter, top margin (running heads), bottom margin (folios), outer margin, inner margin, baseline grid, picture box, text block. Text and images snap to the same baselines; on the web, a baseline unit (4 or 8px, or the body line-height) and image heights in its multiples.
- **Equal columns, merged spans** [slides 26-27]: every column of a grid has the same width; variety comes from spanning several, never from unequal columns invented per section. Choose the column count from the content: image formats, text quantity, the levels of hierarchy.
- **Asymmetric grid** [61]: one narrow column for captions, notes or icons, read after the wide one, which gives left-to-right movement. A wide main column with a margin rail (`minmax(0, 2fr) minmax(0, 1fr)`) for articles and docs. The rail holds optional material only: the main action, required content and navigation stay centre or left, because readers ignored the right margin or took it for advertising; on institution and public-service sites nothing required goes in a right rail. [HLO 12, 94, 95]
- **Symmetric grid** [61]: mirrored pages with the outer margin wider than the inner one to hold notes; Tschichold's 2:3 page set in relative proportions. A calm centred column with a note rail, in `ch` and `%`, for long reading and legal text.
- **Modular grid** [slides 29-30]: modules and gutters merged into blocks of varied size. It suits mixed content (images, figures, short texts), never long reading. `craft/unslop.md` lists the bento grid as a default: use modules only when the content is really heterogeneous.
- **Break it once** [60, 62]: define the grid, then break it on purpose in one place (an image crossing the fold, one pull quote). Rationel kept every image framed in the grid with no full bleed, and got pace from changing image configurations; images crossing the centrefold create tension.
- **Lines of force** [slides 31-32]: one or two horizontal axes at proportional heights (a third, a quarter) where image tops or captions align while their sizes vary. Cards of different heights still read as ordered.

## 2. Composition and reading

- **Text against image** [slides 33-34]: image-led means sensation first, reflection after; an equal share gives both at once; text-led puts reflection first. Landing and hero: image-led. Articles and docs: text-led. Product pages: balanced.
- **Composition options** [slides 23-24]: symmetric, asymmetric, full (the whole field covered with detail), empty (one small subject in a large field, which makes it loud), centred, off-frame (the subject cropped by the edge).
- **The eye's path** [slide 22]: decide what is seen first and the route after it; the levers are size, color and position. Eyes and faces always pull attention, so a face goes on the path to the action, gazing toward the content, never off to the side. The National Portrait Gallery posters put the eyes on the thirds and the small text where people stop to read. [133]
- **Zones** (Kress and Van Leeuwen): left holds the given (what the reader knows), right the new, top the promise, bottom the practical detail, centre the most prominent. Claim top left, action or news right, specifics below; mirror in RTL, and break it on purpose (a new item on the left feels familiar). [Jackson 35]
- **Optical centre** sits about 3/8 down from the top, above and left of the geometric centre: put the one element that must stop the visitor there. [Jackson 39] A reviewer can name which of three levers does the work for each focal point: zone, salience (size, color, foregrounding) or framing (lines, gaze toward another element). [Jackson 37]
- **Rules and color blocks** [slide 35]: rules, frames and flat color blocks rank and group content; prefer them to extra boxes and shadows. A scotch rule (thick line over thin) closes a section.
- **Pace** (glossary): the rhythm of text and images through a document is the scroll rhythm of a long page. Insert rests (a full image, an empty band) between dense sections. Vary line height down a block (tighter for urgency, looser for calm), alternate quiet typographic stretches with one near-wordless photograph, and let the page notice time (a return visit after a week says so). [Chimero 77]
- **False bottom**: a horizontal rule or a big blank area near the bottom of the viewport read as the end of the page and people stopped scrolling; keep a visible edge of the next band or a scroll cue on a `100svh` hero. [HLO 42]
- **A gap the reader fills**: a headline that raises a question with enough clues holds attention (what is missing matters as much as what is shown). For a hero or teaser; never for navigation labels or instructions. [Chimero 76]
- **Review with stories**: say what each element does to its neighbour ("that triangle is angry at the squares") when numeric critique runs dry. [Chimero 77]
- **Highlight bars** [24]: Buro X set key words of short phrases on black bars so a sentence reads in beats. A `background` with padding on a span, in a sentence-case line, for an annual report or a campaign.
- **Mirrored pairs** [24, 175]: the same object in the same crop in two states (a man dejected then relaxed over a brick; a small bucket then a large one) tells change without words. Before and after sections as identical frames.
- **Crop that keeps the key shape** [42]: Research Studios cropped "Art" and "Sex" so parts of the letters vanished and stayed readable. A large glyph cropped by its container is fine while the identifying strokes remain.

## 3. Information design

- **Precision first** [119]: dosage, date and place, the amount due. The one figure the reader needs is the largest element; due and paid are told apart by background tint, not only by label; a small chart shows change over time where a sentence would not do.
- **Icons at their smallest size** [119]: draw the set at 16 to 24px, one stroke, one container shape, a label under each (Research Studios' We Are Talented set). A numbered step strip of identical icons for "how it works" (Buro X's bob). [120]
- **Every page is an entry point** [126]: people arrive from search, not from the home page. Each page carries its title, its context and a way to the rest, and the one message to remember appears on every page.

## 4. Wayfinding and dwell time

- **Needed and wanted signs** [129]: signs people need (exits, hazards) are larger, stronger in color and more prominent than signs they want (toilets, shops). On a site: errors, security and destructive actions get the strongest scale and color; routine navigation stays quiet. Never give both the same weight.
- **Two layers of guidance** [131]: Selfridges' totems give big floor numbers and pictograms for people in a hurry and department lists for people who stop, and stand where decisions happen (by the escalators). A quick layer and a detailed layer in the nav, placed at the choice point, plus `aria-current`, breadcrumbs and a site map on large sites.
- **One color ramp per category** [129-131]: Lily Nage steps one pill shape through magenta to violet, one shade per sport, and shows the activity in images rather than the product.
- **Dwell time sets density** [133]: a billboard or a bus side gets one image and a line; a station platform allows more; a train interior allows long text. Heroes, social cards and ad slots: one image, one line, judged in one second. Checkout and docs can be long. In exhibitions, large type reads from across the room and small type makes people come close; edit text into short bursts. [129, 135]
- **Spaces, not pages** [127, 135]: a long page is a walk with an entrance, rooms and exits, a linear narrative with chapters and pace. A distracted reader takes in little: cut the copy and link to the long document.
- **Human scale** [127]: Le Corbusier's Modulor ties dimensions to the body. Targets sized to the finger, key content in the natural reading zone.

## 5. Screens and hardware

- **Pixel estate** [123]: a small screen makes type and images work harder. Base CSS and source order are the narrow baseline (`min-width` queries); the design review and the visual bar start at 1920x1080. Reorder by the measured tasks of `site-plan.md`, never by detected device class. Use simplified logo and image variants (`<picture>`), and choose type with open counters and a generous x-height.
- **Clarity over capability** [123, 126, 143]: a full-color, high-gamut screen is no reason to use every color. Budget for weak hardware and slow networks: the message must survive without heavy images or animation.
- **Intros and idents** [124-125]: a TV ident lasts 5 to 10 seconds. A brand intro on the web stays shorter, is skippable and never blocks the content; only for narrative or entertainment brands.

## 6. Color and image files

- **Describe color by three axes** [158]: hue, saturation (purity, toward or away from grey), brightness (mixing with black or white). Vary one axis at a time for tints, hover states and dark mode, in OKLCH (`color-systems.md`).
- **RGB and CMYK** [157-158, slide 6]: screens add light, print subtracts it. Saturated screen colors may not exist in CMYK: when a brand also prints, record its hex with a CMYK and Pantone pair in the guidelines and supply print variants.
- **sRGB** [159]: export web images in sRGB with the profile embedded. Shoot product photos with a color chart in frame and approve them on a calibrated screen. [160]
- **Avoid pure black** [slide 9]: a near-black (around `#202020` in the course, tinted in the atlas) for dark surfaces and text, never `#000` on `#fff`.
- **Raster and vector** [161-162]: photographs are raster (AVIF, WebP, JPEG), never upscaled, with 2x versions for dense screens; logos, icons and line art are SVG. Keep the vector layer separate when it sits over a photo (Vault 49's *Orange Life*). Keep a layered master and export finals.
- **Root two** [170-172]: ISO A sheets keep a 1:1.414 ratio when halved, so a design scales from A4 to A5 unchanged. A good ratio for poster and card thumbnails, and for print stylesheets and downloadable A4 PDFs.

## 7. Print effects worth translating

Plan any effect with the design, never as a late add-on, and use one per view. [111, 163]

| Print effect | What it does | Screen form |
| --- | --- | --- |
| Emboss, deboss, letterpress | Tone-on-tone relief seen only in light | Inner and outer shadows on a same-color surface; one lit edge `text-shadow` |
| Spot UV over matt | A mark visible only as gloss over a dark image (CRA's lens symbol) | A masked specular layer over one element; gloss works only against matt |
| Matt and gloss stocks | Matt for reading, gloss for photos | No text over shiny gradients; calm off-white behind long text |
| Overprint | Process inks mixing where they overlap (Buro X's butterflies) | `mix-blend-mode: multiply` on cyan, magenta and yellow layers |
| Duotone | Two-color image unifying a series | Gradient map or `filter` plus blend, in the palette's two hues |
| Flood color | Flat color continuing out of a photo (Buro X's Krems) | Full-bleed section in the photo's dominant tone, `mask-image` dissolving the seam |
| Fold-out, die-cut doors | Content revealed in sequence (Corbis fold-out, the Gordon Russell cupboard flaps) | A staged reveal on scroll or click ending on the full composition; a two-door split only when the subject is a cabinet or a door |
| Foil, thermography | Shimmer, raised ink | Light grey metallic gradient on thin type; layered shadows |
| Endpapers | A motif from the cover tying a series together | 404 page, loading state, footer and email template reuse one brand motif |
| Loose leaves, belly band | A set that also works as separate pieces | Cards that stand alone and as a collection; a band label across a card |

Moire from fine regular patterns also happens on screens: use irregular dots or light noise rather than a fine regular grid. [169]

## 8. Type rules from the course and the book

- **Never stretch type** [slide 13]: no `transform: scaleX` on text; use a real condensed or wide cut, or the `wdth` axis. No faux styles: `font-synthesis: none` and real italic files. [43]
- **At most three families**, hierarchy from size, color and weight of one family; a single family can carry a whole hierarchy. [slides 14-15]
- **Check accents and weights before adopting a face** [slide 15]: a display font missing accented glyphs drops letters from French text. Load `latin-ext` with `next/font`.
- **Classification as vocabulary** [44, slide 12]: Vox-Atypi (humanist, garalde, transitional, didone, slab, lineal, incised, script, handwritten, blackletter). High-contrast didones (Bodoni) break at small sizes: display only. Garaldes and transitionals hold body text. Slabs give a sturdy newsprint tone. Never pair two faces of the same class.
- **Alignment** [slide 16]: left-aligned body text; justify only with `hyphens: auto`, a correct `lang` and a wide enough measure, since rivers appear otherwise; centre only short lines. Left-aligned is the default for UI and narrow columns; justification is an editorial exception with hyphens and a wide column. On public-service and plain-language pages keep body left-aligned (WCAG 1.4.8, AAA, forbids full justification), under 80 characters per line, with line height 1.5 or more for long-form text. [Handbook 93]
- **Tracking and leading as effects** [37]: colliding letters and overlapping lines read as an effect, never as text setting; `line-height` below 1 only on short display lines.
- **French ortho-typography** [slide 20]: a narrow no-break space (U+202F) before `;`, `!` and `?`, a no-break space (U+00A0) before `:` and inside French quotation marks; none inside parentheses and brackets. Capitals keep their accents: an unaccented capital can change the meaning (ÉLÈVES are pupils, ÉLEVÉS means raised; LE POLICIER TUÉ is not LE POLICIER TUE), and `text-transform: uppercase` keeps the accents only if the source text has them. Never hyphenate a proper noun, a number, or next to an apostrophe. Put the spaces in the source strings or a formatting helper, since wrapping a lone `?` to the next line is the common defect.

## 9. Glossary worth using

Counter (the open space inside a letter: keep it open at small sizes), legibility (letters told apart) and readability (text understood), typographic color (the grey a text block makes from weight, spacing and letterforms), measure, x-height, true italic and oblique, typogram (letters arranged so their shapes say the meaning), broadside (text turned 90 degrees, sparingly), juxtaposition, trompe l'oeil, type detailing (spacing, line breaks, widows: `text-wrap: pretty`). [glossary, 179-190]
