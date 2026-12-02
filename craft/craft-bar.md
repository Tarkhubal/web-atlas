# Craft bar

Going past good enough. `unslop.md` removes the tells and `polish.md` finishes; this file sets the bar above both and says how to check you reached it. Use it when the brief asks for award level ("Site of the Day", "wow", "can't look AI-made") or when the final audit is clean and the screen still scores 7. Not for routine fixes or small tweaks.

The bar: good enough to win Site of the Day on awwwards.com for a website, an Apple Design Award for an app. Anything less falls short, and you say so. "Clean" and "fine" are 7: solid work nobody remembers.

## Run it

1. **Explore wide** (section 1): at least three rendered directions, one picked with reasons.
2. **System:** the tokens everything draws from (section 2).
3. **Depth:** every value chosen, transitions designed with the screens, copy cut and in the owner's voice, every size (section 3).
4. **Verify by measuring** (section 4).
5. **One critic round** (section 5), fixes ranked, verified.
6. **Final pass** with zero mistakes (section 6).

Keep a design log in the project: the direction and why, the system, each critique round's scores and fixes, open issues. Use the project's own place for design reviews if it has one (`docs/reviews/`), else `docs/design/<topic>-<date>/`. Long sessions get summarized, and the log is how you keep your place: after a restart, reread this file and the log first.

## 1. Breadth first

Before committing, write several distinct options per axis, with at least one creative risk:

- Concept and narrative: what feeling or metaphor holds the whole thing together
- Layout and composition: grid, rhythm, negative space
- Type: faces, scale, leading, tracking, numerals
- Color: palette, neutrals, contrast, light and dark behavior
- Motion: entrances, transitions, gestures, interruptibility, and the one signature moment people remember
- Interaction and states: empty, loading, error, success
- Texture, depth, materials, imagery, icons

Name the obvious choice for each axis (centered hero with a gradient blob, generic card grid, default Inter at default tracking, fade-up on scroll for everything) so you can go past it on purpose; the median option is a red flag, not a safe pick.

**Render the directions, do not describe them.** For a new page, screen or product, build at least three genuinely different directions as rough prototypes (static HTML is enough) and put them side by side on one comparison page, then shoot them at one size (`DESKTOP=1 node <atlas>/scripts/shot.mjs <url> <prefix>`). Problems a description hides show up the moment it renders. Pick, and write why each loser lost. When the owner wants to choose, show the comparison page with your recommendation.

This sits on top of the atlas picks (archetype, style, forms in SKILL.md): the three directions differ in world and character, never three palettes of one idea. Generated imagery stays out (SKILL.md): a slot you cannot fill with a credited photo stays empty and the report says so.

## 2. Design from a system

Everything comes from one coherent system, and you stay faithful to it. Find it in this order:

1. The project's design system (tokens, theme, components, style guide).
2. Else the project's existing UI: reuse it so the new work feels like it always belonged.
3. Else (a new project) one you invent: color tokens, type, spacing, radii, elevation, motion and a few core components from the chosen direction, written down as tokens (`foundations/tokens-in-nextjs.md`).

Be bold inside the system. Fill gaps in its own language, propose changes instead of drifting, and treat anything off-system as a bug: a custom value "that looks better than the token" is a proposal to change the token.

## 3. Depth

Once the direction is set, go deep on everything: animations, transitions, alignment (optical as well as mathematical), spacing, color, type, icons, borders, shadows, radii, states, edge cases, responsive behavior and reduced motion.

- Every value is chosen. No framework default left in by accident.
- Every animation has a purpose word (feedback, origin, state, continuity, explanation, delight), a tuned curve and duration and a clean interruption path; the curves and trees are in `polish.md`. Name the principle it uses too (anticipation, follow-through, arcs, slow in and out, staging, squash and stretch, timing): an animation that fits none is decoration.
- **Design the transitions with the screens.** Before laying out a second state, decide which element of the first becomes which in it (the card becomes its detail, the search icon becomes the field), then place and shape both so it can. A fluid interface is decided in the layout; `motion/view-transitions.md` builds it.
- Consistency is the biggest sign of care: whatever is the odd one out reads as a bug.

**Copy: say less.** Every heading, label and line earns its place. No subtitle that restates the title, no description that paraphrases the button, no text a visual already shows. If it needs explaining, fix the design.

