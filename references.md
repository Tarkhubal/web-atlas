# References

Sources the atlas files were built from, grouped by area. A line here means a contributor fetched the page; anything named from memory only is marked `(unfetched)`. Next.js 16 docs ship inside every project at `node_modules/next/dist/docs/`: read them there before trusting a Next claim.

## App interfaces (archetypes/dashboard-ops, crm, bank-fintech, docs-devtool, back-office, settings-account)

- https://carbondesignsystem.com/components/data-table/usage/ - row heights 24/32/40/48/64, batch action bar, toolbar
- https://carbondesignsystem.com/patterns/empty-states-pattern/ - empty state types and CTA rules
- https://primer.style/product/components/data-table/ - right-aligned numbers, single row action
- https://primer.style/product/ui-patterns/empty-states/ - empty state structure and copy
- https://primer.style/product/ui-patterns/loading/ - under 1 s nothing, 1 to 3 s skeleton, over 3 s progress
- https://primer.style/product/ui-patterns/saving/ - explicit vs auto save, never mixed in one form
- https://primer.style/product/ui-patterns/notification-messaging/ - banner vs inline vs toast
- https://design-system.service.gov.uk/components/table/ - captions, numeric alignment
- https://design-system.service.gov.uk/patterns/check-answers/ - summary rows, change links, return path
- https://design-system.service.gov.uk/patterns/confirmation-pages/ - reference number, what happens next
- https://linear.app/now/how-we-redesigned-the-linear-ui - LCH themes, sidebar density
- https://linear.app/method/introduction - single owner, small issues, cycles
- https://stripe.com/blog/accessible-color-systems - contrast by ramp distance
- https://docs.stripe.com/api - collapsed params, `?query=` expansion, test key in samples
- https://atlassian.design/foundations/spacing - token scale, density bands
- https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/ - RED/USE, one question per graph
- https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/ - command palette rules
- https://mercury.com/blog/updated-transactions-page - saved views, chart linked to filters, bulk edit
- https://vercel.com/geist/introduction - markdown twin URLs for docs
- https://cli.github.com/manual/gh_pr_create - CLI manual page anatomy
- https://diataxis.fr/ - four documentation kinds
- https://shopify.dev/docs/api/app-home/polaris-web-components - index table, empty state
- https://attio.com/help/reference/managing-your-data/views - objects, lists, views (unfetched, search result)
- Monzo, Revolut, Qonto, Ramp, Folk, Retool, Datadog, Things, Arc, Notion Calendar named as variants (unfetched)

## Artisan shop (archetypes/artisan-shop, components/stamp-seal)

- a private vanilla shop project (Next.js 16) - primary case (globals.css, components, app routes)
- https://www.burlapandbarrel.com - sourcing claim with numbers, cart empty state with links
- https://diasporaco.com - harvest dates on every tin, comparison table, waitlist on sold-out
- https://ranchogordo.com - free-shipping progress in the cart drawer, first-person founder copy
- https://heilalavanilla.com - bundles, shop menu by product form

## Marketing archetypes (studio-portfolio, personal-portfolio, saas-product, editorial-magazine, local-business, event-conference, institution-nonprofit)

