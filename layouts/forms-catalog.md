# Interface forms catalog

Forty page and section forms that replace the template (centered hero, feature cards, bento, logo wall), grouped by the site they serve, plus fifteen signature moves. Each entry gives the form, the mechanism, where it fits, the build technique and the slop trap. Pick one form per key section, then check the archetype file for the full page grammar. Source: a Codex (gpt-6.1) ideation pass, 2026-11-28, reviewed by the lead.

### Opening Spread
- Form: A left column takes one-third of the opening screen with the title, proposition, and primary action.
    The remaining two-thirds holds one substantial artifact: a product screen, project photograph, or annotated drawing.
- Mechanism: Readers connect a concise claim to visible evidence without scrolling through an introduction.
- Fits: Studios, SaaS, architecture; Avoid: products whose value cannot be shown visually.
- Build: CSS Grid with `minmax(0, 1fr) minmax(0, 2fr)`, stacked in reading order on mobile.
- Slop trap: An oversized slogan beside a meaningless dashboard mockup.

### Working Specimen
- Form: A small, functioning version of the product occupies the opening section, with its explanation in an adjacent narrow column.
    A useful example is loaded immediately; readers can change one input and inspect the result.
- Mechanism: A completed task explains the product more convincingly than a list of capabilities.
- Fits: Calculators, developer tools, Discord bots, converters; Avoid: products requiring sensitive data or lengthy setup.
- Build: A semantic React form with local state, explicit labels, and a reserved result area.
- Slop trap: A fake terminal that types promotional copy and accepts no input.

### Brief and Evidence
- Form: The opening screen reads like a project brief: problem, constraints, proposed outcome, and one action.
    Below it, full-width evidence sections answer those statements in the same sequence.
- Mechanism: Stating evaluation criteria first gives readers a framework for judging the work.
- Fits: Consultancies, agencies, enterprise software; Avoid: casual shopping and entertainment.
- Build: A definition list for the brief and anchored sections with consistent heading structure.
- Slop trap: Renaming ordinary feature bullets "challenge," "solution," and "impact."

### Service Ledger
- Form: Services appear as wide ruled rows, with names on the left, scope in the middle, and price or next action on the right.
    Opening a row reveals deliverables directly beneath it without changing the surrounding order.
- Mechanism: Aligned information supports comparison and exposes commercial specifics early.
- Fits: Studios, professional services, repair shops; Avoid: offers requiring an immersive visual introduction.
- Build: Native `details` elements inside a CSS Grid list, with responsive stacked rows.
- Slop trap: Huge service names hiding vague descriptions behind hover interactions.

### Project Index and Stage
- Form: A compact project index occupies one-third of the page; a large project preview occupies the remainder.
    Selecting an entry changes the preview while preserving a visible link to the full case study.
- Mechanism: A stable index lets readers browse multiple projects without repeatedly navigating backward.
- Fits: Design portfolios, production companies, architecture studios; Avoid: very large searchable archives.
- Build: Standard links enhanced with React preview state; selection must work on click and keyboard focus.
- Slop trap: Hover-only thumbnails, cryptic project names, and custom cursor instructions.

### Case Study Spine
- Form: A narrow vertical spine lists the actual project decisions, while the main column contains evidence and results.
    The spine remains visible on wide screens; long images and documents stay in normal page flow.
- Mechanism: Readers can skim the argument or inspect its supporting material without losing their place.
- Fits: Portfolios, engineering stories, nonprofit impact reports; Avoid: short announcements.
- Build: A sticky anchor navigation with `IntersectionObserver` and `scroll-margin-top`.
- Slop trap: A decorative progress line linking sections called "Discover," "Define," and "Deliver."

### Contact Sheet
- Form: Projects appear as equal-sized image frames with permanent captions and enough spacing to read each independently.
    A selected project opens a dedicated page; the overview remains a compact visual inventory.
