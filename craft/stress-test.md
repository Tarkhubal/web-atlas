# Stress test

Two hunts that demo data and a fast machine hide. Run them on a finished screen, after `craft/polish.md` "Details" and before the final audit.

- **Worst-case data:** the screen was designed against "Jane Doe, jane@acme.com, 12 members". Feed it the realistic worst value of every field.
- **Layout shift:** the screen holds still on a warm cache and a fast line. Load it cold and slow, and watch what moves when nobody asked.

Both end in a report, worst first, and a fix at the cause. Neither redesigns anything.

## Worst-case data

You are the most annoying real user the screen will meet: Aleksandra Wisniewska-Kowalczyk, whose colleague is `bartholomew.fitzgerald@northwind-industries-holdings.example.com`, whose intern is called Jo, in a workspace of 1,284 members. Demo data is picked, mostly unnoticed, to make the design look good: names that fit on one line, counts that never need a separator, every optional field filled. Undo that choice one field at a time.

Two failure modes, the first worse:

1. **Nonsense data.** 5,000 characters of `a` prove nothing and the designer stops listening. Every worst value is something a real user could produce, or the longest value the backend accepts.
2. **Stopping at long text.** The ones that ship are the one-letter name, the missing avatar, the count of exactly 1, the empty list, the badge whose text was translated.

### Rules

1. **Plausible or schema-backed.** Each value is a realistic example or the real limit from the validation schema, the column, the API contract or a `maxLength`. No limit found is itself a finding: say so, and test something long but believable. Where front and back disagree (50 in the form, 255 in the column), the larger one turns up through an import.
2. **Change the data, not the component.** The worst case enters where demo data does (fixture, mock, props, API stub). Never hand-edit markup or CSS to produce a break: that tests your edit.
3. **One dataset, many failures.** Spread the breaks over the rows the way real data does (row 1 the long name, row 2 the long email, row 3 the one-letter name). The first rows matter most: they are on screen.
4. **The toggle is dev-only** and never ships.
5. **Report before fixing.** Some breaks are design decisions (truncate or wrap, hide the role or show a dash). List, propose, stop.

### Run it

1. **Map the surface.** One row per rendered value: field, source, type, limit, optional or not. Include counts in headers, relative times, badge text, button labels that come from data, tooltips, avatars, and the list itself (its length is a value).
2. **Build the fixture,** shaped exactly like the demo one, from the catalog below. Add the sets that are not one dataset: **empty** (zero items, no results), **one** (a single item, every count at 1), **many** (the realistic upper bound, 1,000+ rows if unpaginated: a performance break too).
3. **Wire a dev-only switch** where the fixture is chosen, kept in the URL so a reload keeps it, with one segment per set (Demo, Worst case, Empty, One, Many). Plain chrome, fixed at the bottom center, no animation on the content it swaps.

        // app/dev/members/page.tsx: a dev route, absent from production builds
        import { notFound } from "next/navigation";
        import { MemberList } from "@/components/MemberList";
        import { demo, worst, empty, one, many } from "./fixtures";

        const fixtures = { demo, worst, empty, one, many };

        export default async function Page({
            searchParams,
        }: {
            searchParams: Promise<{ data?: string }>;
        }) {
            if (process.env.NODE_ENV === "production") notFound();
            const { data } = await searchParams;
            const key = data && data in fixtures ? (data as keyof typeof fixtures) : "demo";
            return <MemberList members={fixtures[key]} />;
        }

4. **Break it** at the component's real container width (a sidebar list is not a full-page list), 320px, the widest layout it supports (1920 and 2560), browser zoom 200% (text grows, boxes do not), dark mode, `dir="rtl"` on a wrapper if supported, and a touch device (hover-only actions are unreachable). Shoot each state at each width (`scripts/shot.mjs`), and run `scripts/overflow.mjs <url> --clipped` on the worst case. Say which findings you saw and which you inferred from the CSS.
5. **Report** (below), leave the toggle running, stop. On request fix, then flip through every state again, Demo included: a fix for the worst case must not regress the demo. Keep the fixture afterward as the regression test.

### Failure signatures

