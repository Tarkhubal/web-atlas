# World sparks

Thirty compact style directions borrowed from real objects and trades. Each is a starting point, not a full style file: world, two open fonts, a palette, layout rules, three details, motion, fit. The last six (Plate Room to One-Object Wink) come from print-poster looks and add an Images line: their picture is the design, so it must be a real, licensed file (`foundations/images.md`), never generated; with none found, leave the slot empty and say so. Uppercase appears only where the borrowed object really is uppercase (a stamped label, a form field); never as a decorative label above a title. Check palette contrast before use (4.5:1 for text). When a spark is used in a real project, promote it to its own file in styles/. Source: a DeepSeek V4.1 ideation pass, 2026-11-28, reviewed by the lead.

### Airline Dispatch Desk
- World: Flight release paperwork, dispatch desks, weather teletype, enroute charts clipped to a board.
- Type: Display: Barlow Semi Condensed 600 at 44/0.95 and 28/1.0; Text: IBM Plex Mono 400/500 at 14/1.55, field labels 11/1.2.
- Color: Form paper #F3F1E8, ink #172126, rule gray #8C9A9E, alert amber #B86A00, dispatch green #2F6B4F, weather blue #245A8D.
- Layout: A 12-column flight-strip grid with a wide data field and a narrow weather rail; every block snaps to an 8px baseline.
    Tables run full width with fixed columns and no cards, so comparison stays fast under pressure.
- Details: Double hairline rules between operational sections; boxed all-caps field labels; status stamps drawn as outlined rectangles with tabular numerals.
- Motion: Status rows flip vertically in 180ms with cubic-bezier(0.2, 0.8, 0.2, 1); weather icons crossfade in 120ms. No ambient motion.
- Fits / avoid: Logistics, travel status, infrastructure monitoring, operations dashboards. Avoid luxury retail, slow editorial, and children's products.

### Freight Yard Waybill
- World: Railroad waybills, chalk marks on boxcars, car cards, carbon paper, and a yard office clipboard.
- Type: Display: Special Elite 400 at 38/1.05; Text: Libre Franklin 400/600 at 16/1.55, ledger labels 11/1.2.
- Color: Kraft #C9B18C, ink #25211C, stamp red #A33A2B, faded blue #36566B, chalk #F4EFE4.
- Layout: Four-column ledger blocks with a dominant left edge and a deliberately empty right margin for stamps and routing notes.
    Content reads top to bottom like a waybill, with tear-line separators instead of floating cards.
- Details: Dotted tear lines; carbon-copy tint blocks behind totals; checkbox glyphs and route codes in the margin.
- Motion: Stamps press in with scale 1.04 to 1 over 120ms; section changes slide 240ms with cubic-bezier(0.25, 0.1, 0.25, 1).
- Fits / avoid: Supply chain, industrial software, archives, freight marketplaces. Avoid health, beauty, and high-frequency trading interfaces.

### Pharmacy Label
- World: Independent pharmacy labels, pill bottles, auxiliary warning stickers, folded patient leaflets.
- Type: Display: Public Sans 700 at 32/1.1; Text: Space Mono 400/700 at 15/1.6, warning labels 12/1.3.
- Color: Label white #FBFAF5, ink #16211E, safety orange #B9541C, warning yellow #F2C14E, clinical green #2E6B57, pale blue #DCE8E6.
- Layout: A narrow centered column capped at 680px, divided into left-aligned label blocks and strong horizontal rules.
    A strict 8px grid keeps dense instruction text calm; no sidebars compete with the main directions.
- Details: Rounded label corners with a 2px border; warning icon row above directions; lot number and expiry set in microtype.
- Motion: Label edges lift 2px on hover over 160ms; leaflet sections unfold in 220ms with ease-out. Respect reduced motion.
- Fits / avoid: Healthcare, telehealth, supplements, insurance, civic services. Avoid fashion, nightlife, and speculative finance.

### Botanical Herbarium
- World: Pressed specimens on mounting paper, handwritten labels, herbarium cabinets, field presses.
- Type: Display: Cormorant Garamond 400/600 at 64/0.95 and 36/1.05; Text: Karla 400/500 at 17/1.6, captions 12/1.3.
- Color: Mount paper #F2EBDD, ink #2B2A24, faded green #5E6F4E, oxblood #7C3A33, sky #A9BCC4, pencil #7A7468.
- Layout: An asymmetric 5/7 split with the specimen plate on one side and the label text on the other; generous outer margins.
    A 24px baseline governs body copy; captions sit on hairlines rather than in boxes.
