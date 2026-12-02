# Style: retro OS

## The world it borrows from

One real operating system, picked and kept whole. Never a blend.

- Mac System 6/7 (1984-1991): 1-bit black on white, Chicago 12 for chrome, Geneva 9 for text, striped title bars, 1px outlines, hard 2px drop shadow on dialogs.
- Mac OS 8/9 "Platinum" (1997-2001): grey 3D bevels, colour icons, Charcoal and Geneva, rounded-less rectangles.
- Windows 95/98: `#c0c0c0` face, 2px double bevels, `#000080` to `#1084d0` title gradient, MS Sans Serif 11px, dotted focus rectangle.
- BeOS/Haiku: flat grey panels, a yellow tab as the window title, no heavy bevels.
- Early web (1996-2001): Times, `#0000ee` links, tiled backgrounds, visitor counters. A fourth, separate world.

Rule: one era per site. A Win98 bevel next to a System 6 stripe title bar reads as a theme pack, not a place.

## Character words

Tactile, literal, deliberate, dense, friendly-clunky, hard-edged, a little cheeky. Not "clean" and not "nostalgic" as a mood: the interface must behave like a machine you operate (windows stack, buttons depress, menus drop), or it is a costume.

## Type

Chrome (title bars, buttons, menus, tab labels) in a pixel face, drawn at integer multiples of its design grid so edges stay crisp. Body copy in a readable face. Never set paragraphs in a pixel font.

- Chrome: Departure Mono (OFL 1.1, by Helena Zhang, github.com/rektdeckard/departure-mono; use sizes in increments of 11px: 11, 22, 33), DotGothic16 (Google Fonts, 16px and 32px), Pixelify Sans (Google Fonts, variable wght 400-700), Silkscreen (Google, caps, 8px grid: 16px), VT323, Jersey 10, Tiny5. Press Start 2P only for a game screen, never for UI.
- Body: Atkinson Hyperlegible Next (Google, wght 200-800) at 16-18px, line-height 1.5, or IBM Plex Sans / Mono. This is the accessibility lever: a Geneva-like feel with real legibility.
- Headline: the chrome face at 2x or 3x integer scale (`font-size: 2rem` on a 16px pixel face). Tracking 0 (Poolsuite sets ChiKareGo2 at 16px with -1px, which only works because its glyphs are tuned for it).
- CSS: `-webkit-font-smoothing: none; font-smooth: never; image-rendering: pixelated; font-synthesis: none;`. Disable synthetic bold: pixel faces fake it badly.
- Sizes: 11/16px chrome, 16-18px body, 22-48px headings. Min 14px for anything a user must read.

## Colour

Pick one of two routes.

Route A, Platinum-with-pastel (Poolsuite route, warm, friendly). Verified contrast on the pairs used:

| Role | OKLCH | Hex | Use |
| --- | --- | --- | --- |
| desktop | oklch(0.88 0.05 25) | #f7cbc7 | page background behind windows |
| face | oklch(0.96 0.012 80) | #f6f1e9 | window and button surface |
| hi | oklch(0.995 0.004 80) | #fffdfa | bevel highlight, top-left edge |
| shade | oklch(0.55 0.015 60) | #787069 | bevel shadow, bottom-right edge |
| ink | oklch(0.2 0.01 60) | #1a1512 | text, 1px outlines |
| select | oklch(0.82 0.08 190) | #84d5cf | selection, active tab, primary button |
| action | oklch(0.42 0.17 265) | #1e41a8 | links |
| alert | oklch(0.52 0.2 30) | #c21b0d | errors |
| dim | oklch(0.45 0.015 60) | #5c534d | secondary text |

Contrast: ink on face 16.1, ink on desktop 12.4, action on face 7.9, dim on face 6.7, ink on select 10.7, alert on face 5.4. Shade on face is 4.3 (use for edges only, never text). Poolsuite's own set (read from its CSS): `--primary #f7d5d5`, `--secondary #faf1e8`, `--tertiary #faf5c6`, `--secondary-button #afe5dd`, `--button-shadow #7b6b6b`.

Route B, strict Win98: `#c0c0c0` face, `#fff` highlight, `#808080` shade, `#0a0a0a` frame, `#222222` text, `#000080` title. Traps measured: `#808080` text on `#c0c0c0` is 2.17:1, white on the gradient end `#1084d0` is 4.01:1. Use `#222` for text and end the title gradient at `#0a5fa8` (white on it is 6.5:1) instead of `#1084d0`.

## Layout

- The page is a desktop: a flat tinted background, 1 to 3 windows, an icon dock or a menu bar. Content lives inside windows, each with a title bar, a content pane, an optional status bar.
- Window widths in a 8px grid: 320, 480, 640. Max-width 40rem for reading panes. Everything on integer pixels, no fractional `rem` that blurs 1px lines.
- Menu bar 24px tall, full width, items 12-16px pixel face, one clock slot on the right (Poolsuite puts "BECOME A MEMBER / LOG IN" and a clock in two boxed corner tabs).
- Dock or icon grid: 80px cells, 32px icons, label under (Poolsuite dock: 9 cells at the bottom, 1px rules between).
- Mobile: windows become full-width stacked panes, drag and resize removed, title bar stays as a heading bar. Never ship draggable windows as the only navigation.

## Components

