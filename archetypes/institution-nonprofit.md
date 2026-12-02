# Archetype: institution and nonprofit (museum, school, association, public service, charity)

Sites dissected 2026-11: tate.org.uk, rijksmuseum.nl/en, charitywater.org, re-cycle.org. Awwwards "Institutions" listing scanned for names (Smithsonian, Los Angeles Public Library, Family Service Lincoln, Hope Cancer Resources, Colonia Zacamil), not visited. MoMA returned 403 and was not read.

## Who visits and what they must find in under 10 seconds

- Several audiences on one URL, with different questions: a visitor (when, where, how much), a beneficiary or member of the public needing a service (eligibility, form, phone), a donor or member (is the money used well, how do I give), a researcher or journalist (collection, reports, press), a job seeker.
- In 10 seconds: who you are in plain words, who you serve, the next action per main audience, and whether you are open, closed or accepting applications. Rijksmuseum's hero is "Visit the highlights. Book your ticket today." with an "OPEN TODAY" label; charity: water's hero is the donate action, with the claim stated in one sentence; Re-Cycle states "Donate a bike. Change a life." and four statistics.
- Trust is structural for this archetype: registration numbers, audited reports, named partners, and where the money goes.

## Page list

- `/` home with audience routes
- `/visit` or `/services` (hours, tickets, accessibility, eligibility), `/visit/[site]` per location (Tate has four galleries each with admission status and address)
- `/whats-on` or `/programmes`, `/whats-on/[slug]` (exhibitions, events, courses)
- `/collection` and `/collection/[id]` for museums; `/learn` or `/schools`
- `/about`, `/team`, `/governance`, `/reports` (annual, financial, impact), `/policies`
- `/donate`, `/give/[method]` (monthly, one-off, legacy, in honour, workplace), `/membership`, `/volunteer`, `/fundraise`
- `/news`, `/stories`, `/press`
- `/contact`, `/accessibility`, `/privacy`, `/cookies`, `/complaints`, `/safeguarding`
- Multilingual: language switcher on every page (Rijksmuseum Dutch and English; visitor info in more languages).

## Section grammar

### Home, museum (Tate and Rijksmuseum, observed)
- Tate, in order: search prompt with suggestions; "Don't Miss" two exhibition cards with dates and membership notes; a featured banner (Book now, Free for Members); "Our galleries" four cards with admission status, address, visit link; "What's on across Tate" carousel; Members promo; Support (Donate); Shop carousel; Explore online (Discover Art, Search the collection, Stories, Tate Kids); About panel off-canvas with join and support and newsletter.
- Rijksmuseum, in order: cookie banner; skip link; header with language selector, login, giftshop, a main menu of Visit and tickets, Collection, Stories, and a "Go to" dropdown (practical information, families, groups, friends, education, accessibility, press, support us, research); hero with ticket call; content blocks (families free up to 18, exhibitions with end dates, shop); visitor information with hours (open daily 9 to 17h) and address; footer with organisation, support, partner and founder logos, legal and accessibility statement. Observed gap: visitor info sits near the bottom of the home page; surface it near the top.

### Home, charity (charity: water and Re-Cycle, observed)
- charity: water: header with wordmark and a Give button; hero with the claim and a second Give; other ways to give (check, international, stock) with address, EIN and 501(c)(3) status; one photo; impact counters with a definition and a note that partners report the numbers; four reasons (health, education, women, economic growth); a statement that private donors cover operating costs so 100% goes to projects; proof (GPS coordinates and photos for each funded project); eight action tiles (monthly giving, sponsor a project, start a fundraiser, honour someone, legacy); newsletter; footer with four link columns, trust badges (Candid, Charity Navigator, Charity Watch, BBB), legal entities and addresses.
- Re-Cycle: header with phone, email, socials and two Donate buttons; hero with two actions and four statistics; "How it works" in three steps (UK collection, Essex warehouse, shipment to African partners); matched-donation promotion with reminder form; impact figure plus three dated articles; three pillars; testimonials from partner beneficiaries (Ghana, South Africa, Sierra Leone); three ways to get involved; footer with registration numbers, regulator badge, legal links. Observed defect: a final pair of Donate buttons linked to "#".

### Public service or school (recommendation)
1. Task-first hero: the three most common tasks as links ("Apply", "Pay", "Report", "Book a tour"), plus a search field. 2. Status banner for closures or deadlines with a date. 3. Services by audience (residents, businesses, students). 4. News in a short dated list. 5. Contact by channel with hours and response time. 6. Footer: address, accessibility statement, complaints procedure, legal.
- Schools add: key facts (ages, class size, fees), a day-in-the-life page, admission steps with dates, results published honestly, a contact person.

