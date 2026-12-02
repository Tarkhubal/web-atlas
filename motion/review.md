# Reviewing, auditing and pruning motion

Four jobs on motion that already exists or is proposed: review a diff, audit a codebase, find what should move, remove what should not. Values (curves, durations, springs) come from `library-choice.md` "Curves and springs" and `craft/polish.md`; never approximate one. Frame problems: `performance.md`. Gestures: `gestures.md`.

Default to flagging: approval is earned. A transition that works but feels sluggish, leaves from the wrong origin, fires too often or drops frames is a regression, not a pass. When unsure whether motion feels right, the strongest move is often to delete it.

## Standing rule over this file

The atlas rule is motion everywhere on caused changes (`SKILL.md`, "Rules that hold everywhere"): a state change that snaps is a defect. So "remove" below targets what makes people wait, repeats without cause, loops beside text or moves data being read. It never means a high-frequency action goes without a transition: keyboard-triggered and 100+ per day actions get a near-instant one (under 100 ms, opacity or color, never a travel), so the change does not teleport and nobody waits.

## The gate (new or existing motion)

Frequency, then purpose, then speed, then function. Record the answer for each.

| Frequency | Decision |
| --- | --- |
| 100+ per day, any keyboard-initiated action (shortcut, palette, focus jump, arrow navigation) | instant: no wait, no travel |
| Tens per day (hover, list navigation, frequent toggles) | near-imperceptible: color or opacity, 100 to 150 ms |
| Occasional (modal, drawer, toast, settings) | standard, under 300 ms |
| Rare or first time (onboarding, success, celebration) | the delight budget: bounce and a longer beat live here |

Purpose, in one of these words, or cut it: feedback (the interface heard you), spatial consistency (where it came from or went), state indication, preventing a jarring change (content that would teleport), explanation (marketing and onboarding only), delight (rare tier only). "It looks cool" on a frequently seen element is not a purpose.

Speed: it must work inside the budget. If the moment only works as a slow, showy animation, it fails. Function: data people read or act on (a chart, a table, a balance) does not move for style; a mouse-tracking effect belongs on a marketing page.

## Review: the ten standards

Every animation in the diff is measured against these; a violation is a finding.

1. Justified: the gate above.
2. Frequency-appropriate: as the table.
3. Responsive easing: enter and exit use `ease-out` or a strong custom curve; built-in CSS easings are too weak for deliberate motion.
4. Under 300 ms for UI (`craft/polish.md` table for the exceptions).
5. Origin and physicality: popovers, menus and tooltips scale from their trigger; never from `scale(0)`, start at `scale(0.95)` plus opacity; modals stay centered.
6. Interruptible: anything triggered rapidly or by a gesture uses transitions or springs, not keyframes.
7. Composite properties only (`performance.md`).
8. Reduced motion handled (same information, no movement) and hover motion gated by `(hover: hover) and (pointer: fine)`.
9. Asymmetric: slow on the deliberate phase (press, hold, destructive confirm), snappy on the system response.
10. Cohesion: motion matches the component's personality and the product (playful can bounce, a dashboard stays crisp). A jarring crossfade where a 2px blur would bridge two states is a finding.

Flag on sight: `transition: all`; `scale(0)` or pure-fade entrances with no initial transform; `ease-in` on any entrance; travel or a wait on a keyboard shortcut; UI duration over 300 ms with no reason; `transform-origin: center` on a trigger-anchored popover; keyframes on toasts or toggles; animated layout properties (accordion height excepted); a variable on a parent driving child transforms; movement with no reduced-motion branch; ungated `:hover` motion; symmetric timing on a press-and-release; an everything-at-once group entrance where 30 to 80 ms of non-uniform stagger belongs (`library-choice.md` "Choreography").

### Fix in this order

Earlier moves beat later ones:

1. Delete it (no purpose, keyboard-triggered).
2. Reduce it: shorter, smaller transform, fewer properties.
3. Fix the easing.
4. Fix origin and physicality.
5. Make it interruptible (keyframes to transitions, a spring for gestures).
6. Move it to the compositor (`performance.md`).
7. Asymmetric timing.
8. Polish: blur to mask a crossfade, stagger, `@starting-style` entry, a spring on elements that should feel alive.
9. Reduced motion, hover gating, cohesion.

### Output

A table, one row per issue, never a before/after list:

| Before | After | Why |
| --- | --- | --- |
| `transition: all 300ms` | `transition: transform 200ms var(--ease-out)` | named properties; `all` animates unintended ones |
| `ease-in` on a dropdown | `ease-out` with the strong curve | the slow start delays the moment people watch |
| `transform-origin: center` on a popover | the trigger's origin | popovers grow out of what opened them |

