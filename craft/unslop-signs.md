# Signs of slop

Go through every group and note each sign you find with where it lives. Each line pairs the sign with its fix. One sign alone can be a choice; a stack of them is what reads as generated.

Checked against model output on 2026-11-24. Tells change as models change: a list this old flags what models no longer do and misses what they do now. When it is more than three months old, have a current model build one screen from a plain one-line prompt, compare that screen with this list, and treat what it does by default as a sign even if it is not listed. Then add it here.

## Surfaces and color

- Purple to blue or violet to pink gradients on backgrounds, cards, buttons or the active nav item → one neutral surface, accent only where it means something
- Gradient text in headings, numbers or the logo → solid primary text color
- Colored glows, like `shadow-[0_0_20px_rgba(139,92,246,0.5)]`, `drop-shadow` on emoji or glowing pills → remove, depth from surface steps and hairlines
- Radial color washes or blurred blobs behind content, with no reason in the product's world → remove. Whether a field may stay is decided by the moment tree in SKILL.md
- Neon or high contrast colored borders → hairline at 6 to 10% opacity
- Many near identical tints of the same hue for text, like five lavenders → three text roles from one neutral ramp
- Every element highlighted, so nothing stands out → one accent used once or twice per screen
- Glass cards with a white inner highlight and a colored shadow, or frosted glass over a flat background → a plain raised surface, unless there is something meaningful behind it to see through
- Dark with neon accents, picked to look premium → light or dark by where the product is used
- Neutrals from two families on one screen, like slate text, a zinc border or a blue-grey button on a warm stone or cream card → every neutral from one ramp, tinted the same way
- A cream or beige page with no reason in the brand → a color taken from the logo, storefront, uniform or packaging, or a plain white

## Type

- Headings at weight 800 or 900 → 400 to 500 and size for hierarchy
- Uppercase labels with wide tracking, like `NAVIGATION` or `PAID THIS MONTH` → sentence case at normal or slightly open tracking
- Too many sizes and weights on one screen → a few sizes from the scale, weights 400 and 500
- Numbers in mixed formats, like `$48,210` next to `$124,860.40`, or `07` → one format, tabular figures
- Negative letter spacing on small text → zero or slightly positive
- Italic used for emphasis → color or weight instead
- Instrument Serif anywhere, often as a condensed italic headline: banned → Gloock, Young Serif, Newsreader or a Fontshare serif chosen for the character
- One word of the headline in italic or in the accent color, like `Bread that *remembers*` → the whole headline in one style
- Metadata in a monospace face, like `Offre n° 1, publiée il y a 2 jours` or `PHP · Symfony · Docker`, or monospace on marketing copy, tags, stats and navigation → body face with tabular figures, smaller and muted; tools as tags (Components); mono only for code, commands and keys
- Too many sizes on one screen → at most five sizes from the scale

## Icons

- Emoji as nav icons, label decoration or status, like 🏠 📥 🚀 💰 ⚠️ 📈 🔥 😬 → one line icon set or nothing
- Emoji inside pills and counts, like `18 👤` → plain number
- Icons in many sizes and colors → one size, one stroke, text role color. Third-party logos are the exception: they keep their real colors
- Icons nudged off the column → same icon box width in every row
- A sparkle ✨, bolt or brain for anything AI → remove; the copy says what it does ("drafts the reply from the thread")
- Every icon sitting in a tinted tile or a ring → the bare icon, or none
- The icon set every generated screen ships with, at its default stroke → a set chosen for the character (`unslop-tokens.md`, Icons)

## Spacing

- Arbitrary values, like `mt-[13px]`, `ml-[7px]`, `h-[31px]` → steps on the 4px scale
- Rows in one list with different heights or gaps → one height, one gap
- Groups that sit closer to their neighbours than to their own items → smaller gaps inside groups, bigger between them
- Uneven padding inside sibling cards → one padding
- Big empty gaps above a section and cramped space below it → balanced rhythm

## Copy

