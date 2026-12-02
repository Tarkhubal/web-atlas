# Tokens in a Next.js App Router project

How to set up a token layer that survives a real build: custom properties as the single source of truth, `@layer` for a deterministic cascade, CSS Modules per component, theming with data attributes, `next/font` variables, and a theme switch with no flash. Verified against the Next.js docs (css, font, generate-viewport, "preventing flash before hydration", cssChunking) as of November 2026. Values for the tokens themselves: typography.md, color-systems.md, grid-and-space.md.

## 1. File layout

```
app/
    layout.tsx
    fonts.ts
    styles/
        index.css          layer order + imports (imported first in layout.tsx)
        tokens.css         primitives: raw scales (type, space, ramps, radius, motion)
        theme.css          semantic tokens: light, dark, section themes
        base.css           reset, element defaults, typography, focus
        utilities.css      stack, center, cluster, visually-hidden (few)
    _components/
        Button/Button.tsx
        Button/Button.module.css
```

Tailwind projects keep `@import 'tailwindcss';` plus `@theme inline { --font-sans: var(--font-text); }` (from the Next font docs) and put the semantic tokens in `:root`, then use them from utilities (`bg-[var(--surface)]`) or register them in `@theme`. Everything below applies unchanged.

## 2. Why `@layer`: the cascade must not depend on bundler order

The Next docs state that CSS order follows import order, that production builds merge and chunk stylesheets, and that "CSS ordering can behave differently in development, always ensure to check the build". A 2024 post by Trys Mudford reports ordering changes between Next 14.0 and 14.2 and fixes them with cascade layers (found via search, not re-read). A layer gives a rule priority by its declared position, not by file order. Cascade layers rules to remember (MDN): the order is fixed by the first time a name appears; later rules append to a layer without changing the order; **unlayered styles beat every layered style**.

```css
/* app/styles/index.css - must be the first stylesheet the app loads */
@layer reset, tokens, base, layout, components, utilities, overrides;

@import './tokens.css' layer(tokens);
@import './theme.css' layer(tokens);
@import './base.css' layer(base);
@import './utilities.css' layer(utilities);
```

If your pipeline does not inline `@import ... layer()` (check the built CSS), wrap each file's contents in its own `@layer tokens { ... }` block instead and import them plainly.

```tsx
// app/layout.tsx - the stylesheet import goes before anything that imports a CSS Module
import './styles/index.css';
import { display, text, mono } from './fonts';
```

Per component, wrap the module in its layer so a utility always wins over a component, and a component always wins over base:

```css
/* Button.module.css */
@layer components {
    .root {
        --_bg: var(--accent);
        --_fg: var(--on-accent);
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        min-block-size: 2.75rem;
        padding-inline: 1.25em;
        border-radius: var(--radius-2);
        background: var(--_bg);
        color: var(--_fg);
        font: 500 var(--step--1) / 1.4 var(--font-sans);
        transition: background-color var(--dur-1) var(--ease-standard);
    }
    .root:hover { background: color-mix(in oklch, var(--_bg), var(--text) 12%); }
    .root:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
    .root[data-variant="quiet"] { --_bg: transparent; --_fg: var(--text); box-shadow: inset 0 0 0 1px var(--line); }
}
```

Gotchas:
- Third-party CSS imported unlayered beats all your layers. Wrap it: `@import url('lib.css') layer(vendor);` and list `vendor` first in the order line, or load it with `layer()` in the JS import by importing it from `index.css`.
- Keep global CSS imports in one entry file (the Next docs recommend containing CSS imports to a single entry and turning off import-sorting lint rules that reorder them).
- If a module loads before `index.css` the layer names would be created in the wrong order. Verify once with `next build && next start` and inspect the Styles panel; do not trust `next dev` alone.
- `cssChunking` (experimental): `true` default (merge), `'strict'` is webpack-only and keeps exact import order, Turbopack offers `'graph'`. Leave the default; layers remove the need to touch it.
- Confirm that your Next version compiles `@layer` blocks inside `.module.css` (it does for current versions; check with a build because the interaction was not stated in the docs).

## 3. Token tiers and naming

1. **Primitives** (`tokens.css`): raw scales and ramps; never used in components. `--blue-9`, `--neutral-3`, `--step-2`, `--space-m`, `--radius-2`.
2. **Semantic** (`theme.css`): meaning. `--bg`, `--surface`, `--text`, `--accent`, `--on-accent`, `--line`, `--focus`, `--danger`, `--shadow-1..3`. Components read these.
3. **Component** (private, in the module): underscore-prefixed `--_bg`, `--_fg`, exposed only when a parent must tweak (`--button-bg`).

