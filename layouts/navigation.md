# Navigation forms

Navigation is the site's table of contents: it tells the visitor what exists and where they are. Decide it from the page list in the archetype, not from a template. No kicker labels, no numbered tags above titles. Pair with `motion/principles.md` for menu motion and `craft/polish.md` for focus states.

Evidence to design from (Nielsen Norman Group, 179 participants, https://www.nngroup.com/articles/hamburger-menus/): hidden menus were used 27% of the time on desktop vs 48% visible; on mobile 57% hidden vs 86% combo (some links visible, rest in a menu); hidden nav cut content discoverability by more than 20%. Rule: desktop shows top-level links; mobile with 4 or fewer links shows them; with more, show the 3 or 4 that matter and hide the rest.

## Header forms

### 1. Visible inline row (default, 3 to 5 links)
Wordmark left, links right, one action as plain link or button. Why: zero cost to find anything. Not when: more than 6 top-level items.
Slop trap: centered logo, floating pill with blur and a glow. Use a flat bar, bottom rule at most.
```css
.site-header { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 2rem; padding-block: .75rem; }
.site-header nav ul { display: flex; gap: 1.5rem; list-style: none; padding: 0; }
.site-header a[aria-current="page"] { text-decoration: underline .1em; text-underline-offset: .3em; }
```

### 2. Menu word, full-page index
A text button "Menu" opens a full-screen index of every page in large type, arrows or numerals as list markers, plus a skip link. Why: the menu is a real page of the site, so it can hold 10 to 30 destinations and show what is inside each. Not when: 5 pages or fewer.
Reference: https://artemiilebedev.com stacks Work, alter-ego, Journal, information, Archive, contact with arrow markers, and repeats them as a sitemap block; skip-to-content comes first.
```tsx
"use client";
import { useId, useRef } from "react";

export function MenuIndex({ links }: { links: ReadonlyArray<{ href: string; label: string }> }) {
    const ref = useRef<HTMLDialogElement>(null);
    const id = useId();
    return (
        <>
            <button type="button" aria-haspopup="dialog" aria-controls={id} onClick={() => ref.current?.showModal()}>Menu</button>
            <dialog id={id} ref={ref} aria-label="Site index">
                <form method="dialog"><button>Close</button></form>
                <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
            </dialog>
        </>
    );
}
```
`<dialog>` gives focus trap, Esc, and inert background for free. Style `::backdrop` solid, not blurred.

### 3. Sentence nav
Navigation as the hero sentence ("We design [disciplines] for [sectors]"), each slot a link, plus a search overlay filtered by the same two facets. Why: scope and nav in one. Reference: https://www.pentagram.com (primary: Work, About, News, Contact, Search, Archive).

### 4. Mega menu with image cards
Dropdown panels grouped by theme, each entry a small image plus label. Why: for catalogs with visual identity. Not when: items have no picture. Use `<button aria-expanded>` plus a `popover` or disclosure (a button and a list of links, not `role="menubar"`), never hover-only: click was about 18% faster than mouse-over, with fewer errors [HHS 10:13 p.116]. Allowed only with Esc closing it without moving the pointer, a panel the pointer can enter, and a panel that stays until dismissed or the trigger loses hover and focus (WCAG 1.4.13) [Handbook 64]. Cascading menus with inner scroll fail with low-experience readers [HLO 53]. Reference: https://deltacafes.com/en (two dropdowns with image cards).

### 5. Left rail
A vertical nav fixed at the left for sites with 8+ sections or docs; content on the right. Why: vertical lists scale. Make it a container for width-based labels:
```css
.rail { container: rail / inline-size; }
.rail .label { opacity: 0; } @container rail (min-width: 8rem) { .rail .label { opacity: 1; } }
```
Pattern from https://ishadeed.com/article/css-container-query-guide/ (collapsible sidebar).

### 6. Keyboard-first nav
Show the keys: "Books (B)", "Multimedia (M)", "[Esc] to home". Why: fast for repeat visitors, and visible hints teach it. Implement with real `<button>`s and a `keydown` listener that ignores inputs and modifier keys. Single-letter shortcuts need a settings switch to turn them off, or to be active only on focus (WCAG 2.1.4; speech input types letters) [Handbook 33]. Reference: https://stripe.press.

### 7. Command palette on a marketing site
Open with Ctrl or Cmd+K and a visible "Search or jump to" field in the header; results are pages, docs, changelog entries and actions ("Book a demo"). Why: sites with 40+ pages (docs, changelog, pricing) are faster to search than to browse. Not when: under 15 pages. Command palette and search-first nav suit expert tools; a public audience gets a browsable list (A to Z, showing all 26 letters even when some are empty, or topics): most low-experience testers browsed and skipped search [HLO 54, 92]. No verified marketing-site reference; mirror docs-site conventions.
Build: `<dialog>` + `role="combobox"` input + `role="listbox"` results with `aria-activedescendant`; Esc closes, focus returns to the trigger; the same pages must still be reachable by plain links.
```css
dialog.palette { inline-size: min(40rem, 92vw); margin-block-start: 12vh; padding: 0; border: 1px solid var(--line); }
dialog.palette::backdrop { background: oklch(0.2 0 0 / .5); }
```

## Sticky behaviours
Sources: https://www.nngroup.com/articles/sticky-headers/. Keep header height to the minimum for readable text and 44px (about 1 cm) targets; opaque background (translucent hurts contrast); avoid delayed "stalker" menus; a header that hides and reappears should react after a few px of upward scroll with a 300 to 400 ms slide.

- **Static**: no sticky. Right for short pages and for pages with in-page sticky tables of contents. Not sticky is a valid choice.
- **Always sticky, compact**: 48 to 56px, no change on scroll.
- **Hide on scroll down, show on up**: small script, or CSS where available. Reduced motion: no slide, toggle `visibility`.
- **Shrink on scroll** with a scroll-driven animation (no JS):
```css
@supports (animation-timeline: scroll()) {
    @media (prefers-reduced-motion: no-preference) {
        .site-header { animation: shrink linear both; animation-timeline: scroll(root); animation-range: 0 120px; }
    }
}
@keyframes shrink { to { padding-block: .25rem; } }
```
- **Stuck-state styling**: `container-type: scroll-state` on the sticky element's parent and `@container scroll-state(stuck: top)` on the child adds a shadow or rule only when pinned (shipped in Chrome 133; other engines were incomplete when last checked, so keep the unstuck style as the baseline and wrap it in `@supports`).
- **Anchor offset**: with any sticky header, set `html { scroll-padding-block-start: var(--header-h); }` so in-page links and focus do not hide under it (WCAG 2.2 Focus Not Obscured). A fixed bottom tab bar and cookie or chat widgets hide focus too: add `scroll-padding-block-end` equal to the bar height; the criterion fails only when the item is entirely hidden [Handbook 68].

## In-page index (long pages)
A sticky table of contents in the second column, current section marked with `aria-current="location"`. Build with `position: sticky; top: var(--header-h); align-self: start;` in a two-column grid; scroll-spy via IntersectionObserver or a `view()` timeline. Why: the reader sees the page's shape. On mobile show the same list above the first section, which also serves visitors landing from search [HHS 7:2 p.80]; give targets `scroll-margin-top`, a "back to top" link at the end of each section, and `scroll-behavior: smooth` only under `prefers-reduced-motion: no-preference` [Trust 15].

## Mobile navigation that is not a hamburger by default
Pick by link count:
1. **4 or fewer**: keep the same inline row, wrapped, 44px targets.
2. **5 to 8, flat**: horizontal scroll strip with `scroll-snap-type: x proximity`, the last item visibly clipped to signal more (bounded rail, never a second scroll axis at 320 CSS px). Add a fade only if it keeps text at 4.5:1. Tabs only when each label stays descriptive in the space; otherwise a menu or list [HHS 7:5 p.83].
3. **App-like site**: bottom bar with 3 to 5 items, text labels, `env(safe-area-inset-bottom)` padding. Never a bottom bar plus a hamburger.
4. **Content site with many pages**: the word "Menu" (not three lines), opening the full-page index of form 2, with in-page links to key content on the home page as NN/G advises.
5. **Index as home**: the mobile home page is the nav list itself (form 3 of `heroes.md`).
```css
.tabbar { position: fixed; inset: auto 0 0; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; padding-block-end: env(safe-area-inset-bottom); background: var(--bg); border-block-start: 1px solid var(--line); }
.tabbar a { min-block-size: 3rem; display: grid; place-items: center; }
```

## Structure and consistency
- **Thresholds**: 9 or fewer top-level items, one word each, one submenu level; a sidebar of at most 2 levels with the current item styled as non-clickable [Balsamiq 54-69]. Structure by the visitor's most frequent tasks, never by departments [Balsamiq 67]. Most important entries first, the main action last, the least used in the middle (serial position) [Trust 15].
- **Four jobs, own slots**: structural (main and local), associative (links inside the sentence they extend, site-wide quick links, footer), utility (login, cart, search, language), kept visibly smaller than the main nav [Mumbai 1.4].
- **Same everywhere**: nav, labels, logo, search field and the top clickable items keep one position on every page; pointers start moving before the eye finds the target, so no bar that changes height or order [HHS 7:4, 6:5, 14:2; Trust 12]. Show a text "Home" or the site name beside the logo: many visitors do not know the logo is a link [HHS 5:4 p.61]. Cross-subdomain handoffs (docs, shop, status) keep logo position and bar.
- **Local nav, modern forms**: a sticky sidebar column under the global bar in a 2-column grid, collapsing to a disclosure on mobile; a second row under the header; or a tree under the active item [Mumbai 1.4.1].
- **Location feedback is a set**: active-section cue (`aria-current`), breadcrumb where depth exists, link text equal to the destination heading, a URL that mirrors the location, a distinct visited colour on long link lists [HHS 7:1 p.79, 10:5]. Breadcrumbs are a supplement, never the only way back: `nav` with a name, `ol`, `aria-current="page"` on the last unlinked item, BreadcrumbList data [Balsamiq 56-59].
- **Low-experience audiences**: big left-hand nav with the current section highlighted, big Home and menu buttons, numbered Next and Back; items on the right were missed. File a topic under every category readers name, with audience labels ("women", "parents") [HLO 13, 49, 50, 53, 95].
- **Two-pane controls**: when people repeat choices and watch the result, keep choices and result visible together (sticky filter plus live result), at most three panes [HHS 7:8 p.86].
- **Never break Back**: modals, filters and steps live in the URL, `router.replace` for redirects, no history-push loops [HHS 7:3 p.81]. No dead end: 404, confirmation, empty state and last step each offer a way out [Jackson 44].
- **Accordions in nav**: only for mobile sections or long reference lists (2 or more sections, each with 2 or more children, under 10, two levels); several panels may stay open [Trust 16; Balsamiq 71-75].
- **Index pages**: a navigation-only page fits one screen or shows a continuation cue; people took the bottom of the first screenful for the end [HHS 7:9 p.87].
- **Multiple ways (2.4.5)**: every page reachable by two of nav, search, sitemap; the footer sitemap is the second [Handbook 65].
- **Hidden panels**: a drawer or menu slid off with `transform` or faded with `opacity` stays readable and tabbable: use `inert` or `hidden` (or `visibility: hidden` after the exit transition) [Handbook 12].
- After any CSS reordering (grid areas, `order`, `row-reverse`) tab through the page: focus and reading order still match the meaning [Handbook 27, 39].

## Footers as navigation
The footer is the sitemap: see `footers-and-endings.md`. Repeat the header links there; a visitor at the end of the page has no header in view. Reference: https://www.are.na footer (Discover, Product, Company, Support columns) and the sitemap block of https://artemiilebedev.com.

## Checklist
- Every destination reachable by link without JS; menu is a progressive enhancement of a list.
- `aria-current="page"`, visible `:focus-visible` ring with 3:1 against both backgrounds, Esc closes overlays and hover panels without moving the pointer, focus returns to the trigger.
- Skip link first in the DOM; landmarks `header`, `nav aria-label`, `main`, `footer`.
- Test at 320px width and 200% zoom: no clipped items.
- View transitions between pages (`@view-transition { navigation: auto; }`) are optional polish; wrap in `prefers-reduced-motion: no-preference`.
