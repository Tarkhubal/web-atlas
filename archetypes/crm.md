# Archetype: CRM (records, pipelines, contacts, activity)

Use for: any product whose core is a set of typed records someone works through over weeks (people, companies, deals, candidates, tenants, donors).

## Users and their 3 recurring tasks

- Sales rep, account manager, recruiter, community manager. Open it all day, mostly to add context and move records forward.
- 1. Find a record fast (by name, email, company, last touch) and see the whole story in one place.
- 2. Log and read activity: notes, calls, emails, stage changes, tasks, in time order.
- 3. Work a list: "who needs a follow-up today", move deals through stages, bulk-update 20 records, export.

## Information architecture and navigation

- Model first: Objects (Person, Company, Deal), Records (one row), Attributes (columns), Lists (a curated set of records with its own extra attributes, e.g. "Q4 pipeline"), Views (saved filter + sort + layout over an object or list). Attio exposes exactly this vocabulary: objects, records, attributes, lists, views, table and kanban layouts over the same data (https://attio.com/help/reference/managing-your-data/views). Copy the model, not the names, to fit your domain.
- Left sidebar: Home/Inbox, Tasks, then Objects, then Lists (user-pinned), then Settings at the bottom. Lists and saved views are the sidebar content people actually use; keep it under 12 items before collapsing groups.
- View tabs above the table (All people / My contacts / Needs follow-up / + view): wins over a dropdown when people switch 3 to 6 times a day. Unsaved filter changes show an "Unsaved" state with Save / Reset.
- Command palette: wins in CRM more than elsewhere because people jump between records. Palette searches records first, commands second, and offers verbs on the current record ("Add note", "Log call", "Add to list").
- Record opens as a side peek (right panel, 480 to 640 px) from a list so the list keeps its place; "Expand" goes to the full page. Full page wins for long sessions on one record.
- Breadcrumbs: Object / Record name only on the full page. Never in the peek.

## Screen list

Home (today: tasks due, recent records, inbox), Object table view, Kanban/pipeline view, Record page, Record peek, Lists, Tasks, Inbox/activity feed, Import (map columns, dry run), Reports (kept small), Settings (see `settings-account.md`).

## Anatomy, in order

Table view:
1. Title row: view name, record count ("1,284 people"), layout switch (Table / Board), "New".
2. Filter bar: chips `Last contacted is before 14 days ago`, "+ Filter", Sort, Group by, Columns, search in view.
3. Header row (36 px, sticky, first column sticky when scrolled horizontally).
4. Rows 36 to 40 px: select checkbox, identity cell (avatar 20 px, name, link), attributes typed by kind (status pill, owner avatar, date relative with exact on hover, currency right aligned, tags).
5. Footer: count, selected summary (sum of deal value when numeric column selected), pagination or virtualised scroll.

Pipeline board:
1. Columns per stage (260 to 300 px), header = stage name, count, sum of value. Colour only in the stage dot.
2. Card = 3 to 4 lines: record name, company, value (tabular), owner avatar, "last touched 9d" turning warning-colour past a threshold. No tags row, no description.
3. Drag moves a card; the same move is possible with `m` then pick stage (keyboard path, required).
4. Collapsed "Won / Lost" columns at the right, counted, not expanded by default.

Record page (3 regions):
1. Header: name (editable inline), 2 to 3 key attributes (owner, stage, next step), primary action (Add note) and a menu.
2. Left rail 280 to 340 px: attributes grouped (Contact, Company, Deal), each inline editable, empty ones collapsed under "Show 6 empty fields".
3. Centre: tabs Activity / Notes / Tasks / Emails / Files. Activity is one reverse-chronological stream grouped by day.
4. Right rail (optional, 280 px): related records (people at this company, open deals), lists it belongs to.

Activity entry anatomy: actor avatar, verb + object in plain sentence ("Julie moved the deal from Proposal to Negotiation"), exact time on hover, body collapsed to 3 lines with "Show more". System events are one muted line; human content (notes, emails) gets weight. A composer pinned to the top of the stream, `n` focuses it.

## Density

- Table rows 36 px (compact), 40 px default, 48 px when avatars plus two-line cells. Carbon's scale gives the same ladder: 32/40/48 (https://carbondesignsystem.com/components/data-table/usage/).
- Body 13 px, meta 12 px, record title 20 to 24 px at weight 600. Tabular nums for value, count, date columns; right align numbers, left align text (https://primer.style/product/components/data-table/).
- Cell padding 8 px horizontal. Column resize persisted per view. Truncate with ellipsis and full value in a tooltip, never wrap in a table.
- Chips: 20 to 22 px high, 12 px text, radius 4 to 6 px (technical) or full (friendly); one pill style for status, plain text for tags.

## Tables, filters, bulk actions, states

- Inline editing: click a cell to edit in place, `Enter` commits, `Esc` reverts, `Tab` moves right. Optimistic; failures show on the cell with a retry.
- Filters are typed by attribute kind: text (contains), number (between), date (relative: "in the last 14 days"), select (is any of), relation (is in list). Groups with AND/OR only behind "Advanced".
- Bulk: select, then a batch bar: Add to list, Set owner, Set status, Merge, Delete (undo toast for 10 s, never a confirm for reversible delete). Select-all offers "Select all 1,284 matching" as a second step.
- Dedupe: surface "Possible duplicate" on the record, merge as a side-by-side attribute picker.
- Import: map columns with a preview of the first 5 rows, dry run shows "312 new, 40 updated, 3 invalid" before write.
- Empty: new workspace shows the three ways in (Import CSV, Connect email, Add one) as a short list in place of the table; empty view shows active filters + "Clear filters"; empty activity says "No activity yet. Connect email to log it automatically" (Carbon empty-state pattern: no data, no results, error are distinct; https://carbondesignsystem.com/patterns/empty-states-pattern/).
- Loading: skeleton rows at real row height; avatars as grey circles; no spinner for under 1 s (https://primer.style/product/ui-patterns/loading/).
- Error: a failed email sync shows a banner on the Emails tab only, with the account and "Reconnect".

## Keyboard model

Cmd+K palette; `/` search in view; `j`/`k` or arrows row focus; `Space` peek; `Enter` open full; `x` select; `e` edit focused cell; `n` new note; `t` new task; `l` add to list; `m` move stage; `g` then `p` people, `g` then `d` deals, `g` then `t` tasks; `Esc` close peek. Show the key in menu items. Linear's issue list is the model: every row action has a letter. Single-key shortcuts ship with a settings switch to turn them off (WCAG 2.1.4), and the key sheet names it [Handbook 33].

## Variants that break the template

1. Spreadsheet-pure: the whole app is a grid with typed columns, formulas and cell-level comments, no record pages until you expand a row (Attio and Folk tables lean here; Notion databases and Airtable are the extreme).
2. Inbox-first: the home is a triage stream of "who wrote, who is stale, who to nudge", records secondary (Superhuman's split inbox model applied to relationships: separate lanes for VIPs, team, new).
3. Conversation-centred: the record page is a chat-like thread with the contact; attributes sit beside it (Intercom-style inbox, Front).
4. Pipeline as the only screen: one wide board, each card expands in place into a record; no table (Pipedrive's model). Wins for teams under 10 selling one product.
5. Relationship map: for small networks (investors, press), a graph or "who knows whom" view beside the table. Use only when the connections are the product.

## Slop traps

- Dashboard of 4 stat cards on the Home of a CRM nobody opens. Fix: Home = today's tasks and the stale-deal list.
- Kanban cards with avatar, tag chips, priority flag, comment count, due date, progress bar. Fix: 3 lines max; show the attribute that decides the next move.
- Avatars from random stock faces or initials in 8 pastel colours. Fix: initials on one neutral, real photos only from data.
- "Maya Patel, Acme Corp" mock data. Use realistic, varied, messy data (missing company, duplicate-looking names, long job titles).
- Gradient pipeline funnel chart. Fix: a table of stage / count / conversion with a thin bar.
- Emoji status ("Hot lead" fire). Fix: text status with a dot.

## Next.js App Router notes

- Layout: `app/(app)/layout.tsx` with sidebar; `app/(app)/people/page.tsx` renders the table from `searchParams` (filter, sort, view id serialised; see a `parseFilters()` util with Zod).
- Peek panel: `@peek/(.)people/[id]/page.tsx` intercepts navigation from the table; `people/[id]/page.tsx` is the full page. Close = `router.back()`. Add `@peek/default.tsx` returning `null`. This keeps scroll and filters intact.
- Virtualise rows client-side (TanStack Virtual) but fetch pages on the server; the table body is a client component receiving serialised rows only when editing is needed, otherwise keep read-only cells server-rendered.
- Inline edit: server action `updateAttribute(recordId, key, value)`; `useOptimistic` over the row list; return `{ ok: false, message }` and revert on failure.
- Stage move: `useOptimistic` for board columns, then `startTransition(() => moveDeal(id, stage))`. Pair drag (dnd-kit with keyboard sensor) with the `m` shortcut.
- Activity stream: `<Suspense>` around it so the record header paints immediately; append new items optimistically with a temporary id.
- Command palette: client component in the root layout, records searched via a route handler with debounce 120 ms.

```tsx
// app/(app)/@peek/(.)people/[id]/page.tsx
export default async function PeekPerson({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <SidePanel returnTo="/people">
            <RecordHeader id={id} />
            <Suspense fallback={<ActivitySkeleton />}><Activity id={id} /></Suspense>
        </SidePanel>
    );
}
```

See also: `dashboard-ops.md` (table density), `settings-account.md`, `foundations/design-laws.md` (proximity, Zeigarnik for onboarding checklist).
