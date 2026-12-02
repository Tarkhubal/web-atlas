# Archetype: small back office (shop or service admin, a `/gestion` page)

Use for: the private admin of a small business site: orders or bookings, stock or catalogue, customers, a few settings. One to five users, no training, often opened on a phone between two customers. Opposite of an enterprise console: fewer things, bigger, safer.

## Users and their 3 recurring tasks

- Owner or one employee, non-technical, in a hurry, sometimes with wet or gloved hands. The admin is a tool for the next 2 minutes, not a workspace.
- 1. See what needs doing today (new orders to prepare, bookings arriving, low stock) and mark each done.
- 2. Change a fact: stock count, price, opening hours, a product's availability, "sold out" for today.
- 3. Handle an exception: customer wrote in, refund, cancel, correct an order, reprint a slip.

## Information architecture and navigation

- 4 to 6 top-level areas, labelled with the owner's words (Today, Orders, Products, Customers, Settings), never "Entities" or "Operations". Count them: if you have 7+, merge.
- Navigation form by device: phone = bottom bar with 4 items + "More"; tablet/desktop = a slim left sidebar of text labels (icons optional), or a top bar when there are 5 or fewer items. A sidebar with 5 items is acceptable but a top bar is lighter and shows more content.
- Command palette: skip, or offer only a search field on top ("Search an order, a customer, a product"). Owners do not know Cmd+K; a visible search box does the job (recognition over recall).
- Breadcrumbs: not needed. Detail pages have a "Back to orders" link that restores the previous filter and scroll.
- Tabs: used as status filters on the list ("To prepare 4 / Ready 2 / Done / All"), with counts. Shopify's Orders index uses saved view tabs plus search and filter in the same bar (Polaris components: Table, Badge, Menu, Empty state; https://shopify.dev/docs/api/app-home/polaris-web-components).
- Auth: a single login, session kept long on the owner's device, re-auth for destructive or financial actions only.

## Screen list

Today (home), Orders list, Order detail, Products / stock list, Product edit, Customers list, Customer page, Reports (one page, 3 numbers), Settings (hours, delivery, payments, emails), Login. Optional: Print slip, Kitchen/pick screen.

## Anatomy, in order

Today:
1. One sentence of state: "3 orders to prepare, 1 delivery at 17:30, 2 products low".
2. Work queue: the next actions as a list, each row = what, who, when, one primary button ("Mark ready"). Done rows leave the list (with Undo for 10 s).
3. Quick facts row: today's revenue, order count vs same weekday last week as plain text, not tiles.
4. Shortcuts: "Add an order", "Mark an item sold out".

Orders list:
1. Header: title, search, "New order".
2. Status tabs with counts.
3. Table (desktop) or stacked cards (phone): number, customer, items summary ("2 x Sourdough, 1 x Rye"), total, status badge, date/time requested. Newest or soonest-due first, as the work demands.
4. Row click opens the order; checkboxes only if bulk print/mark is a real need.

Order detail (single column, max 720 px):
1. Title "Order 1048" + status badge + primary next action as one button ("Mark as ready").
2. Customer and contact (tap to call, tap to mail), delivery or pickup with time.
3. Items table: name, qty, unit price, line total right aligned; totals block with tax and delivery.
4. Notes and timeline (who changed what, when), newest first.
5. Danger zone last: Cancel order, Refund, with a typed reason and a confirm that states consequences ("Refund EUR 24.50 to Visa ending 4021").