- Details: Latin binomials in italic; accession numbers in the upper corner; deckled paper edge and faint leaf impressions.
- Motion: Specimen crossfades run 600ms ease-in-out; caption reveals take 300ms. Never animate the specimen image itself.
- Fits / avoid: Botanical commerce, gardens, herbal medicine, slow travel, education. Avoid fintech dashboards and urgent alerting.

### 1970s NASA Manual
- World: Apollo-era technical memoranda, ring binders, blue-line drawings, punched margins, and figure captions.
- Type: Display: Jost 500/700 at 48/0.95; Text: IBM Plex Mono 400 at 15/1.6, captions 11/1.3.
- Color: Manual paper #EFEDE3, ink #1C2328, signal red #A6402F, blueprint blue #2E5C7A, gray #8D928C, highlight yellow #E8C547.
- Layout: A two-column technical report with a wide left margin for section numbers and full-width figures with captions.
    A 12-column grid holds the page, but figures may break the text column and bleed to the outer margin.
- Details: Decimal section numbering; thin boxed tables; punched-hole marks in the margin; caution stripes used only for warnings.
- Motion: Technical figure lines draw on over 700ms with cubic-bezier(0.16, 1, 0.3, 1); tabs slide 180ms.
- Fits / avoid: Deep tech, aerospace, research, developer documentation, engineering products. Avoid food, wellness, and children's learning.

### Riso Zine
- World: Two-color risograph zines, punk flyers, community arts centers, misregistered ink, and cut-and-paste captions.
- Type: Display: Anton 400 at 72/0.9 and 40/0.95; Text: Archivo 400/600 at 16/1.55, captions 12/1.2.
- Color: Newsprint #F0E9DA, ink #1E1A17, fluorescent pink #FF4F79, riso blue #1F5FBF, yellow #F4C430.
- Layout: A broken six-column grid with intentional 2px to 4px misregistration and occasional 1-degree text rotation.
    Images bleed off one edge; captions sit sideways or at the foot, but the reading column stays intact.
- Details: Halftone dot texture; overprint multiply on overlapping ink; crop marks; hand-drawn arrows and correction slips.
- Motion: Image hover shifts 2px with a color ghost over 120ms in steps(2); section wipes take 220ms. Keep loops brief.
- Fits / avoid: Music, arts, indie publishing, events, streetwear. Avoid banking, medical, and enterprise admin.

### Nautical Chart
- World: Admiralty charts, depth soundings, compass roses, tidal notes, and Notice to Mariners corrections.
- Type: Display: Libre Caslon Display 400 at 44/1.0; Text: Barlow Condensed 400/600 at 16/1.5, chart labels 11/1.2.
- Color: Chart cream #F4EEDC, ink #1F3A44, depth blue #7FA8B8, magenta #B23A6B, buoy green #4E7A5E, sand #D9C9A3.
- Layout: A full-bleed chart field where content follows coastlines and shipping lanes rather than a visible column grid.
    Tide tables and notices sit in a fixed right rail; margins hold soundings and source notes.
- Details: Microtype depth soundings; a compass rose as a repeated anchor; dotted shipping lanes and hairline bathymetric contours.
- Motion: Chart layers parallax 5px to 10px over 400ms ease-out; route lines draw over 900ms. Reduce or remove both on small screens.
- Fits / avoid: Travel, sailing, logistics, climate, mapping. Avoid dense forms, legal documents, and fast checkout flows.

### Letterpress Job Shop
- World: Metal type cases, job tickets, ink swatches, Vandercook proofs, and pressroom notebooks.
- Type: Display: Fraunces 600/700 at 56/0.95 and 34/1.0; Text: Source Sans 3 400/600 at 16/1.6.
- Color: Cotton paper #F5F1E6, black ink #191714, vermilion #B23B2E, ochre #C58B2A, slate #44505A.
- Layout: A generous single reading column of 66 characters, with display lines locked into a 12-column frame.
    Deep indents and rule-separated sections create asymmetry without floating cards.
- Details: Subtle paper impression on display type; small typographic ornaments; job number and pressman initials in the margin.
- Motion: Display type presses in over 140ms with cubic-bezier(0.2, 0.9, 0.25, 1); underlines grow from left in 180ms.
- Fits / avoid: Publishing, studios, food packaging, weddings, nonprofits. Avoid dashboards, gaming, and complex application UI.

### Museum Accession Card
- World: Natural history specimen tags, catalogue cards, archival boxes, and collection drawers.
- Type: Display: Newsreader 400/600 at 38/1.05; Text: IBM Plex Sans 400/600 at 16/1.55, metadata 12/1.3.
- Color: Card stock #F6F0E2, ink #232323, archival green #3F5D50, faded red #8E3B32, graphite #6B6A64.
- Layout: Card-shaped modules on a strict 8pt grid, each holding a 4:3 image and a key-value metadata block.
    A large accession number anchors the page; rules separate fields instead of shadows.