- Mechanism: Consistent framing makes differences in the work easier to perceive.
- Fits: Photography, ceramics, furniture, visual archives; Avoid: work needing substantial explanation before recognition.
- Build: CSS Grid, fixed `aspect-ratio`, responsive images, and ordinary linked captions.
- Slop trap: An uncaptained image mosaic with random sizes and hover-only titles.

### Drawing and Margin Notes
- Form: One large drawing, photograph, or technical diagram fills the main column.
    A neighboring margin contains numbered explanations, each tied to a visible marker; mobile places explanations beneath the image.
- Mechanism: Explanations stay close to the specific evidence they describe.
- Fits: Architecture, manufacturing, educational products, technical portfolios; Avoid: dense diagrams illegible on phones.
- Build: An accessible figure with percentage-positioned marker links and an ordered annotation list.
- Slop trap: Floating labels scattered around an image for visual texture.

### Product Examination
- Form: A large product image sits beside a compact buying panel, followed by full-width sections examining materials, dimensions, and use.
    Each section answers one purchasing question with a relevant photograph or measurement.
- Mechanism: The page follows the buyer's inspection process from recognition to practical verification.
- Fits: Furniture, equipment, clothing, physical tools; Avoid: commodity catalogs needing rapid bulk comparison.
- Build: A sticky purchase panel on desktop, semantic specifications, and responsive image sources.
- Slop trap: Endless lifestyle photography that never establishes scale, fit, or construction.

### Aisle and Inspector
- Form: A dense product list takes roughly two-thirds of the screen; a product inspector occupies the remaining third.
    Selecting an item reveals its specifications and buying controls while preserving the current filters and list position.
- Mechanism: Buyers can inspect alternatives without losing their comparison context.
- Fits: Electronics, industrial supplies, wholesale shops; Avoid: small-screen shopping without a dedicated detail view.
- Build: URL-backed selection state, a desktop detail pane, and normal product routes for mobile.
- Slop trap: A cramped side drawer that conceals essential specifications.

### Comparison Bench
- Form: Readers select two to four products into a dedicated comparison area above or beside the catalog.
    Attributes align by row, with an option to show only differences.
- Mechanism: Externalizing the comparison reduces the need to remember specifications between pages.
- Fits: Financial products, subscriptions, appliances, software plans; Avoid: products bought primarily through taste.
- Build: A semantic table, persistent selection state, and an explicitly labeled differences toggle.
- Slop trap: A massive checkmark matrix where every option appears equivalent.

### Compatibility First
- Form: The page begins with a short selector for an existing device, vehicle, platform, or requirement.
    Compatible items populate below, with the active compatibility constraint always visible and editable.
- Mechanism: Eliminating unsuitable options prevents wasted browsing and mistaken purchases.
- Fits: Parts, accessories, integrations, Discord bot permissions; Avoid: catalogs without meaningful compatibility constraints.
- Build: Linked form controls, URL search parameters, and server-filtered results.
- Slop trap: A compulsory quiz that collects preferences unrelated to suitability.

### Basket Worktable
- Form: Basket items appear as editable line items with quantities, delivery information, and individual subtotals.
    A compact order summary stays alongside the list on desktop and follows it on mobile.
- Mechanism: Buyers can resolve practical purchase details in the place where they review their commitment.
- Fits: Grocery, wholesale, equipment rental, event bookings; Avoid: a single fixed-price digital purchase.
- Build: Semantic list items with labeled quantity controls and server-confirmed totals.
- Slop trap: A decorative checkout panel that buries fees and makes editing difficult.

### Menu and Reservation Rail
- Form: The restaurant menu occupies the main column, organized by actual courses with prices aligned consistently.
    A narrow adjacent rail holds opening hours, address, reservation controls, and current service notices.
- Mechanism: Dining decisions and visit logistics remain available together.
- Fits: Restaurants, cafes, wine bars; Avoid: venues with constantly changing menus that staff cannot maintain.
- Build: Semantic menu sections, CSS Grid price alignment, and a sticky desktop reservation rail.
- Slop trap: Full-screen food photography followed by an inaccessible image of the menu.

