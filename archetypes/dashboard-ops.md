# Archetype: ops dashboard (monitoring, analytics, admin overview)

Use for: a screen people open to learn "is anything wrong, and what changed". Not for a marketing "stats" page.

## Users and their 3 recurring tasks

- On-call engineer, ops lead, founder checking the business. Open it 5 to 30 times a day, for under a minute.
- 1. Answer "am I OK?" in one glance (status, error rate, revenue today vs usual).
- 2. Find what changed: narrow by time range, environment, service, customer, then compare to the previous period.
- 3. Drill from a number to the rows behind it (the failing requests, the failed payments) and act on one (retry, refund, silence, assign).

## Information architecture and navigation

- Left sidebar (200 to 240 px, collapsible to 48 px icon rail): wins when there are 6+ top-level areas (Overview, Services, Incidents, Logs, Alerts, Settings). Linear, Vercel and Stripe all moved to a left rail; Linear's redesign reduced sidebar noise and raised density instead of adding items (https://linear.app/now/how-we-redesigned-the-linear-ui).
- Top tab bar inside a page (Overview / Deployments / Logs / Settings): wins for sections of ONE entity (a project, a service). Max 6 tabs, no nesting.
- Command palette (Cmd+K): wins as the third path to every page, entity and action, never the only one. Show about 5 commands before typing, cut the last row to hint at more, show shortcut next to each command so people learn it (https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/).
- Breadcrumbs: only when depth is 3+ (Org / Project / Service / Deployment). Make the last crumb a plain title, not a link.
- Global controls live in the header and are URL state: time range, environment, compare toggle. Grafana and Datadog both treat these as template variables that every panel obeys (https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/).

## Screen list

Overview (one per role), Entity detail (service, customer, site), Incidents list + incident page, Logs / events explorer, Alerts and rules, Saved views, Settings (see `settings-account.md`).

## Anatomy, in order

Overview:
1. Header row (48 px): page title, environment select, time range, "compare to previous" toggle, refresh state ("updated 12 s ago").
2. Status strip: one line that answers task 1 in words ("All systems normal" or "2 services degraded since 14:02"), with a link into the cause. This is the moment of the screen.
3. Key figures: 3 to 5 numbers in a single row on ONE surface, separated by space, not 5 cards. Each = value, unit, delta with its comparison ("+12% vs last 7 days").
4. One primary chart (60 to 70% of width, 280 to 360 px tall), one accent series, others grey. Brush to zoom, click a point to filter the table below.
5. Table of the things that move (services by error rate, customers by spend), sorted by the worst first.
6. Secondary panel (30%): recent events/incidents feed, newest first, relative times with exact time on hover.

Entity detail: title + status + owner, tab bar, summary facts as a definition list (not cards), then the same chart + table pattern scoped to the entity.

Incident page: timeline (vertical line joining steps, uniform connectedness), current status at top, who owns it, linked alerts, actions on the right column.

## Density

