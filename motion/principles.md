# Motion principles

How an interface moves and responds, as one pass of six questions asked in this order: should it move, does it answer at once, where does the eye go, how does it move, can people find, hit and choose it, can they finish. A later answer never rescues an earlier one: the best curve on a motion that should not exist is still wrong.

This file holds what `../craft/polish.md` does not. Polish already settles the frequency tree ("Should it animate?"), the curve tree, the duration table, interruptibility, the 0.95 start, the theme-swap rule, storyboards, sound and the frame-by-frame verify: use those, do not copy them here. Tool choice is `library-choice.md`, page changes are `view-transitions.md`, pointer effects are `pointer-and-cursor.md`, progress that remembers is `reveals-and-masks.md` 5b, digit counters are `text-and-type.md` 3.

## Run it

1. List the interactions in scope: what starts each (pointer, touch, keyboard, network, scroll), how often one person sets it off in a day, what it must tell them. Cut every element and step that does not serve the task (Occam, part 3) before polishing.
2. Walk questions 1-6 for each. Skip a section nothing in scope can trigger (nothing travels across the screen, so no arcs).
3. Name the numbers: durations, curves and springs live as custom properties or one constants file, and elements that behave alike share them. Two durations 20ms apart read as a mistake.
4. Run "Checks" at the end, then the frame sheet of `../craft/polish.md`.

Reviewing without being asked to fix: change nothing. One row per finding: severity (broken: wrong result, lost input, unreachable by keyboard, motion that ignores reduced motion; friction; polish), rule, where, before, after. Sort by severity, then by question.

# Part 1. Principles of UX and animation

## Q1. Should it move

Frequency and "does it answer a question" are in polish. What it lacks:

- **Tooltips after the first.** The first one in a group waits (600-700ms) and animates. While one is open, the neighbour shows at once with no delay and no transition. Keyboard focus shows a tooltip at once. The delay exists so a passing pointer opens nothing; once someone reads tooltips they already waited. This holds on an all-day toolbar too.

```css
.tooltip { opacity: 0; scale: 0.97; transition: opacity 90ms var(--ease-out), scale 90ms var(--ease-out); }
.has-tip:hover .tooltip {
    opacity: 1; scale: 1;
    transition-duration: 125ms; transition-delay: 600ms;  /* delay on the open state only */
}
.has-tip:focus-visible .tooltip { opacity: 1; scale: 1; transition: none; }
.tips-warm .tooltip, .tips-warm .has-tip:hover .tooltip { transition: none; }
```

    The group turns warm on the first `transitionend` of a `.tooltip` and cools 300ms after `pointerout` (clear the timer on `pointerover`). Gate the hover rule with `@media (hover: hover) and (pointer: fine)`.

## Q2. Does it answer at once

People stay in flow under 400ms (Doherty).

- The pressed state shows on the frame of the input, never after a round trip.
- Optimistic update for actions that almost never fail (like, toggle, reorder, mark read, send, remove): the change starts on the same frame and rolls back with a message if the server refuses.
- Delete, archive and send leave the screen at once and offer Undo in a toast for 5 s or more. The request goes out when the window closes or the page hides. Confirm only the irreversible, and name the action on the button ("Delete 3 files"): people click through confirmations by habit, Undo still works after the slip.
- Multi-step flow: a step that passes browser validation saves in the background; a failed save shows a toast with Retry and keeps their place. A step the next one needs (shipping cost from the saved address) waits like a final submit.
- Every final submit (paying, ordering): disable the trigger at once, show a spinner only after 300ms, hold it at least 500ms once shown. A fast answer never flashes a spinner, a slow one never flickers.
- Past 1 s, a skeleton the size of the result, where it will land. Reads show the cached last value then reconcile; never render a default that flips when the fetch lands.
- Seconds-long unskippable work (first import, file processing): background, or behind something worth watching. A spinner that must show spins fast: a quicker spin shortens the felt wait.

```css
.async-button { display: inline-grid; }
.async-button > * {
    grid-area: 1 / 1; place-self: center; opacity: 0; scale: 0.9;
    transition: opacity 150ms var(--ease-out), scale 150ms var(--ease-out);
}
.async-button[data-state="idle"] > .label,
.async-button[data-state="pending"] > .spinner,
.async-button[data-state="success"] > .check { opacity: 1; scale: 1; }
```

    Label, spinner and check share one grid cell, so the button never changes width. Inactive layers are `aria-hidden`; the result is announced in an `aria-live` region. Drive `data-state`: `pending` after a 300ms timer, `success` or back to `idle` only after the spinner has shown 500ms.