- https://www.awwwards.com/websites/ and its category pages (hotel-restaurant, events, magazine-newspaper-blog, institutions) - site lists only
- Studios: https://locomotive.ca, https://www.pentagram.com, https://www.wearecollins.com, https://obys.agency, https://basement.studio, https://lusion.co, https://www.buildinamsterdam.com, https://www.instrument.com
- Personal: https://brittanychiang.com, https://rauno.me, https://lynnandtonic.com, https://carterogunsola.com, https://rozaliabomawrites.com
- Showpiece portfolios with intros and scrubbed scroll, filmed 2026-12-03: https://revaprasetya.com, https://www.leandropuca.it, https://diegogomes.nl
- Developer and designer portfolios, shot and filmed frame by frame 2026-12-03: https://serhiirohachov.com, https://elsalaz.xyz, https://andrewreff.com, https://www.thelonelypixel.co.uk, https://miscstudio.nl, https://quynh.moe, https://www.justkamalthings.com, https://www.nathantrost.com
- Photographers: https://dianedesclaux.com, https://www.juliecate.com, https://patriciafaure.com
- SaaS: https://linear.app (pricing, changelog), https://plausible.io, https://posthog.com
- Editorial: https://aeon.co, https://www.kinfolk.com, https://pudding.cool, https://press.stripe.com
- Local business: https://noma.dk, https://casamomo.at, https://delice.ca
- Events: https://config.figma.com, https://sonar.es/en, https://paaspop.nl, https://smashingconf.com
- Institutions: https://www.tate.org.uk, https://www.rijksmuseum.nl/en, https://www.charitywater.org, https://re-cycle.org
- Page grammars for case studies, articles, practices and launch events are recommendations, not observed

## Discord bot (archetypes/discord-bot)

- https://gitlab.com/ihrz/ihorizon.org - full source at eb7349b: design/README.md brief, tokens.mjs, GSAP code
- https://www.ihorizon.org - live site, desktop and phone, /search
- https://mee6.xyz - prose feature sections, banners
- https://sapph.xyz - left-aligned hero, status in the nav
- https://dankmemer.lol - game-led structure, command chips
- https://yagpdb.xyz - live counters, docs-first features
- https://wickbot.com - outcome counters, OAuth invite, dashboard links

## Layouts (layouts/heroes, navigation, section-grammar, grid-systems-in-css, scroll-structures, footers-and-endings)

- https://every-layout.dev/layouts/ - Sidebar, Switcher, Cover primitives (Cover code is paywalled)
- https://ryanmulligan.dev/blog/layout-breakouts/ - named-lines breakout grid
- https://joshwcomeau.com/css/full-bleed/ and https://www.joshwcomeau.com/css/subgrid/ - full-bleed, subgrid gotchas
- https://rachelandrew.co.uk/archives/2017/06/01/breaking-out-with-css-grid-explained/ - implicit area names
- https://blog.master.dev/super-simple-full-bleed-breakout-styles/ - `cqw` full-bleed
- https://web.dev/articles/css-subgrid - subgrid usage and support
- https://ishadeed.com/article/css-container-query-guide/ - container query patterns, `:has()`
- https://heydonworks.com/article/the-flexbox-holy-albatross/ - origin of the Switcher
- https://labs.jensimmons.com/ - overlap, writing-mode, shape-outside studies
- https://developer.chrome.com/docs/css-ui/scroll-driven-animations, https://scroll-driven-animations.style/ - API, demos, support
- https://www.nngroup.com/articles/hamburger-menus/ and https://www.nngroup.com/articles/sticky-headers/ - hidden-nav data, sticky header rules
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html - the 5-second rule for moving content
- Structure read from https://www.pentagram.com, https://www.are.na, https://artemiilebedev.com, https://stripe.press, https://deltacafes.com/en, https://basecamp.com/pricing, https://linear.app

## Motion (motion/*, components/marquee, scroll-progress, reveal, split-text, view-transition-link, sticky-chapters)

