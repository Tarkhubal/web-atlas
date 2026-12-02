# web-atlas

A Claude Code skill for designing and building websites and app screens. Before choosing anything, the model studies at least four awarded sites of the same trade. It then picks a structure, a style, layout forms, motion and component bases from the atlas, removes the AI tells (unslop) and finishes the details (polish). Scripts check the result in a real browser.

## Install

Copy this folder to `~/.claude/skills/web-atlas/` (or a project's `.claude/skills/`).

Requirements for the scripts in `scripts/`:

- Node 22 or later
- a headless Chromium: `$CHROME_BIN`, the system Chromium, or Playwright's `chromium_headless_shell` (`npx playwright install chromium-headless-shell`)

## Recommended alongside

- [ponytail](https://github.com/DietrichGebert/ponytail): keeps each change to the smallest code that fully works, and makes the model leave a small test or self-check for every new piece of logic. Built pages come out leaner and better checked.
The atlas needs no other skill: the motion, design-law, color and polish material it once borrowed now lives in its own files.

## What stays local

The skill writes to its own folder while it works: `journal.md` (what each project picked, so the next one differs) and `cases/` (the research notes on studied sites). Both are gitignored, so each install builds its own. `cases/bakeries-awwwards.md` ships as the format example.

## Credits

Parts of the atlas are adapted from [emilkowalski/skills](https://github.com/emilkowalski/skills) by Emil Kowalski (MIT), [charles-skills](https://github.com/LemonFace0309/charles-skills) by Charles Liu (MIT) and [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0). Their notices are in `NOTICE.md`; every source is listed in `references.md`.