- Details: Punched hole at the foot; accession number in the upper corner; typewritten field labels and a thin double rule.
- Motion: Cards flip 260ms to reveal metadata; drawers slide 300ms ease-out. Do not bounce or overshoot.
- Fits / avoid: Archives, museums, research, membership, cultural nonprofits. Avoid high-energy commerce and gaming.

### Surveyor's Plat
- World: County survey plats, legal descriptions, aerial parcel maps, courthouse record books.
- Type: Display: Bitter 500/700 at 40/1.0; Text: Archivo 400/600 at 16/1.5, parcel labels 11/1.3.
- Color: Plat paper #F3EFE3, ink #23241F, parcel red #A9483B, survey blue #3B6478, highlight yellow #E7CF74.
- Layout: Map-first composition with an inset deed panel; parcel lines set the rhythm, not a generic card grid.
    A fixed north arrow and scale bar sit outside the content flow like map furniture.
- Details: Dashed parcel boundaries; bearing and distance labels; recording stamp; faint graph-paper texture.
- Motion: Parcel fills highlight in 180ms ease-out; map pans with a 300ms settle. Avoid continuous drift.
- Fits / avoid: Proptech, land, legal, agriculture, local government. Avoid beauty, media, and playful consumer apps.

### Seed Catalogue
- World: Heirloom seed packets, market-garden catalogues, variety trials, and packing shed shelves.
- Type: Display: Young Serif 500 at 44/1.0; Text: Work Sans 400/500 at 16/1.6, packet labels 11/1.25.
- Color: Packet cream #F1E6CE, ink #2A2B1F, tomato #B6432F, marigold #D99A2B, leaf #45613C, soil #6B4E3D.
- Layout: A three-column catalogue where each variety is a bordered packet with an image plate and a small cultivation table.
    Rows align across packets on an 8pt grid; the growing calendar spans full width beneath.
- Details: Botanical woodcut illustration; "DAYS TO MATURITY" band; lot and year stamp; seed count inside a small circle.
- Motion: Packets lift 2px on hover over 160ms; calendar bars grow over 300ms ease-out. No floating animation.
- Fits / avoid: Food, gardening, farm commerce, CSAs, education. Avoid fintech, B2B security, and abstract SaaS.

### Darkroom Contact Sheet
- World: 35mm contact sheets, grease-pencil marks, film canisters, red safelights, and drying lines.
- Type: Display: Archivo Black 400 at 52/0.9; Text: IBM Plex Mono 400 at 14/1.55, annotations 11/1.3.
- Color: Photo black #101010, paper #E8E2D4, safelight red #C8402E, frame gray #3A3A38, grease white #F5F0E4.
- Layout: A 6x6 thumbnail grid with even gutters and wide margins reserved for frame numbers and notes.
    Selected frames get a grease-pencil outline; captions sit below the sheet, not inside the image cells.
- Details: Sprocket holes; film edge codes; chinagraph circles; contact-sheet header with roll and date.
- Motion: Focus rings draw in 150ms; lightbox expansion takes 240ms ease-out. Do not animate image grain.
- Fits / avoid: Photography, film, portfolios, events, music. Avoid healthcare, finance, and long-form text products.

### Observatory Logbook
- World: Telescope logbooks, star charts, dome controls, red flashlights, and pencil notes made at night.
- Type: Display: Spectral 400/600 at 42/1.05; Text: IBM Plex Mono 400 at 14/1.6, coordinates 11/1.3.
- Color: Night sky #0E1621, light ink #D8DEE4, amber #D89B3C, dim red #9E3B32, star blue #6E8FA8, paper #E9E2D2.
- Layout: A dark observing canvas with a paper-colored logbook inset; coordinates and conditions sit in fixed margins.
    The central chart is the anchor, while the reading column stays narrow and quiet.
- Details: Star chart lines; right ascension and declination labels; observing conditions table; punched holes in the logbook.
- Motion: Stars shift opacity from 0.8 to 1 over 4s; log pages turn in 400ms. Provide a no-motion night mode.
- Fits / avoid: Astronomy, science, nightlife, music, developer tools. Avoid family commerce, medical, and bright retail.