Products / stock:
1. Search + category filter + "Low stock" toggle.
2. Table with inline-editable stock and price cells: click, type, `Enter` saves, `Esc` cancels; availability as a switch. This page is where the owner spends time, so make editing zero-click-deep.
3. Product edit: name, price, stock, photo, description, availability schedule; one Save button at the end, sticky on phone; unsaved-changes guard (Primer: one save per form, keep the button enabled, specific verb label "Save product", warn on leaving; https://primer.style/product/ui-patterns/saving/).

Settings: grouped sections (Opening hours, Delivery, Payments, Emails, Account) as one page of forms or one page per group; see `settings-account.md`.

## Density

- Bigger than a SaaS console: body 15 to 16 px, table rows 48 to 56 px, targets at least 44 px, forms single column, labels above fields at 14 px weight 500.
- Numbers tabular and right aligned; currency with symbol and two decimals via `Intl.NumberFormat`; quantities as integers with `-` and `+` steppers (44 px) on phone.
- Dates relative for today/tomorrow, absolute for others; the hour is always shown for pickup.
- Colour: one accent for primary buttons, status colours for 4 states only (new, in progress, ready, problem); badges have a text label, never colour alone.
- Phone: tables become cards of 2 to 3 lines; GOV.UK suggests smaller text for dense tables on small screens as a last resort (https://design-system.service.gov.uk/components/table/).

## Tables, filters, bulk actions, states

- Filters: status tabs + search + at most 2 more filters (date, payment). Anything else goes behind "More filters".
- Bulk actions only where they save real time: print slips for selected orders, mark selected as ready, export. Batch bar replaces the header and says how many are selected.
- Undo over confirm: reversible actions (mark ready, hide product) apply instantly with a 10 s Undo; irreversible ones (delete, refund) ask once with the consequence in the sentence and a verb button, not "Yes/No".
- Empty states: Orders empty at the start of day says "No orders yet today" and shows the public link to share; Products empty says "Add your first product" with the button; no results says which filter hides them with "Clear filters" (Carbon: state the next action, one primary button, replace the table; https://carbondesignsystem.com/patterns/empty-states-pattern/).
- Loading: instant lists are the goal (server render). If slow, skeleton rows at real height.
- Errors: save failures keep the typed values, show the reason next to the control and a banner if several fields fail (https://primer.style/product/ui-patterns/notification-messaging/). A lost connection shows "Offline, changes not saved" persistently, not a toast that vanishes.
- Notifications for new orders: a sound or title badge optional, as a setting, off by default.

## Keyboard model

Mostly mouse and touch, but keep a basic keyboard path: `/` focuses search; `Enter` on a row opens; in editable cells `Enter` commits, `Esc` reverts, `Tab` moves; forms submit with `Enter` in single-line fields; `Cmd+S` saves product edit. Visible focus ring (2 px, offset 2 px, accent). Barcode scanners type like a keyboard: a focused search field that accepts a scan then `Enter` gives a free scan-to-find feature.

## Variants that break the template

1. Today-only: the whole admin is one screen, a list of things to do now, with a tiny "everything else" menu (works for a bakery, a barber, a single-chef restaurant). Reference: the "work queue" idea behind kitchen display systems.
2. Board by status: orders as columns (New / Preparing / Ready) on a tablet fixed to the counter, tap a card to advance it; big type, no sidebar. Kitchen displays (Toast, Square) work like this.
3. Spreadsheet stock: the products page is an editable grid, pasteable from a spreadsheet, with column validation; for a shop that updates 200 prices a week.
4. Calendar-first: for bookings (hairdresser, workshop), the home is a day view with slots; clicking a slot opens the booking in a side panel. Reference: Notion Calendar style day columns.
5. Phone-first pick list: a vertical checklist with large checkboxes for a delivery round; each tap marks done and sorts it to the bottom; offline tolerant.
6. Chat-like inbox: when customers write via the site, orders and messages share one stream per customer.

Tracking records through fixed steps (students from search to defense, files through a procedure), built on an internship site (2026-11-29):
- The steps as one line of stops above the list, each with its count; a stop is the filter, and the ring slides along the line to it. Counts follow the other filters (programme).
- Each row says who acts next and what ("Nous: établir la convention", "L'étudiant: doit déposer ses attestations"); rows waiting on the staff carry the accent edge and come first. A "only what waits on us" toggle beside the search.
- Filters live in the URL (`history.replaceState`), and the record's back link reopens the list with them.
- Record page: the full step line, then one panel per step, the current step's panel with the accent edge; each panel saves on its own with an inline "Enregistré" that fades, no global save button.

## Slop traps

- A SaaS template: dark sidebar with 12 icons, "Dashboard" with 4 stat cards, revenue line chart with gradient, "Recent activity". Fix: Today queue.
- Vanity analytics (visitors, conversion rate, 7-day chart) when the owner wants to know what to bake. Fix: 3 numbers that change a decision, with comparison.
- Emoji or illustration empty states ("No orders yet!" with a cartoon box). Fix: one plain sentence and the action.
- Confirm dialogs on every click, "Are you sure?" with Yes/No. Fix: Undo for reversible, specific verb button for irreversible.
- Tiny 12 px grey text and 32 px icon buttons on a phone. Fix: 16 px, 44 px targets.
- Developer vocabulary: "Slug", "SKU", "Entity", "Payload". Fix: owner's words.

## Next.js App Router notes

- Route group `app/(gestion)/gestion/...` (the public URL segment may be French; code, files and identifiers stay English). Layout guards the session on the server: `const session = await getSession(); if (!session) redirect("/gestion/login")`; also check role inside every server action, because layouts do not re-run on client navigations and are not a security boundary. Mark with `robots: noindex` via metadata, and `Cache-Control: no-store`.
- Orders list: server component reading `searchParams` (`status`, `q`), fast query, no client state; tabs are `<Link>`s so back/forward work.
- Status change: server action `setOrderStatus(id, status)`; the row component is a client component using `useOptimistic` and a `useTransition` pending state; on failure the row snaps back with an inline message. Revalidate with `revalidatePath("/gestion/orders")`.
- Undo: the action returns the previous status; the toast (or inline strip) calls the same action with it.
- Inline stock edit: one `<form action={updateStock}>` per cell with `defaultValue`, submit on blur and `Enter` via `requestSubmit()`; `useFormStatus` for the saving hint.
- Order detail as modal from the list: `@modal/(.)orders/[id]` intercepting route on desktop, full page on phone and refresh.
- Print slip: a `/gestion/orders/[id]/print` page with `@media print` CSS (A6 or 80 mm receipt width) and `window.print()` from a tiny client button.
- CSV export: route handler returning `text/csv` streamed from the DB; scoped to the active filters.
- Real-time new orders: poll every 30 s with `router.refresh()` from a client component, or SSE; show a "1 new order" strip instead of reshuffling the list under the cursor.

```tsx
"use client";
import { useOptimistic, useTransition } from "react";
import { setOrderStatus } from "./actions";

type Status = "new" | "preparing" | "ready";
export function StatusButton({ id, status }: { id: string; status: Status }) {
    const [optimistic, setOptimistic] = useOptimistic<Status, Status>(status, (_, next) => next);
    const [pending, start] = useTransition();
    return (
        <button
            disabled={pending}
            onClick={() => start(async () => { setOptimistic("ready"); await setOrderStatus(id, "ready"); })}
        >
            {optimistic === "ready" ? "Ready" : "Mark ready"}
        </button>
    );
}
```

See also: `settings-account.md`, `foundations/design-laws.md` (Tesler, defaults), `craft/unslop.md`.
