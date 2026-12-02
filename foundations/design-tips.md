# Design tips: 20 numbered micro-rules for type, spacing, color, components, copy and states

Twenty small decisions separate a screen that looks designed from one that looks assembled. The numbers are stable: other atlas files cite "tip 12" or "tip 16" and mean the entries below, which are listed by area, not by number. Defaults, not laws: when you break one on purpose, say which and why. Motion and interaction states are in `craft/polish.md`; the structural laws (what to show, group, rank) are in `foundations/design-laws.md`.

## Run it

1. **Match the stack.** Find how the project styles things (CSS variables, CSS Modules, theme) and fix there. When it has tokens for a kind (color, line height, shadow, space), the fix changes or adds a token; one-off values only where no tokens exist. A token fix lands on every screen; a one-off is the next screen's bug.
2. **Take stock** before changing anything: every text style (size, weight, line height, alignment), every gray and brand color, every box with text in it (buttons, fields, toasts, chips), every big text with a short line under it, every heading, every row holding a destructive action, every form, table, empty state and landing page. Each tip says what it applies to; the stock decides which tips run.
3. **Walk the six areas in order:** type, spacing and layout, color, components and forms, copy, states and pages. Type goes first because spacing measures from it (a button's height from its label, a stack's gap from a font size).
4. **Measure, never eyeball.** Read rendered values in px and colors in hex and OKLCH. In a code-only review, take what the code does not set from browser defaults and say so. "Half the height" and "slightly blue" are what the eye gets wrong.
5. **Verify** with the checks at the end.

**Reviewing**: change nothing; open with the stock list, then one row per finding (one value breaking two tips names both):

| Severity | Tip | Where | Before | After |
| --- | --- | --- | --- | --- |
| broken | 5 Delete far from Save | `EditProject.tsx:48` | Delete between Cancel and Save | Delete first in footer, `margin-right: auto` |
| polish | 2, 13 Button padding | `button.css:12` | `padding: 24px 22px`, label fills 30% | `padding: 10px 20px`, label fills 51% |

Severity defaults. **broken**: 5, 11, 19; 9 and 16 when text is under 4.5:1; 14 when the button pays, sends or deletes. **friction**: 1, 3, 15, 17, 20 and the other 14s. **polish**: 2, 4, 6, 7, 8, 10, 12, 13, 18 and the other 9s and 16s. Where = file and line, or screen and element. Sort by severity, then tip number. Problems no tip covers go in a list after the table.

## Type

### 1. Do not center long paragraphs; left-align them

- Left-align any text over two lines. Center only headings and text of two lines or fewer, never a heading over left-aligned text: a heading takes the alignment of the text it introduces. Unsure: left.
- Why: centered lines start somewhere new each time, so the eye hunts; a left edge is one line to return to.
- Check: every block of 3+ lines is `text-align: start`; every heading matches the text under it.

### 3. Keep body text regular

- Body (paragraphs, descriptions, helper text, table cells) is weight 400. 600-700 only for headings, labels that name things (field labels, table headers) and at most one value per block, the one that matters (a price, a total). Never bold a whole paragraph.
- Why: weight works as contrast; if everything is bold nothing stands out.
- Check: no body, helper or cell style above 400; no block bolds more than one value.

### 6. Headlines take a tighter line height than body

- Headings and display text (a big stat too): 1.1-1.3, the largest 1.1, stepping toward 1.3 on smaller levels. Body and small labels 1.4-1.5; text inside buttons and fields 1.4 (tip 2). A heading never inherits the body's line height.
- Why: line height multiplies the font size. A 50px headline at 1.5 sets lines 75px apart, 25px more than the type is tall, so two lines read as two headlines; at 1.1 they are 55px apart and read as one.
- Check: line-height / font-size per style: headings 1.1-1.3 and never looser than a smaller heading, body and labels 1.4-1.5, control text 1.4. Full role table: `foundations/typography.md` section 5.

### 10. Align mixed sizes on the baseline, not the center

