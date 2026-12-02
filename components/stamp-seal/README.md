# stamp-seal: seal mark, stamp trail, label sheet

Three server components that borrow the paper trail of a physical shipment: a mark made of pricked dots, a row of rubber stamps that fill in as an order moves, and a monospace label of facts about the thing sold. Generalized from a vanilla shop project (`Seal.tsx`, `Stamps.tsx`, `LotLabel.tsx`).

Files: `StampSeal.tsx` (exports `Seal`, `StampTrail`, `LabelSheet`, `veeStrokes`), `stampSeal.module.css`. No client code, no dependency beyond React 19. Typechecked with `strict: true`.

## What each part is, and why it works

- `Seal`: 24 dots on a ring around dotted strokes (default a "V"), 48 x 48 viewBox, `fill: currentColor`. Dots read as hand-pricked or perforated, so it feels made, and it holds at 30 to 44 px where a thin line logo dissolves. The mechanism: one geometric rule (dots on a circle and along segments) replaces a drawn illustration, so any initial is a 2-stroke config.
- `StampTrail`: an `ol` of circles. Reached steps get a `3px double` ring, a pale tint, a fixed tilt (`-4, 3, -2, 5` degrees) and a 420ms stamp-down with 120ms stagger; steps not reached stay a `2px dotted` outline. Progress is shown by what has been physically marked, not by a bar with a percentage. Dates come pre-formatted from the caller so the component stays locale-free.
- `LabelSheet`: a `dl` in mono on near-white paper, 2px radius, head row with a rule under it and an optional mark at the right. Rows with an empty value are dropped; under `minRows` (default 2) the whole sheet disappears. The mechanism: it can only show what the maker filled in, which is the trust.

## Usage

```tsx
import { LabelSheet, Seal, StampTrail, type StampStep } from "@/components/stamp-seal/StampSeal";

const steps: StampStep[] = [
    { key: "paid", label: "Received", at: "12 May", doneText: "Payment received on 12 May" },
    { key: "packed", label: "Packed", at: "13 May" },
    { key: "shipped", label: "Posted" },
    { key: "delivered", label: "Delivered" },
];

export function OrderProgress() {
    return <StampTrail steps={steps} label="Order progress" />;
}

export function BatchLabel({ lot }: { lot: { code: string; village: string; sealedOn: string } }) {
    return (
        <LabelSheet
            title="Batch"
            mark={<Seal size={44} />}
            rows={[
                { term: "Lot", value: lot.code },
                { term: "Village", value: lot.village },
                { term: "Packed", value: lot.sealedOn },
                { term: "Grade", value: "" },
            ]}
        />
    );
}
```

A step is reached when `at` is defined. Keep steps in order; do not skip a middle one while a later one is set.

Seal with another letter (strokes on the 48 x 48 grid, `dots` = gaps along the stroke):

```tsx
<Seal
    size={34}
    label="Maison Rive"
    strokes={[
        { from: [17, 15], to: [17, 33], dots: 5, endCap: true },
        { from: [17, 15], to: [31, 15], dots: 3 },
        { from: [17, 24], to: [28, 24], dots: 3 },
        { from: [17, 33], to: [31, 33], dots: 3 },
    ]}
/>
```

Without `label` the seal is `aria-hidden`; give it a label only when it is the only name on screen.

## Theming (all optional custom properties)

```css
:root {
    --stamp-ink: oklch(0.28 0.04 55);
    --stamp-accent: oklch(0.5 0.1 75);
    --stamp-muted: oklch(0.5 0.03 60);
    --stamp-paper: oklch(0.99 0.008 85);
    --stamp-line: oklch(0.28 0.04 55 / 0.28);
    --stamp-mono: var(--font-mono), ui-monospace, monospace;
    --stamp-size: 8.5rem;
}
```

Defaults are warm browns that pass 4.5:1 on `#f8f1e4`. Check `--stamp-accent` and `--stamp-muted` against your own background; the reached stamp keeps `--stamp-ink` text on a 22% accent tint, so it stays legible on dark backgrounds only if you also set a light `--stamp-ink`.

## Accessibility

- The visual stamp is `aria-hidden`; each `li` also holds a visually hidden sentence (`doneText`, or "Label, date", or `pendingText`). The list is named by `label`.
- Reduced motion: the stamp-down animation only runs inside `@media (prefers-reduced-motion: no-preference)`; otherwise stamps appear in place.
- Fallback: without `color-mix()` the reached stamp gets a fixed pale gold fill.
- Contrast: dotted unreached outline is decorative; the label text uses `--stamp-muted` (4.6:1 default).

## When to use

An order or batch page for a small shop where a parcel changes hands 3 to 5 times (received, packed, posted, delivered), a producer with traceable lots, a repair or commission tracker, a certificate or booking confirmation. Pair with `archetypes/artisan-shop.md`.

## When NOT to use

- Dashboards or SaaS status (use a plain stepper or status pill).
- More than 6 steps, or steps that run in parallel or loop.
- Brands with no physical object or postal world; the borrowed object has to be real for the shop, or the stamps become costume.
- When rows would be mostly empty: `LabelSheet` hiding itself is correct, but then the product page needs another proof.

## Slop traps

- Circles with a check icon and a gradient: the idea is the mark on paper, not the badge. No glow, no icon, no pulse.
- All stamps at 0 degrees, or random tilt on every render (hydration mismatch and jumpy layout): use the fixed table.
- Uppercase tracked label above the trail as a "section tag": the `label` prop is for assistive tech only. Titles stand alone.
- Filling label rows with placeholders ("Origin: Madagascar" for every product). Leave the field empty and let it hide.
- Animating the unreached stamps: only the step that has just been reached should arrive; on revisit it is already stamped (reduce further by gating the animation behind a `data-fresh` attribute if the page is opened often).

## Known limits of this base

- The 120ms stagger plays on every page load of an order page, not only when a step is newly reached.
- No delivery-failed or cancelled state; render a message instead of the trail (the source shop hides it when an order is cancelled).
- The dotted ring is one of the few allowed dotted lines: it is justified by pricked paper, keep it only for that.

## Reference

A private vanilla shop project (`src/components/Seal.tsx`, `Stamps.tsx`, `LotLabel.tsx`). No public URL.
