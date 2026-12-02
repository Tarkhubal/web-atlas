# Archetype: artisan shop (small producer or maker selling a few products directly)

Use for: 3 to 40 products, one owner or a small team, a real origin or workshop, shipping a parcel per order (spices, vanilla, coffee, honey, ceramics, candles, preserves). Not for catalogues with filters, variants matrix and accounts (that is a marketplace), nor for a brand landing page with no checkout.

Sources: a dissected vanilla shop (built, private, "the vanilla shop" below) plus home pages of Burlap & Barrel (burlapandbarrel.com), Diaspora Co. (diasporaco.com), Rancho Gordo (ranchogordo.com) and Heilala Vanilla (heilalavanilla.com), fetched 2026-11-28. Their product pages were not reachable (HTTP 429), so product-page anatomy below comes from the vanilla shop and the card patterns seen on those homes.

## What the visitor must learn, in order

1. What do you sell and where does it come from (one sentence, a noun phrase that names the origin).
2. Can I trust you with my card: who is behind it, what happens after I pay, how do I reach a human.
3. What does it cost to get it (price per unit and per kilo or litre, shipping, threshold) before the checkout step.

## Page list (small shop, 8 to 10 pages)

Home, Shop (or home section `#boutique` while under 12 products), Product x N, One long "guide" page (origin, grading, how to use, how to store, FAQ), About / maker (can be a section of home when the owner has no face yet), Cart + checkout (one page), Order page by token, Order lookup, Legal x 3 to 4 (terms of sale, legal notice, privacy, returns/shipping if not inside terms), Photo credits, 404. Admin on a private route with the same design.

## Navigation

- 3 links + cart: Shop, the guide or story, Order lookup. Burlap & Barrel and Diaspora run mega-menus with 6 to 9 groups because they carry 100+ SKUs; a 10-product shop does not need them.
- "Suivre ma commande" in the main nav (the vanilla shop) removes a support email per order. Keep it visible to a buyer who left the confirmation email.
- Cart as a link with a count badge, count bumps on add (420ms scale 1.35 then 0.92). Page cart beats a drawer when checkout has more than 2 fields; drawer (Rancho Gordo, Burlap & Barrel) wins when the shop sells 30+ small items and upsells.
- Top bar: shipping rule only ("Livraison offerte des X"), no countdown, no promo carousel.
- Phone: brand + cart on one row, nav on the second; budget 56px max, not the 190px the vanilla shop spends when links wrap on two lines.

## Home: section grammar (6 to 7 bands)

