# Archetype: SaaS product site (landing, pricing, changelog, docs entry)

Sites dissected 2026-11: linear.app (home, /pricing, /changelog), plausible.io, posthog.com (top of page only, truncated), resend.com (served an agent-oriented index, not the rendered page). Observations are structural; visuals not judged for Resend/PostHog.

## Who visits and what they must find in under 10 seconds

- Three people share one URL: the evaluator (developer or team lead, wants to know if it fits), the buyer (price, security, contract), the current user (changelog, docs, login). The home page serves the evaluator; the rest of the site serves the other two.
- In 10 seconds: what it is in one noun phrase and for whom (Linear: "The product development system for teams and agents"), what it looks like in use (a real product frame, not an illustration), the price signal (a free tier or a "from" price reachable in one click), and the action (start, or demo).
- If the headline could be pasted on a competitor, the page has already failed. Say what the product does with its own nouns.

## Page list

- `/` landing
- `/pricing`
- `/changelog` (dated, public, linked from home: Linear shows recent releases on home with "View all")
- `/docs` (separate app or subpath; at least a visible entry in the header)
- Feature pages `/plan`, `/build`, `/ai` (Linear links each feature block to its own page)
- `/customers` and `/customers/[slug]`
- `/compare/[competitor]` and `/use-cases/[x]` (Plausible's header groups: Why, Who it's for, Compare, Resources)
- `/security`, `/contact/sales`, `/blog`, `/about`, `/legal/*`, `/login`, `/signup`
- Machine-readable: `/llms.txt` or a markdown mirror of key pages (Resend serves an index of docs, pricing, changelog, SDKs for agents; Linear opens its page with a note for agents).

## Section grammar

### Landing (observed on Linear, in order)
1. Announcement bar for the latest release ("New: Loops"). Job: show the product ships.
2. Hero: product-development claim plus a real product frame (issue with activity feed). Job: category and proof in one screen. No CTA in the observed capture; the CTA lives at the end.
3. Logo strip. Job: credibility; one line, 5 to 8 names that are real customers.
4. Three value pillars (Purpose-built, Powered by agents, Designed for speed). Job: positioning, not features.
5. Four feature blocks, each a product mockup plus a verb-first link naming the feature ("See how triage works", never a bare "Learn more": ambiguous in a link list) to a feature page (intake, planning, AI, build/review/ship) [Handbook 28; HLO 43]. Job: depth for the evaluator.
6. Changelog excerpt with "View all". Job: momentum.
7. Customer quotes and a count ("50,000+ teams"). Job: reduce risk.
8. Closing CTA: "Get started" and "Contact sales". Job: convert.

### Landing (observed on Plausible)
Hero with primary "Start free trial" and secondary "View live demo", dashboard screenshot; 8-block feature grid; three headline metrics and five testimonials linked to their source posts; a long-form pitch in sections with a founder sign-off and a P.S.; pricing inline with a monthly/yearly toggle and a traffic slider 10k to 10M+; closing CTA; footer with an EU-hosting note.

### Pricing
- Linear: 4 plan cards (Free $0, Basic $10, Business $16 per user per month billed yearly, Enterprise custom), each starts with "everything in the previous plan plus", then a social-proof line, then a full comparison table (rows = capabilities, cells = Included / Not included / a quantity like "250 issues"), then the closing CTA. Enterprise has only "Contact sales" and carries features only enterprise buys (SAML, SCIM, audit log, SLA).
- Plausible: one slider drives the plan; "2 months free" on yearly; Enterprise "Contact us".
- Rules: price visible without a click, one recommended plan, the limit that triggers an upgrade stated in the card, the FAQ answers billing, refunds, taxes, cancellation.