- https://developer.chrome.com/docs/css-ui/scroll-driven-animations - timelines, ranges, support (Chrome 115, Safari 26, Firefox 159)
- https://scroll-driven-animations.style/ - demos and range visualizers
- https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ - Safari 26 guide
- https://joshwcomeau.com/animation/scroll-driven-animations - ranges, `backwards` fill, `timeline-scope`
- https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling - `@supports` gating, IntersectionObserver fallback
- https://developer.chrome.com/blog/scroll-triggered-animations - `animation-trigger` (Chrome 145)
- https://web.dev/blog/web-platform-10-2026 - Firefox 159 ships scroll-driven animations
- https://nextjs.org/docs/app/guides/view-transitions - React `<ViewTransition>` in Next 16 (also in `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`)
- https://react.dev/reference/react/ViewTransition - props, triggers, limits
- https://developer.chrome.com/docs/web-platform/view-transitions/same-document and .../cross-document - support, `pageswap`/`pagereveal`
- https://www.bram.us/2023/09/16/solved-by-css-scroll-driven-animations-detect-if-an-element-can-scroll-or-not/ - overflow detection
- https://web.dev/blog/at-property-baseline - `@property` Baseline 2024
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter - graphemes for split text
- https://motion.dev/docs/react-reduce-bundle-size and https://motion.dev/docs/react-scroll-animations - Motion bundle and scroll APIs
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/ - pin, scrub, snap
- https://github.com/darkroomengineering/lenis - smooth scroll size and caveats
- https://emilkowal.ski/ui/you-dont-need-animations - frequency rule
- Spotlight, magnetic, tilt, CSS-counter numbers and the thumbnail-to-hero `object-fit` fix are unsourced recipes, labelled in their files

## Styles, set A (editorial-serif, swiss-international, neo-brutalist, sci-fi-clean, pastel-soft, luxury-quiet, artistic-experimental)

- Editorial: https://worksinprogress.co, https://press.stripe.com, https://aeon.co, https://restofworld.org
- Swiss: https://www.experimentaljetset.nl, https://www.grillitype.com, https://www.swisstypefaces.com, https://www.pentagram.com, https://en.wikipedia.org/wiki/International_Typographic_Style
- Brutalist: https://neobrutalism.dev, https://www.brutalistwebsites.com, https://www.partakefoods.com, https://www.nngroup.com/articles/neobrutalism/
- Sci-fi flat slabs (flat-slab-scifi): https://artificialanalysis.ai, https://www.cyberpunk.net, https://www.marathonthegame.com, https://www.anduril.com
- Sci-fi calm: https://www.spacex.com, https://www.starlink.com, https://eyes.nasa.gov, https://www.hudsandguis.com
- Pastel: https://vibebevvy.com, https://wisprflow.ai, https://www.houseofhoney.com, https://sagomini.com, https://www.headspace.com, https://www.awwwards.com/Mixallo/collections/pastel-colors/
- Luxury: https://www.therow.com, https://www.bottegaveneta.com, https://www.aman.com, https://www.patek.com, https://www.rolex.com
- Experimental: https://bruno-simon.com, https://studioblunt.com, https://lusion.co, https://www.awwwards.com/websites/experimental, https://tympanus.net/codrops/
- Velvetyne fonts via https://github.com/velvetyne (Sporting Grotesque, Bluu Next, Daubenton, Terminal Grotesque, OFL)

## Styles, set B (retro-os, terminal-mono, technical-blueprint, print-craft, playful-toy, dark-cinematic, institutional-trust, kinetic-type)

Computed fonts, sizes, tracking and colors were probed in headless Chromium on about 45 of these sites; palettes and contrast computed by script.

- Retro OS: https://jdan.github.io/98.css/, https://sakofchit.github.io/system.css/, https://poolsuite.net, https://simone.computer, https://posthog.com
- Terminal: https://oxide.computer, https://ghostty.org, https://www.warp.dev, https://zed.dev, https://charm.land, https://www.terminal.shop, https://usgraphics.com/typefaces/berkeley-mono/, https://terminal.satnaing.dev
- Blueprint and spec sheet: https://teenage.engineering, https://www.standardsmanual.com, https://www.vitsoe.com, https://nothing.tech
- Print craft: https://www.graza.co, https://www.smnovella.com, https://eatfishwife.com, https://flybyjing.com; MICA riso ink hexes (search result)
- Playful toy: https://play.date, https://gumroad.com, https://tonies.com, https://www.duolingo.com
- Dark cinematic: https://a24films.com, https://www.rockstargames.com/VI (CSS only), https://mubi.com
- Institutional trust: https://design-system.service.gov.uk, https://www.nhs.uk, https://designsystem.digital.gov, https://www.mayoclinic.org, https://wise.com, https://www.lemonade.com
- Kinetic type: https://velvetyne.fr, https://www.collletttivo.it, https://v-fonts.com, https://www.axis-praxis.org, https://www.variablefonts.io, https://abcdinamo.com, https://pitch.com
- Fonts: https://github.com/rektdeckard/departure-mono, https://commitmono.com (both OFL); Fontshare and Velvetyne licences unverified per font

