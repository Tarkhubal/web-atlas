# Archetype: mail client (webmail, inbox tools, messaging with folders)

Use for: a screen people live in to read, sort and answer messages. Not for a marketing page about a mail product (that is `saas-product.md`).

## Users and their 3 recurring tasks

- Anyone with an address. Opens it many times a day, often for under a minute, sometimes for a long reply.
- 1. See what is new and who it is from, then open one conversation.
- 2. Get rid of a message fast: archive, trash, move, mark, in one gesture or one key.
- 3. Write: a reply in context, or a new message that never gets lost.

## Layout

- Variant built 2026-11-30 (a webmail, after studying HEY, Superhuman, Fastmail and Proton): no folder column. One top row over two columns: search (as wide as the list), the folders as a row of words with counts (Superhuman splits), "Plus" for what does not fit plus folder actions, the main action at the end; under it the list (30%, min 20rem) and the reader. A folder strip measures its buttons (all stay in the DOM, the unfitting ones `position: absolute; visibility: hidden`, the open folder always kept) so overflow is exact. Quota is a thin line at the foot of the list, not a column. Phone: search, one scrolling strip cut by a mask, the compose button fixed above the bottom bar (portaled to `body`: a fixed child of an animated page container follows its transform).
- See-through panes: plate faces are `color-mix(in srgb, var(--exa-seed-ground) max(80%, var(--exa-wallpaper-floor)), transparent)`, no backdrop blur; 80% is where the kit's muted ink still reaches 4.5:1 over a pure white backdrop (dark scheme 4.95, light scheme over black 5.47), and the quietest text role is remapped to the muted ink inside the panes. A phone reader that covers the list takes a solid face.
- A tool, not a page: three panes fill the screen under the top bar and scroll on their own (`height: calc(100dvh - topbar - gutters)`, each pane `min-height: 0; overflow-y: auto`). A big page title above the panes steals the first screen: keep the h1 for screen readers only.
- Panes: folders (13 to 15 rem) | conversation list (20 to 26 rem) | reading pane (rest, `minmax(0, 1fr)`). Every grid track that holds text needs `minmax(0, 1fr)`, and so does any grid list inside the reading pane, or a nowrap preview pushes the pane off the screen.
- Mid width: folders become one scrolling row of chips above the list. Phone: one pane at a time, the conversation slides over the list (`transform` plus `visibility` with a delayed transition, `inert` on the hidden pane).
- Rows: avatar, sender (or "À ..." in Sent and Drafts), time; subject; preview; small tags (thread count, attachment, flag, the address it came through). Unread = bold plus a 3 px accent bar, not colour alone.

## Interaction grammar

- Selection: a checkbox over the avatar, shown on hover, focus or once a selection exists; shift-click selects a range. On touch the avatar itself is the target (an invisible full-size checkbox), so rows stay calm.
- The list toolbar swaps its title for the bulk actions when something is selected; bulk actions are icon buttons with a tooltip that names the key.
- Every move (archive, trash, folder, junk) is optimistic and ends in a toast with "Annuler"; the server returns the previous folders so undo is exact. Confirm only what cannot be undone (empty trash, delete for good).
- Keyboard: Gmail's keys where they exist (j k o u e # r a f c / s, Shift+U, ?) with a sheet on "?". Arrows and Enter keep their native meaning on focused controls. Single-key shortcuts ship with a settings switch to turn them off (WCAG 2.1.4; speech input types letters, e.g. "e" archives), and the "?" sheet names it [Handbook 33].
- Conversation: older read messages fold to one line, the last and the unread ones open; reply opens inline under the conversation and scrolls into view.
- Composer: recipient chips with suggestions, drafts saved on the server a moment after the last keystroke and again on close (so leaving never needs a "lose your changes?" dialog), send waits about 10 s with an undo, a warning when the text mentions an attachment that is not there.

## Trust surfaces (what a big provider cannot do)

- Say what you blocked: one quiet line above the body ("3 mouchards bloqués") that opens the list; remote images off until asked, once or always per sender; pixels stay blocked even then.
- Name the sender honestly: a verified card only for authenticated mail, a plain warning strip for a spoofed domain or a stranger wearing a known name.
- Show the address a message came through (aliases), and offer the way out when that address leaked.

## Slop traps

- A wall of uppercase framed buttons under the subject (reply, reply all, forward, move select, mark unread, flag, trash): keep three or four icon actions in a toolbar, the rest in a "more" menu, reply buttons at the end of the conversation.
- Small text actions ("Afficher les images", "Cc") drawn as full buttons; use a quiet text button.
- Empty states that only say "Aucun message": say what lands there and how.
- Template starters placed far below an empty state: put them inside it as choice cards.

## Built with this archetype

- A webmail v2, 2026-11-29.
- The same webmail, layout pass, 2026-11-30: studied HEY, Superhuman, Fastmail, Proton; folder row on top, see-through plates. Gap left: apps sit behind a login, so only their marketing screens were studied.
