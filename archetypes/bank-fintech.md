# Archetype: bank / fintech app (account home, transactions, transfers, cards, trust)

Use for: neobank, business banking, spend management, wallet, invoicing with balances. Moves or shows money, so every screen must be exact and calm.

## Users and their 3 recurring tasks

- Individual (Monzo, Revolut) or finance operator at a small company (Mercury, Qonto, Ramp). Opens it daily, often on a phone, often anxious about a number.
- 1. Check the balance and what just happened (pending, settled, who was paid).
- 2. Move money: pay someone, transfer between accounts, top up, pay an invoice, with certainty about the result.
- 3. Control and reconcile: freeze/limit a card, find a transaction, attach a receipt, categorise, export for the accountant.

## Information architecture and navigation

- Consumer, phone-first: bottom tab bar of 4 to 5 (Home, Payments/Transfer, Cards, Insights, More). Wins on touch. The balance is on Home, never behind a tab.
- Business, desktop-first: left sidebar (Accounts, Transactions, Payments, Cards, Bills, Team, Accounting, Settings) with the account switcher at the top. Wins as soon as there are 6+ areas and multiple accounts or entities.
- Command palette: useful on business apps (jump to a vendor, a card, an invoice, "Send payment"); never the only route to money movement.
- Tabs inside Transactions: Settled / Pending / Scheduled. Saved views as tabs: Mercury ships Data Views (My transactions, Monthly money in, Monthly money out) as one-click saved filters (https://mercury.com/blog/updated-transactions-page).
- Breadcrumbs: only in business detail pages (Transactions / Transaction). Money flows are wizards with Back, not breadcrumbs.
- Send-money is a modal route or its own full page, not a drawer: it is a task with a start and an end.

## Screen list

Account home, Account detail, Transactions list, Transaction detail, Send money (recipient, amount, review, confirm), Payees/Recipients, Scheduled and recurring, Cards list, Card detail and controls, Statements and documents, Insights/Categories, Notifications, Security, Settings (see `settings-account.md`).

## Anatomy, in order

Account home:
1. Balance block: label ("Available balance, EUR"), amount at 32 to 44 px tabular, one line under it for pending ("-EUR 240.00 pending, total EUR 3,180.40"). The balance is the screen's type moment; nothing else above 20 px.
2. Primary actions row: 3 verbs max (Send, Add money, Request); one filled, rest outline. Not 8 round icons.
3. Recent transactions: 8 to 10 rows, grouped by day, "See all" link. Not a chart.
4. Secondary: cards strip, upcoming bills or scheduled payments (next 7 days), one insight sentence at most.

Transactions list:
1. Header: account, period, "Export", search.
2. Optional cashflow strip: in / out / net for the filtered set; updates with filters (Mercury links the cashflow graph to the table filters).
3. Filter chips: date, amount, category, card, member, status, with "Save view".
4. Rows: merchant icon 32 px (letter fallback), merchant name, category + card ("Software, Visa 4021"), time, amount right aligned. Pending rows have a "Pending" tag and lighter weight, never a different colour for debit vs credit only.
5. Day group headers carry the day total.

Transaction detail: amount and merchant at top; status timeline (Initiated, Pending, Settled) with a line joining steps; fields as a definition list (date, account, card, category, memo, reference); attachments (receipt) with drop zone; "Report a problem" and "Dispute" in a menu, not primary.

Send money (4 steps, one question each):
1. Recipient: search payees; new payee asks name + IBAN/account, validates format live and shows the bank detected.
2. Amount: big number input, from-account select, fee and arrival time shown now, not after.
3. Review: a check-answers page, summary rows with "Change" links, the exact amount, fee, total debited, recipient name as returned by verification, date, and a button named for the action ("Send EUR 240.00 to Sam Lee") (https://design-system.service.gov.uk/patterns/check-answers/). State that the payment is not made until confirmed.
4. Confirm: step-up auth (passkey, biometrics, OTP) then a confirmation page: what happened with specifics, reference number, what happens next and when, a way to save the receipt, next actions (https://design-system.service.gov.uk/patterns/confirmation-pages/).

Card detail: the card visual (flat, real number masked "4021"), controls as rows with switches (Freeze, Online payments, ATM, Contactless), limits with inline edit, recent card transactions, "Show details" requires re-auth.

## Density

- Consumer: rows 64 px, body 16 px, amount 16 px at weight 500, 44 px minimum targets. Business: rows 40 to 48 px, body 14 px, meta 12 px.
- Money formatting: `Intl.NumberFormat(locale, { style: "currency", currency })`, `font-variant-numeric: tabular-nums`, right aligned, always a minus sign for outflow (U+2212 or ASCII `-`), never colour alone. Green for credits is optional; use `+` and keep red reserved for failures and negative balance warnings. Store amounts as integer minor units; never floats.
- Currency code visible wherever more than one currency exists. Dates: absolute ("12 Mar") in lists, relative only for "today/yesterday".
- Colour: calm neutrals, one accent for the primary action. Status colours must pass 4.5:1 for small text (https://stripe.com/blog/accessible-color-systems).

## Tables, filters, bulk actions, states

- Bulk (business): select rows, batch bar: Categorise, Add memo, Attach receipt, Export. Mercury allows bulk-editing category and GL code across selected transactions.
- Export: CSV and accounting sync (QuickBooks, Xero) offered next to the filter bar, scoped to the current filter and saying so ("Export 214 transactions").
- Pending vs settled: both always visible; pending can change, and the row says so on hover.
- Loading: skeleton rows; the balance keeps its last known value with "as of 14:02" rather than blank.
- Empty: a new account says what is possible now ("Add money to start. Your IBAN is FR76 ... ") with the actual details and a copy button; an empty filter shows active filters + clear.
- Errors: a declined payment says the reason and the next step ("Insufficient funds. Add EUR 40.00 or reduce the amount"), keeps the entered form, no toast-only feedback (Primer: keep the data, tell the user, banner or inline, https://primer.style/product/ui-patterns/saving/).
- Never optimistic for money movement: show "Sending" then the true result. Optimistic is fine for reversible settings (freeze card, category, memo).

## Trust and safety cues

- Mask by default (IBAN last 4, card "Visa ending 4021"); reveal with explicit action and re-auth, auto-hide in 30 s.
- Recipient name check shown before send ("Name matches" / "Close match" / "No match, check with the payee").
- New-payee and over-limit sends add friction (extra confirm, delay) and say why.
- One-tap "Freeze card" always reachable, instantly reversible, confirmed in place.
- Security events (new device, password change) in a visible list with "This wasn't me".
- Footer or settings: regulator, licence number, deposit protection statement stated factually, no badge wall. Real counts only.
- Idempotency: the Send button disables on submit; the server uses an idempotency key so a double click or retry cannot pay twice.

## Keyboard model

Business: Cmd+K; `/` search transactions; `j`/`k` rows; `Enter` open detail; `x` select; `n` then `p` new payment; `Esc` close. Forms: Enter submits step, Shift+Enter never; amount field accepts decimal comma per locale; Tab order follows reading order. Consumer: not keyboard-led, but every control is reachable and swipe actions have button equivalents.

## Variants that break the template

1. Feed-first (Monzo): the account is a stream of transactions with merchant icons and a pinned balance, "pots" as named sub-balances; no dashboard at all.
2. Account carousel with one hero number and a mode switch for currencies (Revolut): the home is a list of currency balances, each tappable to its own ledger.
3. Spend-control first (Ramp): the home is "needs your attention" (missing receipts, pending approvals), balance secondary; the product is the checklist that reaches zero.
4. Ledger-style (Qonto, accounting apps): double-column table with date, label, debit, credit, running balance; accountants want the grid, not a feed.
5. Plain document (GOV.UK style flows): each money step is one question per page, summary list before submit; the slowest and the most trusted for high-stakes transfers.

## Slop traps

- Dark navy + glowing neon green "crypto" look on a bank; floating 3D credit cards with holographic gradients. Fix: flat card drawn with real issuer data, neutral surface.
- Balance chart with smooth gradient area for a number that moves twice a day. Fix: show nothing, or a step line for real balance history.
- Green up-arrow circles for every credit, red down-arrows for debits. Fix: sign + text, icon only for merchant.
- "Your finances at a glance" cards of savings goals with progress rings that no one set. Fix: only show what the person configured.
- Fake trust: padlock icons, "Bank-grade 256-bit encryption", SOC badges. Fix: state concrete facts (regulator, how funds are protected).
- Confetti on every transfer. Fix: quiet confirmation; celebrate only a first success (`foundations/design-laws.md`, peak-end).

## Next.js App Router notes

- Layout: `app/(bank)/layout.tsx` (server) loads session and account list; the account switcher is `[accountId]` segment: `app/(bank)/[accountId]/transactions/page.tsx`.
- Send flow as intercepting modal on desktop: `@modal/(.)send/page.tsx` over the current page, full `send/page.tsx` on direct load and mobile. Keep step state in the URL (`?step=review`) plus a server-side draft id so reload resumes (Zeigarnik).
- Server action `createTransfer` validates with Zod on the server (never trust the client), requires a fresh step-up token, uses an idempotency key from the form (`crypto.randomUUID()` set at flow start), returns `{ status: "pending", id }` or a typed error. Use `useActionState` for pending and errors; no `useOptimistic` for the transfer itself.
- `useOptimistic` for card freeze, memo and category edits; revert on `{ ok: false }`.
- Streaming: render balance first (fast query, `<Suspense>`), transactions in a second boundary, insights in a third that can fail alone with `error.tsx` per segment.
- Pending balances: mark balance and list `dynamic`; do not statically cache money data. Stable documents (statements) can use `"use cache"`.
- Security: set `Cache-Control: no-store` on account pages; mask in the server component so unmasked values never reach the client bundle.

```tsx
// app/(bank)/[accountId]/page.tsx
export default async function Home({ params }: { params: Promise<{ accountId: string }> }) {
    const { accountId } = await params;
    return (
        <>
            <Suspense fallback={<BalanceSkeleton />}><Balance accountId={accountId} /></Suspense>
            <Actions accountId={accountId} />
            <Suspense fallback={<RowsSkeleton count={8} />}><Recent accountId={accountId} /></Suspense>
        </>
    );
}
```

See also: `settings-account.md` (security, cards limits), `dashboard-ops.md` (business tables), `foundations/design-laws.md`.
