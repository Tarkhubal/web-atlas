# Identity and meaning

How a site carries an identity across every page, and how images and type mean more than they show. Read it with the direction step (`craft/unslop.md`, Direction) and whenever a site needs a mark, a sub-brand or a series. Sources: Ambrose and Harris, *The Fundamentals of Graphic Design* (AVA 2009), chapters 2 and 4 (PDF page numbers in brackets); a French introductory course "Design graphique, quelques bases" (author unknown, slide numbers). Notes are reworded; the case studies are the book's.

## 1. Identity is a system, not a logo

- **Definition.** Identity is the sum of an organisation's qualities; branding is its visual expression, from the color scheme to the typographic structure. Pick the few attributes that are central and convey them credibly; an identity that tries to say everything says nothing. Write three or four attributes before designing and check each element against them. [47-48]
- **Three structures** [47]: monolithic (one mark on everything), endorsed (each product has its own brand and names the parent), branded (separate brands that hide the owner). Decide which one before drawing sub-brand pages.
- **Global or personal.** A global brand promises the same thing everywhere and allows little variation between pages; a niche brand wins by being personal and local. The choice sets how much each page may differ. [51]
- **Refresh or rebrand.** The Crafts Council kept its heritage C and replaced a fine serif with a legible sans: a refresh keeps the essential qualities, a rebrand changes the message. [48]
- **Every touchpoint.** Glacis Beisi carried its type onto reservation cards and its mark onto napkin rings. On the web: emails, 404, OG cards, invoices, PDFs and the favicon use the same face and mark. [49]
- **Passed on, not just published.** A design is done when someone hands it on, as a business card is: design the hand-off (link preview and OG card, copy-link button, a page that reads well forwarded, an email signature). [Chimero 109]
- **The guidelines page** (charte graphique) has six parts: logo, palette, type and its weights, illustration and photography style, layout grid, applications on print and screen [slide 37, 41]. English National Ballet's book adds numbered misuse examples (stretched, recolored, busy ground, too small), a minimum size and clear space, and one photo rule (same black and white treatment, logo in the same corner) [55]. In code: one logo component with fixed variants, and a tokens page.

## 2. Devices that make a system

| Device | Case | Web form |
| --- | --- | --- |
| One accent on neutrals | Shine: a single cyan dot on grey and black [48] | One accent token for mark, primary action and focus ring |
| Generative pattern | BKK Architects: dot-matrix pattern, wordmark drawn on the same grid in outline, solid and dotted [49] | SVG or `radial-gradient` dot grid; logotype built on it |
| Color-coded lines | MVS: three small colored rules, one per business line [50] | One color per product line on a rule or tag |
| Material of the trade | Pattern (fabric group): weave texture on hanger tags [50] | Texture from the client's material, kept faint behind text |
| Fixed position | Flores and Crafts Council: mark always in the same corner [48, 51] | Mark pinned to one corner of every card and cover; variety only in the image |
| Swappable lockup | One Housing Group: one stepped O, sub-brands swap the name and one block color [52] | Lockup with a slot; `--brand-accent` per section |
| One device, rotating color | Plymouth Arts Centre: thick diagonal lines on slate, one color per season, small plain text in a fixed corner [53] | One SVG stroke device with its color from a custom property |
| Image as identity | Technothreads: one bound mannequin head is the whole brand [54] | A single owned image can replace a logo for a design-literate audience; keep a text name for access and search |
| Constant motif, varied rendering | BBC idents (Lambie-Nairn): the globe as a balloon for One, a "2" character for Two, an abstract red globe for News [125] | Document the invariant (shape, grid, motion) and the variables (color, character, rendering) in tokens |
| Fixed pack, one accent per variant | Jonathan Crisp: same white pack, script logo and caricature; only the flavor color changes, shared by name and costume [110] | A range grid of 3 to 8 peers with one accent per card |

The logo itself [slides 38-40, 120]: start from the activity, the values and the mood; colors, type and sign follow. It must stay simple and recognisable. Layouts: sign only, name only, sign inside the name, sign left, sign above. Ship a horizontal lockup, a stacked lockup and a bare sign that survives favicon size. Words: an icon is reduced to instantly recognised traits; a logo is a symbol for an entity; a logotype spells the name in styled letters.

## 3. Signs, connotation and semiotics