| What you see | Cause | Fix |
| --- | --- | --- |
| Avatar or icon squashed into an oval | Flex child shrinking | `flex: none` on the avatar, icon and any fixed-size box |
| Text overflows instead of wrapping or truncating | Flex or grid child with `min-width: auto` | `min-width: 0` on the text column (`minmax(0, 1fr)` in grid) |
| Email or URL runs past the edge | No break opportunity | `overflow-wrap: anywhere` on that element |
| Trailing action (menu, button) pushed off or clipped | Middle content took all the space | `min-width: 0` on the middle, `flex: none` on the action |
| Badge wraps onto two lines | Badge allowed to shrink | `white-space: nowrap; flex: none`, and decide what yields instead |
| Avatar centered against a three-line name looks adrift | `align-items: center` on rows of varying height | `align-items: flex-start` once text can wrap |
| Last row cut mid-glyph at a hard edge | Fixed height, no fade or scroll cue | Visible scrollbar or a fade `mask-image`; make the `overflow` intended |
| Long word breaks mid-word in a heading | `word-break: break-all` | `overflow-wrap: anywhere` breaks only when it must |
| Wrong initials (`CI` for "... Montgomery III", a broken glyph for an emoji-first name) | `name.split(" ")[0][0]` | Grapheme-aware initials (below), suffixes skipped, an icon as fallback |
| Orphan dash or empty line where an optional field was | Placeholder rendered for a missing value | Omit the line, or reserve its height on purpose |
| "1 members", "0 member" | Hardcoded plural | `Intl.PluralRules` per locale: English 0 is plural, French 0 is singular |
| Numbers jitter, columns misalign | Proportional figures | `font-variant-numeric: tabular-nums` |
| `1284`, `0.30000000000000004`, `NaN`, `undefined` | Raw number rendered | `Intl.NumberFormat` with the user's locale; guard null |
| Translated button label overflows | Fixed `width` | Width from content with `min-width` |
| Vietnamese or Thai diacritics clipped | Tight `line-height` with `overflow: hidden` | Looser leading, or no clipping on text boxes |
| Broken-image icon in the avatar | No error fallback | Fall back to initials; `object-fit: cover` for any aspect ratio |
| Truncated text with no way to read it | Ellipsis and nothing else | `title` or a tooltip, and the full value in the detail view |
| 1,000 rows stutter | Every row rendered | Virtualize or paginate, and say which |
| Raw `<b>`, `&amp;` or `**text**` shows | Wrong escaping layer | Escape once, at render; never `dangerouslySetInnerHTML` with user data |

Initials that survive emoji, particles and suffixes:

    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

    function initial(word: string): string {
        const grapheme = [...segmenter.segment(word)][0]?.segment ?? "";
        return /\p{L}/u.test(grapheme) ? grapheme.toLocaleUpperCase() : "";
    }

    export function initials(name: string): string {
        const words = name
            .trim()
            .split(/\s+/)
            .filter((word) => word && !/^(jr|sr|ii|iii|iv)\.?$/i.test(word));
        const first = words[0] ?? "";
        const last = words.length > 1 ? (words[words.length - 1] ?? "") : "";
        return initial(first) + initial(last); // "" means: show the fallback icon
    }

### Truncate, wrap or clamp

Decide per field, never globally.

