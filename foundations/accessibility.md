# Accessibility: WCAG 2.2 AA audit, focus, live regions, testing

Extends `semantic-html.md` section 7 (the baseline: alt text, landmarks, skip link, focus ring, zoom); that list is not repeated here. This file holds the criteria the atlas's own patterns tend to break, the focus and announcement rules, and the test script. Per-widget keys and ARIA are in `aria-widgets.md`; reduced motion is in `craft/polish.md`; target size in `grid-and-space.md`. Sources: [HK handbook] (Hong Kong Digital Policy Office, Web Accessibility Handbook v2.0, 2026, PDF pages), [Gay] (Gay and Karasyov, *Web Accessibility for Developers*, 2019, updated where marked "now"), [Shrestha], [HLO]. Level is AA unless noted. Criterion 4.1.1 Parsing is gone from 2.2: validating still finds bugs, it is no longer a criterion. [HK handbook 52]

## 1. Criteria the atlas patterns break

Pointer and input
- **2.5.1 and 2.5.7 Pointer gestures, Dragging (A, AA)**: every swipe, pinch, map pan, drag-to-reorder, carousel drag and custom range slider also has a single-pointer control (up and down buttons, stepper, pan buttons, "move to position"). `crm.md` pairs kanban drag with a keyboard move; extend that to every pointer drag. [HK handbook 41, 69-70]
- **2.5.2 Pointer cancellation (A)**: commit on `click` (the up-event), never `pointerdown` or `mousedown`. A press-in animation on `:active` is fine; a stamp or button that confirms a donation or vote on press is not. [HK handbook 42]
- **2.5.3 Label in name (A)**: the accessible name contains the visible words. Repeated "Learn more" links get a visually hidden suffix ("Learn more<span class="sr-only"> about triage</span>"), not an `aria-label` that drops the visible text; better, a verb-first label naming the feature. Splitting text into spans (`split-text`) keeps one real string for the name. [HK handbook 28]
- **2.4.4 and 4.1.2 Link wrapping a figure**: a link around a `<figure>` (image plus `figcaption`, a gallery tile) gets an empty name in Chromium's accessibility tree (seen on Chromium 158, 2026-12-06: `<a><figure><figcaption>Caption</figcaption></figure></a>` is named "", `<a><div>Caption</div></a>` is named "Caption"). Put `aria-label` on the link with the caption's exact words (label in name holds), or let the link wrap a `div`. Check with CDP `Accessibility.getFullAXTree`: every `role=link` needs a non-empty name.
- **2.5.4 Motion actuation (A)**: shake or tilt effects (device-orientation parallax) need a button alternative and an off switch. [HK handbook 44]
- **2.5.8 Target size (AA)**: 24 by 24 CSS px minimum, 44 px as the design target.
- **2.1.4 Character key shortcuts (A)**: single-letter shortcuts (`e` archive, `j k`, `g d`) ship with a setting to turn them off or remap them, or work only while the component has focus; speech-input users trigger them by dictating letters. Applies to `mail-client.md`, `crm.md`, `docs-devtool.md`: add "Keyboard shortcuts: on or off" and name it in the `?` sheet. [HK handbook 33]
- **3.2.1 and 3.2.2 On focus, On input (A)**: focus or typing never redirects, submits or opens a window; a select that navigates on change fails. [Gay 21-25]

Time and motion
- **2.2.1 Timing adjustable (A)**: a ticket or basket hold shows its countdown as text, warns before expiry and offers an "add time" button (`event-conference.md`, `artisan-shop.md`). [HK handbook 34]
- **2.2.2 Pause, stop, hide (A)**: anything that moves over 5 s (marquee, ticker, looping hero video, rotating carousel, ambient background) has a visible control. [HK handbook 35]
- **2.3.1 Three flashes (A)**: glitch, CRT-flicker and strobe effects borrowed from loud styles never flash more than three times in one second. [ustwo 83]

