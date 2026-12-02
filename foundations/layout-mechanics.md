# Layout mechanics: box, positioning, flex, grid, responsive

The CSS behaviour behind a layout: the traps that make a page break at one width, and the responsive strategy that decides where it changes. Grid scales and space tokens are in `grid-and-space.md`, grid forms in `layouts/grid-systems-in-css.md`. Source: Jennifer Robbins, *Learning Web Design*, 5th edition (O'Reilly 2018), chapters 11 and 14 to 17 (printed pages in brackets), updated where the book is dated ("now").

## 1. Units

- `rem` for type and spacing, so the page follows the reader's default font size; `em` for padding that must scale with its own text (it compounds when nested); `px` for hairlines and bitmap sizes. Never set `html` in px, never block zoom. [254-255]
- Now: `100vh` is taller than the visible area on phones. `svh` for a fixed layout, `dvh` for one that follows the browser bars, `lvh` for the largest. Container units (`cqi`, `cqw`) size relative to a component; `lh` and `rlh` tie spacing to the line height. Write `vh` first and `dvh` after as a fallback pair. [251, 255-256]
- Specificity: `:where()` (zero), `:is()`, `:has()` and `@layer` keep it flat; no id selectors for styling. `!important` inside layers reverses their order. [249-250, 281-285]

## 2. The box

- `box-sizing: border-box` globally, so padding stays inside widths and fr or percent columns add up. [357-360]
- No fixed heights on text containers: content sets the height, `min-height` gives a floor. Text at 1.5 line height and 2x paragraph spacing (WCAG 1.4.12) must still fit. [360]
- `overflow: auto` for scroll regions; `hidden` clips silently, including focus rings; keep it for rounded media. [360-361]
- Percent padding, even top and bottom, resolves against the parent's width (the old ratio hack): use `aspect-ratio` now. [362]
- An outline takes no space and does not shift layout: use it for focus rings, with `outline-offset`. [370]
- **Margin collapsing**: adjacent vertical margins overlap and the larger wins; a parent and its first or last child can collapse through each other. Space in one direction only (a stack with `gap`, or `margin-block-end`). Flex and grid items never collapse, so the same markup spaces differently once its parent becomes flex or grid. `display: flow-root` stops parent and child collapse. [378, 398, 422]
- Inline text ignores vertical margins; make it `inline-block` or block. A negative margin pulls a neighbour in, for a card lifted into the image above it or a full-bleed breakout. [379-380]
- `display: none` removes the box and its accessible content but still downloads images inside; use a visually-hidden class for screen-reader text. [382]

## 3. Floats and shapes

Floats as page layout are dead. They keep one job: text wrapping around an image, with the margin on the float and a set width [389-394]. `shape-outside` (circle, ellipse, polygon, or an image's alpha channel, same-origin or CORS) makes the text hug a curve, with `shape-margin` for air; only on floats, and the rectangular wrap is an acceptable fallback. For editorial cut-out portraits. [399-404] Contain floats with `display: flow-root`, never a clearfix.

## 4. Positioning and stacking

- `relative` keeps its space, `absolute` leaves the flow and places against the nearest positioned ancestor, `fixed` against the viewport, `sticky` scrolls until its threshold. Pattern: `position: relative` with no offsets on the card, `absolute` on the badge or close button; `inset: 0` for an overlay. [405-413]
- **Sticky** needs an offset (`top`), and fails when an ancestor has `overflow` other than visible; it stops at the end of its parent. [405-406]
- **Fixed** hides what is under it: reserve space, use `scroll-padding-top` so anchors land below a fixed header, turn it off in print. A transformed ancestor makes fixed behave like absolute. [416]
- **z-index competes only inside one stacking context.** `opacity` below 1, `transform`, `filter`, `isolation: isolate`, or position with a z-index create one, and a modal inside a transformed parent cannot beat a header outside it. Fix the context, not the number: a small named z-index scale in tokens, `isolation: isolate` on components with their own layers. The book's "use 1000 to be safe" is the wrong habit. [414-415]

## 5. Flex or grid

Flex lays items on one axis; wrapped lines are independent, so they do not align in columns. Grid aligns rows and columns together. Flex for components (nav, a row of tags, a toolbar), grid for page skeletons and anything that must align across rows; nest freely. Only direct children become items. [420-422, 444, 450]

**Flex traps** [422-441]:
- `align-items` defaults to stretch, which is why columns come out equal height and why a card stretches unless `align-self` says otherwise. `baseline` aligns first text lines of different sizes.
- **Auto margins** absorb free space: `margin-inline-end: auto` on the logo pushes the links away, `margin-block-start: auto` pins a card's button to its bottom.
- `flex: 1` is `1 1 0`: ratios decide the whole size. `flex: auto` grows from the content size. Always the shorthand, a unit on a zero basis.
- **The classic overflow**: items do not shrink below their min-content width, so a long URL, a code block or an image overflows. `min-width: 0` on the item.
- `flex: 1 1 16rem` with wrap gives a card row whose last line grows wider than the rest: use grid when rows must match.

**Grid traps** [449-475]:
- `repeat(auto-fill, minmax(min(100%, 14rem), 1fr))` is the responsive card grid without a media query. `auto-fill` keeps empty tracks, so few items keep their size; `auto-fit` drops them, so few items stretch across the row.
- A bare `1fr` has a min-content floor and can blow out on long content: `minmax(0, 1fr)`. `auto` rows so text can never overflow its area.
- `grid-template-areas` with named rectangles, redefined in a media or container query, moves the items without renumbering; a name also gives `-start` and `-end` lines. `-1` is the last explicit line.
- `grid-auto-flow: dense` back-fills holes but breaks reading and tab order: decorative galleries only.
- `gap` sits between tracks only; the outer edge is padding. If width or height is set, an item no longer stretches, so centring needs an explicit `place-self: center`.
- `subgrid` (supported everywhere now) aligns the title, text and button rows of cards across a grid.

**Order and accessibility**: `order`, `dense` and line placement change only what is seen; screen readers and the Tab key follow the source. Change the source when the order is logical, and test with the keyboard. [442-444, 469]

## 6. Responsive strategy

- One HTML source, mobile-first: the base is the narrow layout, `min-width` queries add to it ("the lack of a media query is your first media query"). Queries re-run on resize and rotation. [486-494; Keith 70-71] This does not contradict 16:9 first: base CSS and source order are the narrow baseline, while design review and the visual bar start at 1920x1080.
- **Never pick the layout after load**: no JS width check, no fetch of per-device HTML, no server device detection, no m-dot, no reordering by device class. In the thesis, fetching viewport-specific HTML added 333 ms of blocking time on a 0.7 MB page and paid off only on a 24.3 MB image page that `srcset` and lazy loading should have fixed. One HTML source, CSS queries for layout, `picture` or `sizes` for bytes. In Next, reading `headers()` for a user agent opts the route into dynamic rendering, and `window.innerWidth` branching in an effect causes a shift. [Manczak 37, 39]
- **Breakpoints where the content breaks**, not at device widths (screens span about 240 to over 3000px): widen the window, add a breakpoint where a component fails, per component, and merge the ones a few pixels apart. Queries in `em` follow the reader's font size (50em is 800px at 16px, 1600px at 32px). Now: container queries carry the per-component idea to the component's own box. Test between breakpoints too: readers resize windows to anything (in a 2007 poll about half did not maximize the browser). [495-498; Harb 10]
- **Content parity**: every device reaches the same content, by a different path if needed; secondary content loads on demand rather than being cut from phones. The same content leads at every width: the Boston Globe kept its lead story first on phones and at the centre of the wide layout, so only the position changes. Reorder by measured tasks from the site plan, never by device class alone. [499-500; Harb 35]
- **Process**: a content inventory and a one-column order first, then columns as space allows, knowing the widest layout as the end point. [500]
- **Audit at each size**: hierarchy, layout, type, navigation, images, special content (tables, forms, maps, carousels). [499]
- **Layout patterns** (Luke Wroblewski) [501-502]: mostly fluid (one column, then a capped multi-column), column drop, layout shifter (rarely worth it), tiny tweaks (text-led sites), off canvas. Default to mostly fluid or column drop.
- **Navigation patterns** [504-506]: top nav for five links or fewer; priority+ (key links visible, the rest in More) or an overlay toggle beyond; avoid a select as nav, a jump to the footer, and deep accordions.
- **Type across sizes** [502-504]: on phones plain faces, line height 1.2 to 1.5 for short lines, margins 2 to 4%; on wide screens a larger size keeps 45 to 75 characters per line, with the cap in `ch` on the text container, not on the page [Harb 31]. Now: `clamp()` with a rem part so zoom still works.
- **Hover and touch**: gate hover effects with `@media (hover: hover) and (pointer: fine)`, enlarge targets under `(pointer: coarse)`, open submenus on tap, `:focus-visible` for keyboard rings. [493, 506, 318]
- **Line length check**: wrap characters 45 to 75 of a test line in a colored span and see where lines break; remove before shipping. [500-501]
- **Test on real devices**: an iPhone, an Android phone, an iPad, a small tablet, macOS and Windows. [512-514]