## Structural variants that break the template

1. Visit-first museum: ticketing and "open today" ahead of collection and stories; collection search kept off the home page (Rijksmuseum has no collection search on home, only a content search). https://www.rijksmuseum.nl/en. Use when most visitors come to visit. Not for a research archive where search is the product.
2. Multi-site institution with admission status per site: Tate's four galleries each carry free/paid status and address on a card, and the same status appears on exhibition cards. https://www.tate.org.uk. Use for several locations; show the state inline wherever the venue is named.
3. Proof-led charity: charity: water moves transparency into the page body (counters with definitions, GPS-and-photo proof, "100% model", trust badges) and keeps the nav in the footer. https://www.charitywater.org. Use when donors ask where the money goes. The numbers must be real and dated.
4. Process in three steps with a physical chain: Re-Cycle explains collection, preparation, shipment, then shows partner voices. https://re-cycle.org. Use for charities whose work is a logistics chain.
5. Eight ways to give as tiles: monthly, project sponsorship, fundraiser, honouring someone, legacy, partners. Use when giving has real alternatives; a ladder of asks is better than a single button.
6. Collection-as-site (Smithsonian, Los Angeles Public Library are in the Awwwards list, not inspected): the catalogue is the page. Use object pages as the unit, with citations and rights.
7. Content-in-the-page for services: show the common tasks as plain links with verbs, as a municipal or health service would, instead of marketing banners.

## Content needed before design

- Mission in one sentence (who, what, where); the audiences ranked; the single most important action per audience.
- Legal identity: registered name, registration number (charity number, EIN, ANBI, company), regulator, address; accessibility statement; safeguarding and complaints policies.
- Visiting facts: hours (with holiday exceptions), prices and concessions, free-entry rules, step-free access, parking, transport, languages, photography rules, what to bring; for services: eligibility, documents, fees, processing time.
- Money facts: how donations are used with percentages and a date, latest annual report PDF plus an HTML summary, governance (trustees), major funders.
- Impact data: counters with definitions, period, source, and who reports them.
- Stories: real people with consent forms, photo credits, dates. No stock "beneficiary" photos.
- Images: own photography or credited licensed images (CC0, CC BY, CC BY-SA, Unsplash, Pexels); collection images with rights status; no AI-generated images.
- Bilingual or multilingual copy produced by a person, with plain-language versions where required.

## Navigation model

- Audience-oriented, not org-chart-oriented: Visit, What's on, Learn, Support, About (Tate: What's On, Visit, Art, Learn, Shop plus a Become a Member button; Rijksmuseum: Visit and tickets, Collection, Stories). Name by task, not department.
- Separate the money asks: a Donate button and a Membership button in the header, nothing else coloured. charity: water keeps one Give button in the header.
- Utility links: language, search, login, contact, accessibility, in a consistent place.
- Mega menus are fine for 30+ pages if every item is a real link and the menu is keyboard operable, closes with Esc and stays hoverable (1.4.13); provide a simple section landing page for each group. Low-experience readers rarely use drop-downs, and ones with inner scrolling fail [HLO 53].
- Breadcrumbs on deep pages as a supplement, never the only way back; search as its own page with filters.
- Low-experience audiences: a big left-hand section menu with the current section highlighted, big Home and menu buttons, numbered Next and Back; the left nav was found at once, items on the right were missed [HLO 13, 50, 93, 95].
- Browse before search: most testers used an A to Z list over the search box. Show all 26 letters even when some are empty, put a topic under every category readers name (mammograms under Cancer, Women, Screening), keep search with a big field and an obvious button [HLO 49, 54, 55, 92].
- Right rail: side panels hold optional material only. Nothing required (main action, deadlines, navigation) goes in the right margin: it was ignored or read as advertising [HLO 12, 94, 95].
- Audience doors ("citizen", "professional") are content entries with every version reachable and cross-linked, never a gate before reading [HHS 16:7 p.184].

## Mobile

- The key facts block (open/closed, hours, address, tickets) is the first thing after the hero, not the footer.
- Donate: a single-screen form with preset amounts, monthly toggle, and Apple Pay / Google Pay where the provider supports it; 48px targets.
- Tickets: date picker, number of tickets, price summary visible without scrolling; no horizontal carousels for the main choices.
- Forms (services): one question per screen only if long; otherwise a single page with grouped fields, progress saved on refresh.
- Large text and high contrast are common settings; test at 200% zoom and with forced colors.

## Conversion path

