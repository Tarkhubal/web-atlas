# Archetype: settings, account, billing, team, security

Use for: the pages people visit rarely, with intent, and with fear (change the wrong thing, pay twice, lock yourself out). The job is clarity and reversibility, not delight.

## Users and their 3 recurring tasks

- Owner/admin (billing, team, security), member (profile, notifications), developer (API keys, webhooks). Visits are short and goal-driven.
- 1. Change one thing and be sure it saved (name, email, notification, timezone, theme).
- 2. Manage money and people: see the plan and next charge, update a card, download an invoice, invite or remove a member, change a role.
- 3. Secure the account: enable 2FA/passkey, review sessions and devices, create and revoke API keys, export or delete data.

## Information architecture and navigation

- Two-level model: scope first (Personal vs Organisation/Workspace), section second. GitHub splits personal settings from organisation settings; Linear and Vercel do the same with a scope switcher at the top of the settings nav. Never mix personal and org items in one list.
- Left subnav (200 to 240 px) wins for 6+ sections; sticky; current section highlighted; grouped under 2 to 4 group headings (Account, Workspace, Developer). On phone it becomes a list page that drills into a section (iOS Settings pattern), not a hamburger.
- Tabs across the top win only for 3 to 5 sections of one object (a project's General / Domains / Environment / Members). Do not use both on one page.
- Search over settings: wins when there are 40+ individual settings (Stripe, VS Code style). Results link to the section with the setting highlighted for 2 s.
- Command palette: add "Go to settings > Billing" entries; not required.
- Breadcrumbs: not needed; the section title is the page title. Deep objects (a webhook endpoint) get "Webhooks / Endpoint name".
- Open settings as a full page, or a full-screen overlay (Linear) if returning to the previous page matters; keep the URL stable (`/settings/billing`).

## Screen list

General/Profile, Preferences (language, timezone, theme, notifications), Security (password, 2FA/passkeys, sessions, audit log), Billing (plan, usage, payment method, invoices, tax details), Team/Members (members, roles, invitations), API keys and Webhooks, Integrations, Data (export, delete), Danger zone.

## Anatomy, in order

Any settings page: page title (24 px, weight 600), 1 line of what this page controls only if the title is not enough, then sections. Section = h2 (16 to 18 px), one sentence of help (14 px, secondary), then the controls. Two layout forms:
- Stacked: label above field, field 320 to 480 px wide, section separated by space and one 1 px rule at most. Best for forms with long help text.
- Two-column rows: left 35% (name + help), right 65% (control), section dividers. Best for scanning 10+ independent settings.

Billing:
1. Plan summary: plan name, price and interval, next charge date and amount, status ("Renews 3 Jan, EUR 49.00"), actions Change plan, Cancel.
2. Usage: one meter per metered item (used / included, resets on date), numbers tabular, a warning at 80%, not a gauge chart.
3. Payment method: "Visa ending 4021, expires 08/28" with Update.
4. Billing details: legal name, address, tax ID, invoice email; edit in place.
5. Invoices table: date, number, amount, status (Paid, Open, Failed), PDF link; newest first; 10 per page.
6. Change plan: compare plans side by side, show proration and the exact amount charged today and the new renewal total before the button; the button says "Upgrade and pay EUR 18.40". Cancel flow: state what stays until period end, offer pause once, never hide the cancel button.

Team:
1. Header: "Members (12)", seat count vs limit, "Invite" primary.
2. Table: avatar + name, email, role select (inline), last active, status (Active, Invited), row menu (Resend invite, Remove). Pending invites in the same table with a status, not a separate section.
3. Invite: dialog with emails (paste many, chips), role select, preview of what the role can do in one line.
4. Role change on yourself or the last owner is blocked with an explanation. Removing a member states what happens to their items ("Their 14 items move to you").

Security:
1. Password row with "Change", last changed date.
2. 2FA/passkeys: list of registered factors (name, added, last used), "Add passkey", recovery codes download with a warning.
3. Active sessions: device, browser, location, last active, "This device" tag; "Sign out of all other sessions".
4. API keys: table with name, prefix + last 4 (`sk_live_...a91f`), scopes, created, last used, Revoke. Creating shows the full key ONCE with a copy button and "I have stored it" check. Restricted keys with scopes beat full-access keys (Stripe does this).
5. Audit log: who, what, when, from where, filterable; export.

Danger zone (last on the page): rows with a description, a destructive button, and a confirm that restates the consequence and requires typing the resource name for irreversible deletion. GitHub frames this as a red-bordered group at the bottom; keep it to 1 to 3 rows.

## Density

- Comfortable, not dense: body 14 to 15 px, field height 36 to 40 px, label 13 to 14 px weight 500, help 13 px. Max content width 720 to 880 px so nothing floats in a void at 1920.
- Row heights in tables 44 to 52 px (members, invoices). Targets 32 px min on desktop, 44 px on touch.
- Numbers (prices, usage, seats) tabular and right aligned in tables; in prose keep the unit adjacent ("12 of 20 seats").
- Spacing on a 4 px base: 8 within a field group, 24 between fields, 40 to 48 between sections (Atlassian: 12 to 24 px between related elements, 32+ for layout; https://atlassian.design/foundations/spacing).
- Status badges: Paid, Open, Failed, Invited, Active in one neutral shape; colour supports the word, never replaces it (contrast per Stripe's level rule, https://stripe.com/blog/accessible-color-systems).

## Saving model, validation, states

Choose per form, never mix inside one form (Primer, https://primer.style/product/ui-patterns/saving/):
- Explicit Save for text inputs, selects, checkbox groups, radio groups. One Save button per form with a specific label ("Save profile"), bottom-left, Cancel beside it, button enabled even when invalid or unchanged, field errors on submit. Warn on leaving with unsaved edits.
- Automatic save for switches and segmented controls; the saved state is visible ("Saved" text next to the control for 2 s, not a green check that looks like validation). Notification preferences are a matrix of events x channels that autosaves per checkbox.
- Failure: keep the user's data, say what failed, use an inline message if the page stays and a banner if it reloads; avoid toasts as the only signal (Primer notes accessibility problems; https://primer.style/product/ui-patterns/notification-messaging/).
- Destructive: confirm with the consequence in the sentence, button labelled with the verb and object ("Delete workspace"), disabled until the typed name matches; offer a 14 to 30 day recovery window if you can.
- Sensitive changes (email, password, 2FA, API keys, payment) require re-auth if the session is older than 15 min, shown as a step-up dialog, then the original action continues.
- Review before commit: for multi-field changes (billing details, plan change) use a summary with "Change" links per row, then a specific confirm button (https://design-system.service.gov.uk/patterns/check-answers/).
- Empty: no API keys says what keys are for and has "Create key"; no invoices says "Your first invoice is issued on <date>"; no other sessions says so plainly.
- Loading: settings are small; server render, no spinners. Save buttons show a pending label ("Saving") and stay the same width.

## Keyboard model

Tab order equals visual order; `Enter` in a single-line field submits its form; `Esc` closes dialogs and returns focus to the opener; `Cmd+S` saves the focused form (optional); `/` focuses settings search; subnav is `<nav aria-label="Settings">` with `aria-current="page"`; error summary at the top of the form receives focus on failed submit and links to each invalid field (GOV.UK pattern); radio/segmented controls use arrow keys; switches are `<button role="switch" aria-checked>` toggled by `Space`.

## Variants that break the template

1. One long page with a sticky in-page index (GitHub profile settings, Stripe's account page): scroll through everything, Cmd+F works, fewer clicks; wins under about 25 settings.
2. Settings as overlay (Linear): a full-screen sheet over the app with its own sidebar, `Esc` returns you exactly where you were; wins in apps where settings are visited from inside work.
3. Per-object settings next to the object: project settings live in the project's tab (Vercel project Settings tab), account settings in the user menu; avoids a global junk drawer.
4. Settings as sentences: a form written as prose with inline selects ("Email me about [mentions] [immediately] [at 9:00]"), for preference-heavy screens.
5. Billing as ledger: a single running statement (plan line, usage lines, credits, tax, total) as one table that reads like an invoice, instead of cards; works for usage-based pricing.
6. Config as code mirror: the page shows the same settings as a copyable file/CLI command for developers (`vercel.json`, `.env`), with a diff of unsaved changes.

## Slop traps

- Pricing-page cards copied into billing with "Most popular" ribbon and gradient border. Fix: plain comparison table, current plan marked, proration stated.
- Toggle switches for everything, including things that need Save (a text field plus a toggle next to it). Fix: switches only for instant, reversible states.
- Giant red "Delete account" button on page one; or hiding it behind five clicks. Fix: last section, labelled, typed confirm, real consequence text.
- Avatar upload with a cartoon dashed drop zone and "Drag and drop or browse" paragraph. Fix: the avatar itself is the button, "Change" link, crop dialog.
- Icons in coloured circles heading each section. Fix: none; section title only.
- Toast "Settings saved!" with a checkmark animation as the only feedback. Fix: inline "Saved" beside the control or in the Save row.
- Fake usage meters with gradient bars and sparkles on "Upgrade to Pro" at every row. Fix: one honest limit meter; upsell only when the limit is hit.

## Next.js App Router notes

- Layout: `app/(app)/settings/layout.tsx` renders the subnav (server) and `{children}`; each section is `settings/<section>/page.tsx` so URLs are linkable. Use `usePathname` in a tiny client `NavLink` for `aria-current`.
- Forms: server actions with `useActionState(action, initial)` returning `{ ok, fieldErrors, message }`; render errors next to fields and an error summary; `useFormStatus` for the pending label. Validate with Zod on the server; client validation is a convenience.
- Autosave controls: client component calling an action in `startTransition`, `useOptimistic` for the switch, "Saved" text driven by transition end, revert and message on failure.
- Dialogs as routes: `settings/team/@dialog/(.)invite/page.tsx` intercepts "Invite" so the dialog has a URL, back closes it, refresh opens the full-page version; `@dialog/default.tsx` returns `null`.
- Authorisation: check role inside each server action and data loader, not only in the layout (layouts are not re-evaluated on every client navigation). Re-auth: a server-set short-lived cookie `recent_auth`; if absent the action returns `{ requiresReauth: true }` and the client opens the step-up dialog.
- Billing: never store card data; link to the provider's hosted portal for card update, but show plan and invoices natively from the provider's API with `revalidateTag("billing")` after webhook events. Display money from integer minor units.
- API keys: create returns the secret once in the action result; do not put it in the URL or revalidate it into a page; store only a hash and prefix.
- Streaming: Billing page = shell instantly, invoices table in `<Suspense>` with a skeleton at final row height.
- `unsaved changes`: `beforeunload` listener in a client wrapper holding dirty state; Next router navigations need a confirm via an explicit Link handler since App Router has no route-change events.

```tsx
"use client";
import { useActionState } from "react";
import { saveProfile, type ProfileState } from "./actions";

const initial: ProfileState = { ok: false, fieldErrors: {}, message: "" };

export function ProfileForm({ name }: { name: string }) {
    const [state, action, pending] = useActionState(saveProfile, initial);
    return (
        <form action={action}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" defaultValue={name} aria-invalid={!!state.fieldErrors.name} />
            {state.fieldErrors.name && <p role="alert">{state.fieldErrors.name}</p>}
            <button type="submit">{pending ? "Saving" : "Save profile"}</button>
            {state.ok && <span role="status">Saved</span>}
        </form>
    );
}
```

See also: `bank-fintech.md` (cards, step-up auth), `back-office.md` (shop settings), `foundations/design-laws.md` (default effect: never preselect paid or sharing options).
