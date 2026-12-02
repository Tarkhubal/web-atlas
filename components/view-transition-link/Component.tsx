import Link from "next/link";
import { ViewTransition, type ComponentProps, type ReactNode } from "react";
import styles from "./component.module.css";

/**
 * Needs React 19.3 (ViewTransition, addTransitionType) and Next.js 16.2+ (Link transitionTypes).
 * Back/forward browser buttons never animate: React skips popstate. Use TransitionLink for "back".
 */

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "transitionTypes"> & {
    direction?: "forward" | "back";
};

export function TransitionLink({ direction = "forward", prefetch = true, ...props }: TransitionLinkProps) {
    // prefetch: a morph only pairs when the destination renders in the same commit as the click.
    return <Link prefetch={prefetch} transitionTypes={[`nav-${direction}`]} {...props} />;
}

type SharedElementProps = {
    /** Unique among mounted boundaries, e.g. `photo-${id}`. Same name on the list item and the detail hero. */
    name: string;
    children: ReactNode;
};

/** Morphs between two places that render the same thing. `default="none"` stops idle crossfades. */
export function SharedElement({ name, children }: SharedElementProps) {
    return (
        <ViewTransition name={name} share={styles.morph} default="none">
            {children}
        </ViewTransition>
    );
}

/** Wrap the content of each page.tsx (never the layout: layouts persist, enter/exit never fire). */
export function PageTransition({ children }: { children: ReactNode }) {
    const direction = { "nav-forward": styles.navForward, "nav-back": styles.navBack, default: "none" };
    return (
        <ViewTransition enter={direction} exit={direction} default="none">
            {children}
        </ViewTransition>
    );
}

/** className for the site header: it stays put while page content slides. */
export const headerAnchor = styles.anchor;
