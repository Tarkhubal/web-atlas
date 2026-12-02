# Archetype: event, conference, festival, launch

Sites dissected 2026-11: config.figma.com (Config 2027), sonar.es/en (Sonar 2027), paaspop.nl (50 years), smashingconf.com. Awwwards "Events" listing scanned for names (Paaspop, Kelvin Music Festival 2027, Engage Summit 2027, OFFFForum, Route du Rhum 2026), not all visited.

## Who visits and what they must find in under 10 seconds

- A prospective attendee deciding whether to come (and pay), an attendee already ticketed looking for logistics, a speaker or sponsor, and press. The first two outnumber the rest 20 to 1.
- In 10 seconds: what it is, when (full dates with year), where (city and venue), whether it is in person or online, the price or on-sale state, and one button. Config's hero holds all of it: name, May 25 to 27, 2027, in person and virtual, Pier 80 San Francisco, early-bird $600 down from $1,200, "Get tickets". Sonar's brand header carries "17-19 June 2027, Barcelona" with a Tickets item in the nav.
- Events are time-bound: the site must state its state (announced, line-up live, on sale, sold out, live now, over) at the top.

## Page list

- `/` home that changes with the event phase
- `/lineup` or `/speakers`, `/lineup/[slug]` (artist or speaker page)
- `/schedule` or `/timetable` (published later is acceptable, say when)
- `/tickets` (or an external shop link; Paaspop and Config both hand off to an external flow)
- `/venue` or `/practical`: address, transport, accessibility, camping, lockers, rules
- `/faq`
- `/about` or `/why-attend`, `/past` or `/archive` for previous editions (Config: "Memorable moments" video cards from the last edition)
- `/sponsors`, `/press`, `/code-of-conduct`, `/apply` (speaker call or volunteers), `/news`
- Post-event: `/recap` with talks, photos, and a "get notified for next year" form.

## Section grammar

### Home, conference (observed on Config, in order)
1. Header: skip link, a few text links (Leadership Collective, FAQ), Log in, Register as the primary action.
2. Hero: name, dates, format, venue, early-bird notice, "Get tickets". Job: every fact needed to decide.
3. Ticket promo block repeating the price and a second "Get tickets"; a note that virtual access is free.
4. Photo gallery of last year's venue and people.
5. Stats: 75+ speakers, 50+ sessions, 8k+ attendees.
6. Why attend: What you'll learn, Who you'll meet, What to expect.
7. Memorable moments: five video cards, each with speaker and session title.
8. FAQ: three questions (speaker applications, venue and transit, intended audience).
9. Register: ticket selector with two options (in person with livestream, virtual free) opening an external flow.
10. Footer: event links, code of conduct, event terms, socials.
- Before the lineup exists the page says so plainly: schedule "shared in April", speaker applications closed on a date with notification date.

### Home, festival (observed on Sonar and Paaspop)
- Sonar: utility bar (practical info, news, about, language), brand header with dates and city, nav (Lineup, Tickets, Sounds of Sonar, Sonar+D, Partners), a promo carousel, lineup block (about 20 names then "& many more"), ticket cards with prices from EUR 160 to 342.09 and a Flex-option footnote with a refund deadline, programme block, newsletter, partner logos, app badges, legal footer.
- Paaspop, in order: loading screen; header with Tickets button and menu; hero "Welcome to" with dates (26 to 28 March) and a video frame; 50th anniversary block; line-up (first 50 names, cards with name, day, stage area); updates (three dated news cards); camping area teaser; areas A-01 to A-13 with featured acts; ticket cards (day, weekend, camping, VIP); sponsors; newsletter. No timetable yet: the menu says it will be published later. Practical questions route to the FAQ.

### Workshop series (observed on Smashing)
- Top nav to sibling events, secondary nav (Workshops, Speakers, Tickets), workshop cards (speaker photo, title, number of sessions, dates, category), format facts (2.5-hour live sessions, times in PT and CET, recordings), a "convince your boss" template, bundle promo, FAQ-like worth-it block, newsletter.

### Launch or one-night event (recommendation)
Date and countdown, one sentence of what is launched, RSVP form (name, email, one optional question), venue or stream link at confirmation only, schedule of 4 to 6 lines, host names, footer.

## Structural variants that break the template

1. Phase-aware home: Config states what is not yet public (agenda in April, speaker applications closed on a date, notifications by a date) and keeps a decision-ready hero; the register section is the closing section, ticket CTAs repeated three times. https://config.figma.com. Use for a conference announced long before the programme.
2. Tickets as a product grid on the home page: Sonar shows four ticket cards with inline prices, Flex variants and a refund deadline, plus a link to the full ticket page. https://www.sonar.es/en. Use when there are 3 to 6 ticket types and price is the question.
3. Areas as the navigation of a physical festival: Paaspop's cards A-01 to A-13 describe each area with acts and link into the line-up, so a visitor plans by place, not only by name. https://www.paaspop.nl/. Use for multi-stage festivals; draw a site map.
4. Series with a sibling-event nav: Smashing's header links to online workshops, an AI conference, and two city conferences. https://www.smashingconf.com. Use when one organiser runs many events; keep a single ticket and account system.
5. Edition archive as proof: Config's five video cards from last year and the stats strip. Use for recurring events; a past-editions index (year, theme, lineup, photos) beats a testimonial wall.
6. Awwwards winners in the Events category (Paaspop 50 Years, Kelvin Music Festival 2027, OFFFForum; only Paaspop was inspected) lean on motion and typography; use that only once the practical block is in place.

## Content needed before design