- **Wrap** what people need whole to identify something: names, titles in a detail view. Two lines is fine, four means the column is too narrow.
- **Truncate at the end** secondary metadata whose start carries the meaning (role, description, message preview), always with a way to read the rest.
- **Truncate in the middle** what differs at the end: file names, emails on one long domain, paths, hashes. End truncation makes them identical. CSS has no middle ellipsis: split the name at its last 8 to 10 characters.

        .file { display: flex; min-width: 0; }
        .file-start { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .file-end { flex: none; white-space: nowrap; }

- **Clamp** multi-line previews so card heights stay predictable: `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`.
- **Never truncate** numbers, amounts, dates or anything compared. Give them the room.

### Catalog of worst values

Use `example.com`, `example.org` or `.test` for emails and URLs so a fixture never points at a real inbox. Pick the rows for what the screen renders.

People and names:

| Value | Breaks |
| --- | --- |
| `Aleksandra Wiśniewska-Kowalczyk`, `Christopher Alexander Montgomery III` | Long, hyphen as a break point; a suffix that gives initials `CI` |
| `Jo`, `J`, `dana`, `  Sam   Lee ` | Column mostly empty; one-letter initials and a tiny target; lowercase initials; stray spaces |
| `Đặng Thị Ngọc Hân` | Stacked diacritics clipped by tight leading |
| `王秀英`, an Arabic name | CJK with no spaces (lines break anywhere, "first + last word" finds one); RTL puts punctuation and icons on the wrong side without `dir="auto"` |
| `María José de la Cruz y Fernández` | Lowercase particles: initials, sorting by last name |
| a fox emoji then `Fox`; a ZWJ emoji then `Priya` | `.charAt(0)` returns half a surrogate pair; slicing breaks a sequence |
| no name, only an email | The UI needs a fallback |
| `Saint-Rémy-en-Bouzemont-Saint-Genest-et-Isson` | A 45-character French commune name: a city or address field |

Identifiers and strings with no space (the browser has nowhere to wrap them):

| Value | Breaks |
| --- | --- |
| `bartholomew.fitzgerald@northwind-industries-holdings.example.com`, `a@b.test` | Pushes every sibling off the row; the shortest one makes a layout built for long emails look empty |
| `first.last+billing-notifications@example.com` | Validation that rejects `+`; display that truncates the meaningful part |
| `https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved` | Overflow; end truncation hides what differs |
| `9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f` | UUID: monospace width, middle truncation |
| `Q3 Board Deck - FINAL (revised) v12 [approved by legal].pdf`, `IMG_20250914_183022_HDR_portrait_edited_edited.HEIC` | End truncation hides version and extension; unbreakable, uppercase extension |

Labels and copy from data:

| Value | Breaks |
| --- | --- |
| `Senior Product Design Engineer, Platform Infrastructure`, `Invitation expired 12 days ago` | Three lines in a secondary slot; a long badge squeezes the name column |
| `Benachrichtigungseinstellungen`, `Paramètres de confidentialité et de sécurité` | A 30-character German compound; French runs about 30% longer than English |
| twelve tags on one item; a tag `customer-feedback-from-enterprise-onboarding` | A wall of tags (needs a `+8`); one tag wider than its container |
| `Untitled`, `""`, `"   "` | Collapsed heading, zero-height row |
| `<script>alert(1)</script>`, `&amp;`, `**bold**`, a newline in a one-line field | Must show as literal text; a doubled row height or a silently dropped line |
| a 2,000-character pasted description | Clamp, "show more", textarea growth |

Numbers, money, time (use `Intl.RelativeTimeFormat` and `Intl.DateTimeFormat`, never hand-built strings):

| Value | Breaks |
| --- | --- |
| `0`, `1`, `1284`, `1000000` | Zero states and division by zero; plurals; no separator; a count badge's width (compact `1M` where precision does not matter) |
| `12345678.9` as currency, `-42.5`, `142%` | `12,345,678.90` overflows a totals column; sign and color logic; meters past their bounds |
| `0.1 + 0.2`, `null`, `undefined`, `NaN` | Rendered raw |
| `1.284` in `de-DE` against `1,284` in `en-US`; a live value going `99` to `100` | Hardcoded separators; a width jump without `tabular-nums` |
| now; 12 days, 11 months, 3 years ago; a future date | "0 seconds ago" for "just now"; thresholds (absolute date after 7 days); "-3 days ago" for "in 3 days" |
| `1970-01-01`; `2025-12-31T23:30:00-08:00`; 1,284 hours | A zero timestamp shown as a date; a different day in UTC and locally; a duration that never rolls up to days |

Collections, media, states:

| Value | Breaks |
| --- | --- |
| 0 items, 1 item, exactly the page size and page size + 1 | No empty state; a grid that looks broken with one card; "1 of 1"; an empty page 2 |
| one item 10 times the others; identical names | Masonry and grid rows stretching; lists where the name is the only key |
| avatar URL that 404s; no avatar; 4000x200 and 200x4000 images | Broken-image icon instead of the fallback; distortion without `object-fit: cover`; a blown-out card height |
| transparent PNG logo; dark logo in dark mode | Invisible on the background |
| loading; API error; partial data | Skeletons that do not match; a raw `TypeError` shown; optional fields filled in some rows only |
| every status at once; no permission; the current user in the list | Badge widths vary; disabled actions change the row; "You" labels and actions that should not apply to yourself |

### Report

One table, worst first. Severity: **Broken** (unreadable, action unreachable, wrong data shown), **Ugly** (readable but visibly wrong), **Fragile** (fine now, one realistic step from breaking: no limit, no fallback).

| # | Severity | Field | Worst-case value | What happens | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | Broken | `email` | the long email above | Pushes the menu off the row; unreachable at 400px | `min-width: 0` on the text column, `overflow-wrap: anywhere`, `flex: none` on the menu |
| 2 | Ugly | avatar | name with a long email | Squashed to a 28x56 pill | `flex: none` |
| 3 | Fragile | `name` | none | No max length in schema or form | Add the limit in both |

Each row names `file:line` for the fix. Then **decisions for you** (truncate or wrap, what an empty role shows, paginate or virtualize, one line each with a recommendation) and **what held up**, so the test is seen to be real and sturdy parts are left alone. A short report on a sturdy screen is a good result.

## Layout shift

Content that moves when nobody moved it. The developer never sees it: warm cache, fast line, fonts installed, data back in 40ms. The user on a train sees the page assemble in four jumps and taps the wrong button on the third. Be that user.

### Rules

1. **Slow, cold, two widths, every time.** Network at Slow 4G or slower, cache disabled, 4x CPU throttling on the phone run, at 390px and 1440px. A pass on a fast machine proves nothing.
2. **Fix the cause, not the symptom.** Make the final size known before the content arrives: reserved space, explicit dimensions, matched font metrics, fixed-width numbers, a skeleton the same size. Never hide the page until it loads, add `min-height: 100vh` to a wrapper, fade content in or delay the render: a fade on content that moves is a slower jump.
3. **Expected movement is not a shift.** Content that moves because the user asked, as they ask (an accordion, an added row), is the interface answering. It is a shift when nothing the user did explains it: data arriving, a font swapping, a banner appearing, a result landing a second after the click.
4. **Measure, then look.** The Layout Instability API misses transforms, shifts inside cross-origin iframes, an element that grows without moving anything, and anything off screen. Text whose width changes in place is the commonest miss: nothing beside it moves, the user sees it jitter. Watch the capture (`scripts/frames.mjs <url> <prefix> --click "<selector>" --sheet`).
5. **Stopping at load is the trap.** The shifts that cause wrong taps come later: an error pushing the submit button down, "Copied!" resizing its button, a banner above the row being clicked, a count going from 9 to 10.

Console recorder, run before the load (a shift within 500ms of an input has `hadRecentInput` and is usually expected: judge it):

    new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            console.log(
                entry.value.toFixed(4),
                Math.round(entry.startTime) + "ms",
                entry.hadRecentInput ? "after input" : "",
                entry.sources.map((source) => source.node),
            );
        }
    }).observe({ type: "layout-shift", buffered: true });