- Greeting headlines, like `Welcome back, Damir! 👋` → the page or period as the title
- Exclamation marks and `!!` → plain statement
- Changes without a reference, like `+12%!!` or `3 less!!` → `+12% vs last month`, `3 fewer vs last month`
- Wordy placeholders, like `Search anything...` → `Search`
- Hype words, like supercharge, seamless, unlock, magic, revolutionize, game-changing, all-in-one, and `AI-powered` on everything → what the thing actually does
- The words models reach for now: real (`Built for the real world`), quiet and quietly, thoughtful, dependable, genuinely, `this matters`, `more than an X, it's a Y` → the plain claim, or nothing
- `Simple`, `real` and `genuine` as selling words, like `Simple, fast, efficient` or `real results` → the proof without the adjective: a price, a delay, a screenshot
- Two-word fragments in a row, like `Fast. Reliable. Human.`, or short parallel slogans like `Plans first. Acts second.` and `Real papers. Cited answers.` → full sentences, the way the owner talks to a customer at the counter
- A tagline of nouns joined by middle dots, like `Design · Code · Strategy` → one sentence saying what the person does
- Any sentence a competitor could paste on their own site, not only the headline → rewrite it with a fact about this business
- Trailing periods on labels and buttons → none
- Fake looking data, like `$123,456` or `[X]` → plausible numbers
- Cute lines that only sound human, like `Bluer, if you like.` → say what it is: `For a friend.`
- Metadata repeating what the screen already shows, like `36 runs · 312 km` after a title → cut it
- A subtitle chained with separators, like `Tue, Thu 6:30 · Sat 7:00 · No conflicts` → one phrase: `Tue, Thu, Sat 6:30 (no conflicts)`
- Step and tab labels with articles, like `L'entreprise`, `Les contacts`, `Le sujet` → bare nouns, the way people say them: `Entreprise`, `Contacts`, `Sujet`. An article turns a label into the start of a sentence that never comes

## Components

- Glowing pills for counts, plans, shortcuts or status → quiet text or a keycap
- An arrow (→) on every button → plain buttons; one arrow at most, on a link that really leads to another site or page
- Every block in a rounded card with a shadow → text set on the page with space around it; a card only for something clickable
- A colored left border on callouts and quotes → spacing, or the quote set larger
- A blinking green dot with `Available` → a fact the visitor can use: `Reply within 24 h`, `Open until 11 pm`
- Sections numbered 01, 02, 03 → numbers only for real steps done in order
- A list of tools or skills joined by middle dots in one string → one bordered tag per item (1.5px rule, small radius, 650 weight), the same tags in the list and on the detail page, so the reader scans and recognises them
- Native `<select>` popups on a styled form: the open list drops to the OS look (a GTK purple highlight in Firefox) → `components/select`, a select-only combobox in the page's own style. Firefox 161 has no `appearance: base-select`, so CSS alone does not do it
- Two choices people pick about as often (stage and alternance, buy and rent) shown as a button and a small text link → equal weight: a segmented control at the top of the form, or two buttons of the same style
- A free-text "comma-separated" field for tools, tags or skills → chips with live suggestions from a list of usual spellings, compared on a key that ignores case, accents, spaces, dots and hyphens ("spring" = "Spring", "nodejs" = "Node.js", aliases like "k8s" → "Kubernetes"); a name typed twice lights up the chip already there instead of adding it. Enter adds what is typed, not the first suggestion, or "c" becomes "CSS"
- Two questions that describe one fact (days on site and "remote work possible") → one question whose options say both ("1 jour par semaine, 4 jours sur site"), mapped to the stored columns on submit; two answers can contradict, one cannot
- A note about a field (a legal minimum, a unit) dropped into the next grid cell, so it starts at the label's height → put it in the field, beside the input and centred on the box, or under it
- A review step as one long column of label | value rows → label above value, short answers two per line (postal code and city), and two people (HR contact, tutor) as two columns
- A sort order spelled out in a heading ("Offres reçues, la plus ancienne d'abord") when every item has to be handled anyway → the heading names the thing; say the order only where the reader picks it
- Native checkboxes and radios on a styled site: Firefox and GTK draw their own → `appearance: none` boxes drawn in the base layer (check scales in, radio dot scales in), the native input kept for focus, keyboard and forms
- A staff home of stat cards → one sentence per waiting task with its count ("3 conventions à établir"), each a link to the list filtered on it
- Dotted lines, dotted dividers and dotted chart paths used as decoration → one thin solid line, or nothing. Keep dots only for a real perforation
- Dividers under a title that already has space around it → remove
- `PRO`, `New ✨`, `Beta 🚀` badges everywhere → remove or one quiet text badge
- Every element a full pill, from search to buttons to cards → radius by size, nested radius math
- Charts with rainbow bars, glowing bars, pill shaped bars or uppercase day labels → one or two series, muted grid and mono labels, one highlight color
- Every chart or stack in several shades of the accent, so nothing leads → neutral steps with the accent only on the one thing that matters
- Sparklines, tallies or mini bars added to every stat card → the number, its label and its change
- Equal cards side by side, each with the same chart or layout → one main chart, compact stats, varied widths
- A table whose header, hover, selection and keyboard focus look alike → four states that read apart
- A blank region or a spinner while content loads → a skeleton the size of the result
- Logo as a gradient tile with a sparkle and a gradient wordmark → product name as text plus a simple flat mark
- Logo mark as a glossy orb, a gradient ball or a glowing dot → a flat glyph in one solid color, or the wordmark alone

