# Design laws: 20 laws of UX as one procedure for building or reviewing a screen or flow

A screen people get through without stopping to think shows only what the task needs, asks for nothing the app could work out, reads in groups at a glance, puts one thing first and ends by saying it worked. Each law below gives what people do, what to build and how to check it, so building and reviewing walk the same steps. The laws are Jon Yablonski's Laws of UX, plus three from elsewhere: progressive disclosure (Nielsen), recognition over recall (Nielsen's sixth heuristic) and the default effect (Johnson and Goldstein, 2003). Micro-rules on type, spacing, color and copy are in `foundations/design-tips.md`; details, states and motion are in `craft/polish.md`; the AI tells are in `craft/unslop.md`.

Not covered here, so a problem there goes in "problems no law covers": motion, hit-area size, how many choices to offer (Hick), chunking (Miller), conventions (Jakob), messy input (Postel), response time (Doherty). Hit areas and responsive numbers are in `foundations/grid-and-space.md`, fields in `foundations/forms-and-media.md`.

## Run it

Walk steps 1 to 8 in order, every time. Each step works on what the one before left: decide what is on the screen and what it asks before arranging it, arrange before choosing what stands out, make each screen work before the flow, polish last. A later step never rescues an earlier one: a polished screen nobody can finish is still unfinished. For a flow, run steps 2 to 5 on each screen, then step 6 across the flow.

- Run every check on the rendered screen at the width most people use (390 x 844 when unknown), then re-run only the layout checks (Pareto, proximity, Von Restorff, the five-second look) at the other widths. Judge layout on the render, behaviour (what a button does, what is saved, autofill hints) in the code.
- Skip a law nothing in scope can trigger. In a build, a failed check means fix and check again. What the request asked for gets built even when a law argues against it: build it, and name the law it breaks.
- **Reviewing**: change nothing, walk the same steps. Every failed check is a finding. Write each problem once, under the law whose rule names it (a tour goes under the paradox of the active user, not Occam); when two laws name it, take the earlier step. When a later finding removes something an earlier row fixed, drop the earlier row.

## 1. Name the job

Write down before judging anything:

- **The job**: what the screen or flow is for, one sentence.
- **The tasks**: what people come to do, most used first. Rank from usage data when there is any, else from the core task, and say which. Mark every inferred task "(assumed)". Business goals (opt-in, upsell) are tasks too: ranked below everything people came to do, kept in view, never the one thing that stands out.
- **The inventory**: every element, every question asked (field, choice, setting), every step.
- **What is missing**: walk each task against the inventory and list what it needs that is absent (a field, a way to pay, a way back). Each is a **broken** finding.

Why: "doesn't help" and "most important" mean nothing until tasks are written. A missing piece only shows if you look for it here.

## 2. Cut what does not help