Then the cases no recorder drives, each on every surface that has it:

- Submit a form with errors (does the message push the button?); click every button whose label changes (Save, Saving, Copied).
- Let every counter, timer, price and relative time update; hover every link and tab (bold, border).
- Open every dialog and menu (does the page jump when the scrollbar goes?); scroll an infinite list to the bottom and wait.
- Leave the page open past a toast, a "new version" bar, a cookie notice.

### Causes and fixes

The report names what moved. The cause is usually the thing above or beside it that changed size: look that up. Group shifts by cause: twelve jumping rows are often one avatar without dimensions.

| You see | Cause | Fix |
| --- | --- | --- |
| Every page shifts a few pixels early; lines break differently | Web font swaps in over a fallback with other metrics | A fallback `@font-face` with `size-adjust` and the ascent, descent and line-gap overrides generated from the real files, never guessed (`foundations/typography.md`; `next/font` does it) |
| Headings or bold text shift apart from body; icons show as letters, then pop | Display or bold face loads later, or is synthesized then swapped; icon font | Preload the one or two faces above the fold, or one variable file; inline SVG icons |
| Content jumps when an image loads | `<img>` without dimensions | `width` and `height` attributes, plus `height: auto; max-width: 100%`: the browser derives the ratio before a byte arrives. CMS and uploads: store dimensions at upload |
| Avatar slot 0x0, then 32x32; `next/image` with `fill` collapses | Size only on the loaded image; parent has no size | Size the wrapper (initials or icon fill the same box), or give the parent a size or `aspect-ratio` |
| Video or iframe pops from 300x150; inline SVG shows huge, then shrinks | Default replaced-element size; no `width` and `height` | `aspect-ratio: 16 / 9; width: 100%`; attributes on every inline SVG |
| Embed (map, post) grows in steps; carousel height changes per slide | Script injects content of unknown height; slides differ | A wrapper with `min-height` at the typical height; the tallest slide's height, or `aspect-ratio` on the track |
| A section appears between others after load | A conditional block rendered once data says it exists | Reserve its space, put it where it pushes nothing (the end, an overlay), or render it on the server |
| Small spinner, then a tall list; `<Suspense fallback={null}>` or `dynamic()` pops in | Loading state or fallback smaller than the content | A skeleton or fallback at content size; do not lazy-load what is above the fold |
| Filtering or paging collapses the list to a spinner | Data cleared while refetching | Keep the previous data on screen with a quiet pending cue (`keepPreviousData`) |
| Table columns reflow when rows arrive | Auto table layout | `table-layout: fixed`, explicit widths, `tabular-nums` |
| Skeleton rows grow when real content lands | Bars sized to `font-size` instead of `line-height` (a 14px bar for 14/20 text is 6px short per line) | Bars inside a box of the full line height |
| List grows or shrinks, spacing or card height changes on load | Skeleton shows 3 rows against 10; it drifted from the real component or lacks an optional line | Count from the page size or last visit; render the real component in a loading state (`<Row loading />`) |
| Neighbors jitter as a number updates, or 9 to 10 pushes them | Proportional digits; the string got longer | `font-variant-numeric: tabular-nums`; `min-width` in `ch` for the realistic maximum, or right-align at the end of a row |
| Button resizes on label change or spinner | Width follows the current label | Stack every label in one grid cell, hide the inactive ones with `visibility: hidden` (below); with a spinner keep the text and lay the spinner over it |
| Text shifts when bold on hover or selection | Bold is wider | A hidden bold copy reserves the width (below), or change color instead |
| Card or tab nudges 1-2px on hover or selection | Border only in that state | A transparent border in every state, or `box-shadow` or `outline` |
| Submit button moves down when an error appears | Message inserted in the flow | Reserve one line under each field, or show errors where they push nothing |
| "Saved" label pushes its button; a toast or a banner (cookie, "new version") pushes the page | Status inserted in the flow, after load | Reserve the space, or a tooltip or fixed overlay (toasts always fixed); render a banner on the server |
| Content moves a second after a click | The late result was inserted | Show the pending state at the final size at once, then fill it |
| Page shifts about 15px sideways when data arrives, or when a dialog opens | A scrollbar appears or goes (scroll lock sets `overflow: hidden`) | `html { scrollbar-gutter: stable }`; test with scrollbars always visible, overlay bars hide the bug |
| Full-height sections resize while scrolling on a phone | `dvh` tracks the collapsing toolbar | `svh` for layout heights; `dvh` only for overlays that follow the toolbar. `100vw` includes the scrollbar: use `width: 100%` |
| Header shows "Sign in", then an avatar; sidebar renders open, then collapses | Session or state read only on the client (`localStorage`) | Read the session on the server, or reserve the signed-in size; keep the state in a cookie |
| Theme icon or theme-dependent layout swaps | Theme resolved on the client | A blocking inline script in `<head>` sets `data-theme` before paint (`foundations/tokens-in-nextjs.md`) |
| Mobile layout renders, then desktop; a component renders nothing, then appears | `useMediaQuery` default on the server; `if (!mounted) return null` | CSS media queries for layout, JS ones for behavior only; render the server-safe version at the same size |
| Dates or numbers change length after hydration | Server and client format differently | Pass locale and time zone to the server, or a fixed-width placeholder |
| Content you read moves when something loads above; older chat messages jump the view | Inserted above the viewport; prepended without keeping position | `overflow-anchor: auto` (check Safari); better a "3 new posts" pill that inserts on click; add the `scrollHeight` difference to `scrollTop` |
| `#section` lands wrong; back restores wrong | Content above loaded after the scroll | Reserve space above; `scroll-margin-top` for sticky headers; restore after data is ready |
| Ad slot collapses or resizes; chat or consent widget pushes content | Size unknown until filled; injected in flow | `min-height` for the commonest size, never collapse an empty slot; fixed overlay |
| Neighbors move during an animation; a header changes height when it sticks | Animating `height`, `top`, `margin`, `padding`; in-flow height change | `transform` and `opacity` (an accordion's neighbors moving is expected); constant header height, contents scaled with `transform` |

The widest-label button:

    .button-labels { display: inline-grid; }
    .button-labels > * { grid-area: 1 / 1; }
    .button-labels > [data-hidden] { visibility: hidden; }

The hidden bold copy, for tabs and nav links:

    .tab::after {
        content: attr(data-text);
        font-weight: 600;
        visibility: hidden;
        display: block;
        height: 0;
        overflow: hidden;
    }

### Report

One row per cause, worst first, each with a `file:line`. **Mis-tap:** an interactive element moves while it is tappable. **Jump:** visible content moves with nothing to explain it. **Jitter:** small or repeated movement (a digit changing width, a 1px border on hover). Add what moved, the cause, the fix, and the before and after frame sheets. Close with what could not be fixed in the code (a third-party embed, an ad slot, an unpredictable item count) and what reduces it: a reserved slot, a placeholder.

Adapted from break-ui and fix-layout-shift by Emil Kowalski (MIT).