### Service-Day Page
- Form: Today's hours, available menu, booking status, and relevant announcements appear first.
    Broader venue information follows below; readers can select another date to inspect that day's service.
- Mechanism: The page prioritizes the information that determines whether a visit is possible.
- Fits: Restaurants, museums, attractions, community venues; Avoid: organizations without reliable schedule data.
- Build: A labeled date control with server-rendered availability in the venue's time zone.
- Slop trap: A "live" status badge backed by stale, manually entered information.

### Event Run Sheet
- Form: Sessions follow a chronological vertical schedule, with time in a fixed narrow column and details beside it.
    Breaks, room changes, and overlapping tracks remain explicit rather than compressed into identical event tiles.
- Mechanism: Readers can plan a day by scanning time and detecting conflicts.
- Fits: Conferences, festivals, workshops, community events; Avoid: large multiweek calendars.
- Build: Grouped lists with `time` elements, track filters, and optional personal schedule state.
- Slop trap: Huge speaker portraits that push session times out of view.

### Venue and Route
- Form: A venue diagram sits beside a searchable list of entrances, rooms, stages, or facilities.
    Selecting a location highlights it and reveals a written route, access information, and relevant opening times.
- Mechanism: Spatial context and text directions support different navigation needs.
- Fits: Festivals, campuses, museums, event venues; Avoid: maps that cannot be maintained accurately.
- Build: An SVG diagram linked to semantic location entries, with complete text alternatives.
- Slop trap: A draggable illustrated map with tiny targets and no usable location list.

### Issue to Action
- Form: A specific problem and its local evidence occupy the first section.
    The next section presents a concrete intervention, its cost, and one relevant way to participate.
- Mechanism: Connecting evidence directly to an actionable response makes the requested contribution understandable.
- Fits: Nonprofits, campaigns, community projects; Avoid: organizations unable to substantiate their claims.
- Build: Semantic sections, source links, and a donation or participation form tied to the intervention.
- Slop trap: Emotional headlines followed by unexplained impact counters.

### Funding Ledger
- Form: A funding target is broken into named expenses with estimated or actual amounts.
    Contributions, remaining needs, and dated updates appear beneath the same ledger rather than on separate promotional sections.
- Mechanism: Readers can see what their money enables and how the project is progressing.
- Fits: Community fundraising, nonprofit projects, independent publishing; Avoid: confidential budgets or unstable cost estimates.
- Build: An accessible financial table with dated data and a clearly labeled progress indicator.
- Slop trap: An animated fundraising thermometer without an itemized purpose.

### Outcome Atlas
- Form: A map or geographic list shows where a program operates, with each location linked to its own outcomes.
    A neighboring detail area presents dates, methods, limitations, and local stories for the selected place.
- Mechanism: Place gives aggregate claims concrete context and makes uneven coverage visible.
- Fits: Nonprofits, public services, research programs; Avoid: sensitive locations or meaningless geographic decoration.
- Build: A server-rendered location list enhanced with a lazily loaded map.
- Slop trap: Glowing dots on a world map with no inspectable information.

### Docs Workbench
- Form: Task instructions occupy the left half, while a working example and its output occupy the right.
    The example follows the current task and remains editable; mobile places it immediately after the relevant instructions.
- Mechanism: Readers can test understanding without switching between disconnected documentation and demos.
- Fits: APIs, SDKs, configuration tools, developer products; Avoid: examples with expensive or unsafe execution.
- Build: CSS Grid with an isolated, lazily loaded playground and explicit run controls.
- Slop trap: A static code screenshot styled to resemble an interactive editor.

### Recipe Index
- Form: Documentation opens with concrete jobs such as "Import a customer list" or "Rotate an API key."
    Each job leads to a short recipe listing prerequisites, steps, expected output, and recovery instructions.