## Landing pages and heroes

- A pill badge above the headline, like `✨ Introducing X 2.0` → remove, or a quiet text link if it is real news
- A headline that could fit any product, like `Supercharge your workflow with AI` → say what the product does for whom
- Gradient or shimmer on the headline → solid text
- Floating blobs, orbs, grids and glowing lines behind the hero → plain background or one real product visual
- Everything stacked and centered, headline, text, buttons and a picture below → text over a large product view, or a layout set by what the content needs, see the Layout pass
- Three or more buttons, or chips and avatars stacked under the buttons → one primary and at most one secondary action
- `Trusted by 10,000+ teams`, `Loved by 10,000+`, `+300%`, rows of avatar dots, five stars, testimonials signed with a first name, a stat row like `99.99% uptime · 8ms · 38M requests`, or client logos without a source → ask if it is real, then make it quiet and specific (a small true number beats a big invented one) or remove it
- Parallax and elements floating on scroll → static layout, motion only with a purpose
- Feature cards with an emoji, a bold title and a vague line each, or three icon + title + two lines blocks side by side → one real example: a photo, a client, a job done
- `Contact us` as the only action when the visitor could book, call or order → the real action first, tap-to-call on phones
- Every page on the same template: hero, three columns, FAQ, final banner → each page laid out from its own content
- A bento grid sized before its content, or three equal cards each with an icon, a bold title and a vague line → one feature given room and the real product, the rest a short list
- A dead band: an empty strip of the first screen with no material and no job → fill it with the world, compose the content into it, or start the product view low and run it past the bottom edge
- A picture panel beside a form column → the form sitting in the material
- An app squeezed into a narrow centred column → app proportions (`unslop-tokens.md`, App layout)
- Newsletter pop-ups, self-opening chat bubbles, cookie walls over the first screen, exit-intent modals → none appears unless the visitor asks; the cookie banner is the legal exception: small, at the bottom, dismissible, never covering the hero's action [HHS 2:2]
- A key action drawn as a wide illustrated band in the usual ad slots (top banner, right rail) → plain content; an important panel that looks like an advertisement is skipped even when larger than its neighbours [HHS 14:8]

## Visuals

- Glossy 3D blobs, orbs, abstract liquid chrome or a purple nebula as the hero visual → the product itself or one concrete metaphor for what it does
- Stock robots, glowing brains, circuit lines or holograms for anything AI → remove, or show what the AI actually produces
- Text, fake buttons or a fake logo baked into an image → real text in the page, a clean image without text
- An image that does not blend into the page, with a hard edge and a different black → background matched to the page and a soft mask at the edges
- A visual on every section → one visual where it helps, usually only the hero
- An image with no job, whose absence loses nothing → remove it; unrelated pictures draw attention from content, and readers who wait for a decorative image and find nothing useful are the most frustrated [HHS 14:4]
- A complex or busy picture behind text → a simple, low-detail picture, or none [HHS 14:9]
- A dithered or halftone sphere, an ASCII globe or a particle field as the hero → the product, or a treatment over a real image (`unslop-effects.md`)
- Cards, phones or stickers tilted for energy → straight, unless a real one would lie that way
- Confetti or a celebration after a routine action → words that say what happened; keep a celebration for a rare first success
- Icon-only controls whose meaning is not universal → keep the word beside the icon and give an accessible name; infrequent visitors do not remember what an icon means [HHS 14:5]

