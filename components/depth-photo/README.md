# Depth photo

A photo that turns with the pointer: each pixel moves by its depth, so the subject comes forward and the backdrop stays. Client component, WebGL 2, no dependency beyond `next/image`. Desktop pointer only.

```tsx
<section className={hero}>
    <DepthPhoto
        src="/img/cab.webp"
        depth="/img/cab-depth.png"
        alt="A yellow cab in the rain"
        position={[0.62, 0.5]}
        anchor={[0.62, 0.95]}
        priority
    />
    <h1 className={title}>...</h1>
</section>
```

The component is `position: absolute; inset: 0`: put it in a positioned parent that has the hero's height. The title stays in normal flow above it and never moves.

## Props

- `src`, `depth`, `alt`: the photo, its depth map, the alt text of the photo.
- `position`: `[x, y]` object-position (0..1). Pick the subject, not the centre.
- `shift` (0.05): move of the nearest pixel as a share of the width. 0.03 on textured backdrops, never above 0.06.
- `zoom` (0.14): near parts grow toward the viewer, 0.1 to 0.28. This is what reads in a still. Zoom is 0 with the pointer at the centre and grows with its distance, so the canvas matches the image at rest.
- `anchor` (`[0.5, 0.95]`): where the zoom grows from. Put it at the subject's base so it grows away from the headline.

## Why it is safe

- The `<img>` (next/image, `fill`) is the page: visible without script, on touch, with reduced motion, without WebGL 2, and while the textures load. The canvas is `visibility: hidden` until its first frame.
- The effect is created only under `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion: no-preference`. There is no idle sway on phones: a looping drift beside text pulls the eye off it (WCAG 2.2.2), so a phone shows the plain photo.
- It draws only while the value is still easing toward the pointer and the box is on screen, then idles at zero cost.

## The depth map

White is near, same aspect ratio as the photo (it is sampled with the photo's cover fit), any resolution. Make it with a monocular depth model whose licence allows commercial use: Depth Anything V2 Small is Apache-2.0; its Base and Large weights are CC-BY-NC-4.0, never on a page that sells. Then fix the raw map by hand or script:

- Subject lifted to 0.55..1 with its own relief, backdrop pressed to 0..0.35 (the focus plane is 0.1: pixels at that depth never move).
- The step between subject and backdrop sits just outside the subject's outline and is wider than the largest move in px (about 1.5 times). A narrower step folds the warp and draws an edge twice.
- Smooth the subject's own depth to a quarter of the largest move: fine detail tears railings and mirrors.
- A rigid object gets one depth with a slight dome, or its parts split like two layers sliding.

Look at the map before the page: the subject should read as one lit shape, the backdrop dark and calm.

## Traps

- A textured backdrop (rain, leaves, brick, reflections) curls round the subject within about two shifts of it. Lower `shift` to 0.03 and `zoom` to 0.1, or shoot a clean plate.
- Where the photo's frame crops the subject (a dress cut by the top edge), that edge must sit past the hero's edge at the largest move, never mid-sky.
- Check the four corners of the pointer range, not only the centre, and read the frames (`scripts/frames.mjs`).
- One opaque photo only. A cut-out layer for text behind the subject needs a transparent canvas (`alpha: true`, premultiplied output) and a second instance with the same props; this component does not do that.

Adapted from charles-hero-effects (3D parallax) by Charles Liu (MIT).
