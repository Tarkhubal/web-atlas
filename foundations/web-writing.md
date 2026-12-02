# Web writing: how people read, how to shape the text

How readers meet page text and the rules that follow. Tone and AI tells are in `craft/unslop.md` (Copy) and `craft/unslop-signs.md`; error-message copy is in `forms-and-media.md`; the audience-words method is in `design-process.md`. Sources: HHS Research-Based Web Design Guidelines 2006 (guideline number, PDF page), Health Literacy Online (HLO, PDF page), Torrey Trust's Web Design Basics for Educators (Trust). Figures are old studies: the direction holds, not the decimals. Site copy speaks "nous" to "vous", never "on" and never "I/me".

## 1. How people read

- **Most scan**: about 80% scan a new page, about 16% read word by word; they scan until something interests them, then read. Another study: visitors stay 10 to 15 seconds and skim for keywords they already hold. Low-literacy readers read every word, skip whole dense blocks, or jump to links. Design each block to stand alone. [HHS 16:3 p.180; Trust 23, 30; HLO 11]
- **Patterns**: on text without structure the eye draws an F (two lines, then down the left edge); with real headings, subheads and bold lead words it follows the layer cake, jumping heading to heading, which is the pattern to build for (Nielsen Norman Group eye-tracking studies). Both argue for strong left edges and words that start lines.
- **The right rail is blind**: low-literacy testers missed content placed on the right and took margin widgets for ads. Required content and the main action stay centre or left; side panels hold optional material. [HLO studies 2 and 5, 9 to 18 people each]
- **Openers carry the scan**: readers skim the first one or two sentences and the first words, then decide whether the page is easy. Put the point first. [HHS 15:6 p.172; HLO 22, 23]
- **Even plain words get skipped** when the block is long or has no air: short, with space around it. [HLO 12, 36]
- **Fast scroll leaves only big, bold headings legible**: section titles must survive a blur. [HHS 8:5 p.93]
- **One answer per visit**: the average home page visit was about 27 seconds. Ask of each page what the reader does next: understanding without an action is a failed page. [HLO 22]

## 2. Order the text

- **Inverted pyramid**: the takeaway in the first paragraph of every page and section, detail after. A hero follows it: the answer first, the story below. [Trust 28]
- **Service page order**: what to do (with a concrete number), why it matters to you, how to do it in steps. Start with the behaviour, not background ("Contrôlez votre tension tous les 2 ans à partir de 40 ans" before a definition). Fold the benefit into the first lines: a separate Benefits section was not told apart from Basics. [HLO 20, 25, 92, 94]
- **Default section order** (81-person card sort): the basics, learn more, what you can do, how it helps you, ways to act, where to get help. [HLO 24, 91]
- **Half the words of print, or fewer**: delete, re-read, delete again. One point per paragraph, under the heading it belongs to. Split a topic that grows into sub-pages; keep a contents list at the top when it stays one page. [Trust 29, 31, 34, 35]
- **No context carried across screens**: low-literacy readers rarely look back. A result repeats the input ("Pour une femme de 52 ans"), and every heading and section reads alone. [HLO 13, 62]

## 3. Headings

- **Many, specific, different from each other**: two near-identical headings force a re-read; a heading that does not match what follows is the most common content fault. Older readers drop from scanning into reading, so vague headings cost them most. [HHS 9:2 p.96, 9:4 p.98]
- **A real question works as a heading, in the reader's voice addressed as "vous"**: "Combien cela vous coute-t-il ?", "What does it cost you?". [HLO 38]
- **Heading plus one-line teaser**, both starting with a verb when the section is an action ("Bougez. Visez 2 h 30 par semaine."). More space above a heading than below, so it binds to its text. [HLO 38]
- **Visual rank follows meaning**: not many styles; bold first, italics for secondary information, never colour alone; two or three emphasis moves per screen. Bold, italic or capitals on one or two words only: varied weights through prose can cut reading speed by nearly 20%. Underline stays for links. Mixed case for prose. [Trust 27; HHS 15:4 p.170, 11:6 p.123]

## 4. Plain language