1. First screen: a real product or place photo, full bleed, left-aligned copy, 1 primary + 1 secondary action. Headline names the product and origin with a fact, not "Pure. Natural. Authentic." Fix: write the headline so a competitor cannot paste it (the vanilla shop's own hero fails this).
2. Shop band: the products themselves, immediately (the vanilla shop reaches them within 1.1 screens; Diaspora puts value tiles and press quotes first). Card = photo 4:5, name, pack size, price, add. No "Best Seller" star badges on every card.
3. Origin band: how it is made, 3 to 5 steps with real photos. Steps are content, not a feature grid: use a numbered list with one sentence each, give even items an offset (`margin-top: 64px` at 64rem) instead of four equal cards.
4. Maker band: who, where, a signature; a dark or distinct surface. Slot for a portrait; until there is one, no avatar placeholder.
5. Use band: 3 photos with 1 line each (recipes, gifting). Skip if the guide page already covers it.
6. Footer: address or contact (phone and email from settings), legal links, credits, no newsletter wall.

Slop trap: hero + 3 icon "trust" tiles + 3 cards + testimonial row + newsletter. Burlap & Barrel and Diaspora stack press logos, value tiles and a newsletter band; what stands out in them is the specific proof (below).

## Product page anatomy (desktop 2 columns `1.1fr 1fr`, phone single)

1. Breadcrumb (3 levels), photo left sticky `top: 96px`, 4:5.
2. Right: name (h1, serif), one-line summary, price with unit price ("soit 500,00 EUR le kilo"), add-to-cart that turns into a stepper in place and says "Dans votre panier : 2, soit 30,00 EUR".
3. Scale proof: a real-size drawing or photo with a ruler (length, weight, jar size).
4. Lot sheet: lot code, village or farm, harvest date, packed on, grade, content. Show only filled fields. Diaspora's "Harvest dates on every tin" and the vanilla shop's lot label are the same move.
5. Description: 2 paragraphs, then how to use, then storage.
6. Sold out: say "Epuise pour le moment" and offer a waitlist (Diaspora "Join The Waitlist"; Rancho Gordo keeps a "Waitlist" collection), never a disabled grey button with no explanation.
7. Structured data: `Product` + `Offer` + shipping + return policy, breadcrumb.

## Trust without fake proof

- Mechanism over claims: price recomputed server side, payment confirmed by an API re-fetch before "paid", "Rien ne vous a ete debite" on failure.
- Specific over generic: "pay 2-10x the commodity price" (Burlap & Barrel, their own claim) and "Harvest dates on every tin" (Diaspora) work because they are checkable facts; "premium quality" does not. Only print a number you can document.
- People: a named founder in first person (Rancho Gordo's About copy is conversational and signed), a phone number for orders, a real address.
- Press: print quotes only if real and linked; both American brands lead with press logos, which is an allowed move but is the most generic band they have.
- No invented reviews, counts or "X customers". If a stock photo stands in for the product, badge it "Photo d'illustration" until replaced.
- Show what is unfinished while building: bracketed `[A COMPLETER]` strings so nothing placeholder ships unnoticed.

## Checkout without accounts

- One page: contact, delivery address, terms checkbox, pay. Recap beside it (sticky `top: 96px`, 26rem) with quantity steppers, promo field, shipping line, total. On phone the recap goes first as a collapsible `details` with the total in its summary (improvement over the vanilla shop, which puts it after the form).
- Never ask the same fact twice: "billing same as shipping" prefilled (Redundant Entry 3.3.7), then a review step or a reversible window before the final pay (3.3.4) [Handbook 51, 76].
- The recap shows image, name, variant and price on every step, linked back to the item: visitors hold only 3 or 4 items for a few seconds [HHS 2:13 p.43].
- Cart in localStorage, no login. Hydration guard: render nothing until it is read, never a false "empty".
- Contact: name, email, optional phone with "useful only if the carrier needs to reach you". Hint under label; "(facultatif)" instead of asterisks.
- Pay button carries the amount; hosted payment (SumUp, Stripe Checkout, Mollie) means no card field to style, and a line says where payment happens and that the buyer returns.
- Free shipping nudge: "Plus que X pour la livraison offerte" in the recap, not a banner.
- Validation: server side, field-level messages with a concrete example ("par exemple 69003"), a top summary `role="alert"`, values kept. Add focus to the summary or first invalid field on error (not done in the vanilla shop).
- Promo: separate form, shows the gap to the minimum, rate-limited.

## Order tracking without accounts

- The confirmation email holds a tokenised link `/commande/<random 20-64 chars>`, `noindex`, that re-syncs payment on load.
- Order page: headline by status, order number, 4 steps as dated stamps (Recue, Preparee, Postee, Livree), tracking number, slip of lines, delivery address, how to reach you. Pending and failed states have one button each.
- Lookup page `/suivi`: order number + email; example number in the hint; the same error for "not found" and "wrong email" to avoid leaking which orders exist.
- Owner side: each state exposes exactly one next action in plain verbs ("J'ai poste le colis" with the tracking number field).

## Legal and credits

- France checklist (verify with the owner): conditions de vente, mentions legales (publisher, SIRET, VAT line or "TVA non applicable, article 293 B du CGI", host), privacy, returns and withdrawal wording, payment processor named, consumer mediator. Other countries: same set under their names.
- Render them with one `LegalPage` component: one column at `36rem`, h1, `.prose`.
- Photo credits page generated from one array: file, title, author, licence, source URL. Wikimedia CC BY / BY-SA need attribution; Pexels does not but keep it. Footer link "Credits photos". Real photos from the owner replace stock ones and the entry disappears.

## Slop traps for this archetype

1. Hero text centered over a gradient, 3 equal trust cards, 4 equal step cards, testimonial slider.
2. "Free shipping / Secure payment / Quality guaranteed" icon strip with no figures.
3. Cream + brown + gold with serif headings and nothing from the product's own world. Pick one object from the product (pod ruler, jar lid, sack stencil, price label) and let it appear in the header mark, the lot sheet and the order stamps.
4. A subscription or newsletter pop-up before the first product.

## When NOT to use

Marketplace or 200+ SKUs, B2B quote flow, products needing a configurator, content-first brands where the story is the product. Use `crm.md` / `dashboard-ops.md` for the admin side if it grows beyond orders, products and settings.
