# Footers and endings

The end of a page is where a reader who finished decides what to do. It has three jobs: finish the argument, give a way forward, and be a working sitemap. Do the jobs in that order and cut everything else. No kicker labels above footer column titles; plain headings. Pair with `navigation.md` (the footer repeats the header links) and `craft/polish.md`.

## 1. The last CTA: restate, do not shout
The closing section repeats the single main action in the words of the page's own promise, once, with one secondary at most. Why: a reader at the bottom has the context; the CTA should name the outcome. Use on any page that has a primary action. Not when the page's last element is the form itself (then the form is the ending).
Slop trap: a full-width gradient band with "Ready to get started?" and two buttons. Instead: a sentence from the product's own nouns, the action, and one line of reassurance that is true.
Reference: https://linear.app ends on "Built for the future. Available today." with "Get started" and "Contact sales"; https://deltacafes.com/en ends on a question plus one action ("Which coffee is right for you?", "Take the Quiz").
```css
.closing { display: grid; grid-template-columns: [full-start] minmax(var(--gap), 1fr) [c-start] minmax(0, 60rem) [c-end] minmax(var(--gap), 1fr) [full-end]; padding-block: clamp(4rem, 12vw, 10rem); }
.closing > * { grid-column: c; }
.closing h2 { font: 500 clamp(2rem, 1rem + 5cqi, 5rem)/1.02 var(--display); text-wrap: balance; max-inline-size: 16ch; }
```

## 2. The end is the form
For conversion pages the ending is the actual form (email, contact, booking) at display size, not a link to a form. Why: zero steps. Use for a single field or 3 to 4 fields. Real `<label>`s, 44px controls, errors in text, `autocomplete` values. Reference: https://stripe.press ends with a "Get updates" email sign-up and an unsubscribe note above the legal row.

## 3. Next, not just back to top
End an article, case or project with the next item: title, one line, link. Why: keeps the thread and gives a path. Use on any sequence (case studies, chapters, docs). Pair with a visible "Back to top" link only on long pages (keyboard users benefit); do not use a floating button.
```css
.next { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 2rem; padding-block: 4rem; border-block-start: 1px solid var(--line); }
.next a { font: 500 clamp(1.5rem, 4cqi, 3.5rem)/1.1 var(--display); text-decoration: none; }
.next a:hover, .next a:focus-visible { text-decoration: underline .06em; text-underline-offset: .15em; }
```

## 4. Sitemap footers
The footer lists every top-level page and the key children, in columns with plain headings. Why: a visitor at the bottom has no header in view; this is the second navigation. Use for 8+ pages. Not for one-page sites (4 links in a row is enough).
References:
- https://www.are.na: four columns (Discover, Product, Company, Support), app badges, legal row with Terms, Privacy, DMCA, Colophon, then a closing bar with logo and log in.
- https://artemiilebedev.com: a "sitemap" block that repeats the navigation, then a tagline ("make meaning, not noise."), locations, a live clock and social links.
- https://www.pentagram.com: minimal: socials, newsletter, careers, privacy, "1972 - 2026".
- https://deltacafes.com/en: columns, legal links, contact lines, copyright and a "Made by" credit.
```css
.sitemap { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 2rem 3rem; }
.sitemap h2 { font: 600 1rem/1.2 var(--ui); margin-block-end: .75rem; }
.sitemap ul { list-style: none; padding: 0; display: grid; gap: .5rem; }
.sitemap a { display: inline-block; padding-block: .25rem; } /* target height */
```
Use `<nav aria-label="Footer">` and lists, not a div soup. Keep the order of the header. Group by task, not by org chart: a map that does not mirror the visitors' structure loses its value [HHS 7:7 p.85]. It is the second way to find a page (Multiple Ways, 2.4.5) [Handbook 65]. Give it a fixed "Contact and help" block that never moves per template (Consistent Help, 3.2.6) [Handbook 48]. Legal links last, in a bottom row separated by spacing not rules.
Slop trap: five columns of Product/Company/Resources links invented to look complete, plus social icon row with no accessible names. Only list real pages.

## 5. Colophon
A short paragraph or page saying how the site was made: typefaces (name and designer), tools, license of photos, who built it, a year. Why: credits are a real signature; photo credits are also a license duty. Use on any site that uses licensed photos or distinctive type. Reference: https://www.are.na notes it is set in Areal by Dinamo and links a Colophon in the legal row; https://deltacafes.com/en credits the studio ("Made by Büro").
Include for every site: photo credit (author, license, source URL) as specified by the project rule; link `/credits` or `/colophon` from the footer.
```html
<footer>
    <p>Set in Newsreader and Inter. Photographs: A. Name, CC BY 4.0, via Wikimedia Commons. Built with Next.js.</p>
</footer>
```

