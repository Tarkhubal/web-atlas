# Image production: formats, sizes, SVG, favicons

How an image goes from a master file to the bytes a reader downloads. Finding and crediting images is in `images.md`; image direction and treatments in `craft/unslop-visuals.md`. Source: Jennifer Robbins, *Learning Web Design*, 5th edition (O'Reilly 2018), chapters 7 and 23 to 25 (printed pages in brackets), updated to 2026 and to the Next.js 16 docs in `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md` ("now").

## 1. Decide in this order

1. Can CSS draw it (gradient, radius, shape, border)? No download. [661]
2. Is it flat art, a logo, an icon, a chart? SVG. [656, 663]
3. A photo or a rich illustration: a lossy bitmap, AVIF first, WebP next, JPEG as the last fallback. [645, 654-656]
4. Shown at many sizes? Responsive variants. Many images? Let the pipeline make them (`next/image`, an image CDN), never by hand. [659-665, 690]

Text never lives inside a raster (hero banner, poster, card): it cannot be resized, translated, read aloud or recoloured for dark mode, so keep it as live HTML over the image (WCAG 1.4.5, AA). Allowed: logos, a social card whose text is also in the page, SVG with real `<text>`. [ustwo 75]

Content images go in HTML (`img`, `next/image`) with alt text; pure decoration may be a CSS background. A hero as a CSS background hurts LCP, since the browser finds it only after the stylesheet: use `next/image` with `fill` and `object-fit: cover`. [131, 324]

## 2. Formats

| Image | Format | Why |
| --- | --- | --- |
| Photo, smooth gradient | AVIF, then WebP, JPEG fallback | AVIF compresses best but encodes slower; WebP is 25 to 35% under JPEG [654-656] |
| Flat color, few hues | SVG, else PNG-8 (indexed, 32 colors to start, no dithering on flats) | The book's flat test: PNG-8 at 32 colors about 4KB [675-676, 695-698] |
| Soft transparency | AVIF or WebP with alpha, or PNG-8 with alpha | A 16-color shadow went from 8.4KB to 1.6KB as PNG-8 alpha [678-679] |
| Animation | Muted looping video, or animated AVIF or WebP | GIF is far heavier [653-654] |

- **JPEG quality**: 50 to 70 holds up, 30 to 40 often passes; judge in a preview, since scales differ per encoder. Never re-save a JPEG: each save loses more; always export from the master. [645-646, 693]
- **Photos as PNG-24** are nearly always several times heavier (the book: 221KB against 33KB at JPEG 60). [675]
- **Binary transparency** (GIF, PNG-8 without alpha) blends edges into a matte color, which halos on any other background. Draw transparent assets transparent from the start; cutting a flattened image later leaves jagged edges. [677-680]
- **Export, not save**: the editor's export path gave files up to 10x smaller in the book's test. Always sRGB, work in RGB. Strip metadata in a final lossless pass (9 to 12% in the book); an embedded profile is what makes a PNG differ from the same CSS color. Keep wide-gamut files as masters only; convert to sRGB before export and embed no profile in flat UI assets, even with `oklch()` and `color-gamut: p3` tokens. [652, 672, 698-700; ustwo 26]
- **Smaller is not always faster**: 20 full-size photos (about 1 MB each, 24.3 MB page, no `srcset`, no lazy loading) scored LCP 10.0 s on desktop and CLS 0.32 (phone) to 0.37 in Lighthouse. Compressing the same 20 files cut desktop LCP to 5.3 s, yet the phone score fell from 76.6 to 65.8 because blocking time rose to 4.7 s (cause not isolated). After every image change re-measure LCP, TBT and INP (decode included), keep below-the-fold images lazy with `decoding="async"` and only a few images in the first screen. [Manczak 33-36]
- **Smaller before compression**: crop dead space (23% in the example), blur unimportant backgrounds lightly (another 23%); smooth areas compress about four times better than detailed ones. Reuse one URL per image so it caches once. [136, 691-694]

## 3. Sizes and density

- Web images are measured in pixels; ppi metadata means nothing on screen. A 2x screen needs 700 image pixels for a 350 CSS px slot. 2x covers nearly every case; 3x rarely pays for its bytes. [657-660, 686-687]
- **x descriptors** (`srcset="logo-2x.png 2x"`) for fixed-size images (logos, badges). **w descriptors with `sizes`** for fluid images: the browser picks the file before CSS loads, so `sizes` must match the real layout (`(max-width: 480px) 100vw, (max-width: 960px) 70vw, 240px`), in vw, px or em, never %. Never mix x and w in one srcset. [148-152]
- **Which widths**: the smallest and largest rendered size, then steps by file weight (about 20, 40, 80KB) rather than evenly spaced pixels. Export down from the largest master, never upscale; the master is at least as wide as the largest variant (2880px for a 3x of a 960px slot). Width-suffixed names (`-480`, `-960`). [681-690]
- **Art direction**: a different crop per viewport (a tight portrait on phones) needs `picture` with `source media`; plain resizing loses the subject. `img` last, with `src` and `alt`; no alt on `source`. List the formats newest first. [153-155, 686]
- Always intrinsic `width` and `height` (or `fill` with a sized parent) and `height: auto`, so the space is reserved and nothing shifts. The book's advice to omit them is outdated. [137]
- `loading="lazy"` below the fold; the hero eager.

**Next.js 16 now**: `next/image` builds the srcset and negotiates the format from the `Accept` header; WebP by default, AVIF with `images.formats: ['image/avif', 'image/webp']` (each format is cached separately). `images.qualities` is required since 16 (`[75]` by default; values outside the list are coerced). `priority` is deprecated: use `loading="eager"` or `fetchPriority="high"` on the LCP image, `preload` only in rare cases. Give `sizes` for every fluid image. A blind panel judged a gallery as "all photos arrive together" with WebP, lazy loading, blur-up placeholders, preserved aspect ratio and priority on the first-screen image [Bosnjak 18, 54]; now `placeholder="blur"` (generated for static imports) and a sized parent or `fill`. Caching: a static import is content-hashed and served `immutable`; a `/public` path or remote URL falls back to `minimumCacheTTL` (4 h default), so import the 4 or 5 photos that define the site from `src/assets` (verified in the Next 16 `image.md`).

**Product photo brief** (commissioned or client-supplied shots) [primer 80-86]: RAW plus a high-quality JPEG; manual exposure and white balance set on an 18% grey card; ISO 200; f/8 for flat copy and portraits, f/16 or more for objects; lights at 45 degrees to avoid glare; the subject fills the frame; bracket exposure by 1/3, 1/2 and 1 EV; tripod or copy stand and a level; judge on a large colour-managed screen.

## 4. SVG

- **How to embed** [139-144, 714]: inline `<svg>` when it must be styled, animated or scripted (it inherits the page's CSS, costs HTML weight and has no separate cache); `img` or `next/image` for large static illustrations (cached, but nothing inside can be styled, no links, no external fonts); CSS background for decoration. `href`, not `xlink:href`.
- **Theming**: `fill="currentColor"` and `stroke="currentColor"` so an icon takes the text color, dark mode included; custom properties reach inside inline SVG and `use` instances, never inside an `img` SVG.
- **Reuse**: `symbol` with its own `viewBox`, drawn with `<use href="#id">`; per-icon components when the bundle tree-shakes. [712-713]
- **Accessibility** [718]: a meaningful graphic gets `role="img"`, a `<title>` first child (and `<desc>` for detail) referenced by `aria-labelledby`; a decorative one `aria-hidden="true"`; an icon-only button gets its name on the button. SVG text stays real text.
- **Scaling** [724-731]: `viewBox` sets the drawing's coordinate system and ratio; without it nothing scales proportionally. `preserveAspectRatio` meet is contain, slice is cover, none stretches. Omit width and height to fill the container, keep them for fixed icons; an embed without size falls back to 300 by 150. The padding hack is dead: `aspect-ratio`. Draw simplified variants for small sizes, since detail vanishes.
- **Clip and mask** [709-712]: a clip hides everything outside a path; a mask works by luminance (white shows, black hides), so a gradient mask fades softly. SVG filters leave the source intact; CSS `mask` and `filter` now do the same on HTML.
- **Production** [719-724]: a px artboard, layers named lowercase without spaces (they become ids), simplified paths, few decimals, real shapes over paths; watch effects (blur, glow) that silently embed a bitmap. Outline text only when nobody needs to read or search it. Run SVGO, but keep `viewBox`, ids and `title` for icons you restyle or label. Brotli or gzip cuts SVG to 16 to 25%.
- **Animation**: CSS animates only CSS properties, not geometry attributes; SMIL is still supported despite the book. Canvas for heavy redraws, SVG for graphics that must stay accessible. [715-717]

## 5. Favicons

Now, in the Next.js app router: `app/favicon.ico` (32px), `app/icon.svg` or `icon.png`, `app/apple-icon.png` (180px), and 192 and 512px PNGs in the web manifest. Draw the small icon by hand from a vector source, using one distinctive detail of the logo, not the whole mark. [665-667]
