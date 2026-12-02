# Forms and embedded media

How a form is built so people finish it, and how video, audio and embeds behave. Source: Jennifer Robbins, *Learning Web Design*, 5th edition (O'Reilly 2018), chapters 9, 10 and 19 (printed pages in brackets); the book says little about errors and validation, so those rules are current practice, marked "now". Form layouts to borrow are in `layouts/forms-catalog.md`; motion of feedback in `motion/principles.md`.

## 1. Ask less

- Ask only what is needed: every extra question slows people down and makes them suspicious. Derive what you can (the card type from its number, the city from the postal code), ask optional things later once there is a relationship. [206]
- One question per fact: a single "full name" field unless the data really needs two. Two questions that describe one fact can contradict (see `craft/unslop-signs.md`, Components). A label readable two ways is the exception: split it (last name, first name). [Handbook 50]
- **Never ask the same fact twice** in a flow (3.3.7): prefill from the earlier step, offer "same as shipping", show earlier answers. Back never erases typed data: keep form state in the URL or session storage across routes. [HHS 13:3 p.136; Handbook 51; HLO 51]
- **Avoid accounts.** If unavoidable: Login and Register split, the email as username, at most 3 screens marked "page 1 of 3", one vertical list of fields. A personalising tool asks little (never height or weight on first use) and shows the entered answers on the result. [HLO 61-64, 93]
- Show units and formats of the audience, or let it choose, with `Intl.DateTimeFormat` and `Intl.NumberFormat`; never ask a reader to convert. One date-entry pattern, one checkout order, one search flow site-wide. [HHS 2:1 p.35, 2:5 p.38]

## 2. Layout

- **Labels above fields** give one scan line, the fastest completion, room for long labels and the best fit on phones; the cost is height. Labels to the left are slowest, which can suit a form that must be read carefully. Default: labels above, one column; two columns only for short related pairs (postal code and city). [206]
- Group related fields with space and at most a thin rule, never heavy boxes. [207]
- One primary action, visually dominant and on the form's main axis; a secondary action weaker and different. No reset button. [190, 207]
- Responsive recipe: each row a wrapping flex container, label `flex: 0 0 8em`, input `flex: 1 1 20em`, so the label goes above the input when space runs out. [549-550]
- Controls inherit the page type: `font: inherit` on button, input, select, textarea; inputs at 16px or more so iOS does not zoom; targets of 44px. [548]
- A label sits close to its field, with the same wording across pages; units go in the label ("kg", "min"). Size a field for the likely entry and state a character limit beside it (`field-sizing: content` for textareas, a live counter near `maxlength`). Required: a word or asterisk stated once, bold over colour, never colour alone. Show the expected format and an example when it is not obvious (3.3.2). [HHS 13:1, 13:5, 13:7, 13:8, 13:19; Handbook 50]

## 3. Choosing controls

| Need | Control | Note |
| --- | --- | --- |
| One of 2 to 5 options | Radios, all visible | Fewer taps than a select; up to about 8 when options are short, beyond that a select [193, 208; HHS 13:11, 13:13; Balsamiq 35-39] |
| One of many | `select` (about 7 to 15) | `optgroup` to group; above about 15 a combobox [195-196] |
| Several of a set | Checkboxes | Fastest and preferred for multi-select [HHS 13:13]; a single checkbox for consent, never pre-checked (GDPR) [194] |
| Suggestions on free text | `datalist` | Weak for long lists and styling; use a combobox (`components/select`, a headless library) [189] |
| Approximate value | `range` | Always show the current value, and add a number input or minus and plus buttons: dragging alone fails 2.5.7. A custom slider follows `aria-widgets.md` [200-201; Handbook 69-70] |
| Date, time | `date`, `time`, `datetime-local` | Native everywhere now; ISO value, no time zone, format for display [198-200] |
| File | `file` with `accept`, `multiple` | `accept` is a hint, check type and size on the server [197-198] |
| Readable but fixed value | `readonly` | Submitted and focusable; `disabled` is neither, and often low contrast. Never disable submit; any other disabled control states why in text and stays focusable (`aria-disabled`) [187] |
| Progress, gauge, result | `progress`, `meter`, `output` | Native feedback [202]; a bare `progress` is silent to an unfocused screen reader, so pair it with a status region (`accessibility.md`) |

**Input types and keyboards** [188]: `email`, `tel`, `url`, `search` bring the right mobile keyboard (an @ key, a dial pad, a Search key). Now add `autocomplete` (`name`, `email`, `tel`, `street-address`, `postal-code`, `one-time-code`, `new-password`, `current-password`), `inputmode` and `enterkeyhint`. Never `type="number"` for postal codes, card numbers or codes: a text input with `inputmode="numeric"`. A phone, card or id number is one field, never one box per group: show grouping with spaces inserted as typed, so paste, autofill and password managers work; treat codes as case-insensitive unless security says otherwise. [Balsamiq 31; HHS 13:15-16]

**One input method**: a form that can be typed through never forces a popover pick midway. Free text where the input is unconstrained (faster, more errors), constrained controls where the set is known. [HHS 13:14, 13:25]

## 4. Labels and groups

- Every control has a label: explicit `for` and `id` in a design system (`useId()` in React). Clicking the label focuses the control, which also enlarges the target. A placeholder is never a label. [203]
- A radio or checkbox group is a `fieldset` with a `legend` holding the question; each option keeps its own label. Same for an address block or a date split in parts. Legend styling is awkward: wrap its text in a span, keep it shorter than the labels so a screen reader does not repeat itself. [203-204, 548-550]
- Native controls first. A custom widget needs roles, states and keyboard handling; use a tested headless library or the customizable select (`appearance: base-select`) where supported. Firefox and GTK draw their own checkboxes and radios: see `craft/unslop-signs.md` for the drawn replacement. [205]
- Label in Name (2.5.3): the accessible name contains the visible text; an icon-plus-text "Buy" button with `aria-label="Add to cart"` fails speech control. [Handbook 43]
- A tip on a control is linked by `aria-describedby`, shown on focus as well as hover, dismissible with Esc; what every user needs is visible hint text under the label. [a11y-dev 161-163]
- Now: `accent-color` tints native checkboxes, radios and ranges; `field-sizing: content` grows a textarea with its text (Chromium; check other engines).

## 5. Buttons and errors

- The button names the outcome: "Envoyer mon message", "Recevoir le devis", never "Valider" or "Submit" alone (testers did not understand "Submit"; some clicked "Search" with an empty box: a readable label, a large box, a button "Search" or "Go"). Use `<button type="submit">`, which can hold an icon or a pending state. Site search with results: `ui-controls.md`. [190, 192; HLO 55, 60, 92]
- Now: never disable the submit button until the form is valid; nobody can find out why it is grey. Keep it enabled and show the errors on submit.
- Now, the error pattern: `required` on the field and the convention stated in text (mark required or mark optional, once); validate on blur or on submit, not on every keystroke; style with `:user-invalid` so untouched fields stay calm; the message next to the field, linked with `aria-describedby` and `aria-invalid`; focus moves to the first error or to a summary (the fallback when validation cannot run before submit, values kept); values typed are kept; the message says how to fix it ("Votre adresse doit contenir un @"). Announce the first error with `role="alert"` and the next as each is fixed, one at a time (`accessibility.md`). Success and warning states exist beside error (weak password); hard-to-type data (phone, IBAN, postcode) is checked at blur. Use `noValidate` only when your own messages replace the browser's accessibly. [Balsamiq 77-79; ustwo 54; a11y-dev 128-129]
- On Input (3.2.2): a `select` or radio that navigates, submits or opens a window on change is a defect, so use a button; a filter that only updates the list in place is fine. Never open help when a field takes focus (3.2.1). [Handbook 46-47]
- GET for search and filters (the URL is shareable), POST (a Server Action) for anything that changes data. Validate again on the server: client checks and hidden fields can be edited. Guard double activation (people double-click): disable the control after the first submit and make the server action idempotent. [181-198; HHS 13:20 p.149]

## 6. Preventing errors and writing them

- **Prevent by design**: the safe action first, the risky one isolated (a destructive button never beside the primary); selects and radios instead of free text wherever the set is known (colour, country, slot). [ustwo 53, 55]
- **Review, confirm, correct** before an irreversible or paid submission (3.3.4): a summary of the choices, a "Modifier" way back, and a confirm button naming the outcome ("Confirmer la commande"); donate, checkout, vote and publication need it. Prefer undo to "are you sure": a trash for a set period, or a toast with "Annuler" for 8 to 10 s; a dialog only for what cannot be undone. [ustwo 56-57; Handbook 76]
- **Dialog buttons are verbs that cannot be misread**: "Annuler la commande" and "Garder la commande", never OK, Yes, No or a bare Cancel on a confirmation. [ustwo 58]
- **Accessible Authentication** (3.3.8): never a remembered or transcribed code as the only way in; allow paste and password managers (no `autocomplete="off"`), offer a magic link or passkey, no puzzle CAPTCHA. [Handbook 77-78]
- **Error copy has six checks**: visible at the field, precise (what happened, how to fix it), constructive (a next step), in the reader's language, without blame, without mistakes of its own. The content writer writes it, not the person who codes the check: "Votre nom ne peut pas contenir de chiffres", never "Character 2 at position 6". No codes on screen first, no "invalid", no giant red "Error" for the system's fault ("Nous n'avons pas pu vous connecter, ce n'est pas de votre fait"). One sentence for what, one for what to do. [Userfocus 44-55; ustwo 65-66]
- **Tone**: plain, human voice on every error; a joke only where nothing is lost (404, empty state), never on a failed payment, lost work, health or legal steps.
- **Dead ends**: a search with zero results says what was searched and offers a spelling, looser filters or the popular items; a 404 never accuses and offers a search box, popular pages and the likely path. A success look on a failure (green check on "nothing installed") is the worst design: icon, verb and text agree, in several channels, never sound or colour alone [ustwo 64]. Test every form submitted empty and with one bad value, then read what appears. [Userfocus 44-49, 52-53]

## 7. Video and audio

- **Formats now**: MP4 with H.264 plays everywhere and goes last; WebM (VP9 or AV1) first as the smaller option. Audio: MP3 or AAC, Opus as the efficient option. The book's 2017 codec tables and Flash fallbacks are dead. [219-224]
- **Layout**: `aspect-ratio` and `object-fit` on the video, an optimized `poster`, `preload="metadata"` or `"none"` below the fold. [223]
- **Autoplay** only muted, with `playsinline` for iOS: that is the decorative loop pattern. Such a loop has no sound track, stops under `prefers-reduced-motion`, and offers a pause control (WCAG 2.2.2 for motion longer than 5 seconds). Never autoplay sound. [223]
- **Animated GIF**: replace it with a muted looping video or an animated AVIF or WebP, far lighter. [653-654]
- **Captions**: every video with speech gets a reviewed caption track (WebVTT, `kind="captions"`, `srclang`, a label written in its own language), audio gets a transcript linked on the page. Explainer video runs 3 to 5 minutes; chunk longer audio and video into files. Script it lean: no extraneous content, a signal toward the key point, a label beside the thing it labels. [Trust 66-68, 76] Tracks also help search and deep links. Serve `.vtt` with the right MIME type and CORS. [225-227]
- **Long or many videos** go to a streaming host or HLS, not a large MP4. A branded player uses a maintained library (Vidstack, Media Chrome); the native controls are already accessible. [224]

## 8. Embeds and canvas

- **iframe**: `title` (screen readers need it), `loading="lazy"`, an `aspect-ratio` box, `sandbox`, `allow` and `referrerpolicy` set, the host listed in the CSP `frame-src`. For YouTube and maps, a click-to-load facade (a poster and a play button) saves weight and third-party cookies. A tiny embedded map is useless on a phone: link to the native maps app. [216-217, 507]
- `embed` and plugins are gone; `object` survives only for rare SVG fallbacks. [218-219]
- **canvas** is pixels driven by script and invisible to assistive tech: give it a text alternative, and keep anything people must read or operate in HTML or SVG. Canvas or WebGL suits games, dense charts, generative visuals. [228-230]