Naming: kebab-case, role first: `--space-*`, `--step-*`, `--radius-*`, `--shadow-*`, `--dur-*` (50, 100, 150, 200, 300, 500 as `--dur-1..6`), `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--z-nav`, `--z-modal`, `--z-toast`. Never name a token after its value (`--blue-button`, `--16px`).

Registering typed properties lets you animate them and catch mistakes:

```css
@property --hue { syntax: '<number>'; inherits: true; initial-value: 150; }
@property --angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
```
`@property` has been in all engines since July 2024. Do NOT register color tokens that use `light-dark()`: a registered `<color>` is computed where it is declared, so a section with a different `color-scheme` would not re-resolve it. Leave color tokens unregistered.

## 4. Theming with data attributes

Pure CSS system theme, optional explicit override, section themes, one set of tokens:

```css
/* theme.css (layer tokens) */
:root {
    color-scheme: light dark;       /* follows the OS */
    --bg: light-dark(oklch(0.975 0.008 100), oklch(0.19 0.012 150));
    --surface: light-dark(oklch(0.995 0.004 100), oklch(0.23 0.014 150));
    --text: light-dark(oklch(0.24 0.025 140), oklch(0.93 0.012 110));
    --accent: light-dark(oklch(0.48 0.105 150), oklch(0.78 0.085 150));
    --on-accent: light-dark(oklch(1 0 0), oklch(0.2 0.03 150));
    --line: color-mix(in oklch, var(--text) 14%, transparent);
    --shadow-color: light-dark(oklch(0.3 0.03 140 / 0.14), oklch(0 0 0 / 0.5));
}
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] { color-scheme: dark; }
[data-scheme="dark"] { color-scheme: dark; }    /* a dark band on a light page */
[data-scheme="light"] { color-scheme: light; }

body { background: var(--bg); color: var(--text); }
```

- `light-dark()` is Baseline widely available since May 2024 and requires `color-scheme` to include both values. It resolves per element, so `<section data-scheme="dark">` re-themes everything inside it, including nested components. This is the cheapest way to get an inverted CTA band or footer.
- Non-color parts of a theme (shadow geometry, blur, image swaps) go in a normal `[data-theme="dark"]` block and, if the OS drives it, an `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` block.
- Fallback for engines without `light-dark()`: `@supports not (color: light-dark(red, blue))` with a plain light set and a media-query dark set.
- Always provide contrast adaptations: `@media (prefers-contrast: more) { :root { --line: var(--text); } }`, `@media (prefers-reduced-transparency: reduce) { .glass { backdrop-filter: none; background: var(--surface); } }`, `@media (forced-colors: active)`.

## 5. A theme switch without flash

Cases, from the official guide (nextjs.org/docs/app/guides/preventing-flash-before-hydration):

1. **System theme only**: nothing to do. `color-scheme: light dark` + `light-dark()` is correct in the first paint and keeps the route fully static. Prefer this unless the brief requires a toggle.
2. **Explicit choice, static page**: an inline script in `<head>` runs while HTML is parsed, before the first paint, and sets `data-theme`; `suppressHydrationWarning` on `<html>` stops React complaining about the attribute.
3. **Explicit choice read on the server** via `cookies()`: no script, but reading it in the root layout opts the whole app out of static prerendering (and blocks segments with Cache Components). Avoid for marketing sites; the official alternative is to read the cookie inside the inline script instead of `localStorage`.

```tsx
// app/layout.tsx
import type { Viewport } from 'next';
import './styles/index.css';
import { display, text, mono } from './fonts';

export const viewport: Viewport = {
    colorScheme: 'light dark',
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#f8f7f1' },
        { media: '(prefers-color-scheme: dark)', color: '#101511' },
    ],
};

// Constant string, no user input: safe to inline. A strict CSP needs a nonce (see the Next CSP guide).
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr" className={`${display.variable} ${text.variable} ${mono.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>{children}</body>
        </html>
    );
}
```

The `viewport` export must be a Server Component export (Next docs); `themeColor` with `media` entries emits one `<meta name="theme-color">` per scheme, `colorScheme` emits `<meta name="color-scheme">`. The two hex values are the `--bg` of each theme; keep them in sync (they cannot read CSS variables).

```tsx
// app/_components/ThemeToggle/ThemeToggle.tsx
'use client';

import { useLayoutEffect, useState } from 'react';

type Theme = 'system' | 'light' | 'dark';

function apply(theme: Theme): void {
    const root = document.documentElement;
    root.classList.add('no-transition');            // kill transitions during the swap
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('no-transition')));
}