## Q3. Where should the eye go

- **Staging.** One primary motion at a time: the element touched or the one that answers. The rest holds still or recedes (a 40-50% black scrim behind an expanded card, siblings at 0.5 opacity). One action that sets off several motions chains them, each starting as the one before lands (photo reaches the cart, then the badge bumps).
- **Stagger.** Copies of one element entering together (rows, cards, menu items): 40-70ms apart, the longer gap for 3-4 items, only the first 6 offset. Distinct pieces of a section (heading, copy, actions): 80-100ms apart. Content riding a container that already moves (drawer rows, modal body) arrives with it in one piece. In CSS, `animation-delay: calc(var(--order) * 90ms)` with `--order` set per piece.
- **Von Restorff.** One element per view breaks the pattern: the primary action in the accent. Never two. Pair colour with size, weight or position.
- **Serial position.** The first and last items of a sequence are remembered best: the most important at the ends (first and last tab, top of a menu), the least used in the middle. Open every screen with what it is for.
- **Secondary action.** Only on top of a primary motion, in the rare moments of polish "Should it animate?". Starts with the primary or up to 100ms after, ends within 150ms of it, moves at most a third as much: the check draws in, then a ring scales 1 to 1.4 as it fades.
- **Exaggeration.** Only where a moment must register: error on submit, a failed attempt, a first success. The shake and its rules are in polish ("Form errors"). Never on blur, never on neutral changes (opening a menu, switching tabs): exaggeration is a volume knob.

## Q4. How should it move

- **Exits** are 20-30% shorter and quieter than the entrance: a fade with an 8-16px nudge toward where it goes, or back to the scale it entered from, never its full height. Exception: when the destination is the point (drawer closing, card swiped away), it leaves the way it came. Never an instant `display: none` on something that animated in. Whatever stays mounted to animate out is `inert` and `pointer-events: none` while closed.
- **Feel is a brand choice, made once, in the tokens.** Product UI: the polish table as written, speed first. Marketing surfaces: a brand that sells speed takes the low end of every range; calm, trust or luxury up to 1.5x the table on `ease`; young and loud, ease-in-out on entrances too; unsure, the table.
- **Origin and start.** Popovers, dropdowns, selects and tooltips scale from their trigger (`transform-origin` at the trigger side; Radix `--radix-<component>-content-transform-origin`, Base UI `--transform-origin`). A modal has no neighbour trigger and scales from its centre. Start: popover and menu 0.95, tooltip and modal 0.97, always with `opacity: 0`, never `scale(0)`. Modal and overlay, drawer and backdrop, tooltip and arrow share one duration and curve.
- **Press and hover.** Buttons, icon buttons and chips scale to 0.97 on `:active` in 150ms ease-out, never below 0.95; surfaces wider than 200px change background instead (3% of a wide card is a jump). Dense all-day controls (toolbars, editor chrome) skip the scale, darken on press with no transition, via a `dense` opt-out on the button. If the element already has a transform, scale a wrapper. Put hover motion on a parent that stays still and animate a child, or the element slides off the cursor and flickers: `.card:hover .card-inner { translate: 0 -4px; }`.
- **Anticipation.** A wind-up (5-10% of the travel the opposite way, or scale 0.95, over 80-120ms) only before a rare launch (confetti on a first success, a card sent at the end of onboarding). Never before anything done often: the wind-up is latency.
- **Arcs.** Between two points that differ on both axes by over 40px (photo flying to the cart, floating button to a corner): a path bulging 10-20% of the distance off the line. One-axis moves (drawers, reorders) stay straight. Mid-air the object scales up to 1.3 at the peak and its shadow grows (`0 2px 4px` to `0 24px 32px`), so it rises off the page.

```js
// progress 0..1 already eased; lift = 10-20% of the distance, in px
const alongArc = (a, b, lift, t) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t - lift * Math.sin(Math.PI * t),
});
```

    CSS-only: x and y on two nested wrappers over the same duration on different curves (x ease-out, y ease-in-out); the axis that gets ahead decides which way it bows. Never animate `box-shadow` per frame: draw the big shadow once on `::after` and fade it (`@keyframes rise { 50% { opacity: 1; } }`).