- Visitors: home, tickets, date, payment, confirmation with entry instructions. Services: task link, eligibility check, form, confirmation with a reference number and next step.
- Donors: giving page with 3 to 4 preset amounts, a monthly default only if you can defend it, a visible "what this gives" line per amount, gift aid or tax receipt notice, payment, thank-you page that explains what happens next.
- Members: benefits list that is concrete (free entry, previews, 10% shop) and a price; renewal reminders handled by email.
- Each audience gets its own button and landing page; do not funnel everyone into Donate (Re-Cycle's header has two Donate buttons plus involvement cards, which dilutes other paths).
- Recurring and legacy giving have their own pages (charity: water: monthly giving, legacy giving, in-honour).

## Accessibility and performance must-haves

- Public bodies and many institutions are legally bound to WCAG 2.1 or 2.2 AA; publish an accessibility statement (Rijksmuseum and Tate link one in the footer) and a feedback route.
- Skip link, visible focus, logical heading order, form labels, error summaries, no CAPTCHA that blocks assistive technology.
- Language: `lang` on the page and on language switches; `hreflang` for translations; plain language reading level for services: paragraphs of about 3 lines, the point in the first sentence, active voice, labels that name the task (see `foundations/web-writing.md`) [HLO 31, 36]. Define a term in the sentence at first use; `abbr title` is an extra, since touch users cannot hover. Long reading blocks on public-service pages: dark text on a plain light background, no image or pattern behind it [HLO 45]; a dark brand style still offers that for body text.
- Printing is a first path for services: people print a guide to show family or pin on the fridge. Offer a print stylesheet and a real "Print" link (no icon-only button), for one page or the whole section [HLO 59, 94].
- PDFs (reports, forms) must be tagged and have an HTML alternative; give file size and page count in the link text.
- Cookie banners: equal-weight accept and refuse (Rijksmuseum: Accept / "No, rather not"); do not block navigation until answered.
- Performance: low-end Android and slow networks are the audience; keep pages under 1 MB first load, images responsive, no autoplay video; a no-JS path for forms and donations where the provider allows.
- Trust badges link to the live verification page, not to an image of the badge.

## Slop traps specific to this archetype

- Full-bleed stock photo of diverse smiling hands with "Together we can make a difference" and a gradient Donate button.
- Impact counters that animate from zero with no definition, date or source.
- Three-card "Our values" row; "Our mission, vision, values" in separate boxes.
- Testimonial carousel with unattributed quotes; invented beneficiary names.
- A donate modal on page load; a sticky banner stack (cookie, newsletter, donate).
- Mega-menu mirroring the org chart (Directorates, Divisions) in internal vocabulary.
- Fake urgency ("Only 3 days left" on a campaign that restarts every week).
- The process diagram on every page (an internship site: home, help, thank-you page and student file). Partners who run the process every year (companies taking interns) do not need it explained, and a full eight-station diagram with paragraphs is too much for the others to read. Show the full diagram only where it carries the reader's own state (their file); on a help page use a compact strip (names and who acts, no paragraphs); elsewhere drop it.
- Placeholder links (observed: Re-Cycle's final Donate buttons pointed to `#`).

## Next.js notes

```
app/
    layout.tsx                    skip link, header, language switch, footer with legal block
    page.tsx                      server: audience routes, status banner, visit block
    visit/page.tsx, visit/[site]/page.tsx
    whats-on/page.tsx, whats-on/[slug]/page.tsx
    collection/page.tsx, collection/[id]/page.tsx      searchParams for filters, server-rendered results
    donate/page.tsx               server shell, payment element in a client island (provider SDK)
    give/[method]/page.tsx
    reports/page.tsx
    [locale]/...                  i18n segment; next-intl or a message map
    api/webhooks/payments/route.ts   verifies signatures; never trust the client amount
    sitemap.ts, robots.ts
```

- Server components for content; client only for the payment element, ticket date picker, mobile menu, and filter chips. Never post card data to your own server: use the provider's hosted fields or redirect.
- Metadata: `generateMetadata` per page with locale alternates; JSON-LD `Museum`, `NGO` or `GovernmentOrganization` with `address`, `openingHoursSpecification`, `sameAs`, `taxID` or registration number, `Event` for exhibitions; `DonateAction` where relevant.
- Images: `next/image`; collection images served through a loader from a DAM or object storage with rights metadata; `priority` on one hero; captions and credits in the content model.
- Status banners (closures, deadlines) come from a CMS flag with `revalidateTag`, so an editor can change it without a deploy.
- Hours from a typed object with exceptions; the "open today" label computed with the venue's `timeZone` (see the local-business archetype).
- Accessibility testing in CI (axe on key routes); forms with server-side validation and a no-JS fallback.
- Related: `craft/unslop.md` for the impact-counter trap, `foundations/color-critique.md` for AA-safe palettes, `foundations/design-laws.md` for form hierarchy.