export function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>('system');
    // Re-read after hydration and after the React Strict Mode dev remount that clears <html> attributes.
    useLayoutEffect(() => {
        const stored = localStorage.getItem('theme');
        if (stored === 'light' || stored === 'dark') {
            setTheme(stored);
            document.documentElement.setAttribute('data-theme', stored);
        }
    }, []);
    const next = (): void => {
        const order: Theme[] = ['system', 'light', 'dark'];
        const value = order[(order.indexOf(theme) + 1) % order.length] ?? 'system';
        setTheme(value);
        apply(value);
    };
    return (
        <button type="button" onClick={next} aria-label={`Theme: ${theme}. Change theme`}>
            {theme}
        </button>
    );
}
```

```css
:root.no-transition *, :root.no-transition *::before, :root.no-transition *::after { transition: none !important; }
```

Notes:
- The Next guide documents that in development React Strict Mode remount resets `<html>` attributes, hence the `useLayoutEffect` re-apply; it is a no-op in production.
- `next-themes` works (inline script + `suppressHydrationWarning`), but React 19 warns about a `<script>` rendered by a client component; open issues 385 and 387 report it on Next 16. The inline script in a Server Component layout above avoids the dependency.
- Three states (system, light, dark), never a bare two-state that silently overrides the OS. Test with the cache disabled, "Slow 4G" and `prefers-color-scheme` emulated in DevTools: no flash on first paint, navigation or back/forward restore.

## 6. Fonts as tokens

`next/font` writes a class that defines the variable you name; apply `.variable` on `<html>` and map it to semantic tokens `--font-serif`, `--font-sans`, `--font-code` with system fallbacks (code in typography.md section 9). Apply the font through the semantic token. `className={font.className}` sets `font-family` directly on that node and bypasses your token layer; keep it for a single isolated node.

## 7. CSS Modules conventions

- One module per component, same folder, `Name.module.css` beside `Name.tsx` (Next docs: use one consistent `<name>.module.css` convention).
- Everything in `@layer components { }`. Root class `.root`; parts `.title`, `.body`; no element selectors except inside `.root` for rich text (`.prose > p`).
- Variants and state through data attributes, not class concatenation: `data-variant`, `data-size`, `data-state`, `aria-pressed`, `aria-expanded`. In TSX: `<button className={styles.root} data-variant={variant}>`. Typed unions for the props.
- Public styling API = custom properties (`--button-bg`), not exposed class names.
- Accept `className` only on leaf primitives; compose with a tiny `cx(...parts: Array<string | false | undefined>)` helper returning `parts.filter(Boolean).join(' ')`.
- Dynamic values through CSS variables, typed without `any`:

```tsx
import type { CSSProperties } from 'react';

export function Swatch({ hue }: { hue: number }) {
    return <span className={styles.swatch} style={{ '--hue': hue } as CSSProperties} />;
}
```
- `:global()` only in `base.css`, never in a module. No `!important` except the transition kill switch and `prefers-reduced-motion`.
- Media queries inside the module next to the rule (`@media (width >= 48rem)`), container queries for the component's own layout.
- Always include `@media (prefers-reduced-motion: reduce)` and `:focus-visible` in any module that animates or is interactive.

## 8. Guardrails

- Stylelint: `color-no-hex` outside `tokens.css`/`theme.css`; `declaration-property-value-disallowed-list` for `px` font sizes and raw `z-index` numbers; `selector-max-specificity: 0,2,0`.
- A tiny unit check of the palette: compute WCAG ratios for each (text, bg) pair of the semantic table at build or in a test; fail under 4.5:1 for text and 3:1 for controls (color-systems.md section 6).
- Tailwind equivalent when used: tokens stay as CSS variables; in v4 `@theme` turns them into utilities; do not duplicate scales in `tailwind.config`.
- Ship a style-guide route in dev (for instance `app/styleguide/page.tsx`, gated by `process.env.NODE_ENV`, kept out of the sitemap and `robots`) rendering every token, type step, component and state (default, hover, active, selected, disabled, loading, error). It is the master: whatever it shows is correct, any other variation is a bug, and it is cheaper than hunting variations screen by screen. [ustwo 102]

## 9. Checklist before shipping

1. `index.css` is the first stylesheet imported by the root layout; the production build has the layers in the declared order.
2. No hex outside token files; every component reads semantic tokens only.
3. Light, dark, system, `prefers-contrast: more`, `prefers-reduced-transparency`, `forced-colors` all render.
4. No theme flash with cache disabled; `next build` still lists the route as static.
5. At most 3 font families, each loaded once from `fonts.ts`, `opsz` requested where used; `viewport.themeColor` matches `--bg`; `<html lang>` is set.
