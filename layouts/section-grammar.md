# Section grammar

How to present features, proof, pricing, process, FAQ and team without the default kit (three feature cards with icons, a logo wall, three pricing cards, an accordion, a row of avatars). Choose the form from the shape of the content: a list of specs, a sequence, a comparison, a quote, a number. Each entry: what, why, when, when not, slop trap, reference. Section titles stand alone: no eyebrow, no "01 /" tags.

General rules: one idea per section; the section's title says the claim ("Every invoice keeps its original PDF"), not the category ("Features"); a section's form differs from its neighbours; delete a section that repeats another.

## Features

### 1. Spec rows
Definition list: name on the left, one factual line on the right, optional value at the far right. Why: scannable, comparable, honest; no icon filler. Use for 6 to 20 capabilities. Not when each feature needs a picture to be understood.
Slop trap: icon-in-a-rounded-square above a 3-word title and a vague sentence.
```css
.specs { display: grid; grid-template-columns: minmax(10ch, 1fr) minmax(0, 2fr) auto; column-gap: 2rem; }
.specs > div { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; padding-block: .75rem; border-block-start: 1px solid var(--line); }
.specs dd { margin: 0; font-variant-numeric: tabular-nums; }
```

### 2. One proof screen per feature
Each feature gets one real fragment of the product (the actual table row, the actual error message, the actual config) with a sentence. Alternate sides or not; do not box. Why: show, do not claim. Use when the product has UI. Not when the UI is thin.
Reference: https://linear.app builds sections from real mockups (triage backlog with ENG- issues, code review columns) with one "Learn more" link each. Do not copy that label: repeated "Learn more" is ambiguous in a screen reader's link list. Use a verb-first label naming the feature ("See how triage works") or link the heading; if the visible text stays generic, the accessible name is that text plus a hidden suffix, so it still contains the visible words (2.5.3) [Handbook 28, 43; HLO 43].

### 3. Prose with inline links
A paragraph at reading size where the features are the links. Why: the voice is human, and it is dense. Use for small products or studios. `max-inline-size: 60ch; font-size: clamp(1.25rem, 1rem + 1cqi, 1.75rem); line-height: 1.4;`.

### 4. Changelog as proof
Dated entries (date, one line, link) replace claims of "always improving". Why: cadence is the proof and it cannot be faked by copy. Use if releases are real and recent. Reference: https://linear.app, four dated entries with "View all".

### 5. Before and after pair
Two real states side by side (the old invoice, the new one) in a two-column grid with a shared baseline: `grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start`. Use when the change is visible.

## Process

### 6. One sentence, numbered steps in the text
A short ordered list (`<ol>`) at display size, each step one verb phrase; numerals are the list markers of a real sequence, not decorative section tags. Why: the sequence is the content. Use for 3 to 5 steps. Reference: https://www.are.na "How it works": Capture, Arrange, Search, Connect, Network, each with a line.
```css
ol.steps { counter-reset: s; display: grid; gap: 1.5rem; list-style: none; padding: 0; }
ol.steps li { display: grid; grid-template-columns: 3ch 1fr; counter-increment: s; font-size: clamp(1.5rem, 3cqi, 2.5rem); }
ol.steps li::before { content: counter(s); font-variant-numeric: tabular-nums; }
```

### 7. Timeline with dates
For processes that take real time ("day 1, week 2"), a vertical list with the duration in the left column. See `heroes.md` form 9.

## Proof and testimonials

### 8. Pull quote between sections
One quote at body-plus size, attribution in plain text (name, role, company), set across 8 of 12 columns, no card, no avatar, no quote glyph. Why: it interrupts rhythm and reads like editorial. Use real quotes only; if you have none, delete the section. Reference: https://www.pentagram.com places blockquotes with named partners between sections.

### 9. Number plus source
One checkable figure at display size and a source line. Use when verified; otherwise omit.
Slop trap: "10x faster" and "99.9% uptime" in three tiles with no source.

### 10. Customers as an index
Replace the logo wall with a list of named customer stories: name, what they did, link. Why: depth over decoration. If logos are required, use real, licensed marks in a single monochrome color at the same optical height, 6 or fewer, with a line saying who they are. Reference: https://linear.app pairs its logo strip with two named customer quotes and a customer-stories link.

## Pricing

### 11. Table-first
A real `<table>`: rows are tiers or features, columns are attributes (price, limit, storage), a plain row label like "The sweet spot" to guide. Why: comparison is the job; tables are accessible and print. Use for 3 to 5 tiers with many dimensions. Reference: https://basecamp.com/pricing shows a comparison table with price, project limit, storage and user cap, then per-tier sections with a "Start a 30-day free trial" button, then a pricing FAQ.

### 12. Cards that align (subgrid)
If cards are required, make their rows line up across cards so the price, list and button sit on shared lines.
```css
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1rem; }
@supports (grid-template-rows: subgrid) {
    .plan { display: grid; grid-row: span 4; grid-template-rows: subgrid; }
}
```
Subgrid needs an explicit `span N` and re-indexes lines (see `grid-systems-in-css.md`). Source: https://www.joshwcomeau.com/css/subgrid/.

### 13. Prices in a sentence
For one or two plans: "Free for one project. 49 EUR a month for unlimited, no per-user fees." Why: no UI needed. Use when the price is simple. Reference: https://www.are.na pricing lists Guest (free), Premium ($70/year or $7/month), Supporter ($120/year) in plain text.
Slop trap: "Most popular" ribbon and gradient border on the middle card. Say who it fits instead ("For one editor").

## FAQ

### 14. Inline Q&A, no accordion
Questions as h3, answers always visible, in a two-column definition grid. Why: answers are searchable with Ctrl+F and indexed; accordions hide the content. Use for up to 10 items. Write each question in the reader's voice with "vous", never "I" or "me" ("What does it cost you?"); a question the reader really has. "People hate long pages" is a myth: do not collapse content just because there is a lot [Balsamiq 71].
Accordions are for mobile nav sections and long reference lists, not FAQs: the whole header is the target, a plus sign on a collapsed panel, no opening on hover, animation 250 ms at most (none beats a slow one).
### 15. Native details, exclusive
For long lists use `<details name="faq">` (exclusive group) with `::details-content` animation guarded for support:
```css
details::details-content { block-size: 0; overflow: clip; transition: block-size .25s ease, content-visibility .25s allow-discrete; }
details[open]::details-content { block-size: auto; }
:root { interpolate-size: allow-keywords; }
@media (prefers-reduced-motion: reduce) { details::details-content { transition: none; } }
```
Summary must be at least 44px high and show a real `:focus-visible`. Not when a user needs two answers at once (drop `name` then, so several can stay open). Open the first item by default.

## Team and people

### 16. Roster table
Name, role, location, one line, optional link in a table or index; photos only if real and licensed. Why: scannable, honest. Not for 2 to 3 people: write sentences about them. Slop trap: grid of identical round avatars with hover social icons.

## Comparison

### 17. Us versus the alternative, stated in rows
Rows of "what you do today" and "what you do here", short. Never invented competitor claims; compare to a process, not a named rival, unless verified.

## Choosing quickly
| Content | Form |
|---|---|
| 8+ small capabilities | 1 Spec rows |
| 3 big capabilities with UI | 2 Proof screen |
| Sequence of 3 to 5 | 6 Numbered list |
| Social proof, few quotes | 8 Pull quote |
| Tiers with many dimensions | 11 Table-first |
| Simple pricing | 13 Sentence |
| Many questions | 14 Inline, or 15 details |
