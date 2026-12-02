# Archetype: studio portfolio (creative studio, agency)

Sites dissected 2026-11: locomotive.ca, pentagram.com, wearecollins.com, obys.agency, basement.studio, lusion.co, buildinamsterdam.com, instrument.com. Structure read from the live pages; where a section below is a recommendation and not an observation, it says so.

## Who visits and what they must find in under 10 seconds

- A buyer (marketing lead, founder, procurement) with a brief in mind, and a talent scout or junior looking for a job. Press and award juries come third.
- In 10 seconds: what the studio makes (one noun phrase, not "digital experiences"), proof it is good (three projects visible without a click), where it is, and how to reach a human (email or "Let's talk" in the header, never hidden in the menu).
- Pentagram answers "what" with a sentence-style filter ("We design [discipline] for [sector]") on the first screen. Build in Amsterdam answers it in the H1: "We build digital flagship stores". Collins puts the proof first: "8x Agency of the Year" above the hero video.

## Page list

- `/` home (curated, not a dump)
- `/work` index, `/work/[slug]` case study
- `/about` (team, method, clients, recognition)
- `/services` or `/expertise` only if the studio sells distinct services; basement.studio uses service headings as filter links into the showcase (`?category=`)
- `/contact` (or a header mailto plus a footer block)
- `/journal` or `/news` for articles and press (Instrument "News and Noteworthy", Locomotive "Extras")
- `/careers`, `/privacy`, `/404`
- Optional proof-of-life sub-brands: Lusion Labs, Locomotive store and annual trips. They show craft and culture; keep them one link each.

## Section grammar

### Home (6 to 8 sections, order matters)
1. Hero: the positioning line plus one proof element (reel, featured project, award strip). Job: say what and who in one screen. Height 100svh at most; the first project must peek in at the bottom.
2. Featured work: 4 to 8 projects, curated by hand. Job: prove range. Locomotive uses 5 cards plus a final "All Work" card; basement.studio uses only 4 with a one-line summary each.
3. Positioning statement: 2 to 3 sentences in display type, naming what the studio is not as well as what it is. Job: filter bad-fit enquiries.
4. Services or method: a list, not icon cards. Basement lists four categories with sub-services as plain bullets.
5. Clients: a text run beats a logo wall (basement.studio: 40 company names in one inline run, no grid).
6. Recognition: awards as a dated list (Collins: year and source per entry).
7. News or journal: 3 items with type, reading time, thumbnail (Instrument).
8. Closing contact block, then footer with email (click to copy, Collins shows "Email copied"), address with map link, newsletter, social.

### Work index
- Default view: image grid, 2 to 3 columns, project name plus one descriptor line plus discipline tags. Filters only when there are 20+ projects.
- Pentagram cards: thumbnail, title, one-line descriptor, linked sector and discipline tags. "Latest N" blocks of 6 to 8, lead card larger.
- Obys: a numbered text list (01 to 19) with thumbnail, title, category tags, service tags, and a footer toggle "Vertical / Horizontal / Grid" that changes the listing layout.
- Collins: three departments (Programs, Case Studies, Arts & Culture) each with its own index; programs are a text list with a count "All Programs (11)".

### Case study (recommendation, not observed on one site)
1. Title, client, year, role/services, link to the live product (facts row).
2. Hero media at full width.
3. The brief in 2 to 3 sentences: client problem, constraint.
4. What we did: 3 to 5 media blocks alternating full-bleed and pair layouts, each with one caption that says a decision, not a feature.
5. Result with one real number or a quote, only if it exists.
6. Credits (team, partners), then next project as a full-width link (the loop that keeps visitors browsing).

### About
- Positioning paragraph, a team strip with real names and roles, location and timezone, clients and press, careers link. Locomotive adds "Always looking for top shelf talent" mid-home as a separate recruiting callout.

## Structural variants that break the template

1. Index as homepage, no hero: Obys opens on the wordmark and the project list itself, 19 entries numbered, with a layout toggle. https://obys.agency. Use when the work is the pitch and the work is strong enough to carry a bare list. Not when you have under 8 projects.
2. Sentence-builder filter: Pentagram's mega-menu reads "We design [15 disciplines] for [18 sectors]"; each toggle filters the work. https://www.pentagram.com. Use for a studio with a deep archive (hundreds of projects) and several disciplines. Slop version: a row of pill filters labelled All / Branding / Web.
3. Departments instead of one list: Collins splits Programs (productised offers), Case Studies, Arts & Culture; the awards strip sits above the hero. https://www.wearecollins.com. Use when the studio has more than one kind of output.
4. Text-only work list with a positioning H1: Build in Amsterdam lists 34 case studies as plain links under "We build digital flagship stores" and ships llms.txt plus a visible sitemap in the footer. https://buildinamsterdam.com. Use for a specialist studio where the niche is the pitch. Risk: no imagery on the index; case pages must carry the visuals.
5. Curated four plus filter entry points: basement.studio shows four hand-picked projects and routes the rest through service headings that link to `?category=`. https://basement.studio.
6. Immersive 3D studio: Lusion opens on a reel, menu overlay (Home, About, Projects, Contact, newsletter, Labs), 10 project cards with bullet-separated tag lines, "Keep scrolling" page-end cue linking to the next page. https://lusion.co. Use only when WebGL craft is what you sell.
7. Active Theory and Resn are WebGL-first. In a headless Chromium shot on 2026-11 Active Theory showed a full-screen "your browser is not supported" gate and Resn showed a full-bleed illustration with no readable nav. Lesson: a studio site that cannot render without GPU loses every visitor on a locked-down laptop; always ship a content fallback.

