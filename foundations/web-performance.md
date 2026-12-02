# Web performance: build order, budget, measurement

How to build a page that still works when the script fails, how to set a speed budget, and how to measure it without fooling yourself. Image bytes, formats and `sizes` are in `image-production.md`; fonts, `next/script` and the one-line vitals thresholds are in `semantic-html.md` section 8; the accessible baseline is in `semantic-html.md` section 7. Sources: Jeremy Keith, *Resilient Web Design* (2016, CC BY-SA 4.0), Manczak (BTH thesis 2021), Bosnjak and Sakah (BTH thesis 2025), HHS Research-Based Web Design guidelines; Next.js 16 claims checked against `node_modules/next/dist/docs/` ("now").

## 1. Keith's three steps, mapped to Next.js 16

Run them for the page and again for every component. [Keith 110-112]

1. **Name the core function with the visitor's verb** (read, buy, book, compare), never the gesture (scroll, tap). Test: "which verb must survive?" The Boston Globe team accepted that many features break without JS, but "reading the news" is not one. [Keith 108]
2. **Deliver it with the simplest working markup**: a link or a form. Now: Server Components are the default and send real HTML with no client JS; a `<form action={serverAction}>` in a Server Component submits even before hydration or with JS off, and in a Client Component the submission is queued and hydrated first (`mutating-data.md`). `<Form>` from `next/form` gives GET search forms the same fallback. [Keith 91]
3. **Enhance in layers**, each layer a bonus. Order of cost: CSS, then native HTML features, then a small client island. Check the native feature before writing a script (`:hover` states, `required` and `pattern`, `<details name>`, `<dialog>`, `popover`, scroll-snap, `position: sticky`, `light-dark()`). [Keith 81]

- **Sliding scales, many levels not two**: map = address as text, static image, interactive map, distance from geolocation; navigation = list of links, disclosure, off-canvas; editor = textarea in a form, rich editor, autosave. [Keith 127-128]
- **Hijax**: build the form that posts and reloads, then intercept it. Now that is `useActionState` plus `useFormStatus` on the same form; never start from `onSubmit` plus `fetch`. [Keith 113]
- **Feature detection** asks "does it exist", never "which browser", and the enhancement has no `else`: `@supports`, `CSS.supports()`, `'popover' in HTMLElement.prototype`, `matchMedia('(hover: hover)')`. [Keith 105]
- **Failure model**: invalid HTML or CSS is skipped and the rest renders; one JS error stops the script. Put `error.tsx` per segment and `global-error.tsx` so a failed island leaves the baseline readable (`error.md`; the checklist names `global-error`). [Keith 80-81]
- **Support is not optimization**: every device gets the core, each browser takes as much of the rest as it can. QA scope: the P0 flow everywhere, polish in the three target engines. Visitors get 20 to 90 percent of what you built, so review three degraded states beside the happy path: no JS, no web font, a browser without a new CSS feature. [Keith 94, 106-108]
- **Everyone is a non-JS visitor until the script has downloaded**: HTML paints as it arrives, a script must be fully fetched first. The 2015 NASA relaunch needed about 3 MB of script before any news showed. Failures to expect: request fails, firewall or operator interferes, an extension injects script, the CDN is down. [Keith 90-91]
- **Do not pick the layout after load**: no JS width check, no fetch of per-device HTML. Manczak's server-based layout added 333 ms blocking time on a 0.7 MB page and paid only on a 24.3 MB page that `srcset` and lazy loading would have fixed. One HTML source, CSS queries for layout, `sizes` for bytes. Now: `headers()` for a user agent makes the route dynamic. [Manczak 37, 39]

## 2. The no-JS check

Part of the end-of-build gate (`research.md`).

- Block the scripts: Playwright `page.route('**/_next/static/**/*.js', r => r.abort())` (or the devtools "disable JavaScript"), then walk the P0 task. Pass when you can read the content, follow every nav link and submit the contact or order form.
- Also run it with CSS off (source order logical) and with fonts blocked (fallback readable, no shift).
- A control that needs JS to exist (a menu button, a tab) must not be the only way to a page: the links are in the HTML, the script only hides them.
- After lazy-loading or code-splitting a widget, recheck focus order, labels and a keyboard path; a dynamic import must not drop the skip link, alt text or visible focus. 43.7% of surveyed developers named speed against accessibility as a trade-off: it is not one. [Bosnjak 30, 35-36]

## 3. Core Web Vitals and Lighthouse

- **Field thresholds**, 75th percentile of real visits: LCP 2.5 s or less (poor above 4 s), INP 200 ms or less (poor above 500 ms), CLS 0.1 or less (poor above 0.25). `useReportWebVitals` from `next/web-vitals` reports TTFB, FCP, LCP, INP and CLS. [Manczak 26, 28; Bosnjak 35]
- **Lighthouse is a simulated lab run**: run it in incognito on `next build` then `next start`, never `next dev`, and pair it with field data (production checklist). It cannot measure INP: TBT is the lab stand-in.
- **Score weights (Lighthouse 10 and later)**: TBT 30, LCP 25, CLS 25, FCP 10, Speed Index 10. TTI is gone and FID became INP in 2024. Fix blocking time and layout shift before cosmetic load tweaks. [Manczak 29, weights verified by Opus]
- **Lab bands (mobile)**: FCP 1.8 s / 3 s, Speed Index 3.4 s / 5.8 s, LCP 2.5 s / 4 s, TBT 200 ms / 600 ms, CLS 0.1 / 0.25 (green under the first, red over the second). [Manczak 27-28]
- **The curve is log-normal over HTTP Archive data**: the 25th percentile maps to 50 and the 8th to 90 (the 10th in older versions), so a metric already green moves the score by about one point. Work only on orange and red metrics; 50 to 100 ms moved the score 0.2, so treat gaps that small as noise. [Manczak 23-24]
- **TBT** counts, for every task over 50 ms between FCP and TTI, the part above 50 ms (a 100 ms task counts 50). Keep main-thread tasks under 50 ms. [Manczak 28]
- **Budget block** (written in the Foundations step, before styling; synthesis, not from a source): LCP 2.5 s or less, TBT under 200 ms and CLS under 0.1 on the throttled mobile profile, a first-load JS figure, the count of images in the first screen. Content sites default to under 1 MB first load (`archetypes/institution-nonprofit.md`). 53.3% of surveyed developers optimize after features and 59.3% name time pressure as the blocker, so the budget is fixed first and measured every time. [Bosnjak 30-31]
- The old "under 100K per page" and "fewer requests" rules are replaced by this budget: under HTTP/2 and 3 what counts is critical-path bytes and render-blocking resources, not request count.

