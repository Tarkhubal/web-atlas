# Typography: scales, fluid sizing, measure, pairing, fonts, loading

Type does most of the work of a site. A site that looks generated almost always has one problem here: a single family at default weights, a scale chosen by feel, headings and body at the same line-height, and a measure that runs the full container. Fix the system before choosing a face. Starting values for a quick pass live in `craft/unslop-tokens.md`; this file is the deeper system.

## 1. Sources and what they agree on

- Butterick, Practical Typography (practicaltypography.com, read): body 15-25px on the web; line spacing 120-145% of size; line length 45-90 characters including spaces (or 2-3 lowercase alphabets, 2.31 in his example); kerning on; real small caps only; 5-12% letterspacing on all caps and small caps (`letter-spacing: 0.05em` to `0.12em`); lowercase normally needs none; one first-line indent of 1-4x the size OR 4-10pt space between paragraphs, never both; always hyphenate justified text; headings: the smallest visibly different size, at most three levels, no all caps, no underline, space above and below is the best emphasis.
- Bringhurst (via the Jacobian summary, https://jacobian.org/2008/nov/21/typography-rhythm-proportion/): 45-75 characters per line is satisfactory for a single column, 66 ideal; most text needs positive leading; longer measures need more lead. HIG agrees: loose leading for wide columns, tight only where height is constrained and never for three or more lines.
- Apple HIG (typography page, read): default 17pt / minimum 11pt on iOS; avoid Ultralight, Thin, Light; system fonts blend Text and Display designs along a continuous optical-size model.
- Tension to resolve: Butterick says do not size headings with a modular scale, trust the eye; Brown and Utopia say a scale gives harmony. Use the scale for the whole system and then adjust hero or display by eye. A scale is "educated suggestions" (Brown).

## 2. Scales

Ratios: minor second 1.067, major second 1.125, minor third 1.2, major third 1.25, perfect fourth 1.333, augmented fourth 1.414, perfect fifth 1.5, golden 1.618. Choose by density:

| Archetype | Mobile ratio | Desktop ratio | Base |
| --- | --- | --- | --- |
| App, dashboard, docs | 1.125-1.2 | 1.2-1.25 | 14-16px |
| Marketing, product | 1.2 | 1.25-1.333 | 17-20px |
| Editorial, studio, portfolio | 1.25 | 1.333-1.5 | 18-22px |
| Poster/display hero | 1.333 | 1.5-1.618 | 18px |

Tim Brown (alistapart.com/article/more-meaningful-typography): pick the body size first (the size where the chosen face looks crispest), then the ratio; add a second "important number" (a media width, a display size) and build a double-stranded scale from two bases; round and break the scale where the eye says so. Every Layout (every-layout.dev/rudiments/modular-scale/): `--ratio: 1.25; --s1: calc(var(--s0) * var(--ratio));` and `pow(var(--ratio), 3)` once available. Prefer the Utopia output below, which is the same idea made fluid.

## 3. Fluid type with Utopia

Utopia (utopia.fyi) defines one type scale for a small viewport and one for a large one and interpolates with `clamp()`. The formula (reproduced and checked against the calculator output):

```
slope        = (maxSize - minSize) / (maxViewport - minViewport)
intercept    = minSize - slope * minViewport
size         = clamp(minSize, intercept + slope * 100vw, maxSize)   (sizes in rem, slope*100 in vw)
```

Verified output, viewport 360-1240, step 0 = 18px to 20px, ratio 1.2 to 1.25:

```css
:root {
    --step--2: clamp(0.7813rem, 0.7736rem + 0.0341vw, 0.8rem);
    --step--1: clamp(0.9375rem, 0.9119rem + 0.1136vw, 1rem);
    --step-0: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem);
    --step-1: clamp(1.35rem, 1.2631rem + 0.3864vw, 1.5625rem);
    --step-2: clamp(1.62rem, 1.4837rem + 0.6057vw, 1.9531rem);
    --step-3: clamp(1.944rem, 1.7405rem + 0.9044vw, 2.4414rem);
    --step-4: clamp(2.3328rem, 2.0387rem + 1.3072vw, 3.0518rem);
    --step-5: clamp(2.7994rem, 2.384rem + 1.8461vw, 3.8147rem);
}
```

That is 18-20px body, 22-25 for step 1, 26-31 step 2, 31-39 step 3, 37-49 step 4, 45-61 step 5.

Rules:
- Always `rem` plus `vw` in the middle term, never `vw` alone, so browser zoom and user font size still scale the text (WCAG 1.4.4, 200% resize).
- Tablet and desktop get a bigger ratio, not just bigger numbers: that is where the hierarchy gains drama without making mobile headings overflow.
- Hero display can leave the scale: `font-size: clamp(2.75rem, 1.2rem + 7vw, 7.5rem)`, with `line-height: 0.95-1.05` and `letter-spacing: -0.03em`. Keep a max so a 4K screen does not produce a 20vw headline.
- Do not make small UI text fluid (labels, captions, table cells, buttons): they stay 12-16px fixed in `rem`.
- Utopia generates `--space-*` from the same scale; see grid-and-space.md.
- Slop trap: `font-size: clamp(2rem, 5vw, 4rem)` copied everywhere, one clamp for h1, nothing for the steps between. Define the whole ladder once.

## 4. Measure and rag

```css
.prose { max-inline-size: 65ch; }                 /* body, 60-70 */
.prose-wide { max-inline-size: 75ch; }            /* absolute ceiling, needs leading 1.6-1.7 */
h1, h2, h3 { max-inline-size: 24ch; text-wrap: balance; }
p, li { text-wrap: pretty; }
```

- `ch` is the width of "0", slightly narrower than an average letter, so `65ch` gives roughly 70-75 real characters. Use `60ch` for 66 characters.
- `text-wrap: balance` applies to blocks of at most 6 lines in Chromium and 10 in Firefox (MDN); use it on headings, pull quotes, card titles. `text-wrap: pretty` avoids orphans on paragraphs at a small layout cost. Baseline since October 2024.
- Studies: reading was fastest at 75-100 characters per line, people preferred about 50, and about 20 reliably slowed reading [HHS 6:9 p.76]. So 60-70 for comfort, 80-90 acceptable for reference text, and a column of continuous text under about 40 characters is the real fault. Cards and sidebars may run 30-45 for short text; labels and UI text are exempt.
- Add `hyphens: auto` with a correct `lang` on `<html>` for justified or narrow columns; turn it off in headings.
- Alignment: left-aligned is the default for UI, narrow columns and plain-language pages (WCAG 1.4.8, AAA, forbids full justification); justification is an editorial exception with hyphens and a wide column. Never centre more than two lines. [ustwo 71, Handbook 93]
- Phones: a paragraph block runs about 3 to 5 lines; split longer ones with a heading, a list or a diagram (low-literacy readers skipped paragraphs over 3 lines). From three or four points a numbered list beats bullets: the number carries order and a place to resume. [ustwo 59, 60; HLO 11]
- Truncation hides information: wrap titles on cards and list rows; if a clamp is needed use `line-clamp` at 2-3 lines with the full text reachable (expand, detail page). A hover tooltip does not read truncated text on touch. [ustwo 74]
- Define a term or acronym in the sentence at first use (SIRET, RGPD, DPO); `<abbr title>` is an extra only, because touch users cannot hover. [ustwo 61, HLO 31]

## 5. Leading, tracking, weight

| Role | Size | line-height | letter-spacing | Weight |
| --- | --- | --- | --- | --- |
| Hero display | 56-120 | 0.95-1.05 | -0.03 to -0.04em | 400-600 |
| H1 | 36-56 | 1.05-1.15 | -0.02em | 500-650 |
| H2 / H3 | 24-36 | 1.15-1.25 | -0.01em | 500-650 |
| Body | 16-20 | 1.5-1.6 (1.65-1.7 on a long measure) | 0 | 400 |
| Small, caption | 12-14 | 1.4-1.5 | +0.01em | 400-500 |
| ALL CAPS run (button, table head) | 11-13 | 1.2 | +0.05 to +0.12em | 500-600 |

- Unitless line-heights only. Leading shrinks as size grows; a heading inheriting the body's 1.5 is the commonest tell (see `foundations/design-tips.md` tip 6).
- Long-form body on plain-language and public-service pages: line-height 1.5 or more on a left-aligned column under 80 characters [Handbook 93]; elsewhere short blocks may sit in Butterick's 1.2-1.45. Gap between paragraphs in long reads is 1 to 1.5 `lh`, UI text blocks 0.5-1 `lh` [ustwo 70].
- Light weights (300 and below) only above 24px and on sufficient contrast; Apple warns against them small.
- Emphasis: bold or italics on one or two words, never a run; all-caps runs, long italics and underlines hurt letter-shape recognition (dyslexic and low-vision readers), and varied weights through a block of prose cut reading speed by nearly 20% in one study. Underline stays for links; caps only for short tracked labels. [ustwo 72, HHS 15:4, 11:6]
- Myth: no reliable speed or preference difference between Times New Roman, Georgia, Arial, Helvetica and Verdana at 12pt [HHS 11:5]. Choose the body face for tone and accented glyphs; do not add safe-font lists, "sans is more accessible" or a fixed minimum in points.
- Never track lowercase body text positively "for style".
- Caps with tracking is for buttons, table headers and badges. Never as a small tag above a heading (user rule).
- Accented capitals (É, Ê, À) rise above the cap height: a caps run at 1.2 inside `overflow: hidden` (the usual ellipsis trio) cuts them, so "ARRÊTÉ" reads "ARRETE". Give the clipped element `line-height: 1.5` and `margin-block: -0.15em` to keep the box size (a game-server status badge, 2026-11-28). Check any clipped caps label with a French word in it.
- Some data faces draw a very narrow word space (Hubot Sans: 0.18em): a sentence set in them reads as run-together words ("312,0 Gosur 1,0 To"). Fix it once in the token, not per rule: a space-only face leads the stack, its metrics matched to the real face so no line box moves (measure the real face with canvas `fontBoundingBoxAscent/Descent` at 100px):

```css
@font-face {
    font-family: 'Data Space';
    src: local('Arial'), local('Helvetica'), local('Roboto'), local('Liberation Sans'), local('DejaVu Sans');
    unicode-range: U+0020;
    size-adjust: 125%;          /* Arial's 0.28em space becomes 0.35em */
    ascent-override: 87.2%;     /* 109% / 1.25: Hubot Sans ascent once scaled */
    descent-override: 25.6%;    /* 32% / 1.25 */
    line-gap-override: 0%;
}
:root { --font-data: 'Data Space', var(--font-face-data), sans-serif; }
```

  The space face becomes the element's "first available font" (the first whose range holds U+0020), which is why the overrides matter. Check there is no second definition of the token later in the cascade (one project had one in its app shell stylesheet that won silently).
- Dark mode: text can look heavier-bright (halation); drop weight one step (450 instead of 500 in a variable font) or reduce the text lightness slightly. A long reading page in a dark style offers a light theme and keeps body weight and contrast up (`color-systems.md` section 6).

## 6. Optical sizes and variable fonts

Variable fonts carry axes. Standard ones map to CSS properties: `wght` to `font-weight`, `wdth` to `font-stretch: 75%-125%`, `opsz` to `font-optical-sizing: auto` (default; browser sets opsz from font-size), `slnt` to `font-style: oblique Ndeg`. Custom axes (SOFT, WONK, GRAD, CASL, MONO) only through `font-variation-settings: "SOFT" 100`, which overrides all axes it does not name, so set them together in one declaration per rule.

Axes of faces in the Google catalog (checked against fonts.google.com/metadata/fonts):
- Fraunces: opsz 9-144, wght 100-900, SOFT 0-100, WONK 0-1.
- Newsreader: opsz 6-72, wght 200-800. Source Serif 4: opsz 8-60. Literata: opsz 7-72. Bodoni Moda: opsz 6-96, wght 400-900.
- Playfair (the 2.0 family, not "Playfair Display"): opsz 5-1200, wdth 87.5-112.5, wght 300-900.
- Inter: opsz 14-32, wght 100-900. DM Sans: opsz 9-40, wght 100-1000. Bricolage Grotesque: opsz 12-96, wdth 75-100, wght 200-800.
- Archivo: wdth 62-125. Anybody: wdth 50-150. Mona Sans and Hubot Sans: wdth 75-125, wght 200-900. Recursive: CASL, CRSV, MONO, slnt, wght. Roboto Flex: ten axes (GRAD, XOPQ, YTLC...).

Why opsz matters: at display size an optical-size axis tightens spacing, thins hairlines and sharpens contrast (Fraunces at 144 is very different from 9); at text size it opens spacing and thickens strokes. A static display face used at 14px looks spindly. Trap: with `next/font/google`, only `wght` is downloaded unless you pass `axes: ['opsz']` (Next docs). Without it `font-optical-sizing` silently does nothing.

Other CSS to set once in base:
```css
body {
    font-kerning: normal;
    font-synthesis: none;                 /* no fake bold or italic */
    font-variant-ligatures: common-ligatures;
    text-rendering: optimizeLegibility;   /* harmless; kerning is already on */
}
.num { font-variant-numeric: tabular-nums slashed-zero; }   /* tables, prices, counters */
.old { font-variant-numeric: oldstyle-nums; }               /* running text in serif */
```
- `font-feature-settings: "ss01"` etc. only for known stylistic sets of the chosen face.
- `text-box: trim-both cap alphabetic` trims the half-leading above caps and below the baseline so a heading or button label aligns optically to the grid and centers truly in a pill. Baseline "newly available" since August 2026 (MDN); wrap in `@supports (text-box: trim-both cap alphabetic)`.
- `hanging-punctuation: first` for pull quotes (Safari only; harmless elsewhere).

## 7. Pairing method

1. Decide the roles: one **voice** (display, used big and rarely), one **workhorse** (text and UI), optionally one **mono** for figures and code. Three families maximum; one family with several optical sizes is often the strongest choice.
2. Contrast on one axis only: serif vs sans, or wide vs narrow, or geometric vs humanist, or 1960s vs 2020s. If two faces differ in everything it reads chaotic; if they differ in nothing (Inter + Roboto) it reads like a mistake.
3. Agree on x-height and color: set the same sentence at the same size, compare lowercase height; adjust the secondary face's size by 2-6% with `font-size-adjust` (supported broadly) or a scale factor.
4. Test at the two extremes: a 64px headline and a 14px caption, plus real numerals and the longest real title.
5. Check licensing, weight count and file size: one variable woff2 per family, 30-120KB each. More than two variable files is the budget limit for a landing page.

Pairings that hold up (judgment calls, all free, check x-height by eye): Fraunces + Instrument Sans (warm editorial); Newsreader + Geist (calm tech-editorial); Gloock (hero only) + Inter or Geist (studio); Bricolage Grotesque + IBM Plex Mono (playful product); Source Serif 4 + Public Sans (institutional, accessible); Playfair + Hanken Grotesk (luxury, restrained); Space Grotesk + Space Mono (retro-tech; use sparingly, it is a tell); Gambetta + General Sans (Fontshare, soft editorial); Cabinet Grotesk or Clash Display alone with Satoshi text (bold brand, Fontshare).

## 8. Curated free fonts

Licenses: Google Fonts catalog entries are SIL OFL 1.1 (free for commercial use, self-hostable, no resale of the font file alone). Fontshare "ITF FFL" families are free for personal and commercial use per Fontshare; read the license on each font page before shipping and self-host the files (no third-party stylesheet). Source key: GF = `next/font/google`; FS = download from fontshare.com and load with `next/font/local`; "axes" = axes available beyond `wght`.

**Neutral, precise, technical** (UI workhorses)
- Inter (GF; opsz) the safe default and the first tell; use with tight display tracking.
- Geist and Geist Mono (GF; Vercel, wght only) clean, slightly squared.
- IBM Plex Sans (GF; wdth), Plex Mono, Plex Serif (GF) a coherent super-family with engineering character.
- Hanken Grotesk (GF) friendly neutral; Public Sans (GF) institutional, very legible; Host Grotesk (GF) slightly quirky neutral.
- Mona Sans (GF; wdth 75-125) GitHub's variable family, good display widths. Atkinson Hyperlegible Next (GF) designed for low vision; use where legibility is the brand.
- Switzer (FS) and Supreme (FS) Swiss-flavored neutrals.

**Warm, friendly, human**
- Instrument Sans (GF; wdth) soft grotesque. DM Sans (GF; opsz). Figtree (GF). Albert Sans (GF). Rethink Sans (GF). Onest (GF).
- Satoshi (FS) and General Sans (FS) geometric-humanist, very current. Outfit (GF) geometric, rounded feel. Lexend (GF) reading-proficiency tuned.

**Characterful grotesques and display sans**
- Bricolage Grotesque (GF; opsz, wdth) ink-trap quirks at large sizes. Schibsted Grotesk (GF). Familjen Grotesk (GF). Epilogue (GF). Space Grotesk (GF).
- Funnel Display (GF) high-contrast display sans. Cabinet Grotesk (FS). Clash Display and Clash Grotesk (FS). Archivo (GF; wdth 62-125) from condensed to expanded in one file.
- Syne (GF) wide extreme weights, art-gallery feel. Unbounded (GF) rounded wide, game or crypto feel. Anybody (GF; wdth 50-150) for motion with width.

**Editorial and literary serifs**
- Fraunces (GF; opsz, SOFT, WONK) wonky old-style, the most expressive free variable serif. Newsreader (GF; opsz) journalism-grade text and display.
- Source Serif 4 (GF; opsz), Literata (GF; opsz, designed for long reading), Lora (GF), Crimson Pro (GF), EB Garamond (GF), Spectral (GF).
- Banned: Instrument Serif (the user's rule, 2026-11-30). Its condensed italic is the serif every generated landing page reaches for; take Gloock, Young Serif or a Fontshare serif instead.
- Young Serif (GF; single weight, warm), Gloock (GF; high-contrast display), DM Serif Display (GF).
- Playfair (GF; opsz, wdth) and Bodoni Moda (GF; opsz) for fashion and luxury; the older Playfair Display is the overused one.
- Fontshare serifs: Gambetta, Sentient, Erode, Zodiak, Boska, Gambarino, Recia (FS; warm, contemporary, several variable).

**Monospace**
- JetBrains Mono (GF), IBM Plex Mono (GF), Geist Mono (GF), DM Mono (GF), Fragment Mono (GF), Martian Mono (GF; wdth 75-112.5), Space Mono (GF), Sono (GF; MONO axis blends proportional and mono).
- Banned: Overpass Mono (rejected on an internship site, 2026-11-29: offer numbers and tool lists set in it read as a debug console).
- Mono is for code, a terminal or a world whose object is typed (a logbook, a ticket). Never for metadata on an ordinary page: ids, dates, "published 2 days ago", tool lists. Those take the body face, `font-variant-numeric: tabular-nums`, one step smaller and muted, because they are not what the reader came for. `scripts/check.mjs` flags a `*_Mono` import and mono outside `code`.

**Expressive display, use once per site**
- Climate Crisis (GF; YEAR axis melts the letterforms), Bagel Fat One, Caprasimo, Abril Fatface, Bowlby One (GF; heavy poster faces), Array and Nippo (FS; techno display), Roboto Flex and Recursive (GF; many axes, for typographic play).

Avoid as a lone choice: Inter, Poppins, Montserrat, Roboto, Playfair Display, Space Grotesk, Syne alone with the same layout: each is correct and each is the default of generated sites. Choose the face from the direction (`craft/unslop.md`), not from this list order.

## 9. Loading with next/font

Verified against nextjs.org/docs/app/api-reference/components/font (updated 2026-11): self-hosts at build, no request to Google at runtime, `adjustFontFallback` on by default for Google fonts (size-adjusted fallback to cut layout shift), `display: 'swap'` default, preload only on the routes where the font is imported (root layout = every route).

```ts
// app/fonts.ts - define each font once and import it where needed
import { Fraunces, Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import localFont from 'next/font/local';

export const display = Fraunces({
    subsets: ['latin', 'latin-ext'],
    axes: ['opsz', 'SOFT'],           // wght is included by default; opsz is NOT
    variable: '--font-display',
    display: 'swap',
});

export const text = Instrument_Sans({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-text',
});

export const mono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    preload: false,                   // only used in code blocks
});

// A Fontshare family downloaded as a variable woff2
export const brand = localFont({
    src: './fonts/Satoshi-Variable.woff2',
    weight: '300 900',
    variable: '--font-brand',
    display: 'swap',
    adjustFontFallback: 'Arial',
});
```

```tsx
// app/layout.tsx
import { display, text, mono } from './fonts';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr" className={`${display.variable} ${text.variable} ${mono.variable}`}>
            <body>{children}</body>
        </html>
    );
}
```

```css
:root {
    --font-serif: var(--font-display), 'Iowan Old Style', Georgia, serif;
    --font-sans: var(--font-text), system-ui, sans-serif;
    --font-code: var(--font-mono), ui-monospace, monospace;
}
body { font-family: var(--font-sans); font-optical-sizing: auto; }
h1, h2 { font-family: var(--font-serif); font-variation-settings: "SOFT" 40; }
```

- Put `.variable` on `<html>` so every CSS Module can read `var(--font-*)`. A variable class on a nested element only exists below it.
- Use the underscore for multiword names (`Instrument_Sans`). A non-variable font needs `weight`.
- Do not call the same loader in several files: each call creates another instance; export it from `fonts.ts`.
- Page-specific faces: import them in that page or layout so they only preload there.
- `subsets: ['latin']` covers French accents and the oe ligature; add `latin-ext` for Polish, Czech, Turkish and similar.
- A large display font used in one hero: set `preload: false` if it is below the fold, keep `display: 'swap'` otherwise; use `'optional'` only when a flash is worse than falling back for the first visit.
- With Tailwind v4: `@theme inline { --font-sans: var(--font-text); }` in globals.css (from the Next docs).

Related: `foundations/design-tips.md` (tips 1, 2, 3, 6, 10, 13, 17), `craft/polish.md` (tabular numbers, baseline alignment).