- **Sentences** up to about 20 words, paragraphs about 3 to 5 lines on a phone (readers skipped paragraphs over 3 lines), 2 to 3 sentences in long articles, hard cap 5. A list or a visual between blocks of text. [HHS 15:9 p.174; HLO 11, 36; Trust 26, 31]
- **Triggers of skipping in tests**: walls of text, long sentences, several numbers in one paragraph, long words. The same content as bullets was read. [HLO 36, 37]
- **Active voice with a named actor** ("Nous vous répondons sous 48 h"), everyday words, conversational. One word per concept: never rotate synonyms. Concrete nouns and verbs over adjectives. Aim near grade 8 to 9; for readers with intellectual disabilities, the European easy-to-read method (FALC in French) goes further. Plain language is welcome to experts too. [HHS 15:7 p.173; Trust 30-31, 34; HLO 31]
- **Positive and realistic**: say what the reader gains, give a smaller step when the big one is hard ("10 minutes valent mieux que rien"). Rewrite "ne pas", "sauf si", "il faut" as the positive action. Give the how, with one step doable today. [HLO 27-29]
- **Keep small words**: testers skipped "is" and "in" and glossed over "moderate"; a telegraphic style that drops them fails. Test the one abstract word per page. [HLO 94, 95]
- **Terms**: "testing for cancer" was understood where "cancer screening" was not; put the specialist term in parentheses for those who know it. Define a term in the sentence at first use; spell an acronym out at first mention and again per section or page, since readers land mid-page. `abbr title` is an extra: touch cannot hover. [HHS 15:5 p.171, 15:1 p.168; HLO 31; Trust 34]
- **Instructions never rely on position, colour or shape** ("le bouton vert à droite"): name the control by its label. [WCAG 1.3.3]
- **`lang` on foreign passages** inside a page so a screen reader switches voice. [WCAG 3.1.2]

## 5. Names and labels

- **Pages, menus and categories take the readers' words**, from search logs, open surveys and support mail, not the organisation's: a page called "travail périscolaire" is not found by "devoirs". Specific, detailed labels get used; vague ones ("Ressources", "Solutions") do not. Test each label on someone who has not seen the site. Put the same terms in headings and alt text so site search hits them. [HHS 9:1 p.95, 15:3 p.170; HLO 49; Trust 15]
- **Link text** uses the reader's words, says something about the destination, and differs from its neighbours. It equals the destination's title or h1: a "First Aid" link leading to a page with another "First Aid" link made users think they had arrived. Never reuse a label across two levels with different targets. [HHS 10:4 p.107, 10:5 p.108]
- **Inline links** hold the full descriptive phrase; readers ignore the words around a link, and a screen reader's link list shows only the anchor. Weak: "En savoir plus", "Cliquez ici", "Voir", "Imprimer". Strong: "Trouvez les horaires de votre agence". If the visible text must stay short, add a visually hidden suffix, so the accessible name still contains the visible words (WCAG 2.5.3). [HHS 10:6 p.109; HLO 42, 43]
- **Verb-first buttons and links naming the result**; testers did not understand "Submit". Same label for the same action everywhere. [HLO 43, 55]
- **Length**: navigation 2 to 4 words; a link inside prose scanned best at 9 to 10 words (one study); one line where possible. [HHS 10:11 p.114]
- **More than one door** for an important destination under different labels (menu, content, footer, related links), and a topic under every category readers name. [HHS 10:7 p.110; HLO 49, 94]
- **Do not style non-links as links**: no underline, arrow or hover lift on text that does nothing. Text links read as clickable faster than image links, even with words in the image. [HHS 10:2 p.105, 10:3 p.106]

## 6. Lists

- **Vertical lists scan about 20% faster** than the same items inline. A short heading says what the list is and what ties the items. Bullets for equal items, numbers when order matters. [HHS 12:2 p.127, 12:3 p.128, 12:8 p.132]
- **Order by the reader's logic**, else alphabetical or numeric; down the columns in a multi-column list. Experienced readers look at the top item and nearly always one of the top three: most requested first; in a long sorted list repeat the common items at the top and in place. [HHS 12:1 p.126, 12:6 p.130]
- **Group by proximity and a shared tint**: read as "these go together" before any label. [HHS 16:4 p.181]
- **Browse before search** for public audiences: an A to Z list with all 26 letters shown. [HLO 54]

## 7. Numbers, dates and units

- **One number per sentence** where possible; a paragraph with several numbers was skipped. Give a comparison with the number (`+12% vs last month`, see `craft/unslop.md`). [HLO 36]
- **Units inside the label or beside the figure** ("kg", "min"); the reader never converts. Format by the reader's locale with `Intl.NumberFormat` and `Intl.DateTimeFormat`, French as `30 novembre 2026`, never `11/30/26`. [HHS 2:1 p.35, 13:19 p.148]
- **Dates and reviewers are credibility**: "dernière mise à jour" in `<time datetime>` on content that ages; on health, legal and money pages the reviewer and a contact. Keep a "what is new" entry; archived content keeps its URL and gains a label. [HLO 32, 33; Trust 33]
- **No typos, and a source beside each citation**: author name next to the link, a bare link is not a citation. [Trust 33]

## 8. Review pass

- First sentence of each block states the point or the action. No block over 3 lines on a phone-width column that could be a list. One word per concept. Every link reads alone. Each heading survives a blur.
- Read it as a stranger who skims: do the headings alone tell the story? Then the Made to Stick check (Heath and Heath): simple, unexpected, concrete, credible, emotional, story. A final pass, not a drama generator. [Trust 35]
- Measure with a task: 5 to 9 readers, one timed question, repeated after the rewrite (see `design-process.md`).

Rejected: a period at the end of every bullet "for screen readers" (no rule requires it), a fixed grade number as law, "three clicks".
