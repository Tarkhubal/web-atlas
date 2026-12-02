# ARIA widgets: native first, then the key and role contract

One block per widget: the HTML-first choice, keys, required ARIA, common mistakes. Native elements are in `semantic-html.md`, the audit and test script in `accessibility.md`, nav patterns in `layouts/navigation.md`, select in `components/select/README.md`. Source: [Gay] (Gay and Karasyov, *Web Accessibility for Developers*, 2019, PDF pages), corrected to WAI-ARIA APG and WCAG 2.2 where marked "now".

## 1. Rules

- **A role is a promise of keys.** ARIA changes what assistive tech is told, never what the element does: each role you add owes its keyboard contract (focus entry, arrows, Enter or Space, Esc). A role without its keys is worse than none. A custom widget copies the native control's keys: predictable, consistent, conventional. [Gay 71, 99-100, 113]
- **Native costs nothing.** A div rebuilt as a button, checkbox or accordion header needs `tabindex`, role, name, Enter and Space, state updates and a focus style to reach what `<button>` gives. Count that cost in review. [Gay 71, 139-141]
- **Never put a widget role on a structural element**: a heading given `role="button"` leaves the outline. Heading outside, `<button>` inside. [Gay 71]
- **Roles are fixed, states change.** A menu bar on desktop and a toggle on mobile are two markups. States (`aria-expanded`, `-selected`, `-pressed`, `-checked`, `-valuenow`) are rewritten on every interaction: one function writes each, and every open, close and select path goes through it. Properties (`aria-controls`, `-labelledby`, `-describedby`, `-haspopup`) are written once. [Gay 73-75, 83]
- **Roving tabindex**: in a composite (tabs, toolbar, tree, listbox) one item has `tabindex="0"`, the rest `-1`; arrows move the 0. Alternative for combobox, listbox, tree: focus stays on the container or input and `aria-activedescendant` names the active child. Never positive `tabindex`. [Gay 110, 264]
- **Hide closed parts with `hidden` or `inert`**, which remove them from focus and the accessibility tree together; `aria-hidden` plus `tabindex="-1"` juggling is dead. `role="presentation"` or `none` gave four different outputs on four reader pairs: use it only on an `img` with empty alt, never to hide content. [Gay 117-120, 237-240]
- **`role="application"`** switches off the reader's heading, landmark and link shortcuts: only for an embedded editor or file manager, never a carousel or tabs. [Gay 116-117]

## 2. Disclosure, accordion, FAQ

- **HTML first**: `<details>` with the same `name` for an exclusive group, no JS (`layouts/section-grammar.md` section 15; FAQs stay inline, section 14); otherwise `<button aria-expanded aria-controls>` inside a heading, and a panel that is `hidden` or `inert` while closed.
- **Keys**: Enter or Space toggles. Optional: Up, Down, Home, End between headers.
- **ARIA**: `aria-expanded` on the button only. `role="region"` on panels only for about six panels or fewer, each named; more panels fill the landmark list with noise. A panel gets `tabindex="0"` only when it holds nothing focusable. [Gay 195-201]
- **Mistakes**: `aria-hidden` plus `tabindex` on the closed panel; click handler on a div; saying "multi-open" with `aria-multiselectable` (invalid here: use visible text).

## 3. Site navigation with dropdowns

- **HTML first**: `<nav aria-label>` with a `ul` of links; one `<button aria-expanded aria-controls>` per dropdown; the closed list `hidden`. A `popover` works for panels.
- **Keys**: Enter or Space toggles; Esc closes and returns focus to the button; Tab walks naturally through the links. No arrow-key model needed.
- **Mistakes**: `role="menubar"` or `menu` for site nav: screen readers switch into forms mode inside a menu role and links lose their normal behaviour. Menu roles are for action menus (section 7). Hover-only opening. [Gay 241-246]

## 4. Dialog and popover

- **HTML first**: `<dialog>.showModal()` gives focus trap, Esc and an inert background; the `popover` attribute gives Esc, light dismiss and focus return for non-modal panels.
- **Keys**: Esc closes; Tab stays inside a modal. Focus goes in on open (the least destructive control in a confirmation), returns to the opener on close.
- **ARIA**: accessible name (`aria-labelledby` to its title). `aria-modal` only on a hand-built dialog; `role="alertdialog"` for a destructive confirmation that demands an answer, with at least one focusable control. Plain `role="dialog"` is non-modal. [Gay 106-109]
- **Mistakes**: `alert()`, `confirm()`; closing without returning focus; a modal whose background stays tabbable.

## 5. Tooltip

