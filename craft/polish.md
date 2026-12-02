# Polish

Built from Emil Kowalski's UI polish and animation skills, Josh Puckett's Interface Craft, and feedback from Charles Liu's "Removing AI Slop" series.

Most work stops at level 3 of 10, because it works and it's easy to stop. The difference between fine and great is rarely the idea; it's how far the idea gets pushed. Most "something feels off" problems are one wrong note, so look, measure and name it before changing anything.

## Run it

1. **Render it,** at its real size and at the smallest size it will be seen. Capture each state and each motion as frames. Measure in the pixels people see: on a scaled stage, a 42 px button may be 37 px on screen.
2. **Score it** against the anchors below and name the weakest thing on screen in one sentence.
3. **Structure:** fix hierarchy and containers before details. Polishing the wrong structure is wasted work.
4. **States:** map every state, including empty, loading, error and success, and design the unhappy ones. Feed every text container the worst data (`craft/stress-test.md`).
    - Empty names what will appear and offers the one action that adds it, at the filled state's size.
    - Loading answers the press at once, shows a spinner only after 300ms and then for at least 500ms, and past 1s a skeleton the size of the result.
    - An error says what happened and how to fix it, beside what failed. Success says what happened and what comes next.
5. **Details:** run the details table.
6. **Motion:** walk the three decision trees, then storyboard.
7. **Verify** frame by frame (below). Nothing is done until you've looked at the frames.
8. **Climb:** run the loop until two passes in a row find nothing that changes the score.

If you were asked to review and not to change anything, stop before step 8 and report each finding as severity, what's wrong, the evidence (frame, number or file and line) and the fix. High means a state is broken or a promise the screen makes isn't kept. Medium means people notice. Low means only a designer does.

### Score anchors

| Score | It means |
| --- | --- |
| 3 | It works, and looks like everything else |
| 5 | Designed at rest, but unhappy states or motion are default |
| 7 | Every state is designed and motion is correct; nothing is memorable yet |
| 8 | One thing people would screenshot, no visible defect at the viewing size |
| 9 | That thing holds up in every state and input path, and a rival would copy it |
| 10 | Don't award this to your own work |

## The climb

Think in levels. Early levels fix what's broken, and you can see what to do. Later levels are invention, and you can't, so use a move:

| Stuck because | Move |
| --- | --- |
| You don't know what better is | **Zoom in.** Take one element at 3×. What if this were the only thing on screen? |
| It's busy | **Remove something.** Did you actually need it? |
| It feels off | **Name it** in one sentence, even before you know the fix |
| It's fine but plain | **Reference the best.** Find the world-class version and list what it does that yours doesn't |
| You keep tweaking one idea | **Generate more.** Make three genuinely different versions, compare at real size, keep one |
| You can't see it anymore | **Critique.** Get a fresh reader with no context, or re-read your own work as a rival would |

Rules for climbing:

- **Each level is one nameable move with a reason.** "Add a spring" isn't a reason; "it can be redirected mid-flight, so it never blocks you" is. If you can't say why in a sentence, the change isn't honest.
- **Make the first leap the biggest.** Going from default to designed must be obvious in a still. If before and after look alike, the default wasn't default enough or the change wasn't structural.
- **Each level is strictly better than the last.** Never ship a deliberately broken step; a demonstrated bug looks like a bug.
- **Name the thing people would screenshot.** If there isn't one, that's the next job.
- **Push the concept into the material,** not effects on top of it. If the idea is a pressure gauge, the needle is the loading state, not a spinner beside it.
- **Undo your own decisions** when they stop holding up. Restraint counts as a level.
- **Land success as the peak.** The end of a flow is what people remember. If success is only a label swap, push the concept into it: the thing the screen has been holding back happens now.
- **Every input path reaches the same ending.** Pointer, keyboard, a slow gesture and reduced motion may travel differently, but all of them end with the same state and the same best detail.

## Details

Absence is what gets noticed, so run all of these. If you're short on time, start with form behavior, hit area, contrast and layout shift, because those are the ones people feel. Express them in the project's own styling system.