- Mechanism: Task vocabulary matches what readers are trying to accomplish.
- Fits: SaaS help centers, bot setup, internal tools; Avoid: comprehensive language references used by experts.
- Build: A searchable semantic list with stable recipe routes and server-rendered content.
- Slop trap: Generic category tiles labeled "Explore," "Learn," and "Get Started."

### Reference Ledger
- Form: Names, types, defaults, and descriptions align in a compact reference table.
    Each entry has a permanent anchor and expands only for examples, edge cases, or longer explanations.
- Mechanism: Predictable alignment makes lookup faster than scanning repeated prose blocks.
- Fits: API references, design systems, configuration docs; Avoid: introductory teaching material.
- Build: A semantic table with row headers, anchor links, and native disclosure controls.
- Slop trap: Tiny monospace text packed into a horizontally scrolling table.

### Migration Duplex
- Form: Existing and replacement behavior appear side by side, aligned by operation.
    Each pair includes the necessary change and its verification step; mobile presents each old/new pair together.
- Mechanism: Direct correspondence helps readers translate familiar behavior into the new system.
- Fits: API migrations, redesign rollouts, software upgrades; Avoid: changes without a clear mapping.
- Build: Paired semantic sections, CSS Grid, and independently labeled copy buttons.
- Slop trap: Two enormous code blocks requiring readers to discover the differences themselves.

### Decision Worksheet
- Form: A short series of questions progressively narrows a technical or commercial choice.
    The current recommendation appears alongside the answers, with its assumptions and a route back to change them.
- Mechanism: Showing how inputs affect the outcome makes the recommendation inspectable.
- Fits: Hosting choices, bank accounts, software plans, integration setup; Avoid: advice requiring professional assessment.
- Build: A React reducer, native form controls, and a deterministic decision table.
- Slop trap: A lead-generation quiz that recommends the same product for every answer.

### Exception Desk
- Form: A dashboard opens with items needing attention, grouped by severity and ownership.
    Routine totals sit in a quieter summary area; each exception exposes its next useful action.
- Mechanism: Attention follows operational urgency instead of the visual weight of arbitrary metrics.
- Fits: Operations, finance, support, infrastructure; Avoid: exploratory analytics without defined intervention rules.
- Build: Server-sorted lists, explicit status text, and inline action forms.
- Slop trap: Red badges everywhere, with no distinction between urgent failures and routine notices.

### Queue and Inspector
- Form: A task queue occupies a narrow left column and the selected record fills the main workspace.
    Filters and position persist while readers inspect, resolve, and advance through records.
- Mechanism: A stable queue supports repetitive work without repeated navigation.
- Fits: CRM, support, moderation, approvals; Avoid: work requiring several records open simultaneously.
- Build: URL-backed selection, server pagination, and keyboard shortcuts that supplement visible controls.
- Slop trap: An email-client imitation with truncated records and hidden actions.

### Account Ledger
- Form: The account balance is followed immediately by a readable transaction ledger with dates, counterparties, amounts, and running context.
    Filters sit above the ledger; selecting a transaction opens its complete details.
- Mechanism: Readers can reconcile the headline balance with the underlying activity.
- Fits: Banking, wallets, billing, expense software; Avoid: dashboards where transaction history is secondary.
- Build: A semantic table, locale-aware currency formatting, tabular numerals, and server pagination.
- Slop trap: A giant balance display above charts that obscure actual transactions.

### Cashflow Calendar
- Form: Upcoming payments and receipts appear by date, with projected balances shown at meaningful intervals.
    A parallel list contains the same events and identifies which amounts are confirmed or estimated.
- Mechanism: Timing makes future shortfalls easier to understand than aggregate monthly totals.
- Fits: Banking, small-business finance, subscription management; Avoid: unreliable forecasts presented as certainty.
- Build: A calendar grid and equivalent ordered list derived from the same typed event data.
- Slop trap: A colorful calendar that conceals assumptions and cannot explain a projected balance.

