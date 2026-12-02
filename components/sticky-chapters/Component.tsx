import { Fragment, type CSSProperties, type ReactNode } from "react";
import styles from "./component.module.css";

export type Chapter = {
    id: string;
    title: string;
    body: ReactNode;
    /** Pinned on the right while this chapter is on screen. Rendered once. */
    visual: ReactNode;
};

type StickyChaptersProps = {
    label: string;
    chapters: Chapter[];
};

/**
 * Text scrolls on the left, one visual stays pinned on the right and cross-fades per chapter.
 * CSS only: each chapter's text owns a named view-timeline, its visual reads it.
 * Fallback (no support, narrow screen, reduced motion): a plain column, text then visual.
 */
export function StickyChapters({ label, chapters }: StickyChaptersProps) {
    const names = chapters.map((_, index) => `--chapter-${index}`);
    const rootStyle = { "--scope": names.join(", "), "--count": chapters.length } as CSSProperties;

    return (
        <section aria-label={label} className={styles.root} style={rootStyle}>
            {chapters.map((chapter, index) => {
                const own = { "--tl": names[index], "--row": index + 1 } as CSSProperties;
                return (
                    <Fragment key={chapter.id}>
                        <div className={styles.text} style={own}>
                            <h3 className={styles.title}>{chapter.title}</h3>
                            {chapter.body}
                        </div>
                        <div className={styles.visual} style={own}>
                            {chapter.visual}
                        </div>
                    </Fragment>
                );
            })}
        </section>
    );
}