- **HTML first**: visible hint text under the label for anything every user needs. A tooltip is only extra.
- **Keys**: opens on hover and on focus of the trigger; the trigger keeps focus (the tooltip is never focusable); Esc dismisses even while hovered; focus-opened closes on blur.
- **ARIA**: `role="tooltip"` element linked with `aria-describedby`. Not a live region (it double-announces). WCAG 1.4.13: dismissible, hoverable, persistent. [Gay 161-163]
- **Mistakes**: essential text only in a tooltip (touch and many reader users never trigger it); `title` as the tooltip; a link or button inside (that is a popover or non-modal dialog).

## 6. Tabs

- **HTML first**: only for in-page switching of one view. Sections with their own URLs (account, billing, team) are links in a `nav` with `aria-current="page"`; no tab role.
- **Keys**: Tab enters at the active tab, the next Tab goes to the panel; Left and Right move and wrap (vertical: Up and Down); Home, End; Enter or Space activates if activation does not follow focus. A horizontal tablist never captures Up and Down. [Gay 212-216]
- **ARIA**: `tablist` > `tab` (`aria-selected`, `aria-controls`, roving tabindex) and `tabpanel` (`aria-labelledby`); `tabindex="0"` on the panel only when it has no focusable content.
- **Mistakes**: selection follows focus on a panel that fetches or animates slowly (use manual activation); two tab stops.

## 7. Action menu (Sort, Share, row actions)

- **HTML first**: a `<button aria-haspopup="menu" aria-expanded>` plus `role="menu"` list, or a `popover` of plain buttons when no arrow model is needed.
- **Keys**: opening focuses the first item (Up: the last); Up and Down move; Enter or Space activates and closes; checkbox and radio items toggle without closing; Esc closes and returns to the invoker; Tab closes; type-ahead jumps by first letter; disabled items stay focusable; separators skipped. [Gay 241-246]
- **Mistakes**: using it for site navigation (section 3).

## 8. Combobox and suggestions

- **HTML first**: `<select>` or `<input list>` when no filtering or custom rows are needed (`components/select/README.md`).
- **Keys** in the field: Down enters the popup (first item); Up optionally the last; Esc closes (optionally clears); Enter accepts; Alt+Down opens, Alt+Up closes and returns to the field. Never intercept arrows within the text, Home, End, selection or clipboard. [Gay 150-151]
- **ARIA**: on the input `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`; result count ("5 suggestions, use up and down") in a polite status region when the list appears, not on every keystroke. [Gay 146-149]

## 9. Tree (file browser) and docs sidebar

- **HTML first**: a docs sidebar is nested lists with disclosure buttons and `aria-current="page"`; no `role="tree"`.
- **Keys** for a real tree: Right opens a closed node or enters the first child; Left closes or goes to the parent; Up and Down walk visible nodes; Home, End; Enter activates; type-ahead above 7 root nodes; `*` opens siblings; one tab stop. Multi-select: Space toggles, Shift+arrows extend, Ctrl+A all, plus real Select all and Clear buttons. Selection follows focus only for a cheap, non-destructive view. [Gay 261-265]
- **ARIA**: `tree`, `treeitem`, `aria-expanded`, `aria-selected`; a flat or lazy DOM needs `aria-level`, `aria-setsize`, `aria-posinset`. [Gay 251]

## 10. Slider and progress

- **HTML first**: `<input type="range">` carries Left, Right, Up, Down, Home, End and PageUp, PageDown, plus the value; style with `accent-color` or the pseudo-elements. Add `aria-valuetext` or an `<output>` when the number needs units or words ("3 000 EUR", "Tuesday"). `<progress value max>` (no value when indeterminate), labelled. [Gay 187-188]
- **Custom slider ARIA**: `role="slider"` on the thumb with `aria-valuemin`, `-max`, `-now`, a label. Never leave the original text field in the Tab order.
- **Progress**: a bare progressbar is silent to an unfocused reader: announce coarse steps and "complete" in a polite status region, `aria-busy="true"` on the loading area. Worth a bar over a few seconds. [Gay 167-175]

## 11. Carousel

- **HTML first**: no autoplay; a scroll-snap row with native scrolling. If one rotates: a visible pause button (WCAG 2.2.2), real previous and next buttons, `inert` on off-screen slides.
- **Keys**: rotation stops while focused or hovered; Left and Right move; Tab reaches only the current slide's controls.
- **ARIA**: named region; instructions through `aria-describedby`; `aria-live="polite"` only while focused. Decorative slide images `alt=""`. [Gay 223-227]

## 12. Sortable list and drag and drop

- **HTML first**: "Move up" and "Move down" buttons on each row, or a "move to position" field; this meets WCAG 2.5.7 and serves keyboard and switch users.
- **Keys** if drag is kept: Up and Down move focus; Ctrl (Command on Mac) plus Up or Down moves the item one place; announce "moved to position 3 of 7" in a polite region; read usage instructions when the list takes focus. dnd-kit ships the keyboard sensor and announcements. [Gay 274-278]
