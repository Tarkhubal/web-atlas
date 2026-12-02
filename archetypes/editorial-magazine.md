# Archetype: editorial and magazine (publication, blog, long-form)

Sites dissected 2026-11: aeon.co, kinfolk.com, pudding.cool, stripe.press. Awwwards "Magazine / Newspaper / Blog" listing scanned for names only (not visited).

## Who visits and what they must find in under 10 seconds

- A reader arriving from a link (social, newsletter, search) to one article, a returning reader looking for what is new, and a prospective subscriber or donor deciding whether the publication deserves money.
- In 10 seconds on an article: title, author, date, reading time, and the first paragraph in a readable column. On the home: today's lead story, a way to see more, and how to subscribe, without a modal blocking the first paragraph.
- Trust signals are editorial: bylines, dates, corrections policy, who funds it (Aeon states its charity status in the footer).

## Page list

- `/` home (lead, popular, latest, sections)
- `/[section]` category index (Aeon: Philosophy, Science, Psychology, Society, Culture; Kinfolk: Arts & Culture, Design, Fashion, Films, Interiors, Music, Travel)
- `/[section]/[slug]` or `/articles/[slug]` article
- `/authors/[slug]`, `/issues` and `/issues/[n]` if periodic, `/series/[slug]`
- `/search`, `/archive`
- `/subscribe`, `/newsletter`, `/donate` or `/membership`, `/shop` if it sells issues (Kinfolk shows issues 56 to 61 at $22)
- `/about`, `/contact`, `/pitch` (The Pudding has "Pitch Us"), `/rss.xml`, `/privacy`, `/corrections`

## Section grammar