## Content needed before design

- 6 to 12 projects each with: client, year, role, 1 hero asset, 4 to 8 supporting assets, the brief in 2 sentences, one real outcome.
- Positioning line, 2-sentence statement, services list, 8 to 20 client names (permission checked), awards with year and source.
- Team names and roles, address, working email, who answers (named person beats "hello@").
- Images: studio-owned work only. Any stock or third-party photo must be credited with author, license, source URL (CC0, CC BY, CC BY-SA, Unsplash, Pexels). No AI-generated images.

## Navigation model

- 3 to 5 items: Work, About, (Services), Journal, Contact. Pentagram: Work, About, News, Contact plus Search and Archive. Locomotive repeats the primary nav in header and footer and keeps the language switch separate.
- A persistent "Let's talk" (Locomotive, Lusion) beats a contact link at the end of a long scroll.
- Full-screen menu overlays are fine on desktop only if a plain inline nav exists for 4 items; with 4 items an overlay hides the whole site behind a button.
- Case study pages: previous/next, back to index with state kept (scroll position, filter).

## Mobile

- Work cards stack single column at 4:3 or 3:2; do not crop hero media to square if the work is landscape.
- Reel autoplay muted with `playsinline`; on `prefers-reduced-motion` or save-data show the poster.
- Menu: tap target 48px, full-height sheet, contact button inside.
- Cursor-driven effects (custom cursor, hover reveals) must have a touch equivalent or be dropped, not left dead.

## Conversion path

- Primary: email or brief form. Visitor lands, sees 3 projects, opens 1 case study, reaches the contact block from the case study footer. So every case study ends in the contact block, not only the next-project link.
- Collins and Locomotive use a copy-to-clipboard email with a visible "copied" state: works without a form but announce it with `aria-live="polite"` and keep a real `mailto:` link.
- A form asks only: name, email, one free text, budget range optional. Show response time ("we reply within 2 working days") only if true.
- Availability signal ("Booking Q1'27", seen on carterogunsola.com) is cheap and honest.

## Accessibility and performance must-haves

- Real text for the H1 and nav; never render the headline in canvas only. Skip link first (Instrument and Tate both ship one).
- Hero video: poster, `preload="metadata"`, under 2 MB for the mobile source, no audio by default, pause control (WCAG 2.2.2).
- Image grid: `next/image` with `sizes`, AVIF/WebP, explicit aspect ratio to prevent shift; LCP image gets `priority` once.
- Scroll-jacking and smooth-scroll libraries: keep native scroll for keyboard and find-in-page; test Page Down, Space, anchor links.
- Focus visible on cards (whole card is one link, one focus ring, one accessible name).
- WebGL: feature-detect, lazy-load the canvas after first paint, static fallback image, honor reduced motion.
- Budget: LCP under 2.5 s on throttled 4G, JS under 200 kB before the reel.

## Slop traps specific to this archetype

- Hero reading "We craft digital experiences that ..." with a gradient word. Any studio could paste it.
- Three-card services row (Strategy, Design, Development) with icons.
- Logo marquee of clients you cannot verify; awards badges with no year.
- Case studies that are four mockups on a pastel background with no brief or result.
- A "Our process" 4-step numbered strip (Discover, Define, Design, Deliver).
- Custom cursor that follows with lag and covers the link text.
- Fake testimonials with first-name-only avatars.

## Next.js notes

```
app/
    layout.tsx              root layout, next/font, header, footer
    page.tsx                server component, reads featured projects
    work/page.tsx           index; filters via searchParams (server) so URLs are shareable
    work/[slug]/page.tsx    generateStaticParams + generateMetadata (title, og image per project)
    about/page.tsx
    journal/[slug]/page.tsx
    contact/page.tsx        server action for the form, honeypot, rate limit
    sitemap.ts, robots.ts
    opengraph-image.tsx     fallback og image
```

- Everything is a server component by default. `"use client"` only for the menu toggle, the layout switch (Obys-style), the copy-email button, and any canvas.
- Content in `content/projects/*.mdx` or a typed array; validate with a schema at build time.
- Filters: `searchParams` on the server page, links not buttons, so back button and sharing work.
- Images: `next/image` with local assets; set `sizes="(min-width: 900px) 50vw, 100vw"` on grids; `priority` on the single LCP image.
- Metadata: `generateMetadata` per case study; JSON-LD `Organization` on home. Keep an `llms.txt` only if you want to follow Build in Amsterdam; it is optional.
- Transitions between work index and case: view transitions API with `view-transition-name` on the thumbnail, fall back to none (see the motion folder of this atlas).
- Related: `craft/unslop.md` for the audit, `motion/library-choice.md` (Choreography section) for page transitions, `craft/polish.md` for details.