- Name, tagline in plain words, dates with year and timezone, city, venue name and full address, format (in person, hybrid, online), capacity.
- Ticket types with price, currency, what is included, tax statement, sale open/close dates, refund and transfer policy, group and student discounts.
- Lineup: names, roles or genres, photos (permission, credit), 80-word bios, links; day and stage assignment if known.
- Schedule in a data file: id, day, start, end, room or stage, title, speakers, track, level, language.
- Venue: transport options with real durations, accessibility (step-free routes, quiet room, sign language interpreters), lodging partners, camping rules, bag policy, lost property, medical, curfew.
- Code of conduct with a named contact; privacy; photography policy.
- Images: last edition photographed by the organiser or credited licensed ones (CC BY, Unsplash, Pexels); no AI-generated images; any sponsor logo with permission.
- Sponsor tiers and logo files (SVG), and a press kit.

## Navigation model

- 5 to 7 items: Lineup or Speakers, Schedule, Tickets, Practical (venue, FAQ), About; the Tickets item is a button. Sonar nests a utility bar above the brand nav; Paaspop uses a full-screen menu with a one-line teaser per item.
- A persistent Tickets button in the header from day one until sold out; replace with "Join the waitlist" then, never delete it.
- Schedule and lineup get anchors and filters (day, stage, track); URL state in `?day=&stage=` so a visitor can share a personalised view.
- A sticky mini-bar with date and place (and a countdown only if it conveys something) when scrolled.

## Mobile

- Attendees use the site as a pocket programme: build the schedule for phones first. One day at a time, time column on the left, sessions as rows, tap to expand, a "My schedule" star that stores in `localStorage` and degrades gracefully.
- Ticket cards stack with price and one button each; sticky "Get tickets" bar after the hero.
- Map and transport block with text directions and `geo:` links; offline-friendly (a PDF or a cached page) for festivals where signal drops.
- Time zones: show venue time first, with a toggle to local time for hybrid events.

## Conversion path

- Visitor to ticket: hero button, ticket selector, external checkout or an embedded one. Keep the last step in one flow with a visible total, tax, fees, and refund terms (Sonar states the Flex refund deadline on the card).
- Ticket or basket hold: show the countdown as text, warn before expiry, offer an "add time" button (Timing Adjustable 2.2.1); end with a review-and-confirm step or a reversible window (3.3.4) [Handbook 34, 76].
- Early-bird logic: show the price, the deadline and the regular price (Config: $600 down from $1,200), update it automatically.
- Pre-lineup: email capture with a stated date for the next announcement ("first names announced on ..."), used by Paaspop's popup; one field.
- Post-purchase: a confirmation page and email with a calendar file (.ics), practical info, and the schedule link.
- Speaker or volunteer calls: an `/apply` page with a closing date and a notification date.

## Accessibility and performance must-haves

- Schedule as a real `<table>` or a list with headings per day; time in `<time datetime>`; sessions never conveyed by color alone. Filter controls are buttons with `aria-pressed`.
- Live or recorded sessions: captions, a transcript link, BSL or ASL interpretation noted in the schedule.
- Countdowns: do not use `aria-live` per second; announce at most once per minute, or not at all.
- Motion-heavy hero: poster, reduced motion path, pause control; loading screens (Paaspop starts on one) are capped at 1 s or removed.
- Ticket flow: errors in text, labels linked to inputs, 3D Secure and redirect states handled; focus returns to a heading after step changes.
- Performance spikes on announcement days: static pages on a CDN with `revalidate`, no per-request database reads for the home page; ticket shop is separate infra.
- Code of conduct and accessibility information are linked from the footer on every page.

## Slop traps specific to this archetype

- Countdown timer with day / hour / minute / second boxes and a gradient background.
- Speaker grid of circular headshots with names and no role or session; "50+ speakers" with no names.
- Three-tier ticket cards with "Most popular" and a feature list of the same four bullets.
- Neon, grain, and WebGL particles as a substitute for dates and a venue.
- A schedule as a PNG.
- "Join the movement" copy; a fake sponsor wall; a sold-out ticker invented to create urgency.
- Newsletter modal on load before the visitor has seen the dates.

## Next.js notes

```
app/
    layout.tsx                    header with Tickets button, footer
    page.tsx                      server component; phase from data (announced | on-sale | live | over)
    lineup/page.tsx, lineup/[slug]/page.tsx
    schedule/page.tsx             server renders the day; client island for "My schedule" star
    tickets/page.tsx              plan data + link/embedded checkout
    venue/page.tsx, faq/page.tsx
    past/[year]/page.tsx
    apply/page.tsx                server action
    calendar.ics/route.ts         route handler returning text/calendar
    sitemap.ts, robots.ts, opengraph-image.tsx
```

- Phase is a typed enum in one config file; the home page switches sections from it, so the post-event recap is a config change, not a redesign.
- Metadata: `generateMetadata` using the event name, city and date; JSON-LD `Event` (with `startDate`, `endDate`, `eventAttendanceMode`, `location` `Place`, `offers` with `availability`, `performer`). Update `eventStatus` for postponements.
- Rendering: static with `revalidate` of 5 to 15 minutes around on-sale dates; ISR on-demand (`revalidatePath`) when the lineup updates.
- Client components only for the schedule filters, favourites, countdown, and the mobile menu. Store favourites in `localStorage` guarded by try/catch.
- Time: store ISO strings with offset; format with `Intl.DateTimeFormat` and the event `timeZone`; never use `new Date()` string parsing without offset.
- Images: lineup photos via `next/image` with fixed aspect ratio and `sizes`; video cards via a facade (thumbnail plus play button) to avoid loading iframes.
- Related: `motion/library-choice.md` (Choreography section) for the hero entrance, `styles/cyberpunk-hud.md` if the event wants an FUI direction, `craft/unslop.md` for the countdown and speaker grid.
