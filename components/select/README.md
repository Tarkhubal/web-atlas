# select

A select-only combobox (WAI-ARIA APG pattern) that keeps the open list in the page's style. Built for an internship site (2026-11-29) after the user saw Firefox's native list with a GTK purple highlight on a styled filter bar.

## Why not CSS

`appearance: base-select` styles the native picker, but Firefox 161 and Chromium 131 report `CSS.supports("appearance: base-select") === false` (checked 2026-11-29). A component is the only way to get one look everywhere.

## Behaviour

- Before hydration it renders a native `<select>` with `appearance: none` and an SVG chevron, the same box at rest: GET filter forms keep working without JavaScript, and nothing shifts when the button takes over.
- Focus stays on the button; `aria-activedescendant` names the active option. Keys: Down, Up, Enter, Space open; Up, Down, Home, End, PageUp, PageDown move; Enter or Space choose; Escape closes; Tab closes; a letter jumps to the next label starting with it (closed: chooses it, like a native select).
- A hidden input under the button carries `name` into `FormData` and `required` into native validation; `onInvalid` focuses the button, so the browser bubble points at it.
- Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`). `placeholder` shows while the value is "" and is never listed.
- The list fades and drops 4px in (220ms ease-out), leaves faster (140ms ease-in) with `visibility` flipped after the fade; the chevron turns over. The check mark slot is reserved on every option so labels never shift.

## Props

```ts
interface SelectProps {
    id: string;                 // the <label htmlFor> target
    options: { value: string; label: string }[];
    name?: string;
    defaultValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    required?: boolean;
    placeholder?: string;
}
```

## Use

Copy `Select.tsx` and `Select.module.css` into `src/components/Select/`. It expects the project's `.input` field class and the tokens `--space-*`, `--ink`, `--ink-muted`, `--sunk`, `--surface`, `--orange-ink` (swap for the accent ink), `--radius-small`, `--dur-pop`, `--ease-out`, `--ease-in`. The data-URI chevron colour is hard-coded: match it to `--ink`.

## Not for

Searchable lists of more than about 15 items (use a combobox with a text input), multiple choice (checkboxes), or a menu of actions (`role="menu"`).

## Slop trap

Restyling only the closed box and leaving the native list: the open state is the one people judge. Do not swap the font weight of the hovered option (it reflows); the selected one is bold from the start.