**Copy: sound like the owner, not like a model.** Learn the voice from the project's tone guide, else from text the owner wrote (existing copy, the README, their messages): vocabulary, rhythm, directness, not typos. Specific, concrete, with a point of view. What reads as machine-written keeps changing, so judge against today's date; unsure, search recent discussion of AI writing tells before writing. A phrase that comes too easily is probably a cliche.

**Every size.** Award-level at every size, not the one you designed at. Check phone, tablet, laptop and wide desktop plus the awkward widths between: 360, 390, 768, 1024, 1280, 1440, 1920, 2560. Recompose per size class instead of shrinking: type scale, spacing, motion distances and touch targets all adapt. A hover-only interaction gets a touch equivalent.

## 4. Verify by measuring

Do not trust the eye: it misses the 1 to 2 px errors that make a design feel off. Verify every page, state, animation and size.

- Stills at both sizes: `DESKTOP=1 node <atlas>/scripts/shot.mjs <url> <prefix>` and the phone shot, in light and dark. Overflow, contrast and frames: the commands in SKILL.md step 10. Read every animation as a contact sheet (`frames.mjs --sheet`), in-between frames included, then again under reduced motion: the motion becomes a fade or nothing and never breaks. `frames.mjs --errors` must print nothing.
- Measure edges from the page, not the screenshot. List the distinct left edges of text blocks; more than one or two per column means drift:

        const edges = new Map();
        for (const el of document.querySelectorAll("main :is(h1, h2, h3, p, li, label, button, a)")) {
            const box = el.getBoundingClientRect();
            if (box.width === 0) continue;
            const x = Math.round(box.left);
            edges.set(x, (edges.get(x) ?? 0) + 1);
        }
        console.table([...edges].sort((a, b) => a[0] - b[0]));

    Run it in the console or through `frames.mjs --eval`, per width.

These checks caught real defects that looked fine by eye:

- **One text edge per screen:** every column of text, label and list starts on the same line, and a screen's tabs share it.
- **Icon buttons line up by the glyph, not the hit area:** an x, a menu dots icon or a chevron ends on the content edge even though its 44 px target extends past it.
- **The same relationship gets the same gap everywhere:** below the header on every tab, between every card, inside every button of a kind.
- **Bleeds pay back:** a frame that bleeds into the margin pads its content back by the bleed, so the content still sits on the text edge.
- **No seams** where a photo, scrim or material meets the page.
- **Nothing peeks** around a floating button, and nothing sits under a sticky bar.
- **Optical centering is deliberate:** center play triangles, arrows and odd-shaped icons by eye, then measure that the offset is the one you chose.
- **No widows or orphans** in headings and short paragraphs.

**Cover every state:** each screen empty, loading, error, success and offline; with long text and a missing image; with one item and with many; as a first run and as a returning user. In light and dark, with reduced motion, at every size, and at 200% zoom.

For each screen ask honestly: would this win Site of the Day? If the answer is "not yet", write down exactly what holds it back.

## 5. Critique: one round unless asked

A fresh critic with no stake in the work (a new agent with no conversation history; if you cannot start one, critique from the captures alone as if seeing it for the first time) scores it harshly against the jury's criteria. Fix what it finds, biggest first, and verify the fixes. That is one round. More rounds only when the owner asks, as a number ("three rounds", a new critic each) or a bar ("until it's a 9": keep going until a fresh critic's weighted score reaches it; with no number, 9 or more and no criterion below 8.5; stop and report if three rounds in a row do not raise the score). Naming the award as the goal is not a request for more rounds.

**Calibrate first.** Look up recent Sites of the Day in a similar category (`scripts/awwwards.mjs`, `research.md`) and judge against those, not against average work.

**Awwwards criteria:**

| Criterion | Weight | The jury asks |
| --- | --- | --- |
| Design | 40% | Is the visual craft exceptional: type, color, layout, imagery, motion, and the consistency of all of it? |
| Usability | 30% | Fast, clear and easy on every device, nothing broken, confusing or slow? |
| Creativity | 20% | Is there an idea nobody has done this way, and does it surprise? |
| Content | 10% | Does every word, image and piece of media earn its place, and is it well written? |

Weighted score = 0.4 x Design + 0.3 x Usability + 0.2 x Creativity + 0.1 x Content. For apps use the Apple Design Award categories (Delight and Fun, Inclusivity, Innovation, Interaction, Social Impact, Visuals and Graphics): pick the one or two the app should win, and average them with Interaction and Visuals and Graphics, which every app must earn.

