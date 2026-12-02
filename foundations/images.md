# Images: finding, checking, crediting, serving

A page with real photos, plates or archive pictures beats one without. Search without asking, keep only licenses that allow use, credit every file. Never AI-generated images: leave the slot empty and report it.

## Where to search, by need

| Need | Source | How to search | License to expect |
| --- | --- | --- | --- |
| Anything, many sources at once | Openverse | API, no key (below) | per item: keep `cc0`, `pdm`, `by`, `by-sa` |
| Places, science, history, objects | Wikimedia Commons | API, no key (below) | per file: PD, CC0, CC BY, CC BY-SA |
| Mood photos, people, food, interiors | Unsplash, Pexels | open the site search page (API needs a key) | Unsplash License, Pexels License |
| Botanical and zoological plates | Biodiversity Heritage Library (Flickr albums) | Openverse with `source=flickr` and the species name, or the BHL Flickr albums | mostly public domain |
| Space, sky, Earth | NASA image library (images.nasa.gov) | site search | NASA media is generally not copyrighted; check the credit line for third-party images |
| Prints, maps, posters | Library of Congress, Rijksmuseum, The Met open access | site search, filter "public domain" or "open access" | public domain or CC0 |
| Cut-out objects, animals, food on a transparent background | pngimg.com | browse by category (`/images/<category>/<item>`, letter index `/letter/A`), no search box | CC BY-NC 4.0 for the whole site: non-commercial projects only (see below) |

Unsplash: skip anything marked Unsplash+, it is a paid license. Pexels and Unsplash do not require credit; give it anyway.

pngimg.com (added on the user's request, 2026-12-02): every image is CC BY-NC 4.0. Use it only when the user has said the site earns nothing (no sales, ads, paid plans, sponsored content); otherwise skip it, as rule 2 below says for NC. Download the PNG and self-host it, credit "pngimg.com, CC BY-NC 4.0" with links to the image page and to https://creativecommons.org/licenses/by-nc/4.0/, and check the object itself (a logo, a product, a person) for rights of its own.

## APIs that answer without a key (tested 2026-11-28)

Openverse, one call returns creator, license and landing page:

```bash
curl -s "https://api.openverse.org/v1/images/?q=observatory&license=cc0,pdm,by,by-sa&page_size=10"
# per result: title, creator, creator_url, license, license_version, license_url, foreign_landing_url, url
```

Wikimedia Commons, search files and get the license in the same call (send a plain User-Agent):

```bash
curl -s -A "site-build/1.0" "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=observatory%20night&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|extmetadata&iiextmetadatafilter=LicenseShortName|Artist|LicenseUrl&format=json"
# imageinfo[0]: url, descriptionurl, extmetadata.Artist.value (may hold HTML: strip tags), LicenseShortName.value, LicenseUrl.value
```

## Check before using

1. Open the landing page (`foreign_landing_url` or `descriptionurl`): the license shown there wins over the API field.
2. Keep only PD, PDM, CC0, CC BY, CC BY-SA, Unsplash License or Pexels License. Drop NC, ND, "all rights reserved", "editorial use only", and anything with no license shown.
3. CC BY-SA: an edited version (crop aside) must stay under CC BY-SA; say so in the credit.
4. Recognizable people in a commercial page: prefer photos where the source states a model release (Unsplash and Pexels do not guarantee one). Avoid them for ads or endorsements.
5. Logos, artworks inside the photo and trademarks keep their own rights: a CC photo of a poster does not license the poster.

## Serve it

Download the file into `public/photos/` (`curl -sL -o public/photos/<slug>.jpg "<url>"`) rather than hotlinking: no `remotePatterns`, no broken image when the source moves, and `next/image` optimizes it locally. Name the file after the subject, not the source id. Strip the query string from the URL first: in Next 16 local sources with a query string need `images.localPatterns.search`. The 4 or 5 photos that define the site (hero, key plates) go in `src/assets/` and are imported instead: hashed, cached `immutable`, blur placeholder for free (`image-production.md` section 3).

Hotlink only when the file must stay at the source; then allow just that path (Next 16, `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`):

```ts
// next.config.ts
const nextConfig: NextConfig = {
    images: { remotePatterns: [new URL("https://upload.wikimedia.org/wikipedia/commons/**")] },
};
```

Next 16 defaults to watch: `images.qualities` is `[75]` (other `quality` props are coerced), `maximumRedirects` is 3, `minimumCacheTTL` is 4 hours. Always pass `width`/`height` or `fill` with a sized parent, write real `alt` text (what the photo shows for this page, not "image"), and set `priority` only on the hero photo.

## Credit it

One typed file in the code, read by the credits page and the footer colophon:

```ts
// src/content/credits.ts
export type Credit = {
    file: string;        // "/photos/causse-night.jpg"
    title: string;
    author: string;
    license: string;     // "CC BY-SA 4.0"
    licenseUrl: string;
    source: string;      // landing page URL
    changes?: string;    // "cropped", "converted to grayscale"
};

export const CREDITS: readonly Credit[] = [];
```

On the page: "Title, by Author, License (linked), source (linked), changes" (TASL: title, author, source, license), on the line right under the image; "(Author, year)" alone is not enough [Trust 54-56]. If the site has no credits page, propose one (a `/credits` route or a colophon block in the footer, see `layouts/footers-and-endings.md`).

## Slop traps

- A stock photo that could sit on any site in the trade: search the product's own nouns (the place name, the object, the species), not the mood. Tells: exaggerated pose or expression, a direct stare under studio light, an unnatural or missing background, abstract 3D figures, whiteboard or glass-board shots, a person with a laptop in an odd place. Test CRaN: Clear (sharp), Relevant (the background too: a stray detail makes the reader wonder), Natural (clean, not forced) [Trust 47-53].
- An image that does not support the paragraph beside it pulls attention from the text (Mayer's coherence principle): fewer, better images per page, and several search terms and databases for one slot [Trust 48-51].
- Camera angle carries status: a low, looking-up angle makes a building or person imposing, a level angle puts the subject at the viewer's level, a high angle shrinks it. Pick the angle for the message, especially on institutional and portrait shots [Jackson 37-38].
- A darkened photo under centered text: see hero form 7 in `layouts/heroes.md`.
- Mixed treatments: one crop ratio family and one color treatment per page (all color, or all duotone, or all archive grayscale).

## Sources

- https://api.openverse.org/v1/ (Openverse API, tested 2026-11-28)
- https://pngimg.com/license (CC BY-NC 4.0 text, read 2026-12-02)
- https://www.mediawiki.org/wiki/API:Imageinfo (Commons imageinfo and extmetadata, tested 2026-11-28)
- `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md` and `.../upgrading/version-16.md` (Next 16.4)
