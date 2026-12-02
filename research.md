# Research: study the best sites before designing

Mandatory for every project, even when an archetype and a style fit. `<atlas>` is this skill's folder. The atlas gives a vocabulary; the level comes from looking at sites that won awards in the same trade. A project built only from the atlas files comes out tidy and generic: that is the failure this step prevents.

## 1. Find candidates (10 minutes)

- `node <atlas>/scripts/awwwards.mjs <trade word> 10` lists awwwards entries with the real site address. Try the trade ("bakery"), the product ("bread", "croissant"), and the category page (`https://www.awwwards.com/websites/food-drink/`).
- Add the real leaders of the trade even without an award (a famous bakery, a reference studio), found by web search.
- Drop agencies whose name only contains the word, dead sites, and sites that are a single WebGL scene with no content.
- Read `cases/` first: a case for the same trade may already exist; then study at least two new sites, not the same ones again.

## 2. Study at least four (the core of the work)

For each site:

1. Shoot it: `DESKTOP=1 node <atlas>/scripts/shot.mjs <url> <prefix>` and the phone shot. Read the PNGs.
2. Dissect it: `DESKTOP=1 node <atlas>/scripts/dissect.mjs <url>`: fonts and weights, type sizes and scale ratio, text and surface colors, media coverage of the first screen, motion libraries, animations before and after a scroll.
3. Write five lines: first screen (what fills it, where the text sits), type (faces, display/body ratio), palette (where each color comes from), motion (what moves and why), and the one thing that puts it above the template.

For each choice write why it was made (why this hero, why this nav), not only the measurement: a list of surfaces is a copy. [Chimero 19-23]

Then write what the sites share and what none of them does. Those shared moves are the bar for this project.

## 3. Save it into the atlas, then design from it

- Write `cases/<trade>-awwwards.md` (format: `cases/bakeries-awwwards.md`), or extend the existing one for the trade.
- In the plan, every pick names the reference it comes from: "Hero: form 7 at Bernice scale (display 12x body)". A pick with no reference needs a reason the references do not give.
- When the references contradict an atlas default (a type scale, a hero size, a motion rule), the references win for this project, and the atlas file gets corrected in "Growing the atlas".

## 4. Quality gate at the end

After the build, shoot the result and the best reference at the same size and look at them side by side. Name the three biggest gaps (photo quality, scale, density, detail, motion) in one line each and fix them before calling it done. Record the gap that remained in the journal line.

Add one measured task result next to the looks: the P0 task of `foundations/site-plan.md` timed by a person or a script, compared with the old screenshot and timing when it is a redesign (one redesign went from 22% to 88% completion; not every change helps). [HHS 1:3 p.26] Read the gaps and any audit as hypotheses to check with that task run (`foundations/design-process.md` section 7).

Speed has a measure: `next build && next start`, Lighthouse in incognito with mobile throttling, median of 5; report LCP (target 2.5 s), CLS (0.1), TBT (under 200 ms, the lab stand-in for INP, which only field data measures) and first-load JS beside the visual gap. Lighthouse 10+ scores weigh TBT 30, LCP 25, CLS 25, FCP 10, SI 10. Add a filmstrip of the first 3 seconds on the throttled profile to see what the visitor sees before the numbers settle, then the no-JS check: block the script chunks and walk the P0 task. Method in `foundations/web-performance.md` sections 2 and 4. [Manczak 22, Bosnjak 13]

Practical rules still hold (contrast, keyboard, content without JS, reduced motion, fast pages): an award site that fails them is a reference for its look only.