### Customer Dossier
- Form: A customer record begins with identity and current relationship status, followed by a chronological activity history.
    Open commitments and the next action occupy a compact side column.
- Mechanism: History and obligations remain connected, reducing repeated investigation.
- Fits: CRM, account management, casework; Avoid: workflows needing strict separation between sensitive record types.
- Build: Semantic record sections, a paginated activity list, and permission-aware server rendering.
- Slop trap: A profile header full of decorative avatars above unrelated metric cards.

### Pipeline Register
- Form: Opportunities appear in a sortable table grouped by stage, with value, owner, next action, and due date aligned.
    Stage totals occupy the group headers; changing a stage updates the record without requiring dragging.
- Mechanism: The layout preserves comparison across records while exposing stalled work.
- Fits: Sales CRM, recruitment, grants, procurement; Avoid: processes whose stages cannot be defined consistently.
- Build: A semantic table with grouped bodies, native selects, and server-confirmed updates.
- Slop trap: A sprawling kanban board where critical details disappear inside narrow columns.

### Capacity Board
- Form: People or resources form rows, and days or weeks form columns with booked work drawn as labeled spans.
    A summary beside each row states remaining capacity and flags actual overbooking.
- Mechanism: Shared alignment exposes scheduling collisions and spare capacity.
- Fits: Studios, agencies, equipment rental, staffing; Avoid: schedules too uncertain for useful allocation.
- Build: CSS Grid with a synchronized label column and an equivalent booking list.
- Slop trap: Tiny colorful bars that require hovering to identify every assignment.

### Release Register
- Form: Releases appear as dated entries with a concise statement of changed behavior and links to affected features.
    Product areas form a filterable margin index; older releases remain accessible through pagination.
- Mechanism: Readers can connect a change to the product area they use.
- Fits: SaaS, developer tools, Discord bots; Avoid: internal commit logs with no reader-facing interpretation.
- Build: Server-rendered articles, `time` elements, category search parameters, and an RSS feed.
- Slop trap: Celebratory launch graphics attached to trivial maintenance notes.

### Command Manual
- Form: A Discord bot's commands appear as a searchable index with syntax, required permissions, and example responses.
    Selecting a command reveals a realistic interaction transcript and setup requirements.
- Mechanism: Readers can judge usefulness and operational requirements before installing the bot.
- Fits: Discord bots, CLI products, chat integrations; Avoid: tools whose behavior depends mainly on visual editing.
- Build: Structured command data, semantic code samples, and a transcript rendered as ordinary HTML.
- Slop trap: Fake chat bubbles filled with jokes instead of accurate command behavior.

### Permission Receipt
- Form: Installation permissions are listed individually beside the feature that needs each one.
    The install action follows the list, with optional capabilities visibly separated from required access.
- Mechanism: A direct permission-to-purpose mapping supports informed installation.
- Fits: Discord bots, integrations, browser extensions, bank connections; Avoid: permission claims the integration cannot enforce.
- Build: A semantic definition list generated from the same configuration used to request access.
- Slop trap: A reassuring security illustration above an unexplained "Authorize everything" button.

### Status Dispatch
- Form: Current service state appears as a plain statement above a chronological stream of incident updates.
    A compact component list shows affected systems, while resolved incidents remain available below.
- Mechanism: Readers can quickly determine impact, recency, and whether conditions are changing.
- Fits: SaaS status pages, public utilities, event operations; Avoid: promotional pages without operational reporting.
- Build: Server-rendered updates, `time` elements, explicit status text, and restrained polling.
- Slop trap: Animated green indicators that communicate health without trustworthy data.

### Branching Application
- Form: A substantial application is divided into named sections, with a visible checklist showing completion and remaining work.
    Readers can save, revisit sections, and review a complete answer summary before submission.
- Mechanism: Visible scope and recoverable progress reduce the burden of long forms.
- Fits: Grants, account opening, admissions, onboarding; Avoid: forms short enough to complete comfortably on one screen.
- Build: Server-persisted form state, conditional schemas, and an accessible error summary.
- Slop trap: One question per screen with no overview, backtracking, or explanation of scope.