## 6. Footer with a live fact
A real clock in the studio's time zone, a "last deployed" date, a real status, a count of items. Why: shows the site is alive, one signature detail. Use one only. Update with `Intl.DateTimeFormat` in a tiny client component; render a static server value first to avoid hydration mismatch and give `aria-hidden` or `role="timer"` care (do not announce every second).
Reference: live clocks in the footers of https://artemiilebedev.com (CEST) and https://www.unbelievablycrap.com (GMT+3).
```tsx
"use client";
import { useEffect, useState } from "react";

export function LocalTime({ zone }: { zone: string }) {
    const [now, setNow] = useState<string>("");
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", { timeStyle: "medium", timeZone: zone });
        const tick = (): void => setNow(fmt.format(new Date()));
        tick();
        const id = window.setInterval(tick, 1000);
        return () => window.clearInterval(id);
    }, [zone]);
    return <time aria-hidden="true" suppressHydrationWarning>{now}</time>;
}
```
Visually pair it with its label ("Belgrade") in text so the number is not meaningless.

## 7. Big type footers, done right
A giant wordmark or sentence at the bottom is a sign-off, not a sitemap. It works when:
- It is the real name or one sentence from the product, not a repeated slogan.
- It scales with the container and never causes horizontal scroll: `font-size: clamp(3rem, 18cqi, 20rem); line-height: .8; letter-spacing: -.04em;` on a `container-type: inline-size` footer.
- Lines of real links sit above it at normal size; the big type is decorative duplicate content: mark it `aria-hidden="true"` if it repeats the site name, so screen readers do not read it twice.
- It may be cropped by the viewport bottom: `overflow: clip` on the footer, text `translate: 0 12%`. Never crop to the point the word is unreadable; test with the real word at 320, 768, 1440 and 2560 widths.
- Color: one solid colour at 4.5:1 or, if purely decorative, 3:1 against the background; never gradient fill.
- Motion: none by default; an optional entry via `view()` under `prefers-reduced-motion: no-preference` only.
```css
.footer { container-type: inline-size; overflow: clip; padding-inline: var(--gap); }
.footer__word { font: 600 clamp(3rem, 20cqi, 22rem)/.8 var(--display); letter-spacing: -.045em; margin-block: 2rem -.08em; user-select: none; }
@supports (text-box: trim-both cap alphabetic) { .footer__word { text-box: trim-both cap alphabetic; margin-block: 2rem 0; } }
```
Slop trap: 200px outlined text with a gradient and a hover blur that repeats the brand name already in the header, sitting on top of unusable link columns.
Sizing check for a word of N characters: at `20cqi` per `N` characters, roughly 0.55 em per glyph, the word fits when `N * 0.55 * 20cqi <= 100cqi`, so keep `N <= 9`; use `font-size: calc(100cqi / (N * .58))` for a longer word. Measure with the real font.

## 8. Reveal footer (sticky behind content)
The footer sits fixed behind the page and is uncovered at the end. Why: a theatrical ending for a short page. Costs: needs a known footer height, breaks on small windows and zoom, and hides footer content from keyboard focus until uncovered. Use only for non-essential footers (big type, no links), never for a sitemap. Skip it under `prefers-reduced-motion`.

## 9. Legal and small print
One row: copyright with year, legal links (Terms, Privacy, Cookies), a language switch if any. Static year via the build, not `new Date()` on the client; on a site rarely rebuilt a year several years old makes visitors doubt the content, so render it in a server component. Content pages show "last updated" in `<time datetime>`; a changing section gets a "what is new" entry, and archived content keeps its permalink with a label [Trust 34; Jackson 45-46]. Sans serif at 13 to 14px with 4.5:1 contrast. Cookie preference link in the legal row when consent is required.

## Choosing the ending
| Page | Ending |
|---|---|
| Marketing home | Restated CTA (1), sitemap (4), small print (9) |
| Product with a sign-up | The form (2) then sitemap |
| Studio or portfolio | Next project (3), contact line, colophon (5), live fact (6) |
| Editorial site | Next article, newsletter form, sitemap, colophon |
| One-page site | Contact lines, colophon, small print |
| Brand-led, short | Big type sign-off (7) above a compact link row |

## Checks
- Last focusable element is reachable by Tab and the page does not trap focus.
- Footer links have 24px minimum targets (WCAG 2.2) and visible `:focus-visible`.
- Every footer link goes to a real page.
- 320px: columns stack, nothing clipped except the intended big-type crop.
- Print stylesheet optional: show URL after links with `a[href^="http"]::after { content: " (" attr(href) ")"; }`.
