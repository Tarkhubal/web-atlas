# Style: dark cinematic

## The world it borrows from

A cinema after the lights go down: poster credits, title cards, the billing block, a still held on screen, letterbox bars. Film distributors (A24), streaming for film lovers (MUBI), game launches (Rockstar's GTA VI page: navy-black `#0c0d1b`, Art Deco capitals), music and festival sites. The page is a sequence of scenes, each one image, one line, one action.

Dark here is a lighting decision, not a theme toggle: one light source, shadows with a hue, images graded as a set.

## Character words

Dim, weighty, patient, staged, graded, hushed, big. Silence between scenes. Nothing competes with the image.

## Type

Two modes, choose one per site:
- Scale mode (A24): one grotesk at enormous size, tight. A24's home hero is 400px/320px (line-height 0.8) at weight 485 with -20px (-0.05em) tracking, white over a full-bleed still, cropped by the viewport. Nav 12px uppercase at weight 485. Body 21px/29px, weight 420.
- Title-card mode (Rockstar): uppercase display capitals with +0.15em tracking (57.6px, tracking 8.64px) in an Art Deco face, condensed 21.6px subheads in a pale pink `#fbd9e0`, pill buttons 12.6px.

Free faces (Google Fonts, OFL unless noted):
- Grotesk for scale mode: Inter Tight (wght 100-900), Hanken Grotesk, Instrument Sans (wdth 75-100), Archivo (wdth 62-125, wght 100-900), Syne (400-800), Unbounded (200-900, wide). Fontshare: Satoshi, General Sans, Switzer, Clash Display (check its licence page).
- Condensed poster: Big Shoulders (opsz 10-72, wght 100-900), Anton, Oswald, Bebas Neue, League Gothic (wdth 75-100), Sofia Sans Extra Condensed.
- High-contrast serif for prestige: Bodoni Moda (opsz 6-96, wght 400-900), Playfair Display, Cormorant, Newsreader (opsz 6-72).
- Art Deco approximations: Poiret One, Gilda Display, Cinzel, Italiana, Marcellus.

Settings: hero 12-30vw (`clamp(4rem, 22vw, 22rem)`) at line-height 0.8-0.9 and tracking -0.04em; section titles 56-96px at 1.0; body 18-20px/1.55 at weight 400 (dark backgrounds visually thin the text; bump weight 20-40 over the light-mode value; variable faces make this exact). Measure 60ch. Credits block: condensed type at 12-14px, line-height 1.0, centred, tracking +0.02em, as in a poster billing block.

## Colour

Tint the black. Elevation is lightness, not shadow. Values computed and checked:

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| bg | oklch(0.16 0.03 275) | #0a0c1a | base (Rockstar's own is `#0c0d1b`) |
| surface | oklch(0.21 0.03 275) | #141726 | text on it 14.8 |
| line | oklch(0.32 0.03 275) | #2e3242 | 1.5, hairlines only |
| text | oklch(0.94 0.012 20) | #f3e8e8 | 16.2 on bg (never pure white) |
| dim | oklch(0.72 0.02 280) | #a2a3b1 | 7.8 on bg, 7.1 on surface |
| accent (sodium) | oklch(0.80 0.15 70) | #faab3f | 10.2 on bg |
| shadow-teal | oklch(0.35 0.06 220) | #084150 | image grade only |
| pink | oklch(0.82 0.10 10) | #fda9b5 | 10.7 on bg |

Rockstar's pink button `#ffb2c6` carries 11.4:1 with `#0c0d1b` text. Linear (a dark product page, not cinematic) keeps `#08090a` ground, `#f7f8f8` text (18.7:1) and `#8a8f98` secondary (6.1:1): copy its ladder of three text roles.

Rules: one accent, used as light (a lit edge, a button), never as a decorative wash; saturated colours on dark need lower chroma and higher lightness; keep a minimum 7:1 for body text because dark mode with bright accents glares; no pure `#000` surfaces except under photography whose black level you match (A24 and the Standards Manual pre-order page do this under full-bleed images).

## Light as material

One light direction for the whole site, say upper-left, 20 degrees. It appears in three places only:
- Image grade: warm highlights, `shadow-teal` shadows (CSS `mix-blend-mode: soft-light` overlay of teal at 25%).
- Surface edge: a 1px top highlight and a faint top-down gradient.
- Hero key light: a low-opacity warm radial from the light's corner.

```css
.panel {
    background:
        linear-gradient(180deg, oklch(1 0 0 / 0.05), transparent 40%),
        var(--surface);
    box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.08), 0 0 0 1px var(--line);
    border-radius: 8px;
}
.hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(60% 50% at 18% 0%, oklch(0.8 0.15 70 / 0.16), transparent 70%);
    pointer-events: none;
}
```

Film grain: an SVG `feTurbulence` tile at 3-5% with `mix-blend-mode: overlay`, static. Vignette: `radial-gradient(120% 90% at 50% 40%, transparent 55%, oklch(0.1 0.02 275 / 0.6))` on image wrappers, not over text.

## Layout and grid

- Scenes: each section is `min-height: 100svh` with one image field and one text group anchored bottom-left in a 5-column span; margins 4-6vw.
- Letterbox: crop heroes to 2.39:1 on wide screens with `aspect-ratio: 2.39 / 1`, plain bars above and below carrying the nav and a caption. A24 frames its hero with a black border around the still.
- Poster rail: a horizontal row of 2:3 posters, `scroll-snap-type: x mandatory`, 16-24px gap, titles under in 14px, 5-6 visible on desktop, 2.2 on mobile (the half poster signals scroll).
- Billing-block footer: centred condensed credits, then three plain link columns.
- Reading pages (articles, synopses, programme notes): switch to a lighter surface (`oklch(0.22 0.02 275)`) and a 62ch column. Do not make long reading white-on-black full width.
- Mobile: scenes keep the image full-bleed at 4:5 and move text under or over a bottom scrim; hero type drops to 18vw.

## Components

- Button: 48px, radius 2px (A24 uses an outlined rectangle for "Buy tickets"; Rockstar a pink pill; MUBI a yellow rectangle with dark text). Choose one: filled accent with `bg` text, or a 1px border at 60% white. Hover: fill from 0 to 100% in 200ms. Focus-visible: `outline: 2px solid var(--accent); outline-offset: 3px`.
- Link: text colour, 1px underline offset 0.25em, hover to accent.
- Field: 1px bottom border at 30% white, 48px, label inside as placeholder only if a visible label exists above. MUBI inlines an email field and a yellow CTA.
- Card replacement: a bare poster or still with the title beneath. No container, no shadow.
- Nav: transparent over the hero, 12-13px uppercase (functional nav is real here), logo centred (A24); solid `bg` after the first 80px via `animation-timeline: scroll()` with `@supports`, or an IntersectionObserver fallback.
- Video: poster frame, `muted playsinline preload="metadata"`, a pause button (WCAG 2.2.2), not autoplaying under `prefers-reduced-motion` or Save-Data.

## Motion

Slow, heavy, single-axis.
- Reveals 700-900ms `cubic-bezier(0.16, 1, 0.3, 1)`, distance 24-40px; headlines reveal by line with 80ms stagger.
- Image settle: scale 1.08 to 1 over 1400ms ease-out on first view only.
- Scroll-linked: hero title translateY and image scale via `animation-timeline: view()`, `animation-range: exit 0% exit 60%`, under `@supports (animation-timeline: view())`. Crossfade between scenes 800ms.
- Hover: poster brightness .85 to 1 and scale 1.02 in 300ms.
- Never: screen shake, glitch, grain animation, particles, cursor trails, scroll-jacking that hides content, text that cannot be read at any scroll position.
- `prefers-reduced-motion`: crossfades at 200ms, stills only, no autoplay.

## Imagery

- Real stills, key art, behind-the-scenes photographs, supplied by the client. Public-domain film stills (Nosferatu 1922, Metropolis 1927 on Wikimedia Commons; verify each file), NASA imagery, Unsplash and Pexels night photography with credits.
- Grade as a set: same contrast, same shadow hue. Crop for a face or an object at the third line.
- Text over images needs a scrim: `linear-gradient(to top, oklch(0.16 0.03 275 / 0.9), transparent 60%)`, checked against the brightest region of the image for 4.5:1.
- No AI renders, no stock "man in hoodie in neon rain".

## References (looked at, with live computed styles)

- https://a24films.com : 400px/0.8 grotesk title cropped by the viewport over a full-bleed still, 12px uppercase nav, a black frame around the hero, outlined ticket button. Take the scale.
- https://www.rockstargames.com/VI : `#0c0d1b` ground, Art Deco capitals at +0.15em, pale pink condensed subheads, pink pill buttons (content did not render in my capture; styles read from CSS).
- https://mubi.com : Riforma 60px uppercase headline split in two tones (white then 60% white) over a full-bleed film frame, inline email and yellow button.
- https://linear.app : `#08090a`/`#f7f8f8`/`#8a8f98` text ladder, hairline panels, hero screenshot fading into the ground.
- https://www.standardsmanual.com and https://teenage.engineering : black grounds where the object is lit like a still (foil book on black, a CD player lit from the corner).

## Fits and fails

Fits: film and TV, festivals, music artists and labels, game launches and studios, theatre, photography portfolios, automotive reveals, night-time hospitality. Fails: utilities, e-commerce checkout, government, health and education, anything with long reading or dense data. A24-style scale needs strong key art; without it the style collapses to a black page.

## Slop traps

- Purple and blue neon gradients with glow, "glass" cards on a black field, aurora blobs, particle fields.
- Pure `#000` with pure `#fff` text (halation); gradient text; a spotlight that follows the cursor.
- Every section a full-bleed autoplay video; text on a video with no scrim.
- A hero with a generated render and a centred headline.
- Accent colour on everything; uppercase tracked tags above titles (banned).
- Dark theme applied to a page with no image and no light source: it is only a dark theme.

## Starter tokens

```css
:root {
    --bg: oklch(0.16 0.03 275);
    --surface: oklch(0.21 0.03 275);
    --line: oklch(0.32 0.03 275);
    --text: oklch(0.94 0.012 20);
    --dim: oklch(0.72 0.02 280);
    --accent: oklch(0.8 0.15 70);
    --grade-shadow: oklch(0.35 0.06 220);

    --font-display: "Inter Tight", "Hanken Grotesk", system-ui, sans-serif;
    --font-serif: "Bodoni Moda", "Playfair Display", serif;
    --fs-hero: clamp(4rem, 22vw, 22rem);
    --lh-hero: 0.85;
    --tracking-hero: -0.04em;
    --fs-body: 1.125rem;
    --measure: 60ch;
    --gutter: clamp(1rem, 4vw, 4rem);
    --ease-reveal: cubic-bezier(0.16, 1, 0.3, 1);
    --dur-reveal: 800ms;
    --dur-hover: 250ms;
}

@media (prefers-reduced-motion: reduce) {
    :root { --dur-reveal: 200ms; }
}
