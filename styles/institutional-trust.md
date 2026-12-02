# Style: institutional trust

## The world it borrows from

Places where a mistake costs money, health or rights: the town hall counter, a clinic waiting room, the bank branch, the insurance claims desk, the official form. Their visual language is built from legibility, order, plain words and visible accountability. The best public design systems (GOV.UK, NHS, USWDS) prove that calm authority can be warm and sharp at once.

The goal: a reader in a hurry or in distress knows who is speaking, what to do next, and that it is safe to do it.

## Character words

Steady, plainspoken, attentive, answerable, structured, warm-not-chummy, patient. Authority comes from clarity and named facts, not from a navy gradient and a handshake photo.

## Type

Readable at 19px, humane at 48px.

- Sans (Google Fonts, OFL): Public Sans (wght 100-900; the face of USWDS), Source Sans 3, Libre Franklin, Atkinson Hyperlegible Next (wght 200-800, designed for low vision), IBM Plex Sans.
- Serif for the human voice in headings or lead paragraphs: Source Serif 4 (opsz 8-60), Newsreader (opsz 6-72), Literata (opsz 7-72), Merriweather (opsz and wdth axes), Crimson Pro. Mayo Clinic runs a light serif display at 76px/80px weight 300 over a video hero and a 20px/28px sans for body.
- Do not copy proprietary faces: GOV.UK's GDS Transport is restricted to government sites, NHS Frutiger is licensed. Use the open faces above.
- Scale: body 18-19px/1.5-1.6 (GOV.UK 19px, NHS 19px/28px, USWDS 16px/25.6px); lead 22-24px; h1 `clamp(2rem, 3vw + 1rem, 3rem)` at 1.15, weight 600-700; h2 24-28px at 1.25; h3 20px 600. Never below 16px, never weight under 400 for text (USWDS's thin 36px hero is for large type only).
- Measure 62-70ch. Sentence case everywhere. Left-aligned. Numbers `tabular-nums` in tables and amounts, with currency and date formats stated in full.
- Links underlined always: `text-decoration-thickness: max(1px, 0.0625rem); text-underline-offset: 0.16em`.

## Colour

Warm paper plus one deep, confident colour used in large blocks, a second as a quiet partner, and a rigorous status set. Computed and checked:

| Role | OKLCH | Hex | Contrast |
| --- | --- | --- | --- |
| paper | oklch(0.975 0.006 95) | #f8f7f2 | base |
| cool (panel) | oklch(0.96 0.01 230) | #ebf3f7 | ink on it 14.6 |
| ink | oklch(0.24 0.025 245) | #15212a | 15.3 on paper |
| ink-soft | oklch(0.42 0.025 245) | #424f5a | 7.8 |
| primary | oklch(0.42 0.12 250) | #004f8b | 7.9 on paper, white on it 7.9 |
| petrol (partner) | oklch(0.40 0.07 215) | #02515f | 8.4 |
| brass (warm accent) | oklch(0.72 0.12 85) | #c79e41 | 2.3 on paper: fills and rules only; ink on brass 6.5 |
| action (green) | oklch(0.47 0.116 155) | #016d3c | 6.0 on paper, white on it 6.0 |
| warn | oklch(0.80 0.15 85) | #eab532 | ink on it 8.7 |
| error | oklch(0.50 0.19 25) | #b71824 | 6.2 |
| line | oklch(0.88 0.01 230) | #d1d9dd | rules |
| focus | n/a | #ffdd00 | ink on focus 12.2 |

Real sets (probed): NHS ground `#f0f4f5`, text `#212b32` (13.0), link and header blue `#005eb8` (white on it 6.4), button green `#007f3b` (white 5.1) with a `0 4px 0 #00401e` bottom edge, radius 4px. GOV.UK text `#0b0c0c`, button green `#0f7a52` (5.35) with `0 2px 0 #083d29`, focus yellow with ink 14.6:1. USWDS text `rgba(0,0,0,0.8)` on `#fcfcfc`, link `#005ea2` (6.55). Wise: dark green `#163300` with lime `#9fe870` (9.45) at 103px/0.87 weight 800: proof that heavy colour and giant type are compatible with money. Lemonade's white on `#ff0083` is 3.76 and fails for small text.

Rules: status never by colour alone (icon + word); error text and borders in `error`; success in `action`; warnings in a boxed `warn` panel with ink text. Dark mode optional; if offered, re-derive, do not invert.

## Layout and grid

- Task first. The first screen answers: who we are in one line, what you can do here as 4-6 plain verbs (pay, claim, book, check, report), how to reach a human (phone with hours, address), and a search.
- Layout: 12 columns, frame 1600-1760px (16:9 first), main column capped at about 66ch with a side summary beside it (contact, deadlines, related). Content never floats centred in a narrow strip.
- NHS-style hero: a solid primary block carrying the headline and overlapping a real photograph by 32-64px; below it, two or three entry panels with link, line of description and a chevron.
- Structure by thick rules and spacing, not nested cards: 4-10px top border in primary under the header; `1px` line between rows; summary lists (key, value, change link) for review pages.
- Page rhythm: header, breadcrumb or back link, h1, lead, content, "what happens next", contacts, footer. Last-reviewed date and the author or reviewing body on every content page.
- Footer: complete: legal entity and registration number, regulator, accessibility statement, complaints route, privacy, contact. These are the trust signal.
- Mobile first, single column, buttons full width, 48px targets, sticky call button only for emergency flows.

## Components

- Button: min-height 48px, padding 0.65rem 1.25rem, 19px/600, radius 0-4px, solid `action` or `primary`, bottom edge `box-shadow: 0 4px 0 <darker>` (the pressed-step cue NHS and GOV.UK both use). Hover darkens 8%. Active: translateY(4px), shadow 0. One primary per view; secondary is an outlined button or a link.
- Focus: 3px `#ffdd00` background on links and a 3px ink inner underline (GOV.UK pattern); inputs get a 3px yellow outline plus 2px ink border, visible on every surface.
- Field: 48px, 2px ink border, radius 0-2px, label above at 600, hint under the label in `ink-soft`, no placeholder-only labels. Error: a summary at the top (links to each field), a 5px left border in `error` on the field group, message text "Error:" first.
- Cards: avoid generic. Use a summary list, an entry panel (link + description), a notice (left border 10px, icon, text), a table with a caption and header scope.
- Details and accordion: native `<details>`, 200ms height via grid rows.
- Nav: a visible top bar with 5-6 items and search; a breadcrumb; a "Back" link in forms. Step progress (`Step 2 of 5`) only inside a real multi-step form.
- Tags for status: text plus a 2px border, never colour-only.

## Motion

Functional and almost invisible.
- 150ms ease-out on colour; accordions 200ms; focus changes instant.
- No scroll animation, no parallax, no auto-advancing carousels, no skeleton shimmer; loading is a stated message with a progress indicator.
- Session timeouts warn 2 minutes ahead, with extend control.
- `prefers-reduced-motion`: nothing is lost.

## Imagery

- Real people in real settings, consent given, named when they speak: staff, advisers, patients with permission, the building. Natural light, no direct-to-camera stock smiles, no handshakes, no stethoscope on a laptop.
- Photo credit and licence on a credits page: Unsplash and Pexels allow use, prefer client photography; public-domain imagery from government archives for civic subjects.
- Illustrations: restrained line icons at one weight, or none. Charts: direct labels, one highlight colour, source and date under.
- No AI-generated faces or scenes. A dreamy landscape composite with a desk (as on a fintech hero I looked at) says "image-led", not "trustworthy".

## References (looked at, with live computed styles)

- https://design-system.service.gov.uk : 19px body, black text, green button with 2px bottom edge, yellow focus. The strictest model for forms and errors.
- https://www.nhs.uk : `#f0f4f5` ground, `#005eb8` header and hero block overlapping a photo, 19px/28px, underlined links, green button with a 4px bottom edge, entry panels with chevrons.
- https://designsystem.digital.gov : Public Sans 16px/25.6px, `rgba(0,0,0,0.8)` text, `#005ea2` links; the open-source route.
- https://www.mayoclinic.org : light serif display over a video, search field as a rounded 1px bordered bar, A to Z condition chips. A 76px serif headline gives it dignity.
- https://wise.com : dark green with lime pill buttons and 103px heavy headlines; money without grey.
- https://www.lemonade.com : Merriweather 55px with Lato, pink CTA; the playful insurance extreme (check its small-text contrast).

## Fits and fails

Fits: banks and credit unions, insurance, health providers and clinics, public services, law and accountancy, utilities, universities, regulators, housing and benefits, NGOs asking for personal data, anything with forms. Fails: entertainment, youth fashion, experimental portfolios. A bank that wants to feel hip can borrow Wise's weight and colour but must keep the form discipline.

## Slop traps

- A navy-to-teal gradient, a stock photo of two people shaking hands, a shield icon, a padlock hero.
- "Trusted by 10,000+" counters with logos you cannot verify; invented testimonials; fake ratings.
- A thin light-weight sans at 15px grey on white; placeholder-only labels; icon-only buttons.
- Everything in rounded cards with soft shadows and equal weight; three icon columns "Secure, Fast, Reliable".
- Copy that hides who acts ("your request will be processed"). Say who does what and when.
- Cookie and consent banners styled to nudge acceptance.

## Starter tokens

```css
:root {
    --paper: oklch(0.975 0.006 95);
    --panel: oklch(0.96 0.01 230);
    --ink: oklch(0.24 0.025 245);
    --ink-soft: oklch(0.42 0.025 245);
    --primary: oklch(0.42 0.12 250);
    --petrol: oklch(0.4 0.07 215);
    --brass: oklch(0.72 0.12 85);
    --action: oklch(0.47 0.116 155);
    --warn: oklch(0.8 0.15 85);
    --error: oklch(0.5 0.19 25);
    --line: oklch(0.88 0.01 230);
    --focus: #ffdd00;

    --font-sans: "Public Sans", "Atkinson Hyperlegible Next", system-ui, sans-serif;
    --font-serif: "Source Serif 4", "Newsreader", Georgia, serif;
    --fs-body: 1.1875rem;
    --lh-body: 1.55;
    --measure: 66ch;
    --target: 48px;
    --radius: 4px;
    --edge: 4px;
    --focus-ring: 3px solid var(--focus);
    --dur: 150ms;
}

:focus-visible {
    outline: var(--focus-ring);
    outline-offset: 0;
    box-shadow: 0 4px 0 var(--ink);
}