Walk every item through this first:

    Does a task on the list need it?
        No  -> delete it (Occam's razor).
        Yes -> Do most people need it on most visits?
            Yes -> keep it in view, sized and placed by rank (Pareto).
            No  -> put it behind one row that opens in place (progressive disclosure).

Always in view, whatever the tree says: what people need before they commit (price, fee, required field, what a delete removes), the ways back and to help, and the business goals from step 1.

- **Pareto principle.** About 80% of use comes from 20% of features. Rank actions by use; the top fifth (at least one) gets the largest size, the first-look place and the default; the rest shrink, group into a menu or move a level down. Design and polish in rank order too. Check: list actions by prominence (size, then position); the order matches the use rank, and a rare action as big or as high as the top one is a finding.
- **Occam's razor.** Of two designs that work equally, the one with fewer parts is easier. Never add an element no task needs; for each existing one ask what breaks without it ("it adds interest" and "it fills space" count as nothing). Usual extras: an eyebrow or badge above a headline, an icon beside every label, a second button repeating the first, a caption restating its heading, decorative avatars and ticks. Check: cover each element in turn; if every task still works and reads as clearly, it goes. Walk twice, one cut exposes the next.
- **Progressive disclosure.** First view holds what most people need on most visits; the rest sits behind one row that opens in place (people keep their entries and place), named for what it holds ("Add a coupon"; "More options" only for a mix). A follow-up field appears only after the answer that needs it. Never more than two levels. Never hide what people need before they commit: a cost found after the click reads as a trick. Check: each control in view is used on most visits, each one behind the row is not, and nothing inside opens a third level.
- **Cognitive load.** Remove every bit of work that does not help the task. Label chart lines and slices on the chart, never with a legend matched by color. Names, not codes ("Visa ending 4021"); units beside values. Icon-only buttons only for icons everyone reads alike (search, close, back). One primary task per screen: a second task gets its own screen or region. Check: ask the screen's main question (which line is Web? what do I owe?) and trace the eye to the answer; every trip to a legend, key, footnote or tooltip is load to remove.
- **Law of Pragnanz.** People read an ambiguous image as the simplest form. Charts are flat: no 3D, exploded slices or gradient fills. A card has one edge (border or 1px shadow ring, never both) and one shadow that reads as one (layered soft ones are fine, never a second offset or colored shadow, glow, outline or gradient on top). One icon set at one stroke. One corner radius per element size, equal gaps, aligned edges. Check: describe each chart, icon and card in one short sentence of shapes ("a flat donut in three blues"); if it needs "3D", "glow" or "a second shadow", simplify.

## 3. Take work off people

For every screen that asks or teaches. Anything added here (a hint, a list of recents) goes back through step 2's tree.

- **Tesler's law.** Every task has complexity that cannot be removed, only moved; make the product carry it. Walk each remaining question:

        Can the app already know it (account, device time zone and locale, earlier answer)?
            Yes -> fill it in, shown and editable. Never ask.
            No  -> Can it work it out from something people give (city from postcode, card type from first digits)?
                Yes -> ask only that one thing, fill the rest.
                No  -> Do most give the same answer, and does a wrong guess cost nothing?
                    Yes -> preselect it (default effect).
                    No  -> ask, with a control that holds the format (date picker, searchable list), never a format people type to match ("YYYY-MM-DD").

  Check: mark each question known, worked out, preselected or asked; each "asked" has a reason the app cannot know.
- **Default effect.** People keep what is selected (organ-donor consent is far higher where donating is the default). Preselect what is best for most (free standard shipping, today in a date picker). Never preselect anything that costs money, shares data or signs people up (upgrade, add-on, marketing email, tracking): those default to the free, private, off choice; under the GDPR a pre-ticked box is not consent. When the answer depends on the person and a wrong guess costs them (size, recipient, dose), preselect nothing. Check: list every choice with its default; each is the best for most, the free/private/off option, or empty because it depends on the person.
- **Recognition over recall.** Working memory holds 4 to 7 chunks for 20 to 30 seconds. A search box opens on up to 5 recents or suggestions. A picker puts recent items first. Up to 5 choices show as visible options (radios, segmented control), not a blank field or closed dropdown. Visited links look visited; deep pages show where you are. Never make people carry a value to the next screen: show it where needed (plan and price on the confirm step). Check: find every place people type from memory; each offers recents, suggestions or the value on screen.
- **Paradox of the active user.** People skip manuals and tours and start at once. No tour, carousel or tutorial before the first action. Teach at the point of use: a one-line hint beside the control ("Tap + to add a task"), shown until first use, then gone. An empty state says what to do first and offers a button (`design-tips.md` tip 19). Docs and help stay one tap away and never cover the screen. Check: open it as a new person; you act on the first screen, nothing blocks to explain.
- **Parkinson's law.** A task stretches to fill the time given. Every field carries its `autocomplete` hint, return visits reuse saved details, the common answer is one tap. A long task says its length before it starts ("About 2 minutes") and finishes inside it. Product time boxes default short (25-minute meetings). Check: do the task as a returning person; everything the browser or account knows is filled in.

## 4. Group what belongs together

Mark the groups first, from the tasks (contact details vs address), then give each the lightest signal that shows it: every box and line is one more shape to read.

    Can space alone show the group?
        Yes -> proximity. No box, no line.
        No (dense toolbar, a group among unrelated items, a group people act on as one: a card they tap, drag or dismiss)
            Members sit together -> one shared background or border (common region).
            Members are a sequence or far apart (steps, timeline, label and its point) -> join with a line (uniform connectedness).
    Then across the screen: same job, same look (similarity).

- **Proximity.** The gap between groups is at least twice the largest gap inside one. A label sits closer to its own field than to the one above. A list holding two groups is never evenly spaced. Check: measure gaps on the render; every between-group gap is at least 2x the in-group gaps.
- **Common region.** A tinted segment behind related toolbar buttons, a card around one settings section. One region holds one group. Never a region in a region in a region. Check: name each region's group in two words; if you cannot, or it covers two things, split or remove it. A group that space already shows has no region.
- **Uniform connectedness.** Join the steps of a sequence (tracker, checkout, checklist, timeline) with one line, filled up to the current step. Tie a label to a far-off point with a leader line. Never draw a line between unrelated things: a decorative line reads as a relationship. Check: every sequence is joined, every line or arrow joins related things.
- **Similarity.** One look per role, used everywhere: one style for every secondary action, one link style that body text never uses, one for every destructive action, one anatomy per card type. Things that work differently look different: a link or tag never looks like a button. Check: list each role with its styles; each role has exactly one, no two roles share one.

## 5. Point the eye at one thing

- **Von Restorff effect.** People remember the one item that differs. Exactly one element per view breaks the pattern: the top-ranked action from step 2, in the one accent color. Never two. Pair color with a second difference (size, weight, fill, position) for color-blind and low-vision readers. Keep it inside the content, never in a banner strip or side box where people skip it as an ad. Motion that makes the difference stops under reduced motion and the element still stands out. Check: shrink the screenshot to a quarter width or blur it, then greyscale: one thing stands out, it is the primary action. Check each view on its own, the screen and any dialog over it.
- **Serial position effect.** People remember the first and last items of a series best. In every hand-ordered nav, tab bar, menu and list, the two most important go first and last (core task first, next most used last), settings and rare items in the middle. A list sorted by data (date, name, price) keeps its sort. Check: read each from first to last; nothing important in the middle third.

## 6. Carry people to the end

For any task of more than one step or visit (onboarding, checkout, setup, profile, loyalty card) and every flow that ends on a result.

- **Goal-gradient effect.** People speed up near a goal, and a head start counts: a 12-stamp card with 2 free stamps filled faster than a blank 10-stamp card (Kivetz, Urminsky and Zheng, 2006). Every step shows how far along and what is left ("Step 2 of 4", "1 more for a free coffee") or a bar. Count work done: a step the product finished (account created) shows done, progress never reads zero once started and never goes backward. Check: every step shows where you are; the first screen after any action shows progress above zero.
- **Zeigarnik effect.** People remember unfinished tasks. Separate parts (setup, profile, course) show as a checklist with done ticked and the rest open ("Add a product", "Connect payments"), never a plain list hiding what is left. Every task, a single form included, saves as people go and on return opens where they stopped ("Continue setting up your shop"). More than fits shows that more exists (cut-off row, "12 more"). When all is done, the checklist goes away. Check: leave halfway, return in a new session; it opens where you stopped with the rest open.
- **Peak-end rule.** People judge an experience by its peak and its end, and remember bad moments longer. End every flow on a success screen with the specifics ("$240 sent to Sam Lee"), what happens next and one action to move on; never a bare redirect or a toast fading over the page people started from. Give the peak (first result, payment going through) the most care. Fix the worst moment (error, long wait, confusing step) before polishing an average one. Celebrate (confetti, sound) only a real milestone like a first success; a routine finish gets a quiet confirmation. Check: read each last screen alone (says what happened and what is next); name the worst moment, it is fixed or a finding.

## 7. Polish last

- **Aesthetic-usability effect.** Good looks read as ease of use and hide usability problems, in testing too. Once steps 2 to 6 hold, no browser default reaches the screen (system serif, grey bevelled button, unstyled select); type, spacing, radii and colors come from one token set (`foundations/tokens-in-nextjs.md`); every control has hover, focus, pressed, disabled and loading states; the default focus ring is replaced by a designed one, never removed. Check: judge steps 2 to 6 before the looks, and never let polish pass a screen they failed.

## 8. Verify

- [ ] **Five seconds**: look 5 seconds, look away; you can name the job and the one primary action.
- [ ] **New person**: finish each task as someone who has never seen it. Count what you typed, chose and had to remember; each is a finding unless a law says it must stay.
- [ ] **Leave and return**: quit a flow halfway and come back; you land where you stopped.

When the screen cannot be rendered, do not build an app to render it: list the checks not run and what each would catch.

## Deliver

**Building**: the changed screen or flow, one line per law that changed something (law, what changed), anything built on request that breaks a law (law, why it matters), then the checks run with results and those not run.

**Reviewing**: open with the job and tasks from step 1, then what is missing (each **broken**, so first), then one line naming the flow's worst moment. Then one row per fix; one change fixing several elements under one law shares a row:

| Severity | Law | Where | Before | After |
| --- | --- | --- | --- | --- |
| broken | Default effect | Shipping step, `ShippingOptions.tsx:42` | Express ($9) preselected | Standard (free) preselected; Express one tap away |

Severity: **broken** (a task fails or ends wrong: a needed piece is missing, the primary action cannot be found, the wrong thing gets picked, entries are lost to an error or reload, or people pay or share data through a default they did not choose), **friction** (works but slower or more confusing, including anything pulling attention off the task: a banner, motion, a second accent) or **polish** (looks only, including still decoration like an emoji on a label). Sort by severity, then by task rank. After the table: problems no law covers (a failed step 8 check no row explains goes here), then checks not run. If the request named a symptom (people drop off, it feels confusing), end with one line naming the missing pieces and rows that most likely cause it.

Adapted from charles-design-laws and charles-design-principles by Charles Liu (MIT).
