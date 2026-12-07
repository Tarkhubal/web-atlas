# Archetype: personal portfolio (designer, developer, photographer, writer)

Sites dissected 2026-11: brittanychiang.com, rauno.me, lynnandtonic.com (nav only), carterogunsola.com, rozaliabomawrites.com. Awwwards listings (Magazine, Events) used to find writer and photographer examples. Sections marked "recommendation" are not observed.

## Who visits and what they must find in under 10 seconds

- A recruiter, a client, a collaborator or a peer. They open it from a link in an email, a CV or a social profile, with one question: is this person good, and can I contact them.
- In 10 seconds: name, the one-line role ("Designer for the Web", Lynn Fisher; a specific stack and employer, Brittany Chiang), 3 pieces of work or the single best one, and a contact route. If availability matters, say it (carterogunsola.com status strip: "Booking Q1'27").
- The person is the brand. A personal site that hides the person behind a template fails the only job it has.

## Page list

- `/` one page that is enough for a recruiter
- `/work` or `/projects` (full archive; Brittany Chiang links "View Full Project Archive" to `/archive`)
- `/work/[slug]` only for 3 to 5 flagship pieces; the rest stay as list rows
- `/about` for a designer or writer; for a developer the About paragraph lives on home
- `/writing` or `/notes` (Rauno: Field Notes; Lynn Fisher: Thoughts; Carter Ogunsola: Writing)
- `/contact` or an inline email with copy state (Rauno: Email shows "Copied")
- Optional: `/lab` or `/craft`, `/now`, `/uses`, RSS feed (Lynn Fisher links `/feed.xml`), `/resume` as a real PDF.
- Photographers add `/series/[slug]` and `/prints` or `/book`; writers add `/books`, `/blog`, a newsletter route (rozaliabomawrites.com: Author, Books, Blog, Guestbook, Contact).

## Section grammar

### Home, developer or designer, single column
1. Identity: name, role, one sentence of what you care about. Observed on Brittany Chiang: skip link, name, title, tagline, then in-page nav About / Experience / Projects, then a separate list of five social links.
2. About: 2 short paragraphs, first person, inline links to employer and a product. Job: a person, not a keyword list.
3. Experience: numbered roles, each with date range, linked title and company, one description, tags. Ends with a link to the PDF resume.
4. Projects: a vertical stack of 4 cards; title is the link, description, tech tags, optional badge (install count), screenshot. Ends with the archive link.
5. Writing: 4 rows, thumbnail, year, linked title.
6. Footer: credits line (tools used) and one small playful object.

### Home, text-first (Rauno Freiberg)
- Name and a role line; nav as labelled blocks (Devouring Details, Craft, History of Software Design, Projects, Field Notes); a secondary text row (social, year links, Email with Copied state); a tiny body of imperative lines ("Make it fast."). The page is a signature, the content lives one click down.

### Home, selected-work list (Carter Ogunsola)
- Status strip (clock, online state, booking availability), primary nav, an H1, a single list of 17 clients each with project label and year, a feed of "What's new" cards typed Lab / Site / Writing / Award linking to a changelog. No grid, no hero image: the list is the portfolio.

### Home, writer or author (rozaliabomawrites.com)
- Hero with two buttons (Explore Books, Meet the Author); photo strip; author intro with facts; the book with cover and premise; reviewer quotes with name and affiliation; a blog preview; one newsletter field. Contact lives on its own page.

### Photographer (recommendation)
- Home is one strong image plus the name; `/series/[slug]` are sequences viewed at full width with captions of place and date; a list index with series title, year, count. No carousel of 40 images on home.

## Structural variants that break the template