## Foundations (foundations/*)

- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/typography.json (also color, layout, materials, accessibility, dark-mode, motion) - HIG as JSON, the HTML pages are JS-rendered
- https://github.com/material-components/material-web/tree/main/tokens - M3 motion, type scale and color tokens
- https://m3.material.io/styles/typography/applying-type - M3 type roles, web box-model typesetting, leading, tabular figures, text color roles (read 2026-11-30)
- https://m3.material.io/styles/typography/editorial-treatments - type-led moments, their guard rails, weight, grade, width and optical size in use (read 2026-11-30)
- https://utopia.fyi/type/calculator and https://utopia.fyi/space/calculator - fluid type and space
- https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl - OKLCH ranges, gamut, relative colors
- https://practicaltypography.com/summary-of-key-rules.html - Butterick's rules, line length, letterspacing
- https://jacobian.org/2008/nov/21/typography-rhythm-proportion/ - Bringhurst numbers
- https://alistapart.com/article/more-meaningful-typography/ - Tim Brown, modular scales
- https://www.vitsoe.com/gb/about/good-design - Rams' ten principles
- https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale - 12-step roles
- https://www.refactoringui.com/previews/building-your-color-palette - palette method
- https://open-props.style - color and size scales
- https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html - APCA Lc table
- https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html - WCAG 3 contrast status
- https://nextjs.org/docs/app/getting-started/fonts, .../guides/preventing-flash-before-hydration, .../api-reference/functions/generate-viewport - fonts, theme flash, viewport
- https://fonts.google.com/metadata/fonts and https://api.fontshare.com/v2/fonts - font axes and licenses (read each license before shipping)
- Muller-Brockmann grid essay excerpt (openlab.citytech.cuny.edu PDF); the books themselves only through summaries
- Gavin Ambrose and Paul Harris, *The Fundamentals of Graphic Design*, AVA Publishing 2009, ISBN 978-2-940373-82-6 - read in full 2026-11-30 (figures included) for design-process, identity-and-meaning and page-grammar; notes reworded, no text copied
- https://pngimg.com and https://pngimg.com/license - cut-out PNG library, CC BY-NC 4.0 for every image, read 2026-12-02 (foundations/images)
- Jennifer Robbins, *Learning Web Design*, 5th edition, O'Reilly 2018 - pages 1 to 766 read 2026-11-30 for semantic-html, forms-and-media, layout-mechanics, image-production and css-craft; dated points updated from current practice (checked against the Next.js 16 image docs, browser support of the newer CSS recalled, not re-fetched); notes reworded
- "Design graphique, quelques bases pour faire de jolies presentations et identites visuelles", 42 slides, author unknown, https://mi2.projet.liris.cnrs.fr/pdf/alice-intro-design.pdf - read 2026-11-30; brief questions, grid rules, lines of force, French ortho-typography