## 4. Measurement protocol

1. `next build && next start`, incognito, nothing else running.
2. Throttle to the "bad day phone": 150 ms round trip, 1.6 Mbps down, 750 kbps up, 4x CPU slowdown (about the slowest quarter of 4G and best quarter of 3G). On a fast machine the 4x is what makes TBT visible: never read TBT from an unthrottled run. [Manczak 21-23]
3. Clear storage and cache, hard reload, 5 runs per page per form factor, report the median, rerun anything off-pattern. Read the whole table before quoting a cell: one Speed Index of 12.9 s in Bosnjak's table was a server delay the authors discarded. [Manczak 22; Bosnjak 82]
4. Report LCP, TBT, CLS and first-load JS next to the visual gap. An award site that fails the budget is a reference for its look only; our page must meet it.
5. After any image change, re-measure TBT and INP, and compare screenshots at phone width and 1920 px: compressing 20 images cut desktop LCP from 10.0 to 5.3 s but the phone score fell 76.6 to 65.8 as blocking time rose to 4.7 s (cause not isolated), and accelerator proxies have broken layouts. [Manczak 35-36; Bosnjak 12-13]

## 5. Study numbers

- **Blind test, 30 people**, shop SPA under simulated 3G, three builds: all 30 ranked the fully optimized build first, 26 of 30 ranked the unoptimized one last. Lighthouse score 52 / 63 / 90, LCP 8.4 / 4.6 / 0.2 s, FCP 3.9 / 2.1 / 0.2 s, TBT 160 / 120 / 0 ms (unoptimized / moderate / full). Use it to justify the budget, not as a promise: each build bundles many techniques, the sample is friends and students, 0.2 s is a lab best case. [Bosnjak 18, 82]
- **Developer survey, N=32**: caching used by 68.8% and rated most effective by 43.75%; image optimization 34%; lazy loading, minification and SSR about 31% each. [Bosnjak 83]
- **Gallery of 20 photos, 24.3 MB** page, no `srcset`, no lazy loading: LCP 10.0 s, CLS 0.32 (phone) to 0.37 (desktop); cause of the shifts not isolated. [Manczak 33-36, 39]
- **Waiting** (HHS): up to 5 s rated good, over 10 s poor, long delays rated less interesting and harder to scan. Under 10 s an indicator is enough, up to about a minute a progress bar, beyond that say so and signal completion without interrupting. Bosnjak cites only "about 2 seconds" wait tolerance for simple lookups and gives no abandonment rate: never invent one. [HHS 14:6 p.158; Bosnjak 35]
- **Caching** now: files under `/_next/static/` are hashed, `public, max-age=31536000, immutable`; a static image import is hashed the same way; a `/public` path or remote image gets only `images.minimumCacheTTL` (default 14400 s, 4 h). Import the few photos that define the site. [Bosnjak 83; `cdn-caching.md`, `image.md`]

## 6. Perceived performance

- **CWV predict "page ready" poorly**: a cited crowdsourced study found readiness judgments followed total load time more than any single vital. Keep the budget and add two checks. [Bosnjak 13]
- **Filmstrip**: record the first 3 s on the throttled profile (devtools Performance, or Lighthouse's screenshot strip) and note the frame where the P0 content (site plan) is usable.
- **P0 readiness**: the LCP element should be the P0 content itself (menu of the day, hours, the form). Add `performance.mark('p0-ready')` when the P0 widget is interactive and read it in the same run. A cited industrial case used a custom "time to widget" that matched user feedback almost perfectly after 13 optimizations cut FCP by over 97%. [Bosnjak 13]
- **Streaming shell** (`streaming.md`): the static shell (h1, layout, fallbacks) goes in the first chunk with CSS, JS and font links, so the browser starts fetching at once. Keep the LCP element outside or above `<Suspense>`; give a fallback the dimensions of its content, or the swap shifts the page (CLS); each boundary is a hydration unit, so splitting slow sections helps INP.
- **Graphics last**: settle content, structure, interaction and navigation before colour and decoration, since graphics choices barely moved success rates or speed. [HHS 1:9 p.29]

## 7. Audit list for a slow page

Each with its Next.js 16 fix: everything eager (Server Components; `next/dynamic` for heavy islands, `ssr: false` only inside a Client Component); heavy libraries imported but unused, such as three.js, d3, gsap, Chart.js (`next experimental-analyze` from 16.1, or `@next/bundle-analyzer`); render-blocking scripts (`next/script` strategies: `afterInteractive` default, `lazyOnload` for idle); no font strategy (`next/font`); image space not reserved; timers never cleared, forced reflows, unused keyframes and CSS. [Bosnjak 50-52; `package-bundling.md`, `lazy-loading.md`, `scripts.md`]
