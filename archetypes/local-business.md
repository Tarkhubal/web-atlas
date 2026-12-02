# Archetype: local business (restaurant, hotel, shop, craftsman, practice)

Sites dissected 2026-11: noma.dk, casamomo.at, delice.ca. Awwwards "Hotel / Restaurant" listing scanned (names such as Hotel 6000, The Vineyard Hotel, Terreno Hotel, White Desert) but those sites were not visited. Sections for shops, craftsmen and practices are recommendations.

## Who visits and what they must find in under 10 seconds

- A person on a phone, often standing outside or in a car, who wants one of: are you open now, where exactly, can I book or order, what does it cost. Second visitor: someone planning a visit days ahead who wants atmosphere and the menu or the rooms.
- In 10 seconds, above the fold on a phone: name and what it is, open or closed right now, address with a map link, a tap-to-call number, and the main action (book, order, reserve). Delice shows a live open/closed status and the address inside "Venir au Delice"; Noma gives "Book a table" in the hero and hours in a dedicated block.
- Information is the design. Atmosphere comes second and must not cost the information.

## Page list

- `/` home
- `/menu` (restaurant) or `/rooms` and `/rooms/[slug]` (hotel, Casa Momo has a page per apartment) or `/shop` and `/products/[slug]` or `/services` and `/services/[slug]` (practice, craftsman)
- `/about` or `/story`
- `/visit` or `/contact`: address, map, hours, parking, transit, accessibility, phone, email
- `/book` or `/reserve` (external widget or a form)
- `/events` or `/news` only if updated at least monthly
- `/gift-cards`, `/private-events`, `/jobs` as secondary links (Delice has private rooms, gift cards, ten job postings)
- `/privacy`, `/imprint` or `/legal` (required in many countries; Casa Momo links Imprint, Terms, Privacy)

## Section grammar

### Home, restaurant (observed on Delice, in order)
1. Promo bar with recurring deals and a language link. Job: tell regulars what is on this week.
2. Nav with five links (home, menus, the restaurant, programme, private rooms) plus three action buttons (Reserve, Order online, Gift card).
3. Hero: name, one line of history, photo carousel.
4. Menus intro with link to the full menu.
5. Daily specials: six recurring offers with schedules.
6. Events: dated listings with start time, link to the programme.
7. Private rooms; careers; story of the place.
8. Booking call to action (book or call).
9. Takeout and delivery, gift cards.
10. "Getting here": address, phone, parking, transit, open/closed status, directions link.
11. Hours table: weekly grid by service (dining room, bar, breakfast, happy hour, takeout, delivery), with a holiday note.

### Home, hotel or apartments (observed on Casa Momo)
Hero with tagline; list of nine units each with name, floor area in m2, guest capacity, parking included; host introduction in first person with "Book Your Stay"; three-point philosophy; reviews with aggregate figures (1,221 verified reviews, 9.8/10 on Booking.com, 4.91 on Airbnb); location text; footer with phone, email, imprint. Observed gaps worth fixing: no map, no street address and no check-in time on the home page.

### Home, fine-dining (observed on Noma)
Menu overlay first; hero carousel with city, temperature, date range and "Book a table"; newsletter for reservation updates; blocks for shop, coffee, book, sister restaurant, non-profit; a residency block (Noma LA, dates); contact block with address, map link, phone hours; booking block with the external reservation link and opening hours; careers; footer with legal pages and the health inspection report.

### Shop or craftsman (recommendation)
1. Hero: one product or piece, with price and a buy or enquire action.
2. Collection or work grid of 6 to 12, each with price or "from" price and lead time.
3. Process: 3 photos of the hands and tools with captions that state materials and times.
4. Where and when: workshop address, visiting hours, markets attended, shipping.
5. Policies: returns, care, repair. Contact via phone and email.

### Practice (doctor, lawyer, therapist; recommendation)
1. Hero: who, what, where, one booking button, languages spoken.
2. Services in plain words with prices or ranges if allowed.
3. The practitioners: photo, qualifications with registration numbers.
4. How a first visit works in 4 steps; what to bring; fees and reimbursement.
5. Contact, hours, access, emergency note.

## Structural variants that break the template

1. Information-first, regular-oriented: Delice's promo bar of weekly deals plus a full hours table by service and a live open/closed status. https://delice.ca. Use for a neighbourhood venue with regulars and changing offers. Not for a destination restaurant with one menu.
2. Destination restaurant with the site as a news channel: Noma's home mixes reservation, a shop, coffee, a book, a residency in another city, and a non-profit, with a temperature and date in the hero. https://www.noma.dk. Use when the business is a brand with multiple lines.
3. Unit-first hotel: Casa Momo lists each apartment with m2, capacity, parking; reviews carry aggregate figures from two platforms; the host speaks in first person. https://www.casamomo.at. Use for a small property with distinct units; add a map and check-in info.
4. Sensory-led hospitality with long-form scroll (Awwwards hotels such as White Desert and Tengile Malamala Collection are Site of the Day winners; not inspected). Use only after the practical block is in place.
5. Menu as the page: the menu itself is the home for a small cafe, grouped by moment of the day (breakfast, lunch, evening), prices visible, allergens marked, hours at the top. Recommendation, no studied site.
6. Dated specials as structure: a weekly rhythm (Tuesday fish and chips, Thursday half-price wine) presented as a seven-row week list instead of promo cards.