### Transit Line Map
- World: Metro and tram line diagrams, station enamel signs, platform indicators: one coloured line, round stations, a marker that says "you are here". Used for an internship site (2026-11-28).
- Type: Overpass (OFL, from Highway Gothic road-sign lettering) 400-800; display 56/1.1 at 800, body 17/1.55; Overpass Mono for numbers (offer no., station index).
- Color: Enamel white oklch(0.982 0.004 250), transit ink oklch(0.24 0.03 262), one line colour taken from the brand (IUT orange #f0583d: fills, dots and a button with ink text, never small text; text accent oklch(0.52 0.17 33)).
- Layout: The line is the process: stations left to right on desktop, top to bottom on phone, each with its label, who acts, and a detail under the current one. Lists are ruled rows (2px ink top rule, 1px rows), panels have a 6px top bar in the line colour.
- Details: Station dots as 5px rings (filled when passed), a "train" marker (ink disc, orange core) on the current station; form steps reuse the same dots.
- Motion: The train travels from the last station this device saw to the current one, once, 480ms on the move curve, fill as scaleX (scaleY on phone); nothing else moves on load.
- Fits / avoid: Processes with ordered steps and several actors (internships, admissions, claims, onboarding, orders). Avoid products without a sequence, where the line becomes decoration.

### Teletype Dispatch
- World: Newsroom wire machines, perforated paper tape, deadline boards, and bulletin slips.
- Type: Display: Courier Prime 400/700 at 44/0.95; Text: Public Sans 400/600 at 16/1.55, timestamps 11/1.2.
- Color: Teletype paper #F4F0E1, ink #1C1C1A, wire red #A33128, signal green #3F6B4F, gray #77736A.
- Layout: One narrow wire column of 58 characters with hard line breaks and a right rail for timestamps.
    Urgent items get a solid black bar; everything else relies on spacing and rules, not cards.
- Details: All-caps datelines; "MORE" and "END" markers; perforated tape strip; monospaced timestamps.
- Motion: Incoming lines reveal in 80ms steps; the ticker moves on an 12s linear loop and pauses on hover. Disable for reduced motion.
- Fits / avoid: News, media, live blogs, monitoring, financial alerts. Avoid calm wellness, luxury, and children's products.

### Paint Chip Fan Deck
- World: Hardware-store paint fan decks, coating swatches, label guns, and color cards on a ring.
- Type: Display: Archivo 600 at 40/1.0; Text: Manrope 400/500 at 15/1.55, chip codes 11/1.25.
- Color: Paper #F7F5EF, ink #1D1D1B, clay #B86B4B, sage #7D8C6A, ochre #C99A3D, slate #4C6E8A.
- Layout: Horizontal bands of oversized color fields, each with a small label block and a punched notch.
    A four-column fan layout keeps chips equal; text sits on white or dark labels chosen for contrast.
- Details: Chip codes and light reflectance values; fan-deck notch; paint drip edge on one hero panel.
- Motion: Chips fan open over 220ms ease-out; labels crossfade in 160ms. Keep swatch colors static.
- Fits / avoid: Design tools, home goods, paint, real estate, fashion. Avoid data-heavy dashboards and legal documents.

### Hardware Bin Label
- World: Old hardware-store bins, stock tickets, galvanized shelves, brass split pins, and handwritten counts.
- Type: Display: Oswald 500/600 at 38/1.0; Text: Public Sans 400/600 at 16/1.5, bin codes 11/1.2.
- Color: Kraft tag #D8C39B, ink #20201D, safety red #B23A2C, bin green #49634B, steel #8A8F8C, paper #F4EFE2.
- Layout: A dense masonry of bin modules, each with a label, count, and price; a strict four-column base grid.
    Heavy top rules and right-aligned numbers make scanning easy without turning rows into generic cards.
- Details: Brass split pins; three-digit bin numbers; handwritten stock counts; perforated tag edges.
- Motion: Stock numbers roll over 200ms; drawers nudge 1px on hover in 120ms. No decorative loops.
- Fits / avoid: Industrial commerce, makers, hardware, inventory tools. Avoid luxury, healthcare, and editorial magazines.

### Sewing Pattern Envelope
- World: 1960s sewing pattern envelopes, tissue pattern sheets, instruction diagrams, and notion-shop racks.
- Type: Display: DM Serif Display 400 at 52/0.95; Text: Karla 400/500 at 16/1.6, size charts 12/1.3.
- Color: Envelope cream #F0E1C8, ink #2B2622, pattern pink #D77A8A, teal #3E7272, mustard #D6A33C.
- Layout: An envelope-front hierarchy with a large illustration panel, title block, and size range on a 7/5 split.
    Instruction diagrams sit in a narrow side rail; tabs and notches replace ordinary navigation bars.
- Details: "VIEW A/B" tabs; size chips; tissue-paper texture; dashed cutting lines and pattern notches.
- Motion: View changes crossfade in 200ms; size selection snaps in 120ms. Avoid elastic easing.
- Fits / avoid: Fashion, craft commerce, DIY, education. Avoid enterprise software, finance, and medical portals.

### Citrus Crate Label
- World: Lithographed California fruit crate labels, packing-house stamps, orchard ephemera, and wooden crates.
- Type: Display: Rye 400 at 54/0.95; Text: Barlow 400/500 at 16/1.55, weight labels 11/1.2.
- Color: Label paper #F4E3BC, ink #23301F, orange #D96B27, leaf #3C6B43, sky #8FB6C4, red #A83B31.
- Layout: A framed label field with a central illustration, arched brand name, and ribbons for grade and weight.
    Outside the label, content returns to a clean 12-column grid so the ornament does not overwhelm reading.
- Details: Lithograph registration marks; gilded border; "NET WT" box; grade stamp and paper grain.
- Motion: The label border draws in 500ms; produce images parallax by 6px on scroll. Stop both under reduced motion.
- Fits / avoid: Food and beverage, farm commerce, grocery, travel. Avoid SaaS dashboards and medical products.

### Library Card Catalogue
- World: Oak card catalogue drawers, typed index cards, date-due stamps, and reading-room pencils.
- Type: Display: Libre Baskerville 400/700 at 36/1.05; Text: Courier Prime 400 at 14/1.55, call numbers 11/1.2.
- Color: Card #F7F1DF, ink #23211D, library green #355447, due-date red #9B3A31, brass #A8843F, shadow #5B554A.
- Layout: Three columns of strict 5x3 cards, each with key-value metadata and a call number in the corner.
    Body reading below uses a 64-character column; deep margins and rules carry the hierarchy.
- Details: Bottom punch hole; due-date stamp grid; typewriter underline; card-edge shadow only at the sheet boundary.
- Motion: Catalogue drawers slide 260ms ease-out; date stamps press in 140ms. No scroll-jacking.
- Fits / avoid: Education, publishing, libraries, research, civic services. Avoid fast commerce, gaming, and entertainment apps.

### Field Notebook
- World: Waterproof field books, pencil notes, soil sample tags, flagging tape, and clipboards in rain.
- Type: Display: Space Mono 400/700 at 36/1.05; Text: Public Sans 400/600 at 16/1.5, sample IDs 11/1.2.
- Color: Waterproof paper #E9E4CF, ink #20251F, grid green #6F7F5C, flagging pink #D94F70, soil #6C5842, sky #6D8FA3.
- Layout: A 4mm grid-paper field with content aligned to squares, plus a sidebar for sample IDs and coordinates.
    Edge tabs mark sections; lists use checkboxes and handwritten-style annotations, not icon cards.
- Details: Grid lines; punched holes; weatherproof paper texture; flagging-tape tab; pencil underline in the margin.
- Motion: Section tabs flip in 160ms; pencil underlines draw in 180ms. Keep motion local and fast.
- Fits / avoid: Field research, agriculture, outdoor, construction, climate. Avoid luxury, beauty, and abstract fintech.

### Chess Scorebook
- World: Tournament scoresheets, algebraic notation, wooden boards, digital clocks, and arbiter stamps.
- Type: Display: Lora 500/600 at 38/1.05; Text: IBM Plex Mono 400 at 14/1.6, move numbers 11/1.2.
- Color: Scoresheet #F1E9D6, ink #1E1D1A, board tan #C9A66B, dark square #4B3A2A, clock red #A03B2F, green #3F5B45.
- Layout: A two-column move list paired with an 8x8 board anchor; every move pair sits on one monospaced row.
    The board and notation share a baseline, so the page reads like a score sheet, not a dashboard.
- Details: Move numbers; check and mate marks; clock times; coordinate labels around the board; tournament stamp.
- Motion: Pieces move in 200ms ease-in-out; clock digits tick in 1s steps. Never animate the whole board continuously.
- Fits / avoid: Games, education, strategy, tournaments, puzzle apps. Avoid healthcare, enterprise forms, and retail checkout.

### Tide Table Almanac
- World: Harbor tide tables, farmer's almanacs, moon phases, sunrise tables, and coastal notice boards.
- Type: Display: Alegreya 500/700 at 42/1.05; Text: Barlow Condensed 400 at 15/1.5, table labels 11/1.2.
- Color: Almanac paper #EEE4CC, ink #233029, tide blue #3E6F82, moon yellow #D9B45B, rust #A6533B, sea green #5C7C69.
- Layout: A calendar grid with tide curves running beneath the days; a right rail carries sun and moon data.
    Daily cells are ruled boxes, dense but airy enough for quick comparison at a glance.
- Details: Tide curve line; moon phase glyphs; sunrise and sunset times; ruled day boxes; paper-pulp texture.
- Motion: Tide curves draw over 800ms ease-out; date cells fill in 120ms. No perpetual wave animation.
- Fits / avoid: Travel, coastal hospitality, agriculture, outdoor, education. Avoid SaaS dashboards and financial trading.

### Butcher Paper Deli Tag
- World: Butcher counters, brown paper, wax pencils, price tags, string, and daily special boards.
- Type: Display: Bebas Neue 400 at 56/0.9; Text: Public Sans 400/600 at 16/1.5, price tags 12/1.2.
- Color: Butcher paper #D8C4A6, ink #231F1B, wax red #A63B32, mustard #D2A24C, paper white #F5EFE2, green #4B6551.
- Layout: Broad paper panels with oversized price numerals and heavy left alignment on a five-column base.
    Items read as counter labels: name, weight, price, and a stamp, with no rounded card containers.
- Details: Wax-pencil prices; string-and-tag motif; stamped weight; torn paper edge and daily-special stamp.
- Motion: Tags swing 6 degrees and settle over 400ms ease-out; prices count up in 200ms. Limit to hover states.
- Fits / avoid: Restaurants, butchers, food delivery, local retail. Avoid healthcare, finance, and enterprise B2B.

### Slide Rule Handbook
- World: Slide-rule scales, machinist handbooks, drafting tables, graph paper, and engineering marginalia.
- Type: Display: Archivo Narrow 500/600 at 40/1.0; Text: IBM Plex Mono 400 at 14/1.55, table notes 11/1.2.
- Color: Drafting paper #F2EEDF, ink #1F2426, scale red #B04535, scale blue #3F6378, graphite #777268, accent yellow #DDBB55.
- Layout: A two-column handbook with numbered sections, fixed tables, and annotations in a wide left margin.
    Figures span both columns; tick marks and table rules establish a precise, repeatable rhythm.
- Details: Slide-rule tick marks; table zebra rules; figure numbers; sectional tabs; ghosted graph-paper background.
- Motion: Scale cursors slide 180ms with ease-out; table rows highlight in 100ms. No decorative motion beyond those.
- Fits / avoid: Engineering, developer tools, finance calculators, technical education. Avoid lifestyle, children's products, and fashion.

### Plate Room
- World: A real 16th- to 19th-century botanical plate from an open collection, cropped hard and printed as its period would have printed it; not the pressed specimen of Botanical Herbarium.
- Type: Display: a face chosen by the plate's date, size 54-62/0.99 at -0.022em: before 1720 EB Garamond or IM Fell English, 1720-1790 Libre Caslon Text, 1790-1840 Bodoni Moda, after 1840 Old Standard TT or Newsreader. Latin binomials in italic 16-21px; imprint and list lines in caps 12.5px at +0.24em, line height 1.6.
- Color: Paper #F3EAD9 to #EFE5D2, brown-black ink #20160b (14.9 on paper), no colour that is not in the plate. One burning colour sampled from the lead bloom (a red, orange or deep pink) may fill a block or ground, deepened.
- Layout: The plate sits on the paper with `mix-blend-mode: multiply`, so its whites become paper. Crop into it: the lead bloom 55-90% of the frame width, stems running off the bottom; the frame cuts through leaves, never through a tip. Type hangs from bare-paper corners, never on the plate.
    Source image at least 2x the displayed width, or pick another plate.
- Details: An imprint line as the plate's own credit (`PINX.` after the painter, `SCULP.` the engraver, `DEL.` the draughtsman, then place, year, plate number); a stacked list of two to six things visible in the crop; one small black line engraving of a real relative (its pollinator) at 7-12% of the width on bare paper.
- Motion: The plate never animates. Caption blocks crossfade in 300ms; nothing else.
- Images: Cleveland Museum of Art (CC0), Rijksmuseum, Biodiversity Heritage Library and Internet Archive scans, Commons. Keep a plate only if it is dark enough to hold the sheet, dense where you crop, sharp at 100% (you can count the etched lines) and its record says public domain or CC0 with maker and date. Credit it in the imprint and the credits file.
- Fits / avoid: Seed and garden shops, herbal and perfume brands, a botanical garden, a museum shop, natural dyes. Avoid SaaS, urgent alerting, and anything fast.

### Space Age Plate
- World: One real NASA photograph in grain on a black sheet or bone paper, one second ink taken from the subject, and the record's own numbers set the way a press of the time set them. Distinct from `sci-fi-clean.md` (a live instrument UI) and the 1970s NASA Manual spark (a technical binder).
- Type: Archivo only (variable width axis): `font-stretch: 125%` weight 900 for a name of 3-6 letters, `62%` for 7-12 letters, 700 sentence case for a fact of 3-6 words; small type 17-28px. IBM Plex Mono 600 for a transcript. Never a serif, never a rounded "space" face.
- Color: Black #0b0b0c, bone #EDE9DF (16.2 on black). Second ink: on black, light and sampled from the thing (gold #e9b033, 10.0); on bone, dark enough for a 2px line (cobalt #1f53b8, 5.8). Never a disc, sun or ring that is not in the picture.
- Layout: Dark sheet: the photo full bleed, the subject 80-100% of the width, type in the dark pockets the photo gives. Paper plus box: a band 55-75% of the height bleeding both sides. The wordmark hangs on a line the photo draws (a horizon, a rocket's edge) or crosses the box edge; facts go in one block, never photo, facts and name stacked down the middle.
- Details: Facts in one press form: caption (one or two sentences and a credit line with frame number and date), bill (rows of label left and figure right, a 3.5px top rule), or log (time column, speaker in caps, the record's words verbatim). The one number from the record with its unit; one drawn mark at most (a 2px line finishing a sphere the frame cuts off).
- Motion: Numbers count once on entry; a drawn line runs once with `stroke-dashoffset`. No parallax, no starfield.
- Images: NASA's own photographs (images.nasa.gov), checked against the record: drop anything whose description says artist's concept, rendering or simulation; crop off the frame-number strip; credit the frame number. Third-party items keep their own license line.
- Fits / avoid: Missions, aerospace, science events whose date or verb matches a record event (launch, dock, land), a space-themed release. Avoid anything with no true link to the record, and warm consumer brands.

### Red Sun Poster
- World: A 1960s Japanese poster: bone paper, black ink, one red sun behind a real monochrome photograph or ink painting, Japanese set top to bottom, a few true facts in small type.
- Type: Noto Sans JP 900 vertical (`writing-mode: vertical-rl`, glyphs 15-17% of the width) for the title; Archivo 700 at -0.03em for the English title, 8-9% of the width, two lines; IBM Plex Mono for dates and coordinates at 2.5% of the width. Shippori Mincho over an ink painting.
- Color: Paper #eae6dc, ink #151411 (14.8), one red #dd3025 (3.7 on paper: sun, graphic and one echo dot only, never small text). Nothing else.
- Layout: The photo bleeds across the lower 40-60%, its high point (summit, roof, crown) 30-45% from one side, never centred. The sun is 65-75% of the width, centred on that point and behind it, 0-3% of the height above it; its rim leaves the sheet by 7% of its diameter or clears the edge by 5%. Title top right, English title the opposite top corner. Numeric facts become a graphic drawn to scale (a timeline) on the photo's darkest band, with the red dot on the subject's value.
- Details: The sun must mean something about the subject (the hour it rises there, the season shown) with two sources for the numbers. Japanese is never a translated slogan: take names, places, times and makers from a Japanese source, numerals as kanji when vertical. No red seal as decoration, no brush font, no sun plus Fuji plus blossom stack.
- Motion: The sun rises once behind the photo (`translate` from below the horizon, 700ms ease-out) with the photo's sky cut to transparent so the land covers it. Nothing loops.
- Images: A real monochrome photograph, or an ink painting scan; public domain or CC0 from Commons, Library of Congress or the Met open access; sharp at 2x. Never generated.
- Fits / avoid: Japan travel, a festival, a mountain hut, a ceramics or tea shop, a New Year campaign. Avoid any subject with no hour or season for the sun to stand for: a red disc with no reason is the postcard flag.

### Grotesk and Grain
- World: A neo-Swiss studio or event poster in two inks: a real monochrome photograph (or, with none possible, a grainy gradient divided by the subject's own numbers) under a grotesk headline that states the one fact the picture proves, plus one hot colour.
- Type: Archivo on its width axis (`font-stretch: 62%` weight 900 for numerals and words, `125%` for wide names); Anton for one word under six letters. Small type from the photo's own record at 12-14px, tabular figures.
- Color: Paper #E8E5DC, bone #EDE9DF, ink #1b1a18 (13.8). One hot colour: signal yellow #FFDD12, magenta #FF3F86 (5.2) or teal #39AC9E (6.3) with ink type; vermilion #F0431F (4.6) with ink type; cobalt #2A49C9 with bone type (6.0). If the subject owns a colour, use that.
- Layout: By the picture's shape: wider than tall is a band, full bleed, 36-42% of the height; a tall cut-out stands on the bottom edge at 50-58% of the width; a scene that fills is the whole sheet with type on its plainest area. Headline by the fact: a number at 38-43% of the width, a one-word name set wall to wall, two to four words in caps, or a quoted sentence in sentence case at 8% of the width. One peak: the picture or numeral outweighs everything but the headline.
- Details: Grain 8-10% (never 20%, it turns to static); gradients smooth with grain on top and a fade that ends on a line of the picture; display type and colour fields in `mix-blend-mode: multiply` to overprint; at most one overlap, a cut-out covering a third of one letter.
- Motion: None on the poster form. A numeral may count once; a gradient field may shift 400ms on hover.
- Images: Public domain or CC0 photographs (Library of Congress, Commons, museum open access) at 900px+ for a band, 2000px+ for a full sheet, with maker, date and catalogue number printed small. Never a gradient with a slogan on it.
- Fits / avoid: Design studios, talks, exhibitions, club nights, architecture, a book launch. Avoid products with nothing true to state, and anything needing warmth.

### Sports Micrographics
- World: A sharp sports photograph from a strong angle, put on a slow shutter and graded to one colour, one giant numeral, and small light marks packed in blocks like a machine's rating plate, each drawn from a real number of the sport.
- Type: Archivo 800-900 for the numeral (`125%` width for one figure, `62%` for two or three), sized by its ink box; Martian Mono (variable width and weight) for every mark, 11-12px data and one label two to four times larger; a unit beside the numeral at 1.5% of the width or more.
- Color: The marks' ink is the photo's own highlight, #f4f0e3 (16.5 on #14110d), never #fff; the photo graded to the scene's own hue, deepened. No foreign colour.
- Layout: One margin of 5.4% on all four sides; the numeral on the largest calm corner; three to five modules of two to four parts stacked on one measure (22-26% of the width, 12px apart), each answering one question (where on the field, what the rules fix, which phase, how much against a scale, a code). Where ground is too light, burn it with a graduated gradient from the nearest edge, never a panel or card under the marks.
- Details: Every number sourced from a rulebook, a venue or arithmetic on them, never a made-up performance figure; one line weight (1.25px) through all marks; a barcode that encodes the code printed under it; no brand mark or athlete name that is not the client's. A mark with nothing in it ("07" twice, SYSTEM ACTIVE) is the tell.
- Motion: Modules draw in once, 60ms apart, the numeral last; the photo and its blur never animate.
- Images: A licensed photograph (Commons, Unsplash, Pexels) from a strong angle with a calm quarter of the frame; the slow-shutter pan (athlete sharp, ground streaked) is made offline on that file and credited as a derivative (CC BY-SA stays SA). None found: leave the slot empty.
- Fits / avoid: Clubs, races, athletic brands, match-day pages, data-led sports editorial. Avoid non-sports products and anything that needs quiet.

### One-Object Wink
- World: A key visual where the picture is one idea only this subject could own, with almost nothing else on the page: an empty jacket on a coat rack, a tree whose leaves are price tags.
- Type: One face, one size, one weight: Inter (weight 580, optical size 32) at about 1.9% of the poster width, -0.018em, line height 1.25. The logo alone by default; no headline. Words only when the client supplies them.
- Color: The subject's real brand colours from its own stylesheet or brand page, at most three plus black, white or paper; type grey #656565 to #6b6b6b on near-black, or the brand ink on paper. Blacks lifted to #111 (print never reaches #000).
- Layout: 3:4 or a full-bleed hero; the logo small on a quiet margin, never across the subject. Compose from the idea, never from habit: a small object low in a big quiet field, a subject that fills the frame, a full-bleed pattern, or type as the picture; a series never repeats one layout.
- Details: Find the idea in the subject's world (name, logo, founder's object, product, motto, material, heritage, this month's news): write 20 one-line ideas over six moves, each needing a second step that makes it say something (the tree is the name; its leaves being $1.25 tags is the step), score six questions (instant, only them, surprise, story, makeable, beautiful), keep the three with the best lowest score, then subtract. Test: cover the logo and swap a competitor's; write the fan's reply in twelve words. Methods and wit devices: `foundations/design-process.md`.
- Motion: None. The picture appears whole; grain, if any, is static.
- Images: A real photograph, a licensed one, or a picture drawn in code (an SVG pattern, a pixel field, a type texture). Never generated; never a real person's face. No usable image: leave the slot empty and report it.
- Fits / avoid: A brand's launch or campaign hero, an event teaser, a 404 or coming-soon page, a poster series. Avoid: finance clip art (bulls, rockets, coins), a logo made of things, the press-kit headquarters shot, an effect with no idea behind it, a wink only insiders get, and any joke at someone's expense.

Adapted from charles-create-graphics by Charles Liu (MIT): Plate Room, Space Age Plate, Red Sun Poster, Grotesk and Grain, Sports Micrographics.
Adapted from charles-create-posters by Charles Liu (MIT): One-Object Wink.
