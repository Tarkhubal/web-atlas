# Site plan: needs ranked before pages

Run after the research and the real content (steps 2 and 4), before any style. An archetype gives a page list for a typical site; the site plan gives the page list for this one, ranked, so the most frequent and most costly tasks get the most visible places. Skipping it is how a site ends with ten menu items of equal weight and the one task people come for three clicks deep.

## 1. Audiences and their tasks (inventory)

- List every audience by its own name (student, company tutor, teacher, staff), not "users".
- For each, list the tasks it comes to do, as verbs with an object: "find an internship offer", "upload the CPAM certificate". Take them from the existing site (routes, forms, API calls in its bundle, help pages), from support emails or FAQ, and from the research.
- Note for each task: who, how often (daily, weekly, once a year), whether it is blocking for someone else (a convention cannot be issued until...), whether it needs an account, and the device (phone between classes, office desktop).
- Write the task as a job story when the situation matters: "When <situation>, I want to <action>, so I can <outcome>". It keeps the phone in the queue and drops the invented persona; audiences plus tasks are enough, no named personas. A requirement phrased as a component ("a form in the top nav") is the wrong level. [UXPin 56]
- Before the sitemap, write each task as use case "user, task, steps" and check every step has a page or a state in the sitemap. Fix goal and scope in writing first (one measurable outcome, content planned before design), or scope creeps. [Mumbai 5-6]
- Content inventory: list every existing item with audience, need served, owner and last update; delete the redundant, outdated and trivial ones. It also gives the real scale (10 pages or 1,000), which picks the template (`layout-mechanics.md`). [UXPin 60]
- Motives shift inside one visit (what is this, am I at risk, what do I do): each page links to the reader's next motive instead of assuming one. [HLO 20, 90]

## 2. Rank them

Score each task on three things, 1 to 3:

| Score | Frequency | Cost of failure | Reach |
| --- | --- | --- | --- |
| 3 | weekly or more | blocks a legal or money step, or someone else | most visitors |
| 2 | monthly or once per cycle | delays, causes an email to staff | one audience |
| 1 | once a year or less | annoyance | a few people |

Priority = frequency + cost + reach (3 to 9). Then sort into tiers:

- **P0 (7 to 9): the spine.** Built first, reachable from the first screen of its audience, never more than one click or one field away. The home page of each audience is made of P0 tasks only.
- **P1 (5 to 6): the season.** Built second; shown in context when its season is open (an event registration, a defence planning) and hidden or quiet otherwise. Date-driven visibility beats a permanent menu item.
- **P2 (3 to 4): the archive.** Reached from the footer, a help page or search. Never in the main navigation.

A task in P0 that needs an account still gets a public entry: the login screen names it ("Sign in to upload your report").

Tie-breakers and explanation:
- **Kano labels.** Basic (broken without it: hours, price, contact), performance (compared with competitors: speed, range), delight (a surprise). P0 is basic plus the one performance item the trade competes on; delight belongs to the direction, not the task list. [UXPin 19]
- **Pareto cut.** With vote or visit counts, the few tasks holding about 80% of the total are P0; the rest drop a tier. [UXPin 62]
- **Task matrix.** Rows tasks, columns audiences, cells frequency: a task present in every column gets a primary slot, never a "discoverable" one. [UXPin 59]
- **A step with a wait** (order to delivery, application to answer): list the person's questions per stage and fill the biggest uncertainty with a visible status. [UXPin 57]

## 3. Visibility map

Write one line per screen: what fills its first screen, in order, and what goes below. The rule: first screen = the audience's top P0 task as a control (a search field, a form start, the next action button) plus its state ("2 steps left"). Explanations, rules and legal text go below or behind a link, never above the control. The P0 task and its answer fit in the first screen; a scroll story is fine below it with a visible cue. Show only what the current task needs: an unrelated extra beside a forecast request confuses. [HHS 16:5 p.182]

## 4. Sitemap and navigation

- Main navigation holds P0 entries only, 3 to 5 per audience. Audiences that never meet (students and companies) get separate entries from the home page, not one shared menu.
- Audience doors are content entries, never a gate: nobody declares who they are before reading, every version stays reachable and each page cross-links the others (visitors wanted the professional and the public version of one text). [HHS 16:7 p.184]
- The home page shows the major options, picked by importance, so breadth is visible without clicking to level two. A tool-like site for repeat users gets a "start here" entry (36% of one site's visitors were new). [HHS 5:3 p.60, 2:3 p.36]
- P1 items appear as a dated strip or banner on the audience home while open, with their deadline. A major change (policy, price) is announced on the home page and where it bites, says what changed and when, and confirms the old content still exists. [HHS 5:6 p.63]
- P2 items live in the footer and in a help page.
- Count decisions, not clicks: click depth does not predict satisfaction, findability does; each step must be an obvious next choice. A page is not made findable by pulling it up to "three clicks" (rejected rule). [Mumbai 6, HHS 16:2]
- Public URL segments may follow the site's language; code and files stay English.

## 5. Build order

P0 end to end first (screens, API, states, errors), then P1, then P2. A P1 feature never starts while a P0 path has a dead end. Write the plan as a table in the project (`docs/site-plan.md`) so it can be overruled.

```
| Task | Audience | Freq | Cost | Reach | P | Where |
| Find an offer | student | 3 | 2 | 3 | P0 (8) | student home, first screen |
| Propose an offer | company | 2 | 3 | 3 | P0 (8) | public home, first screen |
| Register for recruitment day | company | 1 | 2 | 2 | P1 (5) | public home strip while open |
| Report archive | teacher | 1 | 1 | 2 | P2 (4) | footer |
```

## 6. Check the plan with people

The scores are the agent's guess until someone confirms them. When the client, staff or visitors are reachable, run the cheapest test that fits; when not, mark the plan "assumed" in `docs/site-plan.md`.

- **Top tasks.** A shuffled list of about 20 tasks, each person picks their top five (5 to 15 people); sort by votes and compare with the P tiers. [UXPin 61]
- **Trigger words.** Ask 5 or more people which words they would look for to do task X ("Book a table", "Make a reservation"); the most common become the link or heading text (rules in `web-writing.md`). [Userfocus 74]
- **Card sort** for 30 to 100 items and about 15 people (open: they name the groups; closed: they test your labels). Under 20 pages skip it. People file one topic in several places: list the task under every category they name and cross-link. [Userfocus 70, HLO 49]
- **Tree test** the sitemap as text: 10 to 20 find-it tasks, share reaching the right node per task. Under about 60 to 70% success (rule of thumb, the source only says to compute it) rename or move that node. [Userfocus 72]
- **Web board.** A blank browser page on a 5 x 5 grid, 8 to 12 key functions: place each where most people put it, to confirm the visibility map. [Userfocus 74]
- **Testable goal** beside each P0 task: "80% find it in under a minute". [HHS 1:10 p.29]

## Slop traps

- One navigation for every audience, sorted like the database (Offers, Companies, Students, Settings).
- Every feature on the home page as an equal card grid; the visitor has to read nine cards to find theirs.
- Season features (an event once a year) taking a permanent top-level menu slot.
- Legal and rules text above the form it governs.
- Pages built in database order instead of priority order, leaving the main path half done.

Reference: GOV.UK service manual, "Start with user needs" and "Do the hard work to make it simple" (https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs); the ranking is a light form of the frequency x importance matrix used in task analysis.
