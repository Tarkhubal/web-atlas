# UI controls: which one, how many, how it behaves

Thresholds and behaviour per control, so a build or a review can choose and check one. The base choice table (radio, select, checkbox, range, date, file) is `foundations/forms-and-media.md` section 3; labels, errors and submit buttons are its sections 4 and 5; this file adds the limits it lacks. Keys, roles and focus rules per widget are `foundations/aria-widgets.md`; WCAG criteria are `foundations/accessibility.md`; menus as page structure are `layouts/navigation.md`. Sources: Balsamiq wireframing course (citing Apple, GNOME, KDE and USWDS guidelines and Nielsen Norman Group), HHS usability guidelines, ustwo, Userfocus, HLO.

## 1. Buttons and links

- **Few buttons**: each extra one weakens the others; one default (primary) per screen, the one most people pick. No default when a wrong press loses data. [Balsamiq 24-26]
- **Verb labels**: a verb or verb phrase, "..." when it opens another dialog, paired buttons the same width, short enough to survive translation (+75% or more for buttons, tabs and badges; +40% for body text). Destructive buttons sit apart from harmless ones. [Balsamiq 26; ustwo 28]
- **Links navigate, buttons act**: never a text link to trigger an action, never a button dressed as another control. Links look different from non-links, and that style is never reused on something unclickable. [Balsamiq 25, 47]
- **Disabled**: never on submit. Elsewhere a disabled control says why in text and stays focusable (`aria-disabled`). [forms-and-media 5]
- **One box size for every state** (default, hover, selected, disabled): same border width (transparent when not drawn) and padding, so a toggle moves nothing. [ustwo 101]

## 2. Choosing the input