### Reading Desk
- Form: Long-form content sits in a restrained reading column, with contents and source notes in separate margins on wide screens.
    Figures can extend beyond the text measure while their captions remain clearly attached.
- Mechanism: Different widths support sustained reading, navigation, and close inspection of evidence.
- Fits: Editorial sites, research, essays, policy explainers; Avoid: short transactional pages.
- Build: CSS Grid, a text measure around `65ch`, semantic figures, and linked footnotes.
- Slop trap: Magazine styling applied to shallow marketing copy, with oversized drop caps.

### Archive Finding Aid
- Form: An archive opens with its scope, date range, and organizing categories, followed by a compact filterable inventory.
    Each record exposes enough metadata to distinguish it before the reader opens a detailed entry.
- Mechanism: Understanding the collection's boundaries makes searching and browsing more deliberate.
- Fits: Museums, publications, research archives, studio histories; Avoid: small collections with little meaningful metadata.
- Build: Server-side faceted search, URL-backed filters, and semantic result lists.
- Slop trap: A cinematic archive entrance that hides the actual catalog.

### Gallery and Checklist
- Form: A visual collection occupies the main column, while a companion checklist tracks practical selection criteria.
    Readers can mark favorites and inspect whether their selections satisfy size, budget, availability, or coverage requirements.
- Mechanism: Visual discovery stays connected to the constraints that determine a usable final choice.
- Fits: Interiors, event planning, exhibitions, wholesale buying; Avoid: casual galleries without a selection task.
- Build: Responsive image grids, a shared selection reducer, and an accessible checklist summary.
- Slop trap: A mood board with decorative checkmarks and no useful selection logic.

## Signature moves

- Content-derived rules: Set a divider's segment lengths from real category proportions, making the ornament a readable summary with a text equivalent.
- Optical title wraps: Use deliberate desktop line breaks at phrase boundaries, then release them on narrow screens so the title reads naturally.
- Unit discipline: Give prices, dimensions, durations, and currencies one consistent notation, making comparison feel precise and effortless.
- Attached captions: Align captions to the object or image edge they describe, preserving the relationship even when the wider layout changes.
- Publication colophon: End an editorial or portfolio page with its real author, revision date, production credits, and sources, making authorship inspectable.
- Honest image edges: Preserve the full frame when composition or object dimensions matter, showing the work without arbitrary cropping.
- Anchored return: Restore filters, selection, and scroll position after a detail visit, making browsing feel continuous.
- Contextual copy receipt: After copying a value, briefly show exactly what was copied beside the button, confirming the action without stealing focus.
- Useful empty space: Reserve a consistent margin for notes, exceptions, or measurements, giving secondary information a predictable home.
- Time with provenance: Pair changing figures with "Updated at" and a source link, letting readers judge freshness instead of trusting visual polish.
- Cursor reveals coordinates: On a drawing canvas, optionally show pointer coordinates while retaining standard controls, reinforcing the page's actual spatial task.
- Sentence-shaped links: Write links that name their destination or outcome, allowing the page's voice to emerge through useful navigation.
- Aligned numeral punctuation: Use tabular figures and consistently placed decimal separators in financial columns, making discrepancies easier to spot.
- Functional print edition: Provide print styles that expand essential disclosures and include source URLs, carrying the site's information hierarchy onto paper.
- Element ports with leaders: In a node editor whose cards show a real preview (a chat message, a form), give each clickable element its own port next to it, then draw a dashed leader from that port to the card edge in an overlay above the cards, and start the bezier at the edge. Wires drawn from inside an opaque card appear from nowhere; edge-only ports lose which button leads where. Reference: Chell dashboard custom commands (2026-12-04), absent from Discohook and n8n.
- Local material detail: Reuse a real motif from the subject, such as a venue's seating notation or a workshop's measurement marks, so the visual language has a specific origin.