- Text of different sizes on one line (price and "/ month", title and date, number and unit): `align-items: baseline` (or `last baseline`) in flex and grid, never `center`. Everything else centers: text beside an icon, avatar or toggle; boxes side by side (field and its icon, buttons of different sizes); text inside a shape (button, badge).
- Why: people read along the line the letters sit on; centered, a small "/ month" floats at the middle of a big $24.
- Check: every row with two or more sizes of bare text uses baseline; a rule under the larger text's letters touches the bottom of the smaller.

## Spacing and layout

### 2. Button text is about half the button's height

- A label or field text at line height 1.4 fills half the control: height = 2 x 1.4 x font size. A 15px label has a 21px line and sits in a 42px button, 10-11px padding top and bottom. `padding: 24px 22px` (69px, label fills 30%) becomes `10px 20px` (41px, 51%). Side padding: tip 13. On touch, if this makes a control under 44px, keep its size and extend the hit area to 44px with a pseudo-element.
- Why: a fat button spends its height on padding and looks clumsy; a tight one crowds. Half scales with the type.
- Check: font size x 1.4 / rendered height (border included) is 0.4-0.6 for every button and field.

### 13. More padding at the sides than at the top

- Buttons, fields, toasts, badges, chips, tabs, menu items: side padding twice the top and bottom (`12px` becomes `12px 24px`). Cards, panels, banners, table cells never less at the sides than at the top. A leading icon's side gets 2-3px less.
- Why: letters do not fill the line and line height adds air above and below, so equal padding already looks taller than wide.
- Check: those components have side padding 2x top and bottom; no other box has less at the sides.

### 15. Headings sit closer to their content than to what precedes them

- Every heading that introduces content (page, section, card, dialog; not a table header): 48px above, 8px below by default (`margin: 24px 0` becomes `48px 0 8px`), never under 2:1. Zero the top margin of the next element (`h2 + p { margin-top: 0 }`) or the larger margin wins and the 8px never shows. A heading at the top of its container takes the container padding as space above.
- Why: distance reads as relationship before any word; a heading halfway between two paragraphs belongs to neither.
- Check: rendered space above (after margin collapse) is at least 2x the space below.

### 18. Stacked text is spaced by the smaller text's size

- A big text over a short line that belongs to it (number and label, card title and subtitle): the gap equals the smaller font size (a 17px label sits 17px under its 38px number). Sizes within 1.25x of each other (16px over 14px) are lines of one block: both at the larger line height, no gap. Heading over body: tip 15.
- Why: no gap jams the small text; a gap in its own size scales with what it labels.
- Check: each stacked pair's gap equals the smaller font size, or zero with both at the larger line height.

### 5. Keep Delete far from Save

- A destructive action (Delete, Remove, Discard, Revoke, Leave) never sits beside the button that saves or confirms. In a footer: Delete first in the markup with `margin-inline-end: auto`, Cancel and Save together at the other end. Never move it with `order` (breaks tab order), never style it as primary. Exception: a confirmation whose confirm is destructive ("Delete project?"): Cancel and Delete sit together, Cancel takes default focus.
- Why: neighbors read as equals, and a hand aiming for Save sometimes lands on its neighbor.
- Check: in every footer, toolbar and row with a save or confirm button, the destructive action is at the opposite end with whitespace between.

## Color

### 4. Tint your grays slightly blue

- No pure gray (equal R, G, B) for backgrounds, borders, text or icons, lightest surface to darkest text. Black text becomes a near-black tinted the same way; only pure white stays. Example: `#d1d1d1` becomes `#d1d3d5` (green +2, blue +4). Shift in the gray tokens so the scale moves at once. In OKLCH: chroma 0.004-0.014 at the brand hue (`foundations/color-systems.md` section 2). Grays tinted on purpose toward a warm brand stay; one interface never mixes warm and cool grays.
- Why: beside colored UI, pure gray looks flat and a little yellowed.
- Check: no gray has equal channels; in a cool palette every gray's highest channel is blue, lowest red.

### 9. On colored backgrounds, tint the text instead of black