- **Sign, symbol, icon, index** (the book's own terms) [66-67]: a symbol looks like the thing (a horse silhouette); an icon is a reduced shared shorthand that adds implied meaning (a horseshoe: racing, luck); an index points to the thing without showing it (an anvil: a blacksmith, so a horse). Choose the level on purpose: literal for clarity, icon for brand shorthand, index for subtle suggestion. Icons without a label are ambiguous on screens.
- **Denotation and connotation** [68]: what an image shows and what it suggests. A portrait of a woman denotes a woman and may connote family, beauty or care. When the two conflict, the reader gets confused: check both. *Made in Medway*'s title in stitched capitals with loose threads connotes handmade.
- **Type has a personality before it has words**: six capital Bs (plain sans, Victorian shadow, thin geometric, distressed, light grotesque, brush) read as six characters. Choose the display face for character, then a neutral text face, and test with real content. [68]
- **Glyph substitution**: Turner Duckworth's Waitrose honey draws the E of HONEY as a striped bee body, which also suggests a honey spoon; the text color flips with the honey's color. One witty substitution in a wordmark, never several. [66-67]
- **Series consistency**: Mark Design's *Saturday Night Experience* covers keep the same tight crop, dark ground and light caption, the caption moving between corners. A card series works the same way; check the caption's contrast, which the print version ignores. [69]

## 4. Rhetoric, nostalgia, vernacular

- **Rhetoric** [64]: how information is presented persuades more than the bare facts. Order of proof, headline first, figures set large, sources visible. The same data can be shown honestly or manipulatively; the site stays on the honest side, which matters most for political and civic pages.
- **Nostalgia** [64]: a borrowed past (the Hovis baker on a cobbled street) transfers tradition and reliability to a mass product. Audiences want old values with modern convenience: heritage type and texture over a fast, clean interface.
- **Scrapbook beside calm text** [65]: Jake Tilson's *A Tale of 12 Kitchens* sets a busy collage page (stained recipe cards, shop tags, found paper) next to a single calm text column, with big pull quotes as section breaks. For food, memoir and culture; never on a transactional page.
- **Vernacular and appropriation** [70-71]: found signage and type moved to a new context gain wit or irony; placement changes the meaning (old shop-sign lettering on a modern shop). Template Gothic came from laundrette signs. Use one such face per page, for display only, and check its license and connotations with the audience. Irony works only when the audience gets it and never on sensitive tasks. Street-style visuals split audiences (teenagers yes, many adults no): choose them, never default to them.
- **Swatch motif** [71]: Brandhouse dressed Heal's bottles in paint-swatch strips from the retailer's paint heritage. A swatch-chip variant picker for products with a tonal range.
- **Satire** [46]: culture jamming (Adbusters) works only when the original is recognised at once.

## 5. Movements as decisions

- **Modernism** [58]: no ornament, form from function, asymmetric layout on a strict grid, white space, sans serif (De Stijl, Constructivism, Bauhaus). For data, product and institutional sites. See `styles/swiss-international.md`.
- **Postmodernism** [58]: ornament, fragmentation, complexity, contradiction, ambiguity. For culture, music, personal portfolios; keep body text calm so it stays readable.
- **Univers numbering** (Frutiger) [59]: the first digit is weight (3 light to 8 heavy), the second width (3 extended to 9 condensed), 55 is the regular. On the web this is the `wght` by `wdth` matrix of one variable family: pick a small cell set (two weights by two widths) and every pairing stays compatible.
- **Handwriting faces** [59]: Olicana draws several alternates per letter so repeated letters differ. Keep `calt` on for script faces, and never set long text in a script with one glyph per letter.
- **Constraint as richness** [111]: overprinting and two inks plus tints can look richer than four colors. Two colors and their tints is a valid palette, not a poor one.

## 6. Tone by audience and section

- **Message, tone, format.** The message is the promise, the tone the inflection, the format the artifact and its context. Tone is not style: style is the surface device that sets the tone. Choose the tone from the message and the audience (the same message gets a different tone for a metal band and a string quartet), then the style that produces it; this is the character line of the direction in `craft/unslop.md`. A screen has motion, sound, live data and links: use them instead of porting a print layout. [Chimero 44-46]
- **Where a message sits is part of it.** A warning over the road is also the feedback of the hazard; a note beside the field beats a note above the form. [Chimero 95]
- **Specific beats general.** One concrete, changing detail in a plain statement ("it is spring") makes the reader feel it: add the date, the season, the place name; pairs with the dated counters of `site-plan.md`. [Chimero 82]
- **Warm is not unprofessional.** Cold and over-composed work shows the audience is not understood; use plain, warm wording once it is known, and keep a human voice on errors (rules in `design-process.md` section 4). [Chimero 99]
- **Internal and public** [113-114]: an audience that knows the product (an intranet, docs) takes denser, technical content, but varied layouts keep it from monotony; a public audience needs the obvious explained and jargon softened, with the product defined on the first screen and depth behind a link.
- **Two registers in one document** [116]: NB: Studio's Channel 4 report put the programming on loud collage pages and the financials on calm grey pages with dense tables, on another paper. On a site: loud marketing sections, calm data and legal sections on a neutral token with tabular figures. The contrast tells the reader where to trust numbers.
- **Restraint on hard images** [114]: 3 Deep Design's *Axeman Lullaby* posters show a violent subject in one ink, splatter without red, anchored by one heavy title on a rule. A strong image in a single color carries more than a second accent would.
- **Icon field as image** [114]: Mark Design's maritime covers mass many small sea icons into waves, black on white one year, inverted the next. One SVG sprite tiled with varied density; inversion can mark a year or edition.

## Slop traps

- A logo with too much text and too many colors (the course's counter-example) [slide 38].
- A brand page that lists values in a paragraph instead of showing them in the environment: retail design shows values through setting, props and tone [137].
- Clashing treatments in one series (a script first name over a heavy last name), the same warning as M3's editorial treatments (`design-concepts.md`).
- Irony, vernacular or street style chosen because it is fashionable rather than because the audience reads it.
