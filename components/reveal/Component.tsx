import type { CSSProperties, ReactNode } from "react";
import styles from "./component.module.css";

type RevealTag = "div" | "section" | "article" | "li" | "p" | "figure" | "h2" | "h3";

type RevealProps = {
    as?: RevealTag;
    children: ReactNode;
    className?: string;
    /** Position in a group of siblings. Shifts the scroll range so items arrive one after another. */
    index?: number;
};

/**
 * Reveal on entry with a CSS view() timeline: no IntersectionObserver, no hydration.
 * Without support (or with reduced motion) the content is simply visible.
 */
export function Reveal({ as: Tag = "div", children, className, index = 0 }: RevealProps) {
    const style = { "--reveal-index": index } as CSSProperties;
    const classes = className ? `${styles.reveal} ${className}` : styles.reveal;

    return (
        <Tag className={classes} style={style}>
            {children}
        </Tag>
    );
}