**The critic's scale** (not the self-check anchors of `polish.md`): 10 Site of the Year, people share it unprompted; 9 Site of the Day; 8 Honorable Mention, polished with a memorable moment or two; 7 solid professional work nobody will remember; 6 and below, visible problems.

**How to critique.** Walk these lenses in order so one kind of problem does not hide another:

1. **Context:** what this is, who it is for, what they feel using it. A tax return and a podcast player need different care.
2. **First impression,** one paragraph: what you notice first, what feels off, described as it is on screen.
3. **Visual:** does every color have a job; how many type sizes and weights, and do they rank; shadows crisp or muddy; do the heaviest things match the most important; one grid; icons one family, stroke and optical size.
4. **Interface:** one place the eye lands first; complexity revealed when needed; density right for the task; does the person know what happens next and how far along they are; what repeats something already said.
5. **Consistency:** like actions handled alike; every departure from convention an improvement; one component where it should be one; would you guess one person designed every screen.
6. **The person:** name what they feel ("rushed", "unsure", "in control"), what state they are likely in, where the screen could go out of its way for them.

Two questions sharpen every lens: how does the category's best product handle this (a notes app is judged against Apple Notes and Bear, a dashboard against Stripe and Linear), and which three to five qualities matter most here.

Write each problem in three parts: what is on screen, what it costs the person, the fix. Count, name and measure: "the card titles mix three weights at one size" beats "the type feels busy". Rank by kind: wrong structure (mental model, flow, what is missing) before wrong behavior (how it responds and moves) before wrong looks (color, type, spacing). End with the three to five changes that matter most, one sentence each. Voice: a senior designer to a junior they respect; decisive, factual, no "maybe", no apologies, no praise padding.

Prompt for the critic, filled in:

    You are judging this for Awwwards Site of the Day [or: an Apple Design Award in <categories>].
    Score harshly: solid professional work scores 7, and you have seen this year's winners.

    Brief: <what it is, who it is for, platform, the feeling it should create>
    Captures: <paths to stills, contact sheets, measurements>
    Method and scale: <path to this file, section 5>

    1. Score each criterion 1-10 with one line of evidence, then the weighted score.
    2. Walk the lenses and list every problem as "what is on screen, what it costs the person,
       the fix", structure first, then behavior, then looks.
    3. Name the single most wrong note.
    4. Name the moments, if any, that would make a juror say "wow".
    5. Say what it would take to win.
    No praise padding.

One round: critic scores; fix in rank order, one change at a time with a look after each; recapture and re-measure what changed and everything sharing its components; log the scores and fixes. Then report the score, what you fixed, the moments that make someone say "wow" (or that there are none yet) and what still stands between the work and the bar.

## 6. Final pass: zero mistakes

One last slow pass over everything, assuming a mistake is hiding:

- No console errors or warnings, failed requests, broken links, missing or unoptimized assets, layout shift or flash of unstyled content.
- No typos, inconsistent capitalization, widows, orphans or leftover placeholder text.
- Nothing invented and presented as real: no made-up stats, customers, reviews or testimonials; no generated person passed off as staff or a customer.
- Metadata, favicon, social preview image and page titles are right.
- Accessibility basics: contrast, focus states, alt text, reduced motion.
- Animations stay smooth and first paint is fast (`foundations/web-performance.md`).

## Red flags: you are settling

| Thought | Reality |
| --- | --- |
| "This looks good enough" | Good enough is the template. The bar is award-winning. |
| "This is the standard pattern for this" | Standard is what everyone ships. Explore past it. |
| "I'll pick the first strong idea" | You skipped the breadth-first search. |
| "Describing the directions is enough" | Render them. Problems hide in descriptions. |
| "The animation works" | Did you read it frame by frame? Which principle does it use? |
| "It looks right to me" | Measure it. The eye misses the 1 to 2 px errors. |
| "It's aligned, the numbers match" | Optical alignment beats mathematical alignment. Look again. |
| "I verified the main page" | Every page, state, animation and size. |
| "I'll score it myself" | You are the least objective critic there is. Use a fresh one. |
| "A little more copy will explain it" | If it needs explaining, fix the design. Cut the text. |
| "This phrasing sounds polished" | Polished-sounding is often today's tell. Would the owner say it this way? |
| "It looks right on my viewport" | Check the awkward widths and the smallest phone. |
| "This custom value looks better than the token" | Stay on-system. Propose a token change. |

Adapted from charles-unreasonable-craft by Charles Liu (MIT).
