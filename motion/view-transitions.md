# View Transitions (same-document, cross-document, React, Next.js)

Timing and curve rules live in `craft/polish.md`. Component base: `components/view-transition-link`. The React API itself is documented at react.dev/reference/react/ViewTransition and in the Next.js guide listed under Sources; this file is what to decide and the minimum code.

## Support (checked 2026-11-28)

| Feature | Support |
| --- | --- |
| Same-document `document.startViewTransition()` | Chrome 111, Safari 18+, Firefox 144 (Chrome docs badges) |
| Types, `view-transition-class` | Chrome/Edge 125, Firefox 144, Safari 18 to 18.2 |
| Cross-document `@view-transition { navigation: auto }` | Chrome/Edge 126, Safari 18.2; Firefox not supported at the time of the Chrome docs fetch, re-check |
| React `<ViewTransition>`, `addTransitionType` | React 19.3 (Next.js guide dated 2026-11-18 uses 19.3) |
| Next.js `<Link transitionTypes>` | Next.js 16.2.0+ |

No support = no animation, the app works normally. Never build a flow where the transition carries information.

## Mental model

The browser snapshots old and new states as images and animates a pseudo-element tree: `::view-transition-group(name)` > `::view-transition-image-pair(name)` > `::view-transition-old(name)` and `::view-transition-new(name)`. Groups are siblings, so ancestor clipping never cuts them. Consequences:

- Animations are images: text is not re-laid out during a morph. Stretching happens when aspect ratios differ.
- Each name must belong to ONE rendered element at a time. Two elements with the same name skip the whole transition.
- `view-transition-class` shares styling between many names: `.card { view-transition-name: card-42; view-transition-class: card }`, then `::view-transition-group(.card) { animation-duration: 400ms }`.
- While it runs the overlay captures pointer events; add `::view-transition { pointer-events: none }`.

## What to animate (purpose first)

| Pattern | Says | Use for |
| --- | --- | --- |
| Shared element morph | same thing, going deeper | list item to detail hero |
| Directional slide (60 px + fade) | forward or back in a hierarchy | steps, detail pages |
| Same-route crossfade | same place, different content | tabs, filters |
| Suspense reveal | data arrived | skeleton to content |

A whole-page crossfade on every navigation says nothing: that is the slop version. If nothing persists across the cut, skip it.

Direction and exits (same rules as `library-choice.md` "Choreography"): forward moves content left (the new page enters from the right), back moves it right; Next and Back sliding the same way contradicts the action. An exit matches its entry, and is shorter and simpler than it: old out at 100 ms, new in at 280 ms, never both half-transparent at once. A morph between two dense views that change size in both axes sequences instead (old leaves, then new enters).

Adapted from choreograph by Emil Kowalski (MIT).

## React in Next.js App Router

React `<ViewTransition>` runs only inside a Transition, a Suspense reveal or `useDeferredValue`; plain `setState` does nothing. In Next.js, `<Link>`, `router.push` and `router.replace` are Transitions, so it works from the first `<ViewTransition>` with no config from Next 16.3 with React 19.3 (`experimental.viewTransition` existed from 15.2 and was removed in 16.3: delete it if a project still sets it; source: `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md`).

Shared-element morph (list to detail), from the Next.js guide:

```tsx
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";

// list item
<Link href={`/photo/${photo.id}`} prefetch>
    <ViewTransition name={`photo-${photo.id}`} share="morph" default="none">
        <Image src={photo.src} alt={photo.title} width={600} height={400} />
    </ViewTransition>
</Link>

// detail page, same name
<ViewTransition name={`photo-${photo.id}`} share="morph" default="none">
    <Image src={photo.src} alt={photo.title} width={1600} height={1067} />
</ViewTransition>
```

```css
::view-transition-group(.morph) { animation-duration: 400ms; }
::view-transition-image-pair(.morph) { animation-name: via-blur; }
@keyframes via-blur { 30% { filter: blur(3px); } }
```

Rules and traps:

- `default="none"` on every boundary, else each named boundary crossfades on every transition. With `default="none"` you must keep `share` explicit or the pair silently stops morphing.
- Names: id-based and namespaced (`photo-${id}`), unique among mounted boundaries.
- The pair forms only if the destination renders in the same commit as the click: prefetched or cached pages. If the page suspends into a skeleton first, no pair: it falls back to enter. Use `prefetch` on dynamic routes and test a production build with a cold cache.
- Both elements must be inside the viewport.
- Browser back, forward and swipe do not animate (React skips `popstate`). Offer an in-page back `<Link transitionTypes={["nav-back"]}>`.
- Put page-level `<ViewTransition>` in `page.tsx` or in `app/template.tsx`, never in a layout. Layouts persist, so enter/exit never fires there, and a layout wrapper around `{children}` silently disables page ones. A template remounts only when the segment right below it changes: `app/template.tsx` animates `/offres` to `/gestion`, but not `/offres` to `/offres/12` (same top segment `offres`). Each section with sub-pages gets its own `template.tsx` rendering the same boundary component (recipe below). Remove page-level wrappers, since a nested entering boundary does not animate on its own.
- A shared name that appears in two places of the same kind (an offer row in the full list and in the student's list) makes titles fly between two lists. Gate the morph by type: `share={{ "nav-forward": "title", "nav-back": "title", default: "none" }}` on both ends, with `transitionTypes` on the list links and on the back link.
- Directional slides: `<Link transitionTypes={["nav-forward"]}>` and `enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}` on both pages. Types are not automatic; you decide which links are forward.
- Same route, new param (tabs): `<ViewTransition key={slug} name="collection" share="auto" enter="auto" default="none">`.
- Suspense: `<Suspense fallback={<ViewTransition exit="slide-down" default="none"><Skeleton/></ViewTransition>}><ViewTransition enter="slide-up" default="none"><Content/></ViewTransition></Suspense>`. Exit 150 ms, enter fade 210 ms delayed by the exit, move 400 ms (Next.js guide values).
- Anchor the header: `view-transition-name: site-header`, group `animation: none`, old snapshot `display: none`, so only the content moves. Give its group `z-index: 1` too: groups stack in DOM order, so a named photo or cover later in the page paints over the frozen header while it morphs (seen on a portfolio, 2026-12-06).
- Do not name elements people click rapidly; hit-testing skips named participants during the transition.

Text morph between two line breaks (a one-line list title to a two-line heading): the default cross-fade shows both snapshots half-transparent, so the words appear doubled. Draw only the new snapshot and let the group carry it: `::view-transition-old(.title) { animation: none; opacity: 0; } ::view-transition-new(.title) { animation: none; }`. Give both ends `width: fit-content`, or the new text starts scaled to a column width. Then delay the page around it until the title has nearly landed (`::view-transition-new(.after-title) { animation: rise-in 240ms ease-out 200ms both; }` for a 340ms title), so the flying title never crosses visible text. Found on an internship site (2026-11-29, frames at 0.1x): the title was flying over the new page's tags and description.

Picture-aspect fix when a thumbnail (4:3) morphs to a hero (16:9): the snapshot is stretched. Set `::view-transition-old(.morph), ::view-transition-new(.morph) { height: 100%; object-fit: cover; }`. This is the usual remedy for replaced-element snapshots; verify in your layout.

### Site-wide page change in the App Router (template)

What: every navigation fades the old page out, then the new one rises 8px, while the header and footer stay still. Answers the complaint "page changes are abrupt" without a whole-viewport crossfade. Built on an internship site (2026-11-29, checked at 0.1x on a production build).

```tsx
// components/PageTransition.tsx, rendered by app/template.tsx and by app/<section>/template.tsx
import { ViewTransition, type ReactNode } from "react";

const PAGE_ENTER = { "nav-forward": "after-title", "nav-back": "after-title", default: "page-enter" };

export function PageTransition({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter={PAGE_ENTER} exit="page-exit" default="none">
            {children}
        </ViewTransition>
    );
}
```

```css
::view-transition-group(site-header) { animation: none; z-index: 1; }
/* Header and footer are identical on both sides: show the new root at once, no ghost. */
::view-transition-old(root), ::view-transition-new(root) { animation: none; }
/* Sequential, never both at once: the enter waits for the exit. */
::view-transition-old(.page-exit) { animation: fade-out 100ms var(--ease-in) both; }
::view-transition-new(.page-enter) { animation: rise-in 280ms var(--ease-out) 100ms both; }
@keyframes fade-out { to { opacity: 0; } }
@keyframes rise-in { from { opacity: 0; transform: translateY(8px); } }
```

Failed first: exit 120ms with the enter starting at 60ms. Both pages showed half-transparent on top of each other, which reads as a glitch even at full speed. Not for: a filter or search change on the same route (the template does not remount, which is right). There, key a boundary on the filter (`<ViewTransition key={filterKey} enter="list-enter" exit="list-exit">`) and change the filter inside `startTransition`; leave typing in a search box out of it, a cross-fade per keystroke is noise.

### Print morph plus frame stepping (gallery detail pages)

What: a tile opens into its detail page by morphing (`nav-forward`), Escape or "Planche" morphs it back (`nav-back`), and arrows step to the next or previous frame by sliding the whole page the way the arrow points (`frame-next`, `frame-prev`, via `router.push(href, { scroll: false, transitionTypes })`). Built on a portfolio (2026-12-03), checked at 0.1x on a production build.

- One map gates every shared print, on both ends: `share={{ "nav-forward": "print", "nav-back": "print", default: "none" }}`. A resolved `"none"` leaves the boundary unnamed, so while stepping the photo travels inside the page snapshot instead of popping on its own.
- The page boundary (template) maps the frame types to slide classes: `enter={{ "frame-next": "frame-from-right", "frame-prev": "frame-from-left", ... }}`, `exit={{ "frame-next": "frame-to-left", "frame-prev": "frame-to-right", ... }}`.
- Sequential, never overlapping: old out in 150 ms, new in 360 ms delayed by 150 ms. Failed first: 220 ms out and 380 ms in starting together doubled the captions for about 100 ms.
- `/photos` to `/photos/3` stays under one top segment: give `app/photos/template.tsx` the same boundary, or the root template never remounts.
- Header and popover menu links that also use `nav-forward` are harmless: no tile with that name is mounted there, so the page simply rises.

### Iris and shutter over a darkroom (whole-screen changes, React)

What: going to the photographs, a six-blade aperture (hexagon, turning 120deg as it opens) opens the new page from the link that was pressed; between other pages the new page opens from a slit across the middle (focal-plane shutter). The old page darkens, then shrinks to 0.9 and goes, over a dark layer. Built 2026-12-03 on a portfolio, frames checked at 0.1x.

- Types on links (`transitionTypes={["iris"]}`), and the page boundary maps them to real classes: `enter={{ iris: "iris", shutter: "shutter", ... }}`, same for `exit`. Failed first: mapping them to `"none"` to animate the root instead. When every boundary resolves to `"none"` React never calls `startViewTransition`: nothing animates.
- React hides `::view-transition-group(root)` itself (an animation holding `opacity: 0`) and zero-sizes `::view-transition`, so a background on either never shows. The dark comes from an empty fixed layer under the pages: `.darkroom { position: fixed; inset: 0; z-index: -2; view-transition-name: darkroom; }` first in `<body>`, `::view-transition-group(darkroom)` with `animation: none` always and `background: var(--dark)` under `:root:active-view-transition-type(iris)`.
- Page snapshots are as tall as the page and transparent where the paper comes from `html`. Give the page wrapper its own paper only during these types (`:root:active-view-transition-type(iris) .page { background: var(--paper); }`): opaque all the time, it covers a cover morphing above it on `nav-forward`.
- Coordinates live in the snapshot's box, not the viewport's. At click time a capture listener stores `--vt-x`, `--vt-ny = clickY - main.offsetTop` (the new page starts at the top, under the header), `--vt-oc = innerHeight / 2 - main.getBoundingClientRect().top` (old page `transform-origin`) and `--vt-nc = innerHeight / 2 - main.offsetTop` (slit centre). Keyboard clicks (`detail === 0`) use the link's centre.
- The aperture is one registered number: `@property --iris { syntax: "<number>"; inherits: false; initial-value: 1; }` animated 0 to 1, with `--r: calc(var(--iris) * 135vmax)` and `--a: calc((1 - var(--iris)) * 120deg)` feeding six `polygon()` points `calc(var(--x) + cos(var(--a) + 60deg * k) * var(--r))`. 135vmax covers a 16:9 screen from any corner. 780 ms ease-in-out.
- The slit stops at the screen edges, not the page's: `to { clip-path: inset(max(0px, calc(var(--c) - 50vh)) 0 max(0px, calc(100% - var(--c) - 50vh)) 0); }`. 640 ms, 80 ms after the old page starts sinking.
- Old page: `50% { opacity: 1; filter: brightness(0.3); } to { opacity: 0; transform: scale(0.9); filter: brightness(0.15); }`. Failed first: fading and darkening together read as grey, not as a darkroom.
- Chromium 130 ignores the list form `:active-view-transition-type(iris, shutter)`: one type per selector.
- CSS modules hash `view-transition-name` (`site-header` became `ldgnoG_site-header`, so the header cross-faded instead of holding still): set the name inline (`style={{ viewTransitionName: "site-header" }}`) or in a global stylesheet.
- Header links pick the type from `usePathname()`: `nav-back` from a case page (the cover morphs home), `iris` to the photos, `shutter` elsewhere, nothing for a link to the page already shown.

## Same-document without React

```ts
function go(update: () => void, type: "forwards" | "backwards") {
    if (!document.startViewTransition) return update();
    document.startViewTransition({ update, types: [type] });
}
```

```css
:active-view-transition-type(forwards) ::view-transition-old(root) { animation: slide-out 300ms both; }
```

Toggling classes on `<html>` is the legacy path for browsers without types.

### Theme reveal from the switch (torch)

What: a theme change revealed by a circle that grows from the switch that caused it. Mechanism: snapshot with `startViewTransition`, disable the default cross-fade, then animate `clip-path` on `::view-transition-new(root)` from the button's centre to the farthest corner. Use when the theme has a physical cause in the product's world (a red torch for night vision, a lamp, a darkroom safelight). Not for an ordinary light/dark toggle people flip daily: there the swap stays instant. Slop trap: the same circle on every site's dark-mode button; it must come from an object. Built in `les-veilleurs` (2026-11-28, verified frame by frame at 0.1x in headless Chromium).

```ts
const box = button.getBoundingClientRect();
const x = box.left + box.width / 2;
const y = box.top + box.height / 2;
const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("startViewTransition" in document)) apply(next);
else document.startViewTransition(() => apply(next)).ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 450, easing: "cubic-bezier(0.32, 0.72, 0, 1)", pseudoElement: "::view-transition-new(root)" },
));
```

```css
::view-transition-old(root),
::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
```

Restore the theme before first paint with an inline `<head>` script reading `localStorage` and `suppressHydrationWarning` on `<html>`; read it in the switch with `useSyncExternalStore` (MutationObserver on the attribute, server snapshot `false`) instead of a `useEffect` correction. In Next, keep the storage key in a plain module: a constant exported from a `"use client"` file arrives in a server component as a client reference, not a string.

## Cross-document (multi-page sites, Astro, hard navigations)

Same origin only, both pages opt in, no JS to start:

```css
@view-transition { navigation: auto; }
```

- Triggers on link clicks and back/forward; not on address bar, bookmarks, reload. Navigation over 4 s skips it in Chrome.
- `pageswap` (old page) and `pagereveal` (new page) fire on every same-origin navigation; check `event.viewTransition`. Set names on the fly there (`card.style.viewTransitionName = "hero"` on the clicked card in `pageswap`, then clear it after `finished`) instead of naming every list item, and so back/forward and BFCache still work.
- `pagereveal` must be registered before first render: a classic parser-blocking script in `<head>`, or `blocking="render"`.
- `<link rel="expect" blocking="render" href="#hero">` delays first paint until the element exists. It hurts incremental rendering: measure Core Web Vitals first.
- In a Next.js App Router app, client navigation does not reload the document, so the React path above applies; the CSS opt-in is for hard navigations and static multi-page sites.

## Reduced motion

Slides simulate travel and are the main trigger; morphs and crossfades carry less risk. Simplest (Next.js guide):

```css
@media (prefers-reduced-motion: reduce) {
    ::view-transition-old(*),
    ::view-transition-new(*),
    ::view-transition-group(*) {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
    }
}
```

Better: keep a 150 ms crossfade, remove translate and morph travel. React does not do either for you.

## Sources

- https://nextjs.org/docs/app/guides/view-transitions (Next.js guide, updated 2026-11-18, demo https://react-view-transitions-demo.labs.vercel.dev)
- https://react.dev/reference/react/ViewTransition
- https://developer.chrome.com/docs/web-platform/view-transitions/same-document
- https://developer.chrome.com/docs/web-platform/view-transitions/cross-document
- https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-view-transitions/references/nextjs.md (gotchas)
- https://transition.style/ (Adam Argyle, clip-path transition recipes; listing page only)