Then a verdict grouped by impact, highest first, empty tiers omitted: feel-breaking regressions; missed simplifications; performance; interruptibility and timing; origin, physicality, cohesion; accessibility. Close with Block (any feel-breaking regression, travel or a wait on a keyboard action, `scale(0)` or `ease-in` on UI, a layout-property animation with an easy compositor fix) or Approve. Cite `file:line`.

## Audit a codebase

1. Recon: stack and libraries (CSS, WAAPI, Motion, GSAP), where motion lives (tokens, keyframes, props, gesture handlers), existing `--ease-*` and duration tokens (extend them, never fork), the product's personality, and a frequency tier for every animated surface.
2. Sweep with grep: `transition`, `animation`, `@keyframes`, `motion.`, `animate=`, `useSpring`, `ease-in`, `transition: all`, `scale(0`, `prefers-reduced-motion`, `transform-origin`, `whileInView`, `AnimatePresence`, `IntersectionObserver`, `infinite`.
3. Audit eight categories: purpose and frequency; easing and duration; physicality and origin; interruptibility; performance; accessibility; cohesion and tokens (five near-identical hand-typed cubic-beziers is a finding); missed opportunities.
4. Re-read the cited code before reporting. Reject by-design cases (a centered modal, a long marketing duration, a documented trade-off).
5. One table ordered by leverage (impact over effort): severity (HIGH feel-breaking, MEDIUM noticeably off, LOW polish), category, `file:line`, finding, fix. "The motion is already right" is a valid result.

A fix handed to someone else (another model included) is self-contained: the exact file, the code excerpt, the exact curve, duration and spring, the hard scope boundary, and a feel-check step (slow motion, frame by frame via `scripts/frames.mjs`, a real device for gestures). Feel that cannot be judged from code goes in the plan as a check, not as a guessed value.

## Find what should move (and reject the rest)

An opportunity finder that suggests motion everywhere is worse than none: expect to reject most candidates, report at most 5 to 7 for an app, ordered by leverage. Seams worth a look:

- Pressable elements with no `:active` state: `scale(0.96)` (`craft/polish.md`), 100 to 160 ms.
- A destructive action confirmed by a plain click: hold-to-confirm (`reveals-and-masks.md` section 5d).
- Content that swaps, appears or vanishes: entrance from `scale(0.95)` plus opacity with `@starting-style`; an accordion that snaps; list rows added or removed (transitions, so rapid triggers retarget).
- A panel with no connection to its trigger: scale from the trigger's origin.
- A grid or list that pops in all at once, on a page seen occasionally: 30 to 80 ms non-uniform stagger, one entrance per container.
- A draggable that snaps with no physics: spring, velocity dismissal, rubber band (`gestures.md`).
- A rare high-emotion moment rendered flat (first run, empty state, success).

List up to 5 considered-and-rejected places with the gate question that killed each. That list is what separates a finding from a wishlist.

## Remove what the interface does not need

Burden of proof reversed: an animation stays only if it passes the gate; "it is already there" and "it looks nice" are not defenses. Deleting everything is also wrong: motion that bridges a jarring change earns its place.

```
Keyboard-triggered (shortcut, palette, focus jump)?       -> make it instant (standing rule above)
Seen 100+ times a day (in-app navigation, tab switches)?  -> make it near-instant
On data being read (chart, table, number)?                -> remove, unless it shows a real change in value
No nameable purpose?                                      -> rare first-time moment? keep. Else remove.
Tens per day (hover, frequent toggle)?                    -> reduce
Over budget (over 300 ms, or a slide where a fade says the same)? -> reduce
Otherwise                                                 -> keep
```

Marketing gets latitude for one hero entrance and explanation; repeated scroll reveals on every section still fail (the visitor sees one per section, every visit, and they hold content back from fast scrollers).

| Today | Reduced to |
| --- | --- |
| hover with scale, lift or shadow growth | color or opacity, 150 ms at most, same curve |
| slide or scale entrance on a frequent surface | opacity, 150 ms |
| UI animation over 300 ms | 200 to 250 ms, same curve |
| stagger over 80 ms per item or 300 ms total | cap at 30 ms per item, or fade the group as one |
| infinite loop (pulse, shimmer, glow) on a persistent element | once, or the static end state |

If reducing leaves motion too small to carry its purpose, delete it.

