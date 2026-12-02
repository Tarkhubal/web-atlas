# Awarded food sites: bakeries and a preserves farm (studied 2026-11-28)

Four sites from awwwards (`scripts/awwwards.mjs bakery`, plus Agrumea from the food-drink category), each shot at 1440x900 and read with `scripts/dissect.mjs`. Agency results ("The Bakery", "Pixel Bakery") were dropped: they are studios, not bakeries. Read this before any food, bakery, cafe or producer site.

## The four

| Site | First screen | Type (dissect) | Palette | Motion stack |
| --- | --- | --- | --- | --- |
| https://bernicebakery.com | top-down photo of cake slices edge to edge, "A BAKING LOVE AFFAIR" in heavy grotesk caps bottom-left, pink round "Indulge" sticker | Apfel Grotezk 700-800 display at 128 to 288 px, Balto body 18 px: 16x scale | off-white, deep teal-blue, near-black; pink only in the sticker | gsap + ScrollTrigger + Lenis, 16 animations after a scroll |
| https://sonomabakery.com | studio photo of a cut and a whole panettone on a dark wood wall, one sentence bottom-right with an inline "Order Now" link | Brut Grotesque Book, one 64 px line over 16 px body: 4x; typewriter face only in the logo lockup | photo browns, bone white | Next.js, no running animation measured |
| https://pinchmans.ca | (not shot) | Lora body and display, Gilroy for labels; 55 px over 18 px: 3x | cream and dark cocoa | no library, 40 CSS animations after a scroll |
| https://www.agrumeafarm.it/en | three real jars rotating around a wine-red blob, curved serif lettering running behind them, logo centered | IvyMode serif display up to 205 px, IvyStyle Sans body 24 px: 8.5x | cream, wine red, orange from the labels | Lenis + a WebGL canvas |

## What they share, and the atlas output lacked

1. **The product photo is the hero.** Three of four open on a professional photo of the real food or jar filling the screen, shot top-down or in studio light, cropped tight on texture (crumb, almond crust, frosting). Not a lifestyle stock photo of a person holding bread. For a fictive bakery, search Unsplash or Pexels for close crops of the exact product ("croissant crumb", "sourdough crust close") and keep one light and one angle across the page.
2. **Huge scale contrast.** Display type at 8 to 16 times the body size on the two strongest sites. The atlas default (display at about 4x, `clamp(2rem, ..., 5rem)`) reads tidy and small next to them. When the photo carries the page, the one headline goes very large and short (3 to 4 words).
3. **Palette from the product and the brand, not from the trade cliche.** Bernice uses teal-blue and pink for a bakery; Agrumea takes wine red and orange from its own labels. None uses the cream-and-brown earth default except Sonoma, whose browns come straight from its photo.
4. **One playful object.** A sticker (Bernice), lettering on a curve (Agrumea): one element breaks the grid and gives the brand a voice. Only one.
5. **Motion is smooth scroll plus scroll-linked reveals** on the two showier sites (Lenis, gsap). Sonoma has none and still holds the bar on photography alone: photo and type first, motion last.
6. **Short copy.** Each first screen has one line, at most one link. No feature list, no three cards.

## Verdict per element (what not to copy)

- Bernice sets its navigation in bold uppercase over the photo: legible here only because the photo is light at the top. Check contrast with `scripts/contrast.mjs`; it lists text over images for an eye check.
- Agrumea's first screen is a single 100svh scroll container (`pageScreens: 1` in dissect): the real page scrolls inside it. Keep native scroll in Next.js; add Lenis only for a reason (`motion/library-choice.md`).
- "Scroll to discover" (Agrumea) is filler text: the layout should show there is more.

## Harvest

- Hero: form 7 (full-bleed photo with anchored text) at award scale: headline `font-size: clamp(4rem, 13vw, 18rem); line-height: .85; letter-spacing: -.02em` bottom-left, photo `object-position` on the texture.
- Sticker: a round label rotated `-12deg`, one accent color absent from the rest of the page, `position: absolute` in the hero grid, text set on its own baseline; never more than one per page.
- Curved lettering: SVG `<textPath>` on a circle behind the product, display serif, the brand line repeated once; `aria-hidden` with the same words in the `h1`.

## Sources

- https://www.awwwards.com/sites/bernice-bakery, https://www.awwwards.com/sites/sonoma-bakery, https://www.awwwards.com/sites/pinchmans-cafe-bakery, https://www.awwwards.com/sites/agrumea-farm (entry pages, opened 2026-11-28)
- The four sites above, rendered in headless Chromium on 2026-11-28.