- **Follow-through.** When a container stops, its non-text parts (toast icon, sheet grabber, dragged card image) settle a beat later: a softer spring (damping ratio 0.7-0.85) or 20-40ms late, overshoot under 4% of the travel. Text never lags or wobbles; nothing used many times a day gets it. In a rare moment the hero object may rebound up to 1 s.
- **Squash and stretch.** Only for things that behave physically (a bounce, a landing, a drop, a slider thumb jumping to a value). Stretch along the travel in step with speed, squash on impact, scaleX x scaleY near 1. A thumb of 64px or less may reach 1.3 x 0.85; larger things stay within 15%; settled within 250ms. Squash the shape, never the text in it, never inputs or layout containers.
- **Solid drawing.** Anything that flips or tilts gets `perspective` 600-1000px on its parent (lower exaggerates), `transform-style: preserve-3d`, `backface-visibility: hidden` on each face; never fake a flip with `scaleX`. Darken the face turning away (up to 30% black at 90 degrees) and shrink the shadow as it lifts. Press feedback goes on the parent so it never overwrites the rotation. In a 3D carousel leave more room around the centre item so turned items never cut through each other.
- **Swap in place.** One element replaces another in the same spot (label to spinner, copy icon to check): both at once, stacked in one grid cell so nothing shifts; never wait for the old one to leave. Motion: `AnimatePresence mode="popLayout"` (the default `sync` keeps the leaver in layout and the newcomer jumps). Icons cross-fade through a 2px blur with scale 0.3 to 1 on a spring with no bounce (0.8 looks like a flicker). Text cross-fading in place and content arriving in a morphing shape blur 4px; never past 20px, it drops frames in Safari. A thing travelling or reshaping stays one element for the whole move.
- **Text that changes in place:** typed or changing per keystroke, no animation. A number: per-digit roll, only the changed digits, all in the value's direction (a 9 to 0 carry rises when the value grows), never queued, a jump (0 to 1,284) rolls once. A one-to-three word label: morph, because its meaning changed (never headings or body). Longer text: 200ms cross-fade through a 4px blur. Animated characters are `aria-hidden` with the full text beside them, visually hidden.
- **Loops.** Only ambient objects and rare moments: a small drift (up to 10px) and a 1-3% scale out of phase, driven by a sine rather than keyframes (keyframes show a seam), phase offset per item instead of a delay, paused off screen. Never loop what people read or aim at.

```js
const wave = (s, rate, offset = 0) => Math.sin(2 * Math.PI * (rate * s + offset));  // -1..1
const drift = wave(t, 0.8) * 10;                                  // +-10px
const breathe = 1 + wave(t, 0.8, 0.25) * 0.02;                    // out of step with the drift
```
- **Shaky animations.** `transform` and `opacity` only (colour and `stroke-dashoffset` are fine). Collapse a removed row with FLIP, open an expander with grid rows. A pixel shift at the start or end of a move is the CPU to GPU hand-off: `will-change: transform` on that element only. Never animate a custom property read deep in a tree; never drive a per-frame animation through React state.
- **Fluid interface.** Before animating a state change inside one region, ask whether an element in the old state has a counterpart in the new one (the button that opens a form, the card that opens its detail, the highlight under the selected tab). Yes: it becomes it, one element morphing position, size, radius and fill (shared `view-transition-name` or Motion `layoutId`, 300-400ms, spring with no bounce), content fading through a 4px blur and never stretching. Something going somewhere (item to trash, product to cart): it travels on an arc and lands, never vanishes here and appears there. Nothing carries over: the container reshapes while old fades out and new fades in, never a hard cut. Decide what becomes what before laying out the second state: if two states share no shape, change the layout, not the curve. This is polish, ranked under every broken state. A shared move that runs while the page is busy (a tab highlight sliding as the next page loads) uses CSS or WAAPI on `transform`; Motion `layout` runs on the main thread and drops frames then.
- **Mean something.** An item leaves toward where it went (deleted row collapses, archived slides to the archive, sent message rises). Finished things recede. A hint shows the gesture instead of describing it (a looping hand that swipes, gone on first touch). Physical-object rules are in polish.

Slop trap: a spring or arc on a control used all day, a blur on every transition, three stagger delays on content inside a moving drawer.

## Q5. Can people find it, hit it, choose it, type into it

