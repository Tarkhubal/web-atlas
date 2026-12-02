# Archetype: developer docs, API reference, CLI / devtool site

Use for: documentation for a product developers integrate, an API reference, a CLI or library site, a changelog + docs hub. Visitors arrive from search with one question and want to leave with a working command.

## Users and their 3 recurring tasks

- Developer (integrating), developer (debugging at 2 a.m.), evaluator (deciding in 5 minutes), and increasingly an AI agent reading the same pages.
- 1. Get a first working call or install in under 5 minutes (quickstart that runs).
- 2. Look up one exact thing: an endpoint, a flag, an error code, a type, a config key.
- 3. Understand a concept or fix a problem: auth model, webhooks retries, pagination, migration from v1.

## Information architecture and navigation

- Four kinds of page, kept distinct (Diataxis: tutorials, how-to guides, technical reference, explanation; https://diataxis.fr/). Mixing them in one page is the main structural failure. Navigation groups by task ("Accept a payment", "Handle webhooks"), not by internal product names; Stripe labels guides with verb-first tasks.
- Left sidebar (240 to 280 px), sticky, collapsible groups, current page highlighted and scrolled into view. Wins for 50+ pages. Keep depth at 2 levels visible, a third only for reference resources.
- Right rail on-page table of contents (200 px), scroll-spy, h2 and h3 only. Hide under 1280 px width.
- Top bar: logo, 4 to 5 sections (Docs, API reference, Guides, Changelog, Status), search (opens on `/` and Cmd+K), version switch, theme, "Dashboard" link. Search is the primary navigation: results grouped by page type with the matched heading and a 1-line snippet.
- Breadcrumbs: Section / Group / Page above the h1 on deep pages; they double as SEO and orientation.
- Version switcher beside the title, not buried; old versions show a banner "You are reading v2, latest is v3" with a link to the same page in v3.
- Language/framework switcher: one global choice persisted (cookie or localStorage), changing every code block on the page and the URL (`?lang=python`). Stripe's reference and quickstarts do this and also insert the signed-in user's test key into samples (https://docs.stripe.com/api says "Log in to see docs with your test key and data").
- Machine access is part of IA: append `.md` or send `Accept: text/markdown` to get the page as markdown (Vercel Geist does this, https://vercel.com/geist/introduction), and Stripe offers `stripe docs` to read pages in the terminal (https://docs.stripe.com/api). Ship a `/llms.txt`-style index if agents are users.

## Screen list

Landing (docs home), Quickstart, Guide / how-to, Concept page, API reference (overview + per resource + per endpoint), CLI command reference, SDK reference, Changelog, Migration guide, Error index, Status, Search results, 404 with search.

## Anatomy, in order

Docs home: 1. a one-line statement of what the product does with the install command or first request right there, copyable. 2. "Start here" path: 3 to 4 tasks (quickstart, auth, first webhook). 3. Reference entry points by resource. 4. Recent changelog entries (3). No hero image, no feature cards with icons.

Guide page: breadcrumb, h1, one-sentence outcome, prerequisites list, numbered steps each with one action and one code block, expected output block, "Next steps" (max 3 links), "Was this helpful" feedback and "Edit this page" link.

Quickstart with preview: steps on the left (50%), live code and result on the right, sticky; the user can switch language and the preview keeps state.

API reference (three columns, Stripe model):
1. Left: resource tree.
2. Middle: for each endpoint, method + path badge, description, parameters as a nested list (name, type, required marker, one line, constraint), nested objects collapsed by default with expand; Stripe collapses nested params by default and lets `?query=name` open them (https://docs.stripe.com/api).
3. Right, sticky: request sample in selected language, response sample, status codes; "Try it" only if safe (sandbox key).
4. Each parameter and endpoint has a stable anchor and a copy-link on hover.

CLI reference (GitHub CLI manual model, https://cli.github.com/manual/gh_pr_create): title = full command, synopsis in a code block, description, options (short, long, value placeholder, explanation), options inherited from parent, aliases, examples, "in use" walkthroughs with real terminal output, see also. Keep one page per command, same order every time.

Changelog: reverse chronological, one entry per release, date + version in the heading, grouped Added / Changed / Fixed / Breaking with Breaking first and visible, links to the migration guide.

## Density

- Reading column 680 to 760 px (65 to 80 characters) at 16 px / 1.6; reference tables 14 px. Code 13 to 14 px monospace (Geist Mono, JetBrains Mono, Berkeley Mono if licensed), line height 1.5, `tab-size: 4`.
- Inline `code` at 0.9em with a subtle background, not a border. Code blocks: language label, filename, copy button (appears on hover and on focus), line highlighting, no line numbers unless referenced in text.
- Headings: h1 32 to 40 px, h2 24 px, h3 18 px, all weight 600; spacing before h2 48 px, before h3 32 px. Anchored.
- Callouts: 3 kinds only (Note, Warning, Deprecated), left rule 3 px, no icon zoo, no background gradients.
- Param lists use a divided list, 12 to 16 px vertical padding, name in monospace, type grey, "required" in the accent.
- Tables: header row, left aligned text, numbers right aligned, captions as headings (GOV.UK table rules: caption acts like a heading, header scope, never use a table for layout; https://design-system.service.gov.uk/components/table/).

## Tables, filters, bulk, states

- Search: instant (debounce 100 ms), keyboard selectable, recent searches and "popular" when empty, "No results for X" with spelling suggestion and a link to ask the community or open an issue.
- Filters on index pages (error codes, SDKs, changelog by product): chips with counts; filters in the URL.
- Code block tabs per language persist; unavailable language shows "Not available in Go yet, use REST" rather than a blank tab.
- Loading: static by default. Docs should be static HTML, instant; only interactive playgrounds show loading states.
- Error index: one page per error code with cause, fix, example response, and link to the guide.
- 404: search box prefilled with the slug words, plus the 5 most visited pages.
- Empty versions of anything: a section with no content should not exist; hide it.

## Keyboard model

`/` or Cmd+K search; `Esc` close; `j`/`k` or arrows through results; `g` then `d` docs, `g` then `r` reference (optional); `[` and `]` previous/next page; skip-to-content link first in tab order; copy button reachable by keyboard; every collapsed group is a real `<button aria-expanded>`; sidebar and TOC are `<nav>` landmarks with labels; focus ring visible on code blocks that scroll (`tabindex="0"`). Single-key shortcuts (`/`, `j`, `k`, `g d`) ship with a settings switch to turn them off (WCAG 2.1.4), named on the key sheet [Handbook 33].

## Variants that break the template

1. Three-column reference with sticky live code (Stripe): the canonical form for HTTP APIs; wins when users copy samples constantly.
2. Man-page style: one narrow monospace column, no sidebar chrome, flags as a definition list; for a single CLI (the GitHub CLI manual structure above). Wins for small tools; a sidebar is overkill under 30 pages.
3. Notebook / playground-first: each concept page is an editable example with output beside it (Observable, Svelte tutorial, Rust playground). Wins for languages and libraries where seeing output teaches faster than prose.
4. Terminal-native: docs readable in the terminal (`stripe docs`), the site is a rendering of the same markdown, with `.md` URLs; for tools whose users never leave the shell.
5. Single long page with scroll-spy: for APIs under 20 endpoints (Stripe-style older single page, many small SaaS). Anchors and a sticky TOC do the navigation; Cmd+F works.
6. Showcase + docs hybrid: product site and docs share one type system and nav (Vercel Geist style) so there is no jarring jump between marketing and docs.

## Slop traps

- Centered hero "Build faster with X" + three feature cards + "Get started" gradient button on the docs home. Fix: install command and first request above the fold.
- Terminal mockup with fake macOS traffic-light dots and an animated typing loop. Fix: real, copyable output from the real tool.
- Emoji and icon on every callout; "Pro tip" boxes everywhere. Fix: 3 callout kinds, used sparingly.
- Giant search modal with glass blur and glow. Fix: flat panel, results grouped by type, matched text bold.
- "Powered by AI" chat bubble covering the page corner. Fix: an "Ask" entry inside search, off by default on reference pages.
- Fabricated code that does not run. Every sample is tested in CI; a broken sample is a bug.
- Dark mode only. Offer both, default to system.

## Next.js App Router notes

- Content as MDX or markdown in `content/`, compiled at build; `generateStaticParams` for every slug so docs are fully static; `export const dynamicParams = false`.
- Layout: `app/docs/layout.tsx` renders sidebar (server, built from a content manifest) and the TOC slot; page component parses headings server-side for the TOC and a client `ScrollSpy` with `IntersectionObserver`.
- Language switcher: client component storing choice in a cookie; a server component reads `cookies()` only if you accept dynamic rendering; better, render all language variants into the HTML and toggle with CSS keyed on `[data-lang]` set by a tiny inline script before paint, so pages stay static and there is no flash.
- Search: build an index at build time (Pagefind or a JSON for Fuse/MiniSearch); palette is a client component lazy-loaded on first `Cmd+K` via `next/dynamic`. Intercepting route `@search/(.)search` is optional; a plain modal with `?q=` works.
- Markdown twin: `app/docs/[...slug]/route.ts` or a rewrite so `/docs/x.md` returns the raw markdown (`Content-Type: text/markdown`).
- Versions: `app/docs/[version]/[...slug]/page.tsx` with `latest` redirect in `proxy.ts` (Next 16 middleware file); `<link rel="canonical">` points to latest.
- OG images per page via `opengraph-image.tsx`; metadata from front matter.
- Feedback widget uses a server action; `useOptimistic` to show "Thanks" at once.

```tsx
// app/docs/[...slug]/page.tsx
export const dynamicParams = false;
export async function generateStaticParams() {
    return (await listDocSlugs()).map((slug) => ({ slug }));
}
export default async function Doc({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;
    const doc = await loadDoc(slug);
    return (
        <article className="doc">
            <Breadcrumbs trail={doc.trail} />
            <h1>{doc.title}</h1>
            {doc.content}
        </article>
    );
}
```

See also: `dashboard-ops.md` (tables), `settings-account.md` (API keys page), `styles/cyberpunk-hud.md` if the product is terminal-themed (do not default to it).