- **Free text only when the answer cannot be predicted.** A known list (country, salutation, payment method, colour, time slot) gets a constrained control: fewer errors, recognition instead of recall. Counter-weight: typing is faster than picking for dates and travel in two studies, with more errors; and switching keyboard to mouse mid-form slows entry, so do not force a popover into a form that can be typed through. [Balsamiq 30; HHS 13:14 p.145, 13:25 p.152; ustwo 53]
- **One number, one field**: phone, card, national id are never split into one box per group; one field, a forgiving format, grouping shown as typed. Field width hints at the expected length. [Balsamiq 31; HHS 13:15 p.146]
- **Radios or select by count**: radios up to about 8 when options are short (2 to 5 is the comfortable default); a select from 7 to 15 items; above about 15 a combobox. Radios beat drop-downs for one-of-few in speed and preference, and some older visitors do not know how to use a drop-down. A familiar list the reader can predict before opening (months, days, countries) may stay a select. [Balsamiq 35-36, 39; HHS 13:11 p.142, 13:13 p.144]
- **Select behaviour**: logical order (chronological for dates, alphabetical for names), unselectable group headings, opens on a click anywhere on the control, one select never rewrites another's options, and with no sensible default choose none: a pre-selected value looks like a decision. [Balsamiq 36]
- **Radios or checkboxes**: radios for exactly one valid answer (at least two of them), checkboxes for zero or more; checkboxes are fastest for multi-select. A lone checkbox when the opposite is obvious ("Show AM/PM"), two radios when it is not ("Digital or analog"). [Balsamiq 39-40; HHS 13:11]
- **Option rules**: a label for the group and one per option, vertical by default, the label is part of the hit area, no action fires on selection (that is a button's job), no negative wording ("Don't sign me up"), the indeterminate state only for a parent whose children are partly set. [Balsamiq 41-42]
- **Consent defaults serve the person**: no pre-selection; add "None" or "Prefer not to say" when a neutral answer exists. [Balsamiq 41]
- **Changing a value never navigates, submits or opens a window by itself**: an explicit button does that. A filter that updates the same page's list is fine. [Handbook 46-47]

## 3. Tabs

- **Use** for closely related peers at one level: at most 5 on mobile, under 7 on desktop, never a single tab, never a sequence (a wizard is steps), one set per screen. [Balsamiq 51-54]
- **Content**: the most important content in the first tab; controls inside a pane affect only that pane. Tabs bury content, so people must guess where things are: if a label cannot be made descriptive in the space, use a menu or list instead. [Balsamiq 51-54; HHS 7:5 p.83]
- **Look**: tabs joined to their panel read as tabs; never icon-only; never wrapped onto a second row (scroll or fold); never revealed only on hover. [Balsamiq 51-54; HHS 7:6 p.84]
- **Selected state** (tabs, vertical nav, menu bar) gets more contrast than the others, not only bold. Sections with their own URLs (account, billing, team) are navigation, not tabs. [Balsamiq 54, 62, 69]

## 4. Accordions and tooltips

- **Accordion for content** only when readers will not want all of it at once (a mobile menu, a long reference list); FAQ answers stay visible (`layouts/section-grammar.md`). "People hate long pages" is a myth: never collapse just because there is a lot. [Balsamiq 71-75]
- **Accordion for navigation** only with 2 or more main sections each holding 2 or more sub-sections, under 10 main sections, two levels. [Balsamiq 71-75]
- **Behaviour**: whole header is the target, a plus on a collapsed panel (the icon shows what a click does), no opening on hover, no horizontal accordion, animation 250 ms at most (none beats a slow one). Open panels: allow several at once for reference lists where readers compare; one at a time only for nav in tight space, first panel open. [Balsamiq 71-75; Trust 16]
- **Tooltip**: details on demand, never the only explanation and never for what the view already shows. Icon-only buttons get one, icon plus text does not. Plain text of 60 to 75 characters, starting with the verb, never covering what it describes. [Balsamiq 81-84]
- **Tooltip timing**: opens after about 1 s of still pointer, stays up to 10 s, fades in 150 ms. Opens on focus as well as hover, dismissible with Esc and hoverable (WCAG 1.4.13). Not the `title` attribute; touch has no hover, so give a visible info button. Never a way to read truncated text. [Balsamiq 83-84; Handbook 64]

## 5. Navigation controls

- **Menu bar** (primary only): 9 or fewer top-level items, one word each, text not icons (a logo for Home is the exception), one submenu level, structured by the visitor's tasks not the org chart. Most important first, main action last. A text "Home" or site name beside the logo: many do not know the logo links. A mega menu only when one section holds many links, and only with Esc, hoverable content and keyboard support (`layouts/navigation.md`). [Balsamiq 65-69; Trust 15; HHS 5:4 p.61]
- **Click beats hover** for cascading menus: about 18% faster, fewer errors, preferred. [HHS 10:13 p.116]
- **Vertical nav**: group with titles, names shorter than page titles, at most 2 levels, category labels expand rather than link, same side on every screen, the current item not styled as clickable. [Balsamiq 62]
- **Breadcrumbs** are a supplement, never the only way up: site hierarchy not the visitor's path, current page last and unlinked (repeat its title in a heading), one-character separator, above the content below the main nav, collapse with "..." past about 5 levels, skip where a visible tree shows the path. [Balsamiq 56-59]

## 6. Tables, paging, icons

- **Table** from 3 columns up (two is a pair of lists). Header row; text left, numbers right with few decimals (`tabular-nums`, `foundations/css-craft.md`); one click sorts in the natural order with an arrow, a second reverses; colour only for outliers or failures. [Balsamiq 91-95]
- **Long tables**: one scroll with sticky header and a filter above (search stays whole); a filter says a subset is shown; one row action as a link or icon in the last column; details through an expanding row only for complex tables. [Balsamiq 91-96]
- **Paging**: listings and results get real paged URLs, 10 per page for public services, with the total and a page-size choice; goal-directed lists are paged, not infinite, so the footer stays reachable. Paging sits at the bottom, filters and bulk actions on the edges. [Balsamiq 94-96; HLO 56; HHS 8:2 p.91]
- **Icons**: one metaphor used once; arrows only for real direction (next, up), not reply or undo; a text label beside each unless universal (home, print, search); no text inside an icon; never one that commonly means something else; filled and outline pair for on and off. [Balsamiq 98-102]

## 7. Validation, alerts, dialogs

- **Validation states**: shown only after the field was touched; the typed value kept; three states (success, warning for valid but not recommended such as a weak password, error); never colour alone (icon and text too); a summary at the top is the fallback when checks cannot run before submit. Prevent the error with a constrained control first. [Balsamiq 77-79]
- **Alert dialog** only for risk that is immediate, actionable, not obvious and rare. Two buttons, the default one names the action (never "OK", "Yes" or a bare "Cancel"), Esc and a close dismiss it, user's vocabulary, no success alerts unless an important action finished. "Annuler la commande" and "Garder la commande", not "OK / Annuler". [Balsamiq 86-89; ustwo 58]
- **Undo beats "are you sure"**: deletion goes to a trash or a toast with "Annuler" for 8 to 10 s; a confirmation dialog only for what cannot be undone. A paid or legal submit gets a review step with "Modifier" and a confirm button that names the outcome. [ustwo 56-57]
- **Status and verb agree**: a green check on a dialog that says nothing was installed is the worst error design. Submit every form empty and with one bad value, then read what appears. [Userfocus 44-45]

## 8. Site search and results

- **Reach**: a search box on every page of a content-rich site, same place on each, not only the home; it does not replace a clear structure and adds nothing on a small site. A large field and a button labelled "Search" or "Go", not "Submit": testers clicked Search with an empty box. Docs-site search is in `archetypes/docs-devtool.md`. [HHS 17:1 p.188; Trust 12; HLO 55, 60]
- **Query**: design for one or two keywords; advanced options on a separate page, simple examples under the box. Case-insensitive, diacritic-insensitive (French), punctuation in codes ignored, common misspellings tolerated. [HHS 17:3 p.190, 17:4 p.191; HLO 55]
- **Scope**: the whole site, or say exactly which part; a scope selector defaults to "everything". Several search types (site, products, people) are named next to the box. [HHS 17:5 p.191, 17:7 p.192]
- **Index** built on the visitors' words: synonyms and the query log, since writers overestimate their audience's vocabulary. Suggestion chips or facets from that vocabulary narrowed searches (about 70% more targets found, one study). [HHS 17:6 p.192, 17:8 p.193]
- **Results**: a title, a short plain description with the query words highlighted, no raw URLs, sortable by price, size or date when it matters; a flat unordered list is the failure. [HHS 17:2 p.189; HLO 55-56]
- **Zero results is an error state**: say what was searched, offer "did you mean", loosen filters or list the most popular items; auto-correct only when the correction is near-certain. A dead "no result" is not enough. [Userfocus 48-49]