| Law | Rule |
| --- | --- |
| Proximity | Things that belong together sit closer to each other than to anything else: the gap between groups is at least twice the gap inside one; a label sits closer to its own field than to the field above |
| Similarity | One look per role, everywhere: every link, every destructive action, every card of a type. Things that work differently look different |
| Uniform connectedness | A shared container or a connecting line groups more strongly than proximity: tie label, value and action with one background or border; join stepper steps with a line; never put unrelated items in one container |
| Pragnanz | Before adding a border, divider, card or icon, check that spacing and alignment do not already show the structure; fewest alignment lines, sizes and colours |
| Fitts | Primary action largest and nearest the pointer or thumb (beside the field it submits, bottom of the screen on a phone). Destructive actions sit away from it, and in a confirmation for one, Cancel takes default focus |
| Hick | For options weighed against each other (plans, sort orders, settings): cut those few pick, at most 7 per group under a heading. Search first when people know what they want (palettes, country and font pickers). One decision per step in onboarding and checkout. Mark one option recommended only with a real recommendation; never pre-select what costs money or shares data |
| Miller | Chunk anything read, compared or typed past 5 units: cards 4-4-4-4 (Amex 4-6-5), phone in national format, codes 3 + 3, forms in sections of at most 5 fields, top navigation at 7 or fewer. Fixed-pattern numbers format as typed. Never make people carry a value to the next screen |
| Jakob | Keep conventions: logo top left goes home, account and cart top right, Cmd/Ctrl+K opens the palette, Esc closes the top layer, Enter submits a one-field form, a magnifier is search, links look like links. Novelty goes in content and craft, not in where things live. Break one only with a first-time teach and the usual path still working |
| Postel | Accept messy input, return one clean format. A date from a known range (delivery day, booking): a picker limited to valid days. A date typed from memory (birthday), a phone or card number, an email: a text field parsing every common form ("15 jan 2026", "2026-01-15", "1/15/26", spaces, dashes, stray capitals, trailing whitespace), shown back normalized on blur. Validate on blur or submit, never during first typing; once an error shows, re-check per keystroke so it clears. On parse failure keep the typed text and name the format with an example |

Small targets: 44x44px on touch, 40x40 where the only input is a mouse. Grow the area with a pseudo-element, never the visual. Where two grown areas overlap, shrink both equally, never under 24x24 (WCAG 2.2), then space them apart. A whole row that acts as one link is one target.

```css
.tiny-button { position: relative; }
.tiny-button::before {
    content: "";
    position: absolute;
    inset: 50% auto auto 50%;
    width: max(100%, 44px);   /* 40px where the only input is a mouse */
    height: max(100%, 44px);
    translate: -50% -50%;
}
```

## Q6. Can people finish

- **Tesler.** Complexity moves, it does not vanish: the product takes it. Pre-fill what it can infer (country from locale, city from postcode, name and email from the account), default to what most pick, never ask what it knows. When an option costs extra or shares data, the default is the free, private one.
- **Parkinson.** A task fills the time given: shrink it. `autocomplete` attributes, remembered last values, the common answer as one tap, optional fields off the main path, and the duration said up front ("About 2 minutes").
- **Occam and progressive disclosure.** Of two designs that work, ship the one with fewer parts. Show what most need, put the rest behind "More options", reveal a follow-up field only after the answer that needs it. Never hide something most visits need.
- **Pareto.** Find the few features that carry most use (usage data, or the core task): prime spots, defaults and first polish go there; the rest one level down.
- **Errors: prevent, then recover.** Prevent with constrained input (valid-day picker, stepper), impossible options disabled with the reason beside them, the expected format shown before typing. Recover with Undo over confirmation; on failure keep everything entered and say what happened and how to fix it, beside the field or action that failed.
- **Zeigarnik and goal gradient.** Show where they are and what is left ("Step 2 of 4", "3 fields left", ticked checklist), save partial progress, offer to continue. Count work done: progress never reads 0% once they did something, and a step bar grows from its last value, never backward (`transform: scaleX(value)`, origin left, 300ms ease-in-out).
- **Peak-end.** People judge by the most intense moment and the end. End every flow on a confirmation saying what happened and what comes next, never a bare redirect. Celebrate real milestones only; routine completions get a quiet confirmation. Fix the worst moment (an error, a long wait) before polishing an average one.

## Checks

On top of polish's frame-by-frame verify:

- [ ] Hammer the keyboard through every list, menu and shortcut: nothing trails the keys.
- [ ] Sweep the pointer across every list, toolbar and tooltip row: highlights follow at once, tooltips after the first are instant, nothing under the pointer flickers.
- [ ] Slow the network to 1 s or more and force each failure (offline, server error): presses register at once, no spinner under 300ms, optimistic changes roll back with a message, nothing typed is lost.
- [ ] Tap the edges of every small target on a phone: each hits, no hover state sticks.
- [ ] Paste messy input into every field (spaces, dashes, a date three ways): parsed, shown back clean.
- [ ] Finish every flow once as a new person: defaults filled, progress visible, last screen says what happened.
- [ ] Step every number up, down, across a carry (99, 100, 99) and fast: only changed digits move, all in the value's direction, nothing beside them shifts.
- [ ] Reduced motion: nothing moves, scales or rotates, nothing plays by itself; a slide becomes a fade, a roll or morph a cross-fade; a loop stops on its most telling frame; only a progress indicator keeps moving, because a frozen one looks like a hang. In Motion, wrap the app in `<MotionConfig reducedMotion="user">` (its default is `"never"`).
- [ ] Tenth use: run each at full speed as someone seeing it for the tenth time today; cut or shorten what starts to feel slow.
- [ ] Fresh eyes: never sign off an animation in the session that made it.

Adapted from charles-ux-animation by Charles Liu (MIT).

# Part 2. Fluid, interruptible, physical motion

The through-line: an interface feels alive when motion starts from the current on-screen value, inherits the user's velocity, projects momentum forward and can be grabbed and reversed at any instant. Springs are the tool, because they retarget and carry velocity. Split by input: a toggle or state change (menu, tab, accordion) runs on a CSS transition, which also retargets from where it is; anything a finger can hold, throw or redirect (sheet, slider, carousel, drag) runs on a spring, never a transition or keyframes.

## Response

- Respond on pointer-down, not on release. Highlight on touch-down, commit on touch-up; allow cancel by dragging away and back. A press scale uses `:active` with 100ms ease-out.
- Audit every latency on the input path: debounces, artificial timers, transition waits. Anything not essential is a regression.
- Feedback is continuous during the gesture: a drag, slider or drawer updates 1:1 with the pointer the whole way, not only on release.

## Direct manipulation

The element stays glued to the pointer at the offset where it was grabbed; snapping to its centre on grab breaks the illusion. Pointer Events with `setPointerCapture`, so tracking survives leaving the element. Keep the last few `pointermove` samples (position and timestamp): release velocity comes from them.

```js
el.addEventListener("pointerdown", (e) => {
    el.setPointerCapture(e.pointerId);
    const grabOffset = e.clientY - el.getBoundingClientRect().top;  // keep where they grabbed
    // track { y, t } samples for release velocity
});
```

Detect every plausible gesture in parallel from the first move, then cancel the losers once intent is clear; a `swipeleft` event reports only a final state and throws away the tracking feedback needs. Require about 10px of movement before committing to a direction. Pay the double-tap delay only where double-tap exists.

## Interruptible, from the live value

Never lock input during a transition. On interrupt, read the live on-screen transform and start the new motion from there, never from the logical target (a visible jump). Replacing one animation with another at a reversal creates a velocity discontinuity, a brick wall: use a spring that re-targets with its current velocity. Decompose 2D motion into independent X and Y springs; one spring on the 2D distance desyncs when the axes have different velocities. A closing modal the user grabs follows the finger; it does not finish closing, then reopen.

## Springs

Think in damping ratio (1.0 critically damped, no overshoot; below 1 overshoots) and response (seconds to reach the target; not a duration, settle time emerges). Default every touchable thing to critically damped. Bounce (damping about 0.8) only when the gesture carried momentum (flick, throw, release): overshoot on a menu that faded in feels wrong, on a card you flicked it feels right.

| Interaction | Damping | Response |
| --- | --- | --- |
| Move, reposition (picture in picture) | 1.0 | 0.4 |
| Rotation | 0.8 | 0.4 |
| Drawer, sheet | 0.8 | 0.3 |

Motion maps this to `{ type: "spring", bounce: 0, duration: 0.4 }`; its `damping` is a physics coefficient, not this ratio. House default: `bounce: 0`, bounce 0.2 for momentum only.

## Velocity hand-off and momentum projection

On release the motion continues at the pointer's exact velocity, so there is no seam between drag and animation. Motion takes absolute px/s in the `velocity` option; an API that wants relative velocity gets `gestureVelocity / (target - current)`. Do not snap to the nearest bound from the release point: project where the gesture is going (exponential decay, not the textbook v^2 / 2a), then snap to the nearest target of that projection and hand the velocity on. This is why a flick throws a sheet or carousel.

```js
// rate 0.998 = scroll feel, 0.99 = snappier; velocity in px/s
const project = (v, rate = 0.998) => (v / 1000) * rate / (1 - rate);
const target = nearestSnapPoint(position + project(releaseVelocity));
animateSpringTo(target, { velocity: releaseVelocity });
```