### Changelog
- Linear: date headings newest first; major updates have a headline and intro linking to a full post; minor updates are bullets with a category label (Agent, Diffs, iOS, Reviews) and a one-line description; bug fixes begin "Fixed". Category tabs on top: All, Changelog, Product launches, From the team, From the community, Press. "Older updates" at the bottom. Add RSS and an email subscribe (not seen on Linear's capture).

### Docs entry
- A header link plus a search field on the docs home; three paths on its first screen: quickstart (copy-paste in under 5 minutes), concepts, API reference. Put a code snippet on the landing too if the buyer is a developer (Resend's agent index lists CLI, MCP server, SDKs by language).

## Structural variants that break the template

1. Long-form founder letter instead of a feature grid: Plausible's pitch is prose with sub-heads, a sign-off and a P.S., pricing in the same page. https://plausible.io. Use for a small product with a point of view and a technical buyer. Not when the product needs a guided tour.
2. Live demo as the product frame: Plausible's secondary CTA opens the real dashboard on its own site. Use when the product is self-explanatory with data. Build the demo from real or seeded data, read-only.
3. Product surface as navigation: PostHog's nav exposes Products, Pricing, Docs, Community, Company and product pages directly, with a tagline framed as category ("Your product's context layer") and a free-tier CTA ("Get started - free"). https://posthog.com. Use when the product is a suite and the evaluator wants to jump to the module they care about.
4. Changelog on the home page as the proof: Linear shows recent releases between features and testimonials. https://linear.app. Use when shipping cadence is the trust signal.
5. Docs-first, agents-aware: Resend serves an agent-readable index (setup, CLI, MCP, SDKs, pricing, changelog, FAQ) and its structure puts the developer's first action before marketing. https://resend.com (only the index was readable; the rendered page was not inspected). Use for developer tools: the landing is the quickstart.
6. Interactive product in the hero (a working query box, a draggable timeline, a real sandbox) instead of a screenshot. No studied site here; build it only if it runs offline against fixtures and degrades to a static frame.

## Content needed before design

- One sentence value claim with the product's own nouns, three things it does that competitors do not, in plain words.
- 4 to 8 real product screenshots or recordings at 2x, with realistic data (no "John Doe", no Acme). Seed data from a real use case.
- Pricing table with limits per plan, annual and monthly figures, currency and tax stance.
- 3 verifiable customer quotes with names, roles, companies and permission; real numbers (users, uptime, events) with a date.
- Changelog entries from the repo history; docs quickstart tested end to end; security summary (hosting region, subprocessors, SOC 2 state stated truthfully).
- Comparison facts you can defend if the competitor reads them.

## Navigation model

- Header: product, pricing, docs, changelog or resources, customers; right side: login (text) and one primary button. Plausible groups into four dropdowns with 5 to 7 items each; keep dropdowns shallow.
- A single primary CTA label repeated everywhere ("Start free trial") plus one secondary ("View live demo"). Linear places both CTAs only at the end and uses "Learn more" links elsewhere.
- Footer: 4 columns (Product, Resources, Company, Legal) is the one place a column grid is right.
- Docs get their own sidebar nav and search; keep the marketing header visible or link back clearly.

## Mobile

- Hero product frame crops to the most informative 4:3 region, not the full desktop window; do not shrink 1400px UI to 360px.
- Pricing cards stack with the recommended plan first; the comparison table becomes a plan selector with an accordion per capability group, or scrolls horizontally inside a labelled region with sticky first column.
- Sticky bottom bar with the primary CTA only after the hero scrolls out.
- Slider (Plausible's traffic slider) needs a numeric input fallback and 44px thumb.

## Conversion path

- Evaluator: landing, feature page, pricing, signup. Buyer: pricing, security, contact sales. User: changelog, docs, login.
- Free tier or trial: say "no credit card" only if true (Plausible states a trial without card).
- Signup asks email only first; ask the rest after the first value.
- Enterprise path is a form with company size and a named responder, not a "Book a demo" modal on every page.
- Measure by CTA click per section, not just page views; place the CTA where a section ends a thought.

## Accessibility and performance must-haves

- Product mockups as HTML/CSS or SVG where possible, otherwise images with real alt text describing what is shown; do not put text only inside screenshots.
- Pricing table: real `<table>` with `<th scope>` and a caption; "Included" icons need text alternatives; do not rely on a check and a dash alone.
- Toggles (monthly/yearly) are `role="switch"` or radio inputs with labels; announce price changes with `aria-live`.
- Video demos: captions, no autoplay with sound, pause control.
- Dark mode via `prefers-color-scheme` and a manual switch; check contrast of muted text on both.
- LCP: hero frame is one optimized image or static HTML; hydration of demos deferred. Do not ship 600 kB of animation JS for a logo strip.
- Cookie banner only if you set non-essential cookies; Plausible-style cookieless analytics removes it.

## Slop traps specific to this archetype

- Centered H1 with one gradient word, subtitle, two buttons, then a floating dashboard with a glow.
- Three feature cards with icons (Fast, Secure, Scalable) and a bento grid after it.
- "Trusted by teams at" with logos of companies that are not customers; "10x faster" with no baseline.
- Fake dashboard screenshots with Maya, Alex, Acme, round revenue numbers.
- Pricing with Starter / Pro / Enterprise and a highlighted "Most popular" pill and an annual toggle with nothing behind it.
- Testimonial carousel with stock faces; a final CTA card with a gradient and "Ready to get started?".
- Chatbot bubble in the corner that opens on load.

## Next.js notes

```
app/
    (marketing)/
        layout.tsx             header, footer, theme
        page.tsx               landing, server component
        pricing/page.tsx       plans from a typed constant; toggle in a client island
        customers/[slug]/page.tsx
        compare/[slug]/page.tsx
        changelog/page.tsx     reads MDX entries; paginated via searchParams
        changelog/[slug]/page.tsx
        changelog/feed.xml/route.ts
    docs/                      separate segment or a separate app (Nextra, Fumadocs) with its own layout
    api/contact-sales/route.ts or a server action
    llms.txt/route.ts          optional agent index
    sitemap.ts, robots.ts, opengraph-image.tsx
```

- Marketing pages are static (`generateStaticParams`, ISR with `revalidate` for changelog). Client components only for the billing toggle, the traffic slider, an interactive demo, and the mobile menu.
- Pricing data lives in one typed object consumed by the cards, the table, and JSON-LD `Product`/`Offer`; never copy numbers into JSX.
- Metadata: unique `title` and `description` per page, canonical, `openGraph` image per feature page; JSON-LD `SoftwareApplication` with `offers`.
- Images: product frames via `next/image` with `priority` on the hero only; videos via `<video>` with `poster`.
- Analytics events through a single `track()` helper; consent gated if cookies are used.
- Related: `craft/unslop.md` (hero and the one moment), `foundations/design-laws.md` (pricing hierarchy), `motion/library-choice.md` for the hero.