## Motion

- `animate-pulse`, `animate-ping` or breathing glows on things that are not live → static
- `transition-all` and `hover:scale` on cards and buttons → color or surface step on hover, a tiny scale down on press
- Bouncy springs and overshoot on simple UI → one ease-out curve
- Everything flying in on load from different directions → one short fade and rise with a small stagger
- Sections hidden at `opacity: 0` until a script reveals them → `components/reveal`: the fade lives inside `@supports` and `prefers-reduced-motion: no-preference`, so content shows without it
- Headings that reassemble from pixels or scrambled letters → no effect, or one such moment on the whole site
- Parallax, floating loops and elements that move on scroll → static layout
- Animating width, height, top, left, margins or large blurs → transform and opacity
- Hover effects on cards that are not clickable → none
- A pulsing green dot beside `All systems operational` → static; a live dot only where data really streams
- Figures counting up from zero on every load → the number at rest; count only when the change is the story (a live total)

## Structure

- A divider where spacing would do, including between settings rows and follow-up suggestions → remove, let proximity group
- A subtitle that restates the title → remove
- A container inside a container, like a rounded image inside a card → run the content to its parent's edges
- Two mechanisms for one job, like a progress bar plus a step counter → keep one
- A control floating beside the thing it acts on, like a clear button next to a search box → integrate it into the field's state
- Everything boxed: a border round every cell of a grid, dividers between the cells and a ring round every icon → let space group it, keep a box only where it does a job
- Readouts nobody came for: latency, gas price, `Synced` on every row, a status label on every section → remove, keep the one status people act on
- A decorative diagram: boxes, numbered steps and dashed arrows explaining a simple flow → cut it, or show the product doing it
- A paragraph that says the headline again in more words → cut to what is new

## Fake specificity

- Generic mock names, like Maya, Sarah, Alex, Acme, John Doe, Okafor, Marsh or Daniel Mercer → a specific, real-sounding person and detail
- Metaphors broken by behaviour, like paper fading in → behave like the real object

## Current defaults

What generated pages cluster around in late 2026, the way indigo did before. Each is right for some brief, so it is a sign only when the brief left the choice free and the product's world does not call for it.

- Cream paper (around #F4F1EA), a serif headline with strong contrast and a clay-orange accent (around #D97757) → the world's own surface and an accent taken from it
- Near-black with a single acid-green or vermilion accent → a ramp tinted toward the world, and an accent with a reason
- Newspaper styling on a product that is not editorial: thin rules on everything, square corners, tight columns → a layout set by what the content needs
- The card kit: every section cut into matching rounded cards with one radius, one soft grey shadow and a gradient wash behind → fewer containers, radius by size, one depth cue per surface
- Template chrome: a code comment as a label (`// data products`), meta strung together with middle dots (`A · B · C`), labels built as `WORD - fragment`, a tinted near-black standing in for black, a monospace face for small data labels → plain sentence-case labels, one phrase instead of a chain, the interface face with tabular figures

## Template look

These are not slop, but they are what a cleaned up screen falls back to when nobody made a decision. Watch for them after the passes.

- Pure grey #161616 page, Inter, white text and the old brand color on one button, on a product whose world is warm or bright → a ramp tinted toward the world and an accent from it
- A headline that would fit another product if you swapped the name → say what this product does, with its own nouns
- A hero visual that is an empty box, a labelled placeholder or a generic picture → a product preview in code or an image from the world
- Every product getting the same layout, type and palette → let the direction choose

---

Adapted from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0: changed the glass, icon and chrome lines, and added Structure and Fake specificity. Keep this credit in copies and adaptations. Lines on the words and names models reach for, boxing, readouts, diagrams, dead bands, tilted and dithered visuals, counting figures, neutrals from two families, tiles round icons, skeletons and the Current defaults group adapted from charles-unslop by Charles Liu (MIT repository; the skill itself CC BY 4.0). Lines on arrows, cards, left borders, status dots, numbered sections, one-word emphasis, fragments, `simple` and `real`, contact-only actions and repeated page templates adapted from Nelson Louis's "site sans IA" list (https://nelsonlouis.com/skills/site, 2026-11-30, license not stated: ideas reworded, no text copied).