Drawers close on a flick even when barely moved: past about 0.1px/ms of release velocity, dismiss whatever the distance.

## Spatial consistency and hint

Enter and exit along the same path: a panel in from the right leaves to the right (in from the right, out the bottom reads as disconnected). Anchor menus, popovers and sheets to the element that triggered them. In-between frames point at the outcome: grow toward the finger, telegraph where it goes, do not interpolate blindly.

## Rubber banding

At an edge resist progressively, never a hard stop: a hard stop reads as frozen, resistance reads as "responsive, nothing more here". A small dead zone holds at the bound, then diminishing returns toward a ceiling never reached; spring back on release.

```js
const DEAD_ZONE = 12;   // px of overshoot that only holds at the bound
const SOFTNESS = 150;   // px of pull that reaches half the ceiling; larger is stiffer
const CEILING = 64;     // px the stretch approaches but never reaches
const past = Math.max(0, overshoot - DEAD_ZONE);
const stretch = CEILING * (past / (past + SOFTNESS));
```

## Materials and depth

- Chrome (nav, toolbar, sheet) is a translucent floating layer with content scrolling under it, not an opaque strip: `backdrop-filter: blur(20px) saturate(180%)` over a semi-transparent background, a bright 1px top edge as light catching it.
- Material weight encodes hierarchy: heavier and darker for structural regions (sidebar), lighter for what draws attention (buttons). Never stack a light translucent surface on another. Bigger surfaces read thicker: stronger blur, deeper shadow than a chip, heavier shadow over busy text, lighter over plain ground.
- Dim to focus, separate to keep flow. A modal task pairs the surface with a scrim and pushes the background back; a parallel panel uses translucency and offset with no scrim. Stacked sheets dim and push back each parent.
- Text on a translucent surface: higher contrast, slightly heavier, a small letter-spacing bump, never flat grey; colour sits on a solid layer, not the translucent foreground.
- A scroll edge effect (a small blur or gradient mask where content meets floating chrome) replaces the 1px divider under a sticky header, only where they actually overlap.
- Materialize, do not just fade: animate blur radius and scale together on enter and exit.

```css
.toolbar {
    background: rgb(255 255 255 / 0.6);
    backdrop-filter: blur(20px) saturate(180%);
    border-top: 1px solid rgb(255 255 255 / 0.4);
}
@media (prefers-reduced-transparency: reduce) {
    .toolbar { background: white; backdrop-filter: none; }
}
@media (prefers-contrast: more) { .toolbar { border: 1px solid CanvasText; } }
```

## Reduced motion, beyond the checks

Three independent signals: `prefers-reduced-motion` (slides, springs and parallax become a short opacity cross-fade, drop overshoot, keep opacity and colour changes that aid comprehension), `prefers-reduced-transparency` (frostier or solid surfaces), `prefers-contrast: more` (near-solid backgrounds, a defined border). Also avoid full-viewport moving backgrounds, slow oscillations near 0.2 Hz, abrupt brightness jumps (ease dark to light), and make large moving objects semi-transparent while they travel.

## Multimodal feedback

Causality (fire it on the causal event: toggle flips, item snaps home), harmony (visual, sound and haptic on the same frame; a CSS transition must not lag the audio or `navigator.vibrate`), utility (success, error, commit, snap only; over-feedback trains people to ignore it). Sound choice is in polish.

## Design principles to reason with

Purpose (decide what not to build). Agency (choices, easy undo, confirm only the destructive). Responsibility (ask for data at the right moment and only what is needed; add previews and disclaimers; cut a feature whose risk outweighs its value). Familiarity (honour known patterns and physics; break one only with a test, not an assumption). Flexibility (contexts, abilities, personalisation: rearrange, hide what they do not use). Simplicity, not minimalism (strip the unnecessary; burying everything in one place is minimal but not simple; sometimes adding context simplifies, like time remaining on a scrubber). Craft (every spacing, timing and alignment value defensible). Delight (the result of the other seven, not confetti on top; decide the emotion first).

- Feedback is of four kinds: status, completion, warning, error. Validate inline, not only on submit.
- Every screen answers: where am I, where can I go, what is there, how do I get out. Never trap the user.
- A control sits near what it affects and mirrors what it changes; needing a label to explain a control means the mapping is weak.
- Name nav items for their contents ("Progress", "Library"), not umbrellas ("Home").
- Prototype interactively and design interaction and visuals together; test in real context and review motion in slow motion.

Adapted from apple-design by Emil Kowalski (MIT).