| Check | Rule | Why |
| --- | --- | --- |
| Fonts | `-webkit-font-smoothing: antialiased`; subset files | Crisper text, nothing unused shipped |
| Field and button | A resting button and a field never share one fill. The field stays the brightest; a waiting button sits one tone down | Two identical white slabs hide which one you type in |
| Cast light | Window shadows and light patterns stop at an object's edge | Bars running unbroken from the table across paper read as seeing through the paper |
| Dynamic numbers | `tabular-nums` | Digits that change width make neighbors jiggle |
| Weight | Never change `font-weight` on hover or selection; use color | It reflows text |
| Layout shift | Fixed dimensions or `aspect-ratio` for skeletons, images, async content; reserve space for messages; hunt causes with `craft/stress-test.md` "Layout shift" | Jumping content reads as broken |
| Typography | Real ellipsis, apostrophe and curly double quotes (U+2026, U+2019, U+201C and U+201D) in prose; `text-wrap: balance` on headings, `pretty` on body; 45-75ch measure; body leading 1.4-1.6, display ~1.1 | Punctuation and rag are where care shows |
| Tracking | Caps at any size +0.08em. Other text: none below 28px, -0.01em at 28-47px, -0.022em from 48px | Large type wants tighter, caps want air |
| Sizes | At most 5 type sizes, one vertical grid | Fewer things |
| Alignment | At most 2-3 dominant vertical lines; icons on a center spine, text on a left edge | Stray lines are what "off" usually is |
| Optical | Icon side of a button −2 to −3 px padding; play triangles 2 px toward the point; fix asymmetric icons in the SVG. Centre mixed-case labels beside an icon or dot on the x-height, all-caps and number-only labels on the cap height; one rule for every control (`text-box: trim-both cap alphabetic` does caps only). An equilateral triangle is 86.6% as high as its base (`aspect-ratio: 1 / 0.866; clip-path: polygon(50% 0, 0 100%, 100% 100%)`) | Equal numbers often look unequal, so eyes win [ustwo 29-30, 34] |
| Radius | Inner = outer − padding; one radius family. With a border, outer = inner + border width. When the outer radius is not larger than the border width the inner corner comes out square: give the inner shape a 1-2 px radius of its own | Mismatched nesting is visible [ustwo 32-33] |
| Borders | Transparent rings: `box-shadow: 0 0 0 1px rgb(0 0 0/.08)` | They adapt to any surface |
| Sharp edges | A straight edge lands on a whole device pixel. Centre with grid or flex (`place-items: center`) or `inset: 0; margin: auto`, not `translate(-50%, -50%)`, which on an odd-sized box can land text on a half pixel and blur it in some engines; keep transformed boxes at even sizes; check at DPR 1 and 1.5. Border widths snap to whole device pixels with a floor of one, so `0.5px` draws a 1-device-pixel hairline on 2x screens and a 1px line on 1x | Blurred edges read as cheap [ustwo 22, 144, 146] |
| Style | One icon style, one material, one neutral temperature | The odd one out reads as a bug |
| Color fit | Success and error marks are hues from the page's palette, or adjusted toward it. Real-world meanings stay (a delayed flight may be amber) | A stock green check on an ink page reads as borrowed |
| Contrast | Body and labels ≥4.5:1, large text and icons ≥3:1, measured over the real background. Nothing people must read under 12 px at the viewing size | "Legible" isn't a judgment call |
| Press | `scale(0.97)` on `:active`, never below 0.95, on a 160ms ease-out transition. Surfaces wider than 200px (cards, rows) change their background instead; dense controls used all day (toolbars, editor chrome) darken with no transition | Tactile without exaggeration, and letting go halfway returns smoothly; 3% of a wide surface is a jump |
| Hover | A color or surface step on named properties, 150ms `ease`, only inside `@media (hover: hover) and (pointer: fine)`, no layout change. Anything that lifts or scales is a child under a parent that holds still | `transition: all` animates things you didn't choose; a tap fires hover and can leave it stuck; an element that moves itself slides off the cursor and flickers |
| Focus | Never remove it. A 2px ring at 3:1 or more against the surface it sits on and against the unfocused state; neutral (a text-role color) when that passes, otherwise the color that reaches 3:1 | WCAG 1.4.11 and 2.4.13 ask for 3:1. Brand-colored rings often clash, so neutral comes first, but a grey ring on grey is invisible |
| Hit area | ≥44×44 touch, ≥40×40 desktop, via a pseudo-element; never overlapping; make whole surfaces the target | Small targets miss (Fitts's law) |
| Stacking | `isolation: isolate` or a fixed z-index scale | `9999` means nobody knows |
| Fades | Fade overlapping things as one group (opacity on the parent, children at 1), or give each an opaque, dimmed color | Siblings faded one by one show through each other where they overlap |
| Cross-fades | Two layers swapping in place: only the top one fades over an opaque bottom, or both use `mix-blend-mode: plus-lighter` at a and 1 - a inside a parent with `isolation: isolate` and no background | Two plain fades at 50% cover only 75%, so the background shows through mid-swap |
| Blends | `mix-blend-mode` only inside a parent with `isolation: isolate` | Otherwise it blends with whatever sits behind the component |
| Shared edges | Where translucent cells meet, one cell owns the edge (`border-bottom` only, or `* + *` with a top border) | Two 8% lines on top of each other read as one 16% line |
| Images | A 1px inner outline at 10%: `outline: 1px solid rgb(0 0 0 / .1); outline-offset: -1px`, white in dark mode | A light photo has no edge without it |
| Scrims | Ease an overlay's stops (a smoothstep sampled into about 15 stops); fade content into the page with `mask-image`, not a colored overlay | Straight stops leave a horizon line, and an overlay matches only one background |
| Invisible edges | Pause toast timers while the tab is hidden; fill the gap between stacked toasts with a pseudo-element so hover holds; capture the pointer during a drag | Nobody notices these, and that is the point (Sonner) |
| Decoration | `pointer-events: none`, `user-select: none` | It can't steal clicks |
| First paint | Resolve state before render: never default-then-correct | Prevents flashes |
| Forms | 16px inputs, real labels, `autocomplete`, Enter submits, errors keep what was typed | Don't punish; prevent |
| Overlap | When one element grows into another, fade the neighbor out and back | Collisions look like bugs |
| Active nav | A nav link stays current on every route of its section (`/proposer/stage` and `/proposer/alternance` for "Proposer une offre"), not only on its own href | The underline vanishing on a sibling page reads as leaving the section |
| Module vs global class | In a CSS module, `.x a:not(.button)` hashes `.button` too, so it never matches the global button: write `:not(:global(.button))` | White text on an orange button in a dark block (2.86:1), an internship site |
| Hover trail | Put the hover `transition` inside the `:hover` rule, not the base rule: it fades in, leaves at once | With the transition on the base rule, a fast sweep across a row of stops leaves three or four half-faded backgrounds behind the pointer, read as "duplicated animations" (an internship site's station line) |
| Track over hover | A line drawn across hoverable stops sits above their hover background: `isolation: isolate` on the track, line and ring `z-index: 1`, dots `z-index: 2`, the stop itself no z-index | The stop's hover box painted over the line (an internship site) |
| Hover underline | Animate it: `text-decoration: underline 2px transparent; text-underline-offset: 7px` at rest, color and a 3px offset on hover, both transitioned | A bare `text-decoration: underline` on hover snaps on and off, read as missing motion next to rows that fade (an internship site's offer list) |
| Address block | A place people must reach gets a live map (OpenStreetMap embed, `loading="lazy"`, `referrerPolicy="no-referrer"`, named in the privacy notice) and one button to the visitor's maps app: `maps.apple.com` when the UA says iPhone, iPad or Macintosh, Google Maps otherwise, read with `useSyncExternalStore` (server snapshot "other") | A photo of the metro station shows nothing about how to get there (an internship site) |
| Scrollbar room | `html { scrollbar-gutter: stable; }` on every site with centred content | A short page has no scrollbar and a long one has: the header and the centred column jump 7 to 8px sideways between pages (found on an internship site, between two pages on a tall screen) |
| Selection | `::selection` sets `color` with `background`; select text on every dark section | A light tint under light footer text makes the selection unreadable |
| Stacking over translucent plates | A popup or fixed button inside an earlier sibling of a later translucent, `isolation: isolate` plate is painted under that plate's face and looks dimmed at full opacity: give the earlier cell `position: relative; z-index: 2`. A fixed child of a container whose entrance animation leaves a transform is positioned against that container: portal it to `body` | Mail "Plus" menu looked 50% faded and the phone compose button floated mid-list (a webmail, 2026-11-30) |
| Grid auto-placement | In a grid where one item is placed explicitly (an overlay `grid-row: 1 / span 3`), place every sibling explicitly too: auto items skip the occupied cells and land in implicit rows | The phone list dropped below an invisible reader (a webmail) |
| Inline reveal | A link that opens a form in place (report, reply, edit) unfolds it: `clip-path` from the top + 6px rise, 280ms, `animation-fill-mode: backwards` so no clip stays on focus rings | A form that pops in reads as a page jump |
| Chrome stays put | Header title, back link, footer and page margins keep the same box on every route. Measure `getBoundingClientRect()` of those elements on three routes: delta 0. Same header, footer, menu position and color roles on every page, and a distinct title per page | Nothing jumps when navigating [ustwo 24, Jackson 41-46] |
| Worst-case content | Render every text container with a width stress string (repeated capital W), a height stress string (a capital A with ring above plus a lowercase y), a label 75% longer (+75% or more for buttons, tabs and badges, +40% for body text), a missing image, zero items and 200 items; real worst values and failure signatures in `craft/stress-test.md`. If it breaks, fix the container, not the string | Short labels grow most in translation (German and Portuguese "Settings" grew up to 75%) [ustwo 10, 27, 28] |
| Unfinished pages | No link to a page that does not exist, no "under construction" or "coming soon" placeholder, no `href="#"`: a route that is not ready is hidden behind a flag, not linked | Dead ends cost trust [Jackson 41] |
| Waiting | Up to 5 s a delay rates good, over 10 s poor [HHS 14:6]. Under 10 s an indicator is enough; up to about a minute a progress bar with an estimate; beyond that say so and notify on completion (email, notification). Skeleton or reserved space first, input answers within INP 200 ms | Long waits make pages read as less interesting and harder to scan |
| Hand-off | A design is finished when it is passed on: link preview and OG card, copy-link button, a page that reads well when forwarded, an email signature | Sharing is the success measure [Shape 109-110] |

Shadows, on light surfaces, are layered and tinted toward the light. On dark surfaces depth comes from lighter raised surfaces, softer text and calmer accents; pure black with neon is inversion, not design.

## Motion

Default is to animate (SKILL.md, "Motion everywhere, built cheaply"): before shipping, click through every screen and list each change that snaps; each one gets a transition from the recipes below or `motion/`. The tree below decides how fast, not whether.

Recipes proven on an internship site (2026-11-29):

- **Segmented switch between two routes** (`/proposer/stage` and `/proposer/alternance`): the title and the switch live in a client component mounted by `app/proposer/layout.tsx`, so they persist; an ink pill under the labels moves with `translate: calc(var(--i) * 100%) 0` (280ms ease-in-out), set from a pending state on click so it moves before the server answers. `app/proposer/template.tsx` remounts per route and slides only the content, in the direction of the switch (`transitionTypes={["kind-next"]}` / `["kind-prev"]`, old 120ms out 24px, new 280ms in from 24px after 100ms).
- **Expandable row** (a received offer, an FAQ answer): a `<button aria-expanded>` and a region with `display: grid; grid-template-rows: 0fr` going to `1fr` (300ms ease-in-out, closing 220ms ease-in), inner `min-height: 0; overflow: hidden`, `inert` while closed, content rising 6px and a chevron turning 180deg. Animates to the content's own height in every current browser; `<details>` with `::details-content` and `interpolate-size` still misses Firefox.
- **Row that leaves after an action** (published, refused): a "Publiée" tag pops in, then the row folds with the same 1fr to 0fr rows, and the list reloads 420ms later without it.
- **Saved inline**: each small form shows "Enregistré" with a check next to its button, keyed by save time so it replays, holding about 2s then fading; with reduced motion it simply stays.
- **Form errors**: the message unfolds (`clip-path` from the top + 4px rise, 220ms, fill `backwards`), the field border and tint fade in (140ms), the error summary wipes open from its red edge, and the first wrong field shakes once (`el.animate({ translate: ["0", "-10px", "10px", "-6px", "6px", "-3px", "0"] }, 360)`) only on the attempt to go on, never on blur.

### Should it animate?

```
How often will this be triggered?
|-- 100+ times a day, or an action fired from a keyboard shortcut → no animation. Speed beats smoothness.
|   (Feedback while typing is allowed if it never delays a character.)
|-- Occasionally (modal, menu, drawer)     → standard: under 300ms.
`-- Rare or once (success, reveal, onboarding) → may be choreographed, up to ~2.5s.
Then: does it answer a question (where did this come from? did that register? what caused this?)
|-- No  → cut it.
`-- Yes → continue.
```

### Which curve?

```
Follows a finger, or could be interrupted?  → spring. Default: duration 0.5, bounce 0.
                                              Bounce 0.1-0.3 only for physical, playful things.
Entering or exiting the screen?             → ease-out: --ease-out, or --ease-drawer for panels.
                                              The fast start reads as an instant response.
Already on screen, moving or resizing?      → ease-in-out: --ease-in-out.
Hover or color change?                      → ease, ~150ms.
Constant (spinner, marquee)?                → linear.
ease-in alone                               → never for an entrance; the slow start reads as lag.
```

The built-in `ease-out` and `ease-in-out` keywords are too gentle to read as a decision. Name three curves once and use only these (for a stronger variant take one from easing.dev, never invent a curve):

    :root {
        --ease-out: cubic-bezier(0.23, 1, 0.32, 1);     /* buttons, hover, tooltips, small popovers */
        --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);  /* sheets, drawers, panels entering or leaving */
        --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); /* moving or resizing on screen */
    }

A dropdown on `ease-in` at 300ms feels slower than `ease-out` at 300ms, because it delays the first movement, the instant people watch hardest. A fast spinner makes a load feel faster at the same load time.

### How long?

| What | Duration |
| --- | --- |
| Hover, press, color | 100-150ms (press 160ms ease-out) |
| Tooltip, dropdown, popover | 125-250ms; a tooltip opens after about 1 s of still pointer, stays up to 10 s and fades in 150ms or less; once one is open its neighbors open at once with no animation [Balsamiq 83-84] |
| Accordion | 250ms at most; none beats a slow one [Balsamiq 73] |
| Modal, drawer, toast | 200-300ms (a drawer may take up to 500ms) |
| Page transition | 300-400ms |
| Choreographed one-off | up to ~2.5s of motion, with no stretch standing still |
| Holding on words to be read | 250ms per word, at least 1.5s; never counts as dead time |

Exits run 20-30% faster and quieter than enters. If it feels slow, cut duration before anything else.

### Rules

- Animate `transform` and `opacity`. Keep blur under 20px, and never animate layout properties.
- Interactive state uses transitions or springs, which retarget mid-flight. Keyframes restart, so use them for one-shots.
- **Interruptible by default:** never lock input during motion, and start the next motion from where it is on screen. Check where it ends too: a reversal aims at what's selected now, and has no long tail. An action that can't physically undo (a tear, a takeoff) may run to its end, as long as it's short and says so.
- Clicks assist (snap, spring); drags are direct (no easing under the finger). If a level promises something follows the finger, plot the value against drag position: it should change across the whole travel, not jump at the end. At bounds, rubber-band: the first 12px of overshoot hold at the bound, then a pull of `d` px further moves it `64 * d / (d + 150)` px, nearing 64px without reaching it, and it springs back on release.
- Enter popovers and menus at `scale(0.95)`, tooltips and modals at `scale(0.97)`, always from `opacity: 0`; never from `scale(0)`, because real objects always have a shape.
- Cap how fast a thrown object can spin when it carries words.
- Scale from the trigger: point `transform-origin` at it (Radix and Base UI hand it over as `var(--transform-origin)`). A modal has no trigger beside it and scales from its center. Paired elements (modal and overlay, drawer and backdrop) share duration and easing.
- Blur where two states overlap: 2px on icons, 4px on text and content, about 0.1em on large figures. When a cross-fade feels off after easing and timing changes, `filter: blur(2px)` with `opacity: .7` during the swap makes two overlapping objects read as one.
- **Numbers roll per digit, through a blur.** Only the changed digits roll, rising when the value grows and falling when it shrinks, in fixed `tabular-nums` cells with no overflow clip (a hard edge cuts the blurred digit in half). Each travels 0.6em over 340ms on `cubic-bezier(0.33, 1, 0.68, 1)`, the leaving one blurring to 0.1em and gone by 70% of the roll, the arriving one sharpening from 0.1em; a gained or lost digit rolls in from or out to empty while the other cells glide over 220ms. Typed values and counts that change per keystroke update at once.
- **Short labels morph when their meaning changes:** letters both words share glide to their new places on a 0.25s spring with no bounce, the rest fade over 0.35s, and the container resizes with them. Key each letter by itself and its occurrence (the second "l" stays the second "l").
- **Fluid, never cut.** Inside one region the element people touched becomes its counterpart (shared `layoutId` or `view-transition-name`) on a 0.35s spring with no bounce; its content moves with it, arriving through a 4px blur over 200ms from 100ms in. Both states have real radii: 999px balloons into an oval mid-morph. An icon that changes with state swaps in place, both in one cell: `scale(0.3)` to 1 through a 2px blur on the same spring.
- Match motion to mood: a playful product may bounce, a dashboard stays crisp and fast. One curve family per product.
- Disable color transitions during theme swaps, so each part doesn't fade at its own speed.
- If a value's effective state doesn't change, nothing repaints. Switching between two settings that resolve to the same look never repaints.
- Animate only the delta: change one digit, not the whole number.
- **No hand-offs between elements mid-morph.** Swapping a pill for a separate element mid-slide twitches. One shape continuously becomes the next (a button's fill narrows to a dot, the dot draws the check).
- Icon morphs interpolate real paths on a spring, and must land on a readable icon.
- Loading is worth watching or invisible: no bouncing dots or generic waves. Use a calm shimmer, timed steps, or optimistic state.
- Respect `prefers-reduced-motion`: same information, no movement. Fewer and gentler, not zero: fades and color changes stay (a roll or a morph becomes a 150ms cross-fade in place), loops stop on their best frame, nothing autoplays, and only an indicator of work in progress (spinner, progress bar) keeps moving, because a frozen one looks like a hang. React: `useReducedMotion()` for a closed offset (`const closedX = reduce ? 0 : "-100%"`); Motion: `<MotionConfig reducedMotion="user">`, because its default is `"never"`.
- Nothing flashes more than three times in any second (WCAG 2.3.1, level A), glitch, CRT-flicker and strobe hero effects included: in the frame strip, no pixel-difference spike repeats faster than 3 Hz. Text that moves or blinks never autostarts, and anything moving over 5 s (ticker, looping video) gets a visible pause (WCAG 2.2.2). [ustwo 73, 83, 84]
- Movement wins attention first, then large images, then brighter areas; people cannot stop looking at it. Spend it on the one thing to be seen: state-change transitions stay, looping ambient motion next to text is a fault. Say what is about to play and let people pause, stop or replay. [HHS 11:7, 14:1, 14:12]
- Don't play entrances on things already at rest at page load.

### Physical motion and choreography

Honor the metaphor: if it's paper, it doesn't fade and doesn't pass through things. Then layer:

- **Anticipation,** only before a rare launch (a throw, a flip, a send-off): move 5-10% of the travel the opposite way, or dip to `scale(0.95)`, over 80-120ms. Never before anything done often: the wind-up adds latency.
- **Arcs:** a move whose ends differ by more than 40px on both axes bows 10-20% of its length off the straight line, and scales to at most 1.3 at the peak while its shadow grows. One-axis moves stay straight.
- **Follow-through and overlapping action:** when a container stops, its non-text parts settle 20-40ms later on a softer spring (damping ratio 0.7-0.85), overshooting under 4% of the travel. Text never lags, and nothing used many times a day gets it.
- **Squash and stretch,** only on things that bounce, land or are flung: stretch along the travel in step with speed, squash on impact, scaleX x scaleY near 1 (a thumb of 64px or less may reach 1.3 x 0.85, anything larger stays within 15%), settled within 250ms. Never on text, inputs or layout containers.
- **Clear before coming forward:** an object leaves its container before it scales past it.
- **Compound motion,** on ambient objects and rare moments only: a drift within 10px and a 1-3% scale on sine waves out of step, paused off screen. Never on anything people read or aim at.
- **A target at all times:** the eye always has somewhere to go. Empty sky between two beats is a dead stretch; cut it or give it a destination.

Write multi-stage motion as a storyboard with named timing constants at the top of the file:

```js
/* 0ms lifts · 120ms flips on an arc · 460ms lands, squashes · 570ms flap opens */
const TIMING = { lift: 0, flip: 120, land: 460, flap: 570 };
```

Tune live, then hard-code. Layer simple parts rather than one clever effect: a value mapped to a range and eased, a wave with a phase offset, a gradient + noise + mask.

### Recipes

- **Enter without JS:** `@starting-style` replaces the `useEffect` plus `mounted` flag. Content stays visible where it is unsupported, since the base style is the final one.

        .toast {
            opacity: 1;
            transform: translateY(0);
            transition: opacity 400ms ease, transform 400ms ease;

            @starting-style {
                opacity: 0;
                transform: translateY(100%);
            }
        }

- **Percentages move by the element's own size:** `translateY(100%)` hides a drawer or toast of any height; prefer it to pixel values. `scale()` scales the children too, so a pressed button's label and icon shrink with it.
- **Tooltip with a warm neighbor** (Base UI attributes): `.tooltip { transform-origin: var(--transform-origin); transition: transform 125ms var(--ease-out), opacity 125ms var(--ease-out); }`, `.tooltip[data-starting-style], .tooltip[data-ending-style] { opacity: 0; transform: scale(0.97); }`, `.tooltip[data-instant] { transition-duration: 0ms; }`.
- **Hold to confirm:** slow where the user decides, fast where the system answers. A colored overlay clipped with `clip-path: inset(0 100% 0 0)` and `transition: clip-path 200ms var(--ease-out)` (release); on `:active` it goes to `inset(0)` over `2s linear`, with `scale(0.97)` on the button. Give keyboard users the same hold with a key-down timer.
- **Tab bar color change:** render the tab list twice, the copy styled as active (fill, text color), `aria-hidden` and `inert`, clipped with `clip-path: inset(0 var(--right) 0 var(--left))` to the active tab; animate the two insets on change. Per-tab color transitions never line up with a moving pill.
- **Comparison slider:** two stacked images, the top one `clip-path: inset(0 50% 0 0)`, the right inset set from the drag position; no extra elements.
- **Stagger:** 30-80ms between items, non-uniform (0, 50, 90, 120), one entrance per container; decorative, so never block input while it plays.

### Gestures

- Dismiss on velocity as well as distance: `Math.abs(dx) / elapsedMs > 0.11` dismisses whatever the distance, so a quick flick is enough.
- `setPointerCapture` at drag start so it continues outside the element; ignore further touch points once a drag began (`if (dragging) return`), or switching fingers makes the element jump.
- Past a natural bound, add friction (the rubber band above), never an invisible wall.
- Decorative mouse tracking goes through a spring (Motion `useSpring(value, { stiffness: 100, damping: 10 })`), because raw pointer values feel artificial. A functional graph stays direct: decoration only. A spring keeps its velocity when interrupted, a keyframe restarts from zero.

### Performance

- Change `transform` on the dragged element itself. Writing a CSS variable (`--swipe-amount`) on a parent restyles every child.
- While the page loads, CSS animations of `transform` and `opacity` run on the compositor, and anything driven per frame from JS (requestAnimationFrame, Motion `layout` and `layoutId`, drag, `useTransform`, `onUpdate`) runs on the main thread and drops frames. A tab bar built on shared layout animation dropped frames during page loads at Vercel; CSS fixed it. Predetermined motion goes to CSS, dynamic and interruptible motion to JS.
- Motion `x`, `y`, `scale` and `rotate` are hardware-accelerated only from 14.2; before that pass the full `transform` string. Blur above 20px is expensive, worst in Safari.

### Sound and haptics

Add them only to rare or physical moments. Every sound has a visible cause on that same frame (multimodal feedback only works in sync). Nothing on resets or passive state changes, and no key clicks by default; soft, short and consistent beats clever.

Choose each sound from the product's own world by naming the real object that makes it: a travel app has a cabin's switch, chime and air; a pottery shop has paper and a ceramic tink. If it could be a game's pickup sound, replace it, because bright UI-kit tones make a premium screen feel like a toy.

## Verify frame by frame

Drag every scrubbed control slowly out and back, and read each frame on the way back. A value going to zero must get there continuously: scale a feather, blur or stroke with the shape it belongs to, because at a fixed width it stays on screen as a soft dot until the shape pops off. When two layers hand over, close the inner one fully before fading the outer one.

A Next 16 dev server opened on `127.0.0.1` (not `localhost`) blocks its own dev resources ("Blocked cross-origin request to Next.js dev resource" in the server log): no page error, no React fiber, every client component stays in its server state, in any browser. Add `allowedDevOrigins: ["127.0.0.1"]` to `next.config.ts` and restart dev, or open `localhost`. Check that hydration happened (an element has `__reactFiber` keys) before reading any client-side result.

The tool: `scripts/frames.mjs` (slowed clock through the DevTools Animation domain, real mouse click or hover, cookie jar for signed-in pages, warm-up visits for dev servers, `--sheet` writes one labelled strip). Motion you haven't looked at frame by frame isn't verified. Drive it from a controllable clock and capture at 60 fps. Don't try to eyeball hundreds of frames: plot the pixel difference between neighboring frames first, because a pop is a spike and a dead stretch is a flat line. Then look at the frames around each one in a labeled strip. Screenshots time out on a busy machine, so run one capture at a time. Check:

- [ ] **First frame:** the response starts at once. A simulated network wait, a press being held or a scripted hand reaching isn't a dead frame, but the wait still shows something happening.
- [ ] **Origin:** if something emanates from a trigger, measure it. The start point equals the trigger's center in screen space, including under any camera or scale transform. Print the numbers. Motion that reads in order, like a chart filling left to right, is exempt.
- [ ] **Last frame:** it settles with no pop, snap or re-layout.
- [ ] **No flash:** no frame shows a wrong state. Test every state pair, e.g. all six transitions among three themes, under both OS schemes, with pixel probes where the risk is real.
- [ ] **Readable:** hold words long enough to read before the camera or the next beat moves on.
- [ ] **No twitch:** no backward jump or element swap mid-move.
- [ ] **No collisions:** nothing overlaps or clips by accident.
- [ ] **Text survives:** where text passes through refraction or a transform, glyphs bend without shattering or fringing.
- [ ] **Reversal:** where it can be undone, interrupt it halfway. It returns smoothly, to the right place.
- [ ] **Same ending:** pointer, keyboard and reduced motion finish on the same state.
- [ ] **Empty submit and stopped states** say something in words.
- [ ] **Reduced motion,** keyboard path, and no console errors.

Then check at the final viewing size: the smallest important text is legible, and the change you're proud of is visible there. If it's only visible at full size, move the camera or redesign it.

Once per project, test every path, link and button in Chromium, Firefox and WebKit (Playwright projects) and on one real phone: in hand, in the glare of an ordinary room, a thumb at arm's length. A screenshot hides reach, glare, scroll feel and touch spacing. [Trust 20, ustwo 79]

Slow it to 2-5x (DevTools Animations panel, or temporarily multiply the durations) and ask: do two distinct states overlap in a color change, does the ease start or stop abruptly, is the `transform-origin` right, do opacity, transform and color move in step. Review the motion again the next day: imperfections show with fresh eyes.

Final read: what's the weakest thing on screen now? If fixing it would change the score, you aren't done. If it wouldn't, stop.

Adapted from emil-design-eng by Emil Kowalski (MIT). Adapted from charles-polish by Charles Liu (MIT).