- Never black or gray text on a color. White if it reaches 4.5:1 on the fill; otherwise a dark shade of the background's own scale (amber-800 `#92400e` on amber-100 `#fef3c7` is 6.4:1). Icons in the block take the text color.
- Why: black on a color mixes into a muddy tone; a same-color shade reads as part of the surface.
- Check: every text and icon on a colored fill is white or a darker shade of its own scale, 4.5:1 for text, 3:1 for icons.

### 12. One hue across every shade of a color

- Shades of one color (50-950 scale, a color with its hover and pressed states, a chart in shades of one color) share one hue; only lightness and chroma change. Blues at hsl(222 76% 42%), hsl(196 80% 56%), hsl(252 86% 78%) drifted to cyan and violet: use hue 222 for all. A chart whose series must be told apart uses distinct hues on purpose: that is several colors, not shades.
- Deliberate drift is allowed when all three hold: it moves one way as shades darken (darker shades turn toward their darker neighbor: yellow to orange to red, cyan to blue to violet, with chroma kept up); every shade still reads as the same color; a comment beside the tokens says why. Warm hues take the bigger turn (Tailwind yellow runs OKLCH hue 102 at 50 to 86 at 500 to 58 at 900, so the dark end is gold-brown, not olive), blues 10-15 degrees. Neutral ramps keep one hue: the hue is their tint.
- Why: a changed hue reads as a changed color; a drifted shade looks like another category or a mistake.
- Check: read each scale's hues in the token space (`hsl()` or `oklch()`): equal, or all three conditions met.

### 16. In dark mode, tone down the brand colors

- Dark theme: cut the chroma of every brand and accent color, and of chart colors drawn from them, by 20-30%, keep the hue: `oklch(0.53 0.25 264)` becomes `oklch(0.53 0.18 264)` (28% less). Do it in the dark tokens so buttons, selected rows, links and badges calm down together. Move lightness only where text needs it for 4.5:1 (text on the brand fill, brand-colored text on the dark surface).
- Why: a color tuned for white carries its saturation onto dark, where it glows and vibrates.
- Check: every brand and accent token's dark chroma is 70-80% of its light chroma at the same hue. Rest of dark mode: `foundations/color-systems.md` section 5.

### 7. Layer a few small shadows instead of one big one

- Never one drop shadow like `0 22px 44px 4px rgb(0 0 0 / 0.5)`. Every shadow (cards, popovers, menus, dialogs, toasts) is a stack of three: a 1px ring for the edge, a tight one for contact, a wide soft one for lift:

        box-shadow:
            0 0 0 1px rgb(0 0 0 / 0.06),
            0 2px 4px rgb(0 0 0 / 0.06),
            0 12px 28px -6px rgb(0 0 0 / 0.16);