1. Pure list portfolio: no hero, no images, 17 client rows with a year, status strip above. https://carterogunsola.com. Use when the client names carry the weight. Not for a visual-first photographer.
2. Annual redesign as a feature: Lynn Fisher labels each version in the header ("v. XIX") and keeps the numbered nav About / Work / Thoughts / Archive / RSS / Gifs. https://lynnandtonic.com. Use when the site itself is the portfolio and playfulness is the proof. Each version must still pass the 10-second test.
3. The site as a signature: Rauno's home is a name and one-line statements with block-style link targets. https://rauno.me. Use when a body of work lives on other URLs (a newsletter, a book, a library).
4. Anchored one-pager with experience as the spine: Brittany Chiang. https://brittanychiang.com. Use when the visitor is a recruiter; it is the fastest path to "has this person done the job before".
5. Author site with reader participation: Guestbook, comments, a music widget, snapshots. https://rozaliabomawrites.com. Use for a debut author building an audience; keep the music off by default.
6. Time-travel footer or other small signature object (Brittany Chiang's "click to time travel"): the one rich moment, placed at the end where it costs nothing.
7. Two live flagships plus a side discipline (built 2026-12-03 for a developer who also photographs): a statement with one live number from a project's API, two big numbered rows whose screenshot morphs into the case page cover, a dark band for the photographs, a contact sheet route with arrow-key frames. Few projects are fine when they are running services: the live data proves them. Projects-first, never a service list. Sci-fi take (2026-12-06, "Orbital"): one persistent 3D scene, each project a station the camera docks at beside its rows (`motion/camera-flight.md`).

## Content needed before design

- Real photo of the person, taken in light that suits the work; a 40-word and a 120-word bio; a role line.
- 3 to 6 projects each with: what it was, your part, date, link, one image, and one number or outcome if it exists.
- Screenshots of the owner's own sites: each frame shot at 1920x1080 in a composed state (the section heading near a third of the height, the whole card or panel inside the frame), never mid-scroll, and no two frames showing the same section. A case gallery frame that is 70% empty background reads as blank at 2560.
- Resume as PDF, email, 3 to 5 social links that are actually maintained.
- For writers: 3 pieces with publication and date, cover image of the book, 2 real reviews with names.
- For photographers: 8 to 20 final selects per series, with captions (place, date, camera optional), at 2400 px long edge minimum; model/location releases where required.
- Copyright: your own work only; any third-party image gets author, license and source URL in a credits file.

## Navigation model

- 3 to 5 labelled items; on a one-pager use anchors with `scroll-margin-top` and `aria-current` driven by IntersectionObserver.
- Keep the email visible in the header or the first screen. Several observed sites (Brittany Chiang, Carter Ogunsola) have no form or email on the home page; they rely on social links. That costs conversions: add a visible email.
- `Cmd+K` command palette (Carter Ogunsola) is only worth it with 15+ destinations.
- Theme switch (Light / Dark / System) is cheap and expected from developers.

## Mobile

- Single column already; the work is in type size (body 17 to 18px, line-height 1.5) and tap targets (44px minimum, social list rows not 24px icons).
- Sticky anchor nav becomes a compact top bar or hides on scroll down and returns on scroll up.
- Photos: no hover captions; show caption below.
- Resume link and email at the end of the About, not only in the footer.

## Conversion path

- Single goal: an email, a booking or a download. Pick one primary: "Email me" with `mailto:` plus copy state, or a short form (name, email, message, honeypot).
- Say what you are open to ("freelance from March", "full-time roles, Europe") in one line next to the contact. Availability that is stale is worse than none: date it or remove it.
- Writers: newsletter sign-up beneath the book, single field, one sentence on frequency.
- Photographers: inquiry form with use type (editorial, commercial, print) beats a generic contact.

## Accessibility and performance must-haves

- Skip link first (Brittany Chiang and Carter Ogunsola both ship one). Visible focus ring on every link.
- Contrast 4.5:1 on muted metadata text (dates, tags, status strips) which is where personal sites fail.
- Copy-email button: `aria-live="polite"` message "Email copied" and a real `mailto:` fallback.
- Loading screens (rozaliabomawrites.com opens on a progress indicator) cost seconds; avoid them or cap at 600 ms.
- Photos: `srcset` via `next/image`, blur placeholders, explicit dimensions; never autoplay a hero slideshow.
- Alt text that describes the image content, not the filename; decorative images `alt=""`.
- Music or sound: off by default, labelled control.

## Slop traps specific to this archetype

- "Hi, I'm [Name]. I turn ideas into beautiful, functional experiences" with a waving emoji.
- Skill bars and percentage meters ("React 90%").
- Three-card "What I do" row with icons (Design, Develop, Deliver).
- Tech-stack logo grid as the entire About.
- A generated avatar, a stock portrait, or a laptop-on-desk hero.
- Testimonials from invented people; "Trusted by" logos of companies you did not work for.
- Project cards with device mockups and no explanation of your role.
- A contact form that says "Let's build something great together".

## Next.js notes

```
app/
    layout.tsx             next/font, theme script (inline, before paint, to avoid flash), header
    page.tsx               server component, sections from typed data
    work/page.tsx          archive list
    work/[slug]/page.tsx   generateStaticParams, generateMetadata, MDX body
    writing/page.tsx, writing/[slug]/page.tsx
    feed.xml/route.ts      RSS route handler
    resume/route.ts        or a static PDF in /public
    sitemap.ts, robots.ts, opengraph-image.tsx
```

- Server components for all content; client islands only for the theme switch, copy-email, command palette, scroll-spy.
- Metadata: `generateMetadata` for every writing post (title, description, canonical, og image); JSON-LD `Person` on home with `sameAs` for the social profiles.
- Images: `next/image`; photographers use `sizes` that match the grid and `quality={85}`; keep originals out of the repo if large (object storage and a loader).
- MDX with `next-mdx-remote` or `@next/mdx` for writing; code blocks highlighted at build time on the server.
- Scroll-spy: prefer `animation-timeline: view()` on the nav indicator with an IntersectionObserver fallback behind `@supports not`.
- Related: `craft/unslop.md` (direction and the one moment), `foundations/typography.md` for type, `craft/polish.md` for details.