- Body 13 px (text-sm) in tables and panels, 14 px in forms, 12 px for secondary meta. Line height 1.4 to 1.5.
- Row heights follow Carbon's scale: 32 px compact (default for ops tables), 40 px normal, 48 px roomy, 64 px only for two-line rows; toolbar and header row match the row height (https://carbondesignsystem.com/components/data-table/usage/).
- Spacing tokens on a 4 px base: 4/8/12/16/24/32; Atlassian puts 0 to 8 px in compact UI (table cells, badges, icon gaps), 12 to 24 px between card elements, 32 to 80 px for page layout (https://atlassian.design/foundations/spacing).
- Numbers: `font-variant-numeric: tabular-nums`, right aligned, one decimal rule per column, units in the header not repeated in each cell, thousands separator by locale. Monospace only for IDs and logs.
- Colour: neutral surfaces, colour only for status and the one accent series. Stripe builds status colours so any two levels 5 apart pass 4.5:1 for small text (https://stripe.com/blog/accessible-color-systems); badges raise both background and text one level.

## Tables, filters, bulk actions, states

- Table: sticky header, first column is the identity (name, link), numbers right aligned, last column row actions (max 1 inline, the rest in a menu; Primer rule, https://primer.style/product/components/data-table/). One column sorted by default.
- Filters: a single bar above the table, filters as chips `field is value`, a "+ Filter" opens a searchable field list, "Clear all" at the end. Everything serialised in the URL. Saved views as tabs left of the bar (Mercury ships three default Data Views: My transactions, Monthly money in, Monthly money out; https://mercury.com/blog/updated-transactions-page).
- Chart and table share filters: applying a filter updates the chart (Mercury does this).
- Bulk: checkbox column, header checkbox with indeterminate state, a batch bar replaces the toolbar and shows "3 selected" + 2 to 4 actions + cancel; row menus disable in batch mode (Carbon).
- Loading: under 1 s show nothing, 1 to 3 s skeleton shaped like the final content, over 3 s determinate progress; no layout shift (https://primer.style/product/ui-patterns/loading/).
- Empty: split three cases. No data yet: say what will appear and give the setup command or button. No results: show the active filters and a "Clear filters" button. Error: say what failed, what the person can do, keep stale data visible with a "stale since" tag (https://carbondesignsystem.com/patterns/empty-states-pattern/).
- Error in one panel never blanks the page: each panel owns its error state with Retry.

## Keyboard model

Cmd+K palette; `/` focus the filter bar; `[` and `]` previous/next time range; `j`/`k` move row focus, `Enter` open, `x` select, `Shift+x` range select, `Esc` close drawer or clear selection; `g` then `o` overview, `g` then `l` logs (Linear-style two-key jumps); `?` lists shortcuts. Row focus ring is visible, not just hover.

## Variants that break the template

1. Sentence-first overview: the page opens on one generated sentence per area with live numbers inline ("Checkout is slow: p95 2.4 s, up from 0.9 s since 14:02"), charts below as proof. Reference idea: Stripe Home leads with date-ranged figures plus "vs previous period" deltas rather than decorative tiles.
2. Table-as-dashboard: no charts at all, one dense table with inline bars and tiny status dots per row, grouped by service in data-flow order (Grafana advice: one row per service, request/error rate left, latency right). Datadog's host and service lists work this way.
3. Timeline-first: the whole page is a time axis; incidents, deploys and metrics stack on it, scrub to filter everything below. Vercel's deployment lists and Datadog's incident timelines use the same time-as-spine idea.
4. Triage queue: an inbox of alerts you clear to zero, with `e` to resolve and `s` to snooze (the Linear inbox/triage model, https://linear.app/method/introduction for the single owner and small-issue principles). The empty state is the achievement.
5. Quiet map: for field ops, a map or floor plan is the canvas and panels float at the edge; use only when position is the question.

## Slop traps

- Four stat cards, each with an icon in a tinted circle, a number, a green "+12%" and a sparkline. Fix: one surface, numbers with comparison text, sparkline only where trend is the question.
- Gradient area chart in purple, rounded bars, 5-colour donut. Fix: flat 1.5 px line, one accent, label lines directly, no legend lookup; Grafana: avoid stacked graphs, one question per chart.
- "Welcome back, Alex!" with emoji. Fix: the status sentence.
- Pulsing green dot on things that are not live. Fix: static dot, plus the "updated Ns ago" text.
- Fake data (Acme, 1,234, round numbers). Use real shaped data: skewed, with gaps and one outlier.
- Every panel in a card with border + shadow + radius 16. Fix: panels separated by space and a 1 px rule where needed.

## Next.js App Router notes

- Layout: `app/(app)/layout.tsx` holds sidebar and header (server component). Time range and environment live in `searchParams`; read `const { range = "24h" } = await searchParams` (Promise in Next 15+).
- Stream each panel: wrap each data widget in its own `<Suspense fallback={<PanelSkeleton />}>`; the shell paints at once, slow panels stream in. Keep skeleton height equal to final height.
- Drill-down as drawer: parallel route `@drawer/(.)incidents/[id]/page.tsx` intercepts the link and opens a side sheet over the list; the same URL as a full page on refresh. Add `default.tsx` returning `null` in `@drawer`.
- Mutations (silence alert, retry): server actions + `revalidateTag`; wrap list in `useOptimistic` so the row moves to "silenced" immediately, rolled back on error with an inline message.
- Live numbers: a small client component with SSE/polling updates only the figure and the "updated" label; never re-render the whole page.
- Cache: with Cache Components enabled, mark stable panels `"use cache"` with `cacheLife("minutes")`; keep user-scoped and live panels dynamic inside Suspense.

```tsx
// app/(app)/overview/page.tsx
import { Suspense } from "react";

type Props = { searchParams: Promise<{ range?: string }> };

export default async function Overview({ searchParams }: Props) {
    const { range = "24h" } = await searchParams;
    return (
        <>
            <Suspense fallback={<StatusSkeleton />}><Status range={range} /></Suspense>
            <Suspense fallback={<ChartSkeleton />}><MainChart range={range} /></Suspense>
            <Suspense fallback={<TableSkeleton rows={8} />}><WorstServices range={range} /></Suspense>
        </>
    );
}
```

See also: `settings-account.md`, `craft/unslop.md` (stat cards), `dataviz` skill for chart colour.