- Every layer is black (or the project's dark ink) at low opacity, never an opaque gray or a light or saturated color, in light and dark. On dark surfaces, depth mostly comes from lighter raised surfaces plus a hairline (`color-systems.md` section 5).
- Why: a real object casts a crisp shadow where it nearly touches and a soft one around it. One big blur has neither: a sticker with a muddy halo. The ring gives a white card an edge on a white page.
- Check: every `box-shadow` has three layers, none with blur over 28px or opacity over 0.16.

## Components and forms

### 11. Labels above fields; a placeholder is not a label

- Every input, select and textarea has a visible label above it, tied with `<label for>` or by wrapping; checkboxes, radios and switches take theirs beside them. A placeholder is empty or an example value (`name@company.com`). Exception: a lone search box with a visible magnifier and a "Search..." placeholder, which still carries `aria-label`.
- Why: a placeholder vanishes when typing starts, right when people look back to check what the field is for.
- Check: every field except a lone search box has a visible `<label>` whose `for` matches its `id`, or wraps it. Type into each field: the label is still there. More on forms: `foundations/forms-and-media.md`.

### 17. In tables, right-align numbers so digits line up

- Right-align every column of quantities people compare (amounts, counts, percentages, durations) and its header, with `font-variant-numeric: tabular-nums` and the same decimals down the column. Text columns stay left, and so do numbers that are names (order IDs, phone numbers).
- Why: right alignment puts ones under ones and decimals under decimals, so the biggest amount shows at a glance.
- Check: every quantity column's cells and header right-aligned, tabular figures, equal decimals.

## Copy

### 8. Sentence case, not title case

- Every UI string (buttons, labels, headings, menus, tabs, table headers, toasts): capitalize the first word, proper nouns and acronyms, nothing else. "Save changes", "Billing and plans", "API keys"; never "Save Changes". This holds for English strings; follow the language's own rule for others (French capitalizes like sentence case already).
- Why: title case puts a capital on every word, so labels read heavier and slower, and the capitals that mean something (names, acronyms) stop standing out.
- Check: search the strings; after the first word, every capital is a proper noun or acronym.

### 14. Button labels say what they do

- Label every button, and every link styled as one, with its outcome, verb first, plus the amount when money moves: "Pay $48.00", "Save changes", "Create account", "Send invite", "Delete 3 files". Never a bare "Submit", "OK", "Continue", "Yes" or "Confirm"; "Continue to payment" is fine, it says where it goes. More: `foundations/ui-controls.md`.
- Why: people decide from the button alone; the amount answers the last question they have.
- Check: every label starts with a verb, every payment button shows its amount, none is one of the five bare words.

## States and pages

### 19. Every empty state has a CTA

- Three parts: what is empty in plain words ("No projects yet"), one line on why or what goes here ("Projects keep your docs, tasks and files in one place."), and one button that is the next step. Never a bare "No items found." Pick the button by cause:

        Why is it empty?
            Nothing made yet                  -> makes the first one ("New project")
            A search or filter found nothing  -> clears it ("Clear filters"), text names the search
            Everything is done                -> opens what comes next ("View archive")
            No access, or failed to load      -> fixes that ("Request access", "Try again")

- One message serving several causes is split into one state per cause.
- Why: an empty screen is a dead end unless it says what to do, and for a new user it is often the first screen.
- Check: load every list, table, search, inbox and dashboard with nothing in it; each shows all three parts and the button works.

### 20. On landing pages, the CTA is way bigger than feels normal

- Only in hero and CTA sections of landing and marketing pages; product screens size buttons by tips 2 and 13. Size the main CTA the way that feels normal, then multiply its font size by 1.7 (20px becomes 34px), padding and radius in em so tips 2 and 13 keep their proportions as it grows (`padding: 0.5em 1em; border-radius: 0.5em` at line height 1.4). The secondary button beside it stays at the starting size, the two centered on each other. The CTA is the hero's only filled button, in the accent or the ink color. If the label wraps at 375px, shorten it before shrinking the text.
- Why: what feels big enough while building reads timid live, where people decide in a second.
- Check: CTA font size at least 1.7x the secondary's, padding in em, only filled button in the hero, label on one line at 375px.

## Verify

Run every check you can. In a code-only review, compute what the code allows (sizes, ratios, OKLCH, contrast) and list the checks not run with what each would catch.

- [ ] Render at real size and at 375px wide, in every theme.
- [ ] Read computed styles of every text style and every button, field and one-line box: tips 1, 2, 3, 6, 10, 13.
- [ ] Measure colors in hex and OKLCH: grays (4), text on colored fills with contrast (9), scale hues (12), brand tokens in both themes (16), shadows (7).
- [ ] Measure spacing around every heading (15) and inside every stack (18).
- [ ] Type into every field: its label stays (11).
- [ ] Empty the data: every list, table, search and inbox shows its three parts and button (19).
- [ ] Search the strings for Title Case and for a bare Submit, OK, Continue, Yes, Confirm (8, 14).
- [ ] Look at footers, tables and hero at real size: Delete stands apart (5), digits line up (17), the CTA is the biggest thing in the hero (20).

**Building** delivers the change in the project's tokens and components, then one line per tip applied (tip, where, before to after) and one per tip broken on purpose with the reason. **Reviewing** delivers the stock list, the findings table, the problems no tip covers and the checks not run.

Adapted from charles-design-tips and charles-design-principles by Charles Liu (MIT). The text-layout and color tips originate in Dan Liu's threads "10 practical tips for improving your text layout" and "10 practical tips for choosing colors"; eight tips come from Emil Kowalski's design rules.