### Home
- Aeon, in order: header with sections, secondary nav (Essays, Videos, Popular, About), Donate and Newsletter buttons; one hero feature with deck and byline; "Popular this month" grid of cards (thumbnail, type, category, title, deck, byline or runtime); an unlabelled grid of more; a MORE link block (Essays, Videos, About, Support, RSS, Community Guidelines); footer with newsletter (Daily/Weekly) and the charity statement.
- Kinfolk, in order: carousel of the current issue with Buy and Read; "Latest Stories" two-column text index (title plus category); "Inside Issue Sixty-One" list with thumbnail, tags, dek; free preview block plus newsletter; a spotlight feature; the shop row of back issues; short-form pieces; "In Conversation"; "Worth Revisiting" from older issues; Subscribe / Shop / Read tiles; category filter; plan comparison (Premium $80/year, Digital $40/year with a 7-day trial).
- The Pudding: a single vertical reverse-chronological feed numbered by issue (#229 at top), each card with issue number, month and year, thumbnail, bold title, one-line description; tabs All, Our Faves, Popular, Updating, Video, Audio; non-story cards (newsletter, merch) interleaved; "Load More Stories"; Patreon and newsletter blocks in the footer.
- Stripe Press: books as the index; a Books / Multimedia toggle with keyboard keys (B, M), a numbered featured carousel "N of 21", an alphabetical library list, a persistent audio player bar, email signup in the footer.

### Article page (recommendation, standard patterns)
1. Title, deck (one sentence that adds information), byline with author link, date, reading time, section.
2. Lead image or none; if present, caption and credit (author, license, source).
3. Body column 60 to 72 characters wide, 18 to 21px, line-height 1.55 to 1.7. Pull quotes sparingly, footnotes as real links, figures with captions.
4. End block: author bio (2 lines), related by topic (3 items, not "you may like"), newsletter and support prompt placed after the text, not over it.
5. Next/previous in series or issue; corrections note if any.

### Section or issue index
- A lead item, then a list or grid of 12 to 24 with the same card anatomy as the home; pagination as real links (`?page=2`) with an optional "Load more" enhancement.

## Structural variants that break the template

1. Issue-as-front-page: Kinfolk opens on the current issue with a counter and Buy/Read, treats the magazine as a product, and interleaves editorial with shop and subscription tiles. https://www.kinfolk.com. Use for a periodical with a print or paid digital edition.
2. Numbered feed instead of a magazine grid: The Pudding's home is one column of numbered stories with tabs (Our Faves, Popular, Updating, Video, Audio). https://pudding.cool. Use for a publication of interactive, one-off pieces where each story has its own design.
3. Catalogue as publication: Stripe Press is a book index with a Books / Multimedia toggle, keyboard shortcuts and an audio player that persists across navigation. https://stripe.press. Use for a small, high-craft catalogue, 10 to 40 items.
4. Ideas magazine with two content types: Aeon mixes essays and videos in the same card anatomy (runtime replaces the author on video cards), and puts Donate in four places because it is a charity. https://aeon.co. Use for long-form with a support model that is not ads.
5. Text index beside image index: Kinfolk's "Latest Stories" is a plain two-column list of title plus category, next to the image-led sections; the contrast gives the page two reading speeds. Use when you publish 8+ items a week.
6. Per-story design: each article gets its own layout and palette (the Pudding approach). Costly; do it for flagship pieces, keep a base article template for the rest.

## Content needed before design

- At least 12 real articles at the target length with deck, author, date, section, one image each with credit and license. Headlines at real length (60 to 90 characters) because card layouts break on them.
- Author bios and photos; an editorial statement; a corrections and ethics policy; a funding statement.
- Section taxonomy fixed in advance (5 to 8 sections); tags only if they are curated.
- Newsletter promise (frequency, day, what is in it); subscription plans with exact prices if paid.
- Images: commissioned or licensed with credits; public domain, CC0, CC BY, CC BY-SA, Unsplash, Pexels allowed and credited; no AI-generated images.
- Real reading-time computation (words / 220 wpm), not a guess.

## Navigation model

- Header: sections (5 to 8), then a utility cluster: search, newsletter, donate or subscribe, sign in. Aeon duplicates the nav in a collapsed MENU; one nav is enough if it fits.
- Footer carries the sitemap-like block (About, Contact, Support, RSS, Community Guidelines) plus the newsletter.
- On an article: sticky progress or section marker is optional; a "back to section" link is required; no horizontal swiping between articles.
- Search is a first-class page, not a modal-only experience.

## Mobile

- Most traffic: design the article first. Body 18px minimum, margins 16 to 20px, line length 35 to 45 characters, images full-bleed with captions below.
- Cards: thumbnail on the right at 88 to 112px with the title left, so 6 items fit per screen (list), not one big image per item.
- Sticky subscribe bar: one dismiss, remembered, never over the first paragraph.
- Footnotes become inline expanders or a bottom list with return links.

## Conversion path

- The reader's journey: article, end-of-article newsletter field (one input, frequency stated), then a support or subscription ask.
- Kinfolk: free preview stories teach what the paid product is before showing plans. Aeon: donate as a plain button repeated in header, MORE block and footer, with no paywall.
- Newsletter first, payment second: ask for the email at two points (end of article, footer), ask for money after the third visit if you track it (consented).
- Paywalls: metered or per-article, with the first 300 words always visible for search and sharing; never block with a modal on load.

## Accessibility and performance must-haves

- Semantic article markup: one `h1`, ordered headings, `<time datetime>`, `<figure>` with `<figcaption>`, `<blockquote>` with `<cite>`. Language attribute set; `lang` on foreign quotes.
- Reading preferences: respect `prefers-color-scheme`, `prefers-reduced-motion`, text zoom to 200% without loss; do not lock `font-size` in px on `html`.
- Link style in body: underline plus color (not color alone); visited state distinct.
- Cards: one link per card (title), `aria-labelledby` if the whole card is clickable; the "Save" control is a separate button.
- Performance: server-rendered HTML, `font-display: swap` with a metric-matched fallback, preload one font file, lazy images, no third-party scripts blocking the article text. Target LCP under 2 s on an article.
- Ads or embeds: reserve space (`aspect-ratio`) to prevent shift.

## Slop traps specific to this archetype

- Masonry grid of identical rounded cards with a category pill on each and a gradient overlay on the image.
- Hero with a giant serif headline over a dimmed photo, centered, plus a "Read more" pill.
- "Trending now" and "You may also like" widgets with no editorial logic.
- Dropcap and a pull quote on every article; blockquote with a giant quotation mark.
- Newsletter modal on load; sticky banners stacking (cookie, newsletter, donate) on first paint.
- Placeholder authors "Sarah M."; stock photos as article art with no credit.
- Reading-time and "Save" icons on every card, which add noise to a list.

## Next.js notes

```
app/
    layout.tsx                    fonts, header, footer, newsletter island
    page.tsx                      home: lead + latest + sections
    [section]/page.tsx            index with ?page=
    [section]/[slug]/page.tsx     article: generateStaticParams, generateMetadata, JSON-LD Article
    authors/[slug]/page.tsx
    issues/[n]/page.tsx
    search/page.tsx               server component reading searchParams
    rss.xml/route.ts
    subscribe/page.tsx            server action for sign-up
    sitemap.ts, news-sitemap if needed, robots.ts, opengraph-image.tsx
```

- Content from MDX or a CMS, validated; compile MDX on the server. Interactive pieces (charts, scrollytelling, The Pudding style) are client islands loaded with `dynamic` and a static fallback image.
- Metadata: `generateMetadata` with `openGraph.type = "article"`, `authors`, `publishedTime`; JSON-LD `Article` with `datePublished`, `author`, `image`. Canonical per article, hreflang if translated.
- Images: `next/image` with the editorial image sized by layout (`sizes`), `priority` only on the lead; captions and credits in the content model, not in alt.
- Revalidation: `revalidateTag("articles")` on publish; the home uses a tag, the article is static.
- Typography: `next/font` with a text serif or a grotesk for body, one display face for headlines; set `text-wrap: balance` on titles and `pretty` on paragraphs.
- Related: `foundations/design-tips.md` for type scale, `craft/unslop.md` for the card grid trap, `motion/library-choice.md` only for reading-progress.