- Button, Win98: `min-width 75px; min-height 23px; padding 0 12px;` raised via box-shadow stack (98.css exact values below). Pressed state swaps the stack and shifts the label 1px down-right.
- Button, System 6: 1px black outline, 2px radius on the default button's ring only, press inverts (white on black).
- Window: title bar 19-20px (System 6 stripes: `linear-gradient(var(--ink) 50%, transparent 50%)` at `background-size: 6.67% 13.33%`, clipped to the content box, from system.css), close box left, title centred or left, zoom box right.
- Field: sunken. 98.css: `inset -1px -1px #fff, inset 1px 1px #808080, inset -2px -2px #dfdfdf, inset 2px 2px #0a0a0a`.
- Link: underlined, `action` colour, visited darker.
- Card replacement: a window or a folder icon with a label. List items as a file list: icon, name, size, date columns.
- Nav: menu bar plus a "Go" menu or a sitemap window. Footer: status bar, 1 line, sunken, "N items, last updated 27 November".
- Focus: replace the dotted 1px rectangle (98.css uses `outline: 1px dotted #000; outline-offset: -4px`, too faint) with `outline: 2px solid var(--action); outline-offset: 2px`. Keep it square.

```css
.btn {
    min-width: 75px;
    min-height: 23px;
    padding: 0 12px;
    background: var(--face);
    border: 0;
    box-shadow:
        inset -1px -1px var(--ink),
        inset 1px 1px var(--hi),
        inset -2px -2px var(--shade),
        inset 2px 2px var(--face);
}
.btn:active {
    box-shadow:
        inset -1px -1px var(--hi),
        inset 1px 1px var(--ink),
        inset -2px -2px var(--face),
        inset 2px 2px var(--shade);
    padding: 1px 11px 0 13px;
}
.btn:focus-visible { outline: 2px solid var(--action); outline-offset: 2px; }
```

## Motion

Machines are instant. 0ms or stepped.
- Menu open: 0ms. Window open: 3 frames of an outline rectangle zooming (the Finder "zoom rects"), 120ms, `steps(3)`.
- Button press: instant swap, no transition. Hover: none (the era had none), or a 1-step tint.
- Boot sequence: only once per session, skippable by key or click, never over 1.5s, never audio by default (mitchivin.com plays an XP startup sound; ship it muted behind a control).
- Dragging: transform translate, no easing, no inertia.
- Never: parallax, fades longer than 100ms, springs, blur.
- `prefers-reduced-motion`: drop zoom rects and boot; windows just appear.

## Imagery

- Icons: 16, 32 or 48px pixel icons, one set, one palette, `image-rendering: pixelated`, drawn on a grid (no downscaled photos). Draw your own or use an open set (e.g. icons you commission); do not rip Apple/Microsoft artwork.
- Photos: dithered 1-bit or 16-colour via Floyd-Steinberg, or shown in a bordered "image viewer" window. Wallpaper: tile a 16-64px pattern (simone.computer tiles a small "OS/2" glyph pattern in neon on black).
- Texture: optional CRT toggle (simone.computer has CRT / LCD switch): scanlines at 3-4% opacity, off by default for motion/contrast settings.

## References (looked at, with probes of live CSS)

- https://jdan.github.io/98.css/ and its raw `style.css`: exact bevel box-shadow stacks, 75x23 button, `#222` text, title gradient. Take the shadow math, replace the focus ring.
- https://sakofchit.github.io/system.css/ : System 6, Chicago 12 and Geneva 9, striped title bar, `border-image` buttons, 2px hard dialog shadow (keep the Sakun Acharige copyright header if you reuse its code).
- https://poolsuite.net : pastel Platinum, boot loader, bottom dock of 9 labelled icons, pink `#f7d5d5` desktop, pixel fonts ChiKareGo2, Pixolde, Ishmeria; a product (a radio) living in a window.
- https://simone.computer : Win95/OS-2 hybrid file window, lavender face, purple title gradient, CRT/LCD toggle, a launcher for each section.
- https://posthog.com : desktop metaphor with icons at screen edges and a window for the page, but warm and illustrated: shows the toy cousin of this style.
- https://terminal.satnaing.dev is the command-line variant: see `terminal-mono.md`.

## Fits and fails

Fits: portfolios, indie tools and games, music and radio, zine and community sites, a product that is a utility (converter, player, notes), event pages with a hacker-nostalgia crowd. Fails: banking, health, e-commerce checkout, anything with long reading or heavy forms, B2B trust pages. Use it as a section skin (a "downloads" window) at most there.

## Slop traps

- Win98 chrome around a normal SaaS page: a title bar glued onto a centred hero is a costume. If nothing drags, stacks or has a menu, drop it.
- Mixed eras (Win98 bevels, Mac stripes, XP icons, vaporwave Greek bust).
- `#808080` text on grey; 8px pixel fonts for body; blurry pixel font at 13px.
- Windows that cannot be reached by keyboard or collapse badly on mobile.
- Fake "system error" jokes, marquee tags, rainbow gradients: a cliche set, use one signature instead.
- Autoplay boot sound.
- Uppercase tracked labels above window titles (ban): the title bar is the title.

## Starter tokens

```css
:root {
    --desktop: oklch(0.88 0.05 25);
    --face: oklch(0.96 0.012 80);
    --hi: oklch(0.995 0.004 80);
    --shade: oklch(0.55 0.015 60);
    --ink: oklch(0.2 0.01 60);
    --select: oklch(0.82 0.08 190);
    --action: oklch(0.42 0.17 265);
    --alert: oklch(0.52 0.2 30);
    --dim: oklch(0.45 0.015 60);

    --font-chrome: "Departure Mono", "DotGothic16", ui-monospace, monospace;
    --font-body: "Atkinson Hyperlegible Next", "IBM Plex Sans", system-ui, sans-serif;
    --step: 1px;
    --bar-h: 20px;
    --menu-h: 24px;
    --gap: 8px;
    --radius: 0;
    --dur-instant: 0ms;
    --dur-zoom: 120ms;
}

@media (prefers-reduced-motion: reduce) {
    :root { --dur-zoom: 0ms; }
}