Hunt list: fade-in on every section (`whileInView`, reveal classes, AOS); hover scale on non-primary cards; infinite pulses, orbs, glowing borders, spinning icons that are not loaders; staggered entrances on lists loaded many times a day; charts that redraw from zero on each mount or refresh; numbers that count up on load rather than on a change; table rows animating in on load; spinners on operations under 300 ms (the flash reads as a glitch); skeleton shimmer on content under 300 ms.

### Hazards before deleting

- Hidden start states: `forwards` keyframes from `opacity: 0`, `initial={{ opacity: 0 }}`, a reveal class at `opacity: 0` until an observer fires. Delete the animation without the start state and the element stays invisible. Remove both.
- Code waiting on the animation: `onAnimationEnd`, `transitionend`, `onExitComplete`, a `setTimeout` sized to a duration.
- Exit animations that delay unmount: once the exit is gone the component unmounts at once; move what ran in `onExitComplete`.
- A layout animation hiding a jump (`layout`, FLIP): remove it and the shift appears. Keep it and report the shift.
- Focus moved in an animation callback must move immediately.
- Tests and selectors that wait on animation classes or durations.

Then clean up what they orphaned: unused `@keyframes` and utilities, `motion.div` with no motion props, empty `AnimatePresence`, unused variants and imports, token entries with zero references. A library no longer imported anywhere: propose dropping it, do not uninstall it unasked.

Report as a table of removed and reduced items (location, was, verdict, deciding branch), a "kept" list of up to 5 with the purpose that saved each, and the orphans removed.

## Check it before sign-off

Slow it 2 to 5 times (DevTools Animations panel, or `scripts/frames.mjs` on a page) and check that colors crossfade cleanly, easing does not stop abruptly, the origin is right and coordinated properties stay in sync. Gestures on a real phone. Look again the next day: imperfections invisible while building surface later.

## Glossary: say what you mean

Name the effect to ask for it precisely; one term per line, closest alternates beside it.

- Entrances: fade (opacity); slide in (from off-screen); scale in (small to full, with a fade); pop in (slight overshoot); reveal (uncovered by clip-path or mask); enter and exit (played on add and remove).
- Timing: keyframes; tween (generated in-betweens); stagger (items start one after another); orchestration (several animations timed as one motion); fill mode (whether first or last frame styles hold before and after); stepped animation (discrete steps, a countdown).
- Movement: translate, scale, rotate, skew, 3D tilt or flip, perspective (lower value exaggerates depth), transform origin, origin-aware animation (a popover grows out of its trigger instead of its center).
- Between states: crossfade (two fade in the same spot); continuity transition (a change that keeps you oriented); morph (one shape becomes another); shared element transition (a thumbnail travels and expands into a card); layout animation (a size or position change animates instead of snapping); accordion; direction-aware transition (forward and back slide opposite ways).
- Scroll: scroll reveal; scroll-driven animation (progress tied to scroll position); parallax; page transition; view transition (the browser morphs between two states or pages).
- Feedback: hover effect; press feedback (a small scale-down); hold to confirm; drag (often with momentum); drag to reorder; swipe to dismiss; rubber-banding (resistance and snap-back past a boundary); shake or wiggle (error or rejected input); ripple.
- Easing: ease-out (fast start, default for responses); ease-in (slow start, avoid); ease-in-out (on-screen A to B); linear (spinners, marquees, progress); cubic-bezier (custom curve); asymmetric easing (accelerates and decelerates at different rates, feels more alive).
- Springs: spring (physics, no fixed duration); stiffness; damping (lower means more bounce); mass; bounce; perceptual duration (when it looks finished, though it keeps micro-settling); momentum; velocity (carried into the next animation on interruption); interruptible animation.
- Ambient: marquee; loop; alternate (yoyo); orbit; pulse; float; idle animation (plays while waiting for interaction).
- Polish: blur (soften or mask imperfections); clip-path (a hard-edged shape; reveals, sliders); mask (like clip-path with soft, fadeable edges); before and after slider; line drawing (an SVG path draws itself); text morph; skeleton or shimmer; number ticker; tabular numbers (fixed-width digits so counters do not shift); typewriter.
- Performance: jank (visible stutter); dropped frame; compositing (the GPU moves or fades a layer without layout or paint); `will-change`; layout thrashing (reading layout right after writing styles, repeatedly).
- Principles: purposeful animation; anticipation (a small wind-up the other way); follow-through (parts settle after the main motion stops); squash and stretch; perceived performance; frequency of use (the more often seen, the shorter and subtler); spatial consistency; reduced motion.

Adapted from review-animations, improve-animations, find-animation-opportunities, remove-animations and animation-vocabulary by Emil Kowalski (MIT).