Research PDFs supplied by the user, read 2026-11-30 (25 files, about 3,200 pages; text extracted to a temporary folder, notes reworded, no text copied; dated advice updated to WCAG 2.2, Core Web Vitals and Next 16). Short names as cited in the files:
- [HHS] U.S. Dept. of Health and Human Services, *Research-Based Web Design and Usability Guidelines*, 2006 - importance and evidence ratings kept per note
- [HLO] Office of Disease Prevention and Health Promotion, *Health Literacy Online*, 2nd ed. - plain language, low-literacy user studies
- [Gay] Greg Gay and Igor Karasyov, *Web Accessibility for Developers*, 2019; [HK handbook] Digital Policy Office, *Web Accessibility Handbook* (WCAG 2.2); Aayush Shrestha, *The Web Accessibility Guide*, 2017
- [Keith] Jeremy Keith, *Resilient Web Design*, 2016; [Manczak] Krystian Manczak, *Client and Server Based Responsive Web Design* (thesis); [Bosnjak] Simon Bosnjak and Abdulrahman Sakah, *Web Performance Optimization and User Experience* (thesis, N=30); Harb, Kapellari, Luong and Spot, *Responsive Web Design*; Bader and Hammouri, *Responsive Web Design Techniques*; Larisa Deac, *Modern Web Design Techniques*
- [ustwo] ustwo, *Pixel Perfect Precision* handbook; [Balsamiq] Balsamiq Education Team, *Introduction to User Interface Design Through Wireframes*; [Chimero] Frank Chimero, *The Shape of Design*, 2012
- [Userfocus] David Travis, *Bright Ideas for User Experience Designers*, Userfocus; [UXPin] *The Guide to UX Design Process and Documentation*, UXPin 2015
- [Trust] Torrey Trust, *Web Design Basics for Educators*; [Jackson] Lance Douglas Jackson, *Introduction to the Internet and Web Page Design*; [Mumbai] University of Mumbai, *Principles of Web Design and Web Technologies*
- Read, nothing kept: Dr. Babasaheb Ambedkar Open University, *Internet and Web Designing*; Mariza Maini, *Web design handbook*; Adams and Sagarwala, *Web Design Primer* (two notes only); *Graphic Design Fundamentals From Beginner* (contents page only); Scientific Reports s41598-024-54444-8 (self-selected survey of 200, read as attention data: rejected); IJETHE s41239-021-00308-4 (teaching method study)

## Craft (craft/unslop*)

- https://github.com/heydamir/unslop - Damir Sokolovsky, CC BY 4.0, base of the signs list and passes
- https://nelsonlouis.com/skills/site - Nelson Louis, "site sans IA" list of 20 tells, updated over time; re-read it for new signs

## Merged skills (2026-12-02, adapted and rewritten; copyright notices in NOTICE.md)

- https://github.com/emilkowalski/skills - Emil Kowalski, MIT: animate, animation-performance, choreograph, review-animations, improve-animations, find-animation-opportunities, remove-animations, gestures, animation-vocabulary (motion/library-choice, performance, gestures, review, pointer-and-cursor, reveals-and-masks); apple-design (motion/principles); emil-design-eng, break-ui, fix-layout-shift (craft/polish, craft/stress-test)
- https://github.com/LemonFace0309/charles-skills - Charles Liu, MIT: charles-ux-animation (motion/principles); charles-design-principles, charles-design-laws, charles-design-tips (foundations/design-laws, design-tips); charles-color-analysis (foundations/color-critique, color-systems, scripts/dom-colors.js, color-check.mjs); charles-polish (craft/polish); charles-unslop, CC BY 4.0 (craft/unslop*); charles-unreasonable-craft (craft/craft-bar); charles-hero-effects, charles-liquid-glass, charles-hero-mockups (motion/hero-effects, liquid-glass, layouts/heroes form 17, components/depth-photo, components/liquid-glass); charles-create-graphics, charles-create-posters (styles/world-sparks, print-craft)
- Sources those skills cite and the atlas kept: Laws of UX (Jon Yablonski), Disney's 12 principles, Dan Liu's text-layout and color threads, Nielsen heuristics, Johnson and Goldstein 2003 (defaults), Kivetz et al. 2006 (goal gradient), Awwwards jury criteria, https://easing.dev, Paper Shaders (`@paper-design/shaders-react`, Apache-2.0), Depth Anything V2 Small (Apache-2.0; Base and Large are CC BY-NC 4.0, do not use)
- styles/cyberpunk-hud.md - from the atlas owner's own cyberpunk-ui skill

## Ideation passes

- layouts/forms-catalog.md - Codex (gpt-6.1) ideation, 2026-11-28, no web access
- styles/world-sparks.md - DeepSeek V4.1 Flash ideation, 2026-11-28, no web access
