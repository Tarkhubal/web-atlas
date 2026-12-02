# view-transition-link

React 19.3 `<ViewTransition>` plus Next.js 16.2 `<Link transitionTypes>` in three small wrappers. No library, no client JS of our own.

| Export | Job |
| --- | --- |
| `TransitionLink` | Link tagged `nav-forward` or `nav-back`; prefetches so a morph can pair |
| `SharedElement` | Same `name` on list item and detail hero: the element morphs |
| `PageTransition` | Directional slide on a page's content, keyed by the link's type |
| `headerAnchor` | Class for the header so it does not slide |

```tsx
// list: app/photos/page.tsx
<PageTransition>
    {photos.map((p) => (
        <TransitionLink key={p.id} href={`/photos/${p.id}`}>
            <SharedElement name={`photo-${p.id}`}>
                <Image src={p.src} alt={p.alt} width={600} height={400} />
            </SharedElement>
        </TransitionLink>
    ))}
</PageTransition>

// detail: app/photos/[id]/page.tsx
<PageTransition>
    <SharedElement name={`photo-${photo.id}`}>
        <Image src={photo.src} alt={photo.alt} width={1600} height={1067} />
    </SharedElement>
    <TransitionLink href="/photos" direction="back">Back to photos</TransitionLink>
</PageTransition>
```

## Rules this encodes (from the Next.js view-transitions guide)

- Navigations via `<Link>`, `router.push` and `router.replace` are Transitions, so `<ViewTransition>` fires with no config from Next 16.3 (the `experimental.viewTransition` flag was removed in 16.3; delete it if present).
- Browser back/forward and swipe gestures do not animate (React skips `popstate`). The in-page back link above is the animated path.
- `default="none"` everywhere, otherwise every named boundary crossfades on every navigation.
- With `default="none"` the pair needs an explicit `share`, or the morph silently stops.
- Names must be unique among mounted boundaries: namespaced and id-based.
- A morph pairs only if the destination renders in the same commit. On dynamic routes that suspend into a skeleton, the pair is missed and the enter animation runs instead. Test in a production build with a cold cache.
- Both sides must be in the viewport to pair.
- `PageTransition` goes in `page.tsx`, not `layout.tsx`.

## Reduced motion

The module zeroes durations under `prefers-reduced-motion: reduce`. A softer option: keep the crossfade, remove only `slide` and morph travel.

## Do not use when

Dashboards and tools people navigate dozens of times a day: no page transitions there. Use on galleries, catalogs, portfolios, case-study lists, where list to detail is the story.