## Content needed before design

- Exact name, address, geocoordinates, phone with country code, email, opening hours per service and per day, exceptions (holidays, closed days).
- Menu or product list with real prices, allergens, dietary tags, last update date. Room data: m2, beds, capacity, rate range, amenities, photos per room.
- Booking method and who owns it (Tock, OpenTable, Booking.com, a calendar tool, phone); cancellation terms.
- Photos that show the real place at real times of day (outside, inside, dish, hands). Own photos or credited licensed ones (Unsplash, Pexels, CC BY); never AI-generated images.
- Reviews with source and date; the aggregate figures with their platform.
- Legal: imprint or business registration numbers, allergen law notice, privacy, cookies, accessibility info (steps, lift, toilets).
- Languages: bilingual sites need both full copies, not machine translation of the menu.

## Navigation model

- 4 to 6 items maximum, and a persistent action cluster: Reserve, Order, Call. Delice: five links plus Reserve / Order online / Gift card.
- On mobile, a sticky bottom bar with Call, Directions, Book (three tap targets, 48px).
- Footer repeats address, hours, phone, map link, social. This is not duplicate content; it is the answer to the first question.
- Menus on a restaurant site must be HTML, not a PDF only, with a PDF download as a convenience.

## Mobile

- Most visitors are on a phone, often in motion. Test with one thumb in sunlight: contrast and tap targets.
- `tel:` and `https://maps.google.com/?q=` or `geo:` links; "Open now" computed client-side from structured hours with the venue's timezone, shown with text ("Open until 22:00", "Closed, opens Wednesday 17:00").
- Booking widgets embedded in an iframe must be responsive; if not, a full-width button opening the provider.
- Photos: crop for portrait; avoid hero video on cellular unless under 1.5 MB; no scroll-jacking.
- Hours table collapses to today first, with the week in a disclosure.

## Conversion path

- Hungry visitor: home, "Reserve" button, provider flow, confirmation. Aim for 2 taps from any page.
- Takeout: Order online goes to the ordering provider; show the minimum, delivery area, and times.
- Hotel: dates and guests picker on the home page, rate shown with tax statement, booking page with cancellation terms. Offer a direct-booking benefit only if true.
- Practice: appointment request form with a phone fallback; state when you reply.
- Phone is always a valid path; put it as text, not only as an icon.
- Confirmation page states the address, time, cancellation rule, and how to change the booking.

## Accessibility and performance must-haves

- Hours as a real `<table>` with `<th scope="row">` for days; the "open now" status as text, not color only.
- Map: link plus a text address; if an embedded map exists, give the iframe a title and lazy load it (`loading="lazy"`), with a static image fallback.
- Menu: prices aligned, allergens in text with a legend, not icons alone; supports text zoom.
- Carousel hero: pause control, no autoplay beyond 5 s without one; or a single image.
- Cookie consent that does not cover the booking button (Noma's dialog offers Accept all, Deny, View preferences with equal weight, which is the right pattern).
- Images: AVIF/WebP, responsive, blur placeholder, 3 to 6 per page above fold weight; LCP under 2.5 s on 4G. The venue's own typeface plus one system fallback; no more than two font files.
- Structured data lets Google show hours and menu in the result: required for local discovery.

## Slop traps specific to this archetype

- Hero video of a chef plating food with a dark overlay and a "Reserve a table" pill; no hours visible without scrolling.
- "Our story" with a generic paragraph about passion for quality and fresh ingredients.
- Three feature cards (Fresh, Local, Seasonal) with icons.
- Stock photo of hands holding coffee; testimonials with first names and five stars made up.
- Menu as an image or a PDF that cannot be read on a phone.
- Map embed with nothing around it; contact form instead of a phone number.
- "Book now" opening a modal that loads a script from a third party with no fallback.
- Hours listed only in the footer as an image.

## Next.js notes

```
app/
    layout.tsx                  header with action cluster, footer with address and hours
    page.tsx                    server: status, hero, specials, visit block
    menu/page.tsx               server component reading typed data; filter via searchParams
    rooms/page.tsx, rooms/[slug]/page.tsx
    visit/page.tsx
    book/page.tsx               embeds provider or posts to a server action
    events/page.tsx
    [locale]/...                if bilingual: i18n segment with a message map per locale
    sitemap.ts, robots.ts
```

- Hours as one typed object (`days`, `open`, `close`, `exceptions`); compute "open now" in a small client component using `Intl.DateTimeFormat` with the venue's `timeZone`; render the server's best guess first and refine on the client so the first paint has text.
- Metadata: `generateMetadata` with the venue name, city and cuisine in the title; JSON-LD `Restaurant` / `Hotel` / `LocalBusiness` with `address`, `geo`, `openingHoursSpecification`, `servesCuisine`, `priceRange`, `telephone`, `menu`, `acceptsReservations`, `sameAs`.
- Images: `next/image` for photos, `sizes` per layout, credits file in code (`credits.ts`) and a credits page if any image is third-party.
- Server action for contact or booking requests with validation, honeypot, and email via a transactional provider; no secrets on the client.
- Embeds (reservation, map) behind a click-to-load facade to protect LCP and consent.
- Related: `craft/unslop.md`, `foundations/color-critique.md` for photo-led palettes.