Display
- **1.4.10 Reflow**: no scroll on two axes at 320 CSS px width (400% zoom on a 1280 window); data tables, maps and toolbars are exempt. A bounded horizontal rail with visible overflow passes; a pinned horizontal section with fixed widths does not. Browser zoom and `rem` do the work: an in-page "text size" widget is dead advice. [HK handbook 59-61; HLO 40]
- **1.4.12 Text spacing**: with line-height 1.5, paragraph spacing 2 times, letter spacing 0.12em and word spacing 0.16em forced by a user stylesheet, nothing clips or overlaps. Unitless line-height, no fixed heights on cards, buttons or headings. [HK handbook 63]
- **1.4.13 Content on hover or focus**: tooltips, hover cards, spotlight cards with text and mega menus are dismissible with Esc, hoverable (the pointer can enter them) and persistent. The `popover` attribute gives Esc and light dismiss; hand-built cards need all three. [HK handbook 64]
- **1.3.4 Orientation**: no lock in the manifest or CSS; test a landscape phone. [HK handbook 56]
- **1.4.5 Images of text**: hero banners, posters and cards keep their text as live HTML over the image; logos excepted.
- **2.4.11 Focus not obscured**: sticky headers, cookie bars and chat widgets must not cover the focused element; `scroll-padding` and `scroll-margin` (see `layouts/navigation.md`), and test by tabbing under a sticky bar.

Forms and help
- **3.3.4 Error prevention (legal, financial, data)**: a paid or irreversible submission ends with a review, a way back ("Modifier") and a confirm button naming the outcome, or a reversible window. [HK handbook 51]
- **3.3.7 Redundant entry (A)**: never ask twice for what was already given in the same flow ("billing same as shipping" in `artisan-shop.md`). [HK handbook 76]
- **3.3.8 Accessible authentication**: no memory or transcription test to sign in: allow paste, keep password managers working (`autocomplete="current-password"`, `one-time-code`), offer an alternative to puzzle captchas.
- **3.2.6 Consistent help (A)**: the contact or help link sits in the same relative place on every page (footer or header).
- **4.1.3 Status messages**: every transient message (toast, "saved", "copied", result count after a filter, "searching", added or removed row, error summary) is announced, see section 3. A visible change must also be heard. [HK handbook 79]

AAA wins that cost nothing on public-service and plain-language pages: 7:1 body contrast (tinted near-black on white), left-aligned text under 80 characters with line-height 1.5 (1.4.8), a focus outline of 2 CSS px or more at 3:1 (2.4.13), an in-site "reduce motion" switch beside `prefers-reduced-motion` for people who never set the OS option (2.3.3), and a stated inactivity period before data is lost (2.2.6). [HK handbook 91-106]

## 2. Focus after an action

Review table; each row is a test. [Gay 106-109, 141-142]
- **Opens a dialog**: focus moves inside (first field, or the least destructive button in a confirmation); Esc and Cancel close and return focus to the opener. If the action removed the opener (a deleted row, the page you were on), focus goes to the next logical place, never to `body`.
- **Stays in context** (Apply, Recalculate, Save): focus stays on the button; the result goes to a status region.
- **Changes step or adds content** (wizard step, "add another criterion"): focus goes to the heading or first field of the new content. A Next.js route change is announced by its built-in route announcer (the new `title`, else the `h1`), so give every page a distinct `title`; move focus by hand only for in-page steps.
- **Fired by a shortcut**: focus stays where the shortcut was pressed ("move up" inside a list leaves focus in the list).
- **Closes a disclosure or popover**: focus returns to its button if it was inside; if it was on the button, it stays.
- **Form submit with errors**: focus goes to the first error or the summary; no page reload between error and correction, values kept.
- **Lazy-loaded widget**: recheck focus order, labels and the keyboard path after code-splitting; a dynamic import must not drop the skip link, alt text or visible focus. [Bosnjak 30]

## 3. Live regions

- Screen readers read the page once; later changes need a live region. **Errors**: `role="alert"` (assertive, atomic). **Success and counts**: `role="status"` (polite): a screen reader user cannot glance at the screen to learn that "Send" worked, so every completed action gets a polite message. [Gay 106, 123]
- Render one persistent `<div role="status">` in the layout and write messages into it; toasts use the same container, stay several seconds, and have no timeout when they hold an action. Insert the region before you fill it: a region created with its text is often not announced. Text present in an alert at page load is read first, which suits server-rendered form errors.
- Form errors: `role="alert"` on the first message only, then the next as each is fixed, so errors read one at a time instead of in a burst. [Gay 128-129]
- High-frequency updates make the page unusable: a timer announcing every second blocks all other reading. Announce by the minute or on request; keep the visual counter out of the region. A `<progress>` is announced at coarse steps (every 10 to 25 percent) and at completion. [Gay 124, 169-175]
- A rotating region (carousel, ticker) is live only while focused: add `aria-live="polite"` on focus, remove it on blur. [Gay 124-125]

## 4. Testing

Order [HK handbook 80-82; Shrestha 74-76]: code scan, visual review, keyboard pass, eyes-off screen reader pass, voice control and magnifier, human testing last.
- **Automated**: axe (extension or `@axe-core/playwright`), Lighthouse, W3C validator. They catch invalid roles, missing required attributes, broken id references and missing names; none proves a widget works. [Gay 88-89]
- **Visual**: turn CSS off (source order and content survive), zoom to 200% and 400%, force the text-spacing stylesheet, check focus with the screen reader off (its own highlight hides a missing ring: 2.4.7, 2.4.11).
- **Keyboard pass (3 minutes)**: unplug the mouse; Tab through the page; nothing clickable skipped, nothing invisible focused, order follows the visual order, no trap, Esc closes overlays. Inspect the roving tabindex in dev tools while arrowing: exactly one item at 0. Every `click` or `mouseover` has its keyboard counterpart and every `:hover` its `:focus-visible`; real buttons and links give Enter and Space free. [Gay 36, 110-113]
- **Screen reader script** (fixed order) [Gay 58-59]: (1) Tab through, note what never focuses and what is read but invisible; (2) list headings, check levels; (3) list landmarks, check all content sits in one and same-role landmarks are told apart; (4) list links, each must make sense out of context; (5) walk forms: label, required, error; (6) walk tables: header cells read with each cell.
- **Eyes-off test**: cover the screen, unplug the mouse, do the page's main task; note what blocked you. [Gay 61-62; Shrestha 74]
- **Voice control**: macOS and iOS Voice Control, Windows Voice Access; say the visible label of each control (2.5.3). [HK handbook 82]
- **Pairs**: ARIA output differs by browser and reader (one demo gave four different announcements on four pairs). Test NVDA with Firefox or Chrome, VoiceOver with Safari on macOS and iOS, TalkBack with Chrome; JAWS for corporate audiences; check a11ysupport.io before an unusual attribute. Users run old versions: no brand-new attribute without a native fallback. [Gay 83, 85, 117-120]
- **PDFs**: if the text cannot be selected it is a scan; export from a text source, keep online-read content as HTML. [Shrestha 30]

Acceptance, every custom widget: reachable by Tab; role and name announced on entry; instructions announced when the keys are non-standard; each state change announced (expanded, selected, pressed, checked); value or position announced after a change; every key of the pattern works; Tab leaves in one stop; focus lands where the user expects; content revealed by the action is announced or reachable.

| Widget | Fails when |
|---|---|
| Disclosure, accordion | state not on the button, closed content still focusable (use `hidden` or `inert`) |
| Dialog, popover | no focus in on open, no Esc, focus lost on close, page behind still reachable (modal) |
| Tabs | two tab stops, Tab skips the panel, arrows capture the page scroll |
| Menu (actions) | first item not focused on open, Esc does not return to the invoker |
| Combobox | arrows or Home and End intercepted inside the text, result count not announced |
| Slider | not focusable on the thumb, value without units, two controls for one value |
| Carousel | rotates while focused, no pause, off-screen slides focusable |
| Sortable list | drag only, no "moved to position 3 of 7" |
| Toast, status | injected with its text, per-second updates, disappears on a timer while it holds an action |
| Tooltip | focusable, hover only, carries essential text |
