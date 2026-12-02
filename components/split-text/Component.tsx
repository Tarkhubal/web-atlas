import { Fragment, type CSSProperties } from "react";
import styles from "./component.module.css";

type SplitTextProps = {
    text: string;
    as?: "h1" | "h2" | "h3" | "p";
    /** "words" is the safe default. "chars" breaks kerning and cursive scripts: Latin display type only. */
    unit?: "words" | "chars";
    /** "load" plays once on mount (hero). "view" is scrubbed by scroll where supported. */
    trigger?: "load" | "view";
    className?: string;
};

type Word = { key: number; parts: { key: number; text: string; index: number }[] };

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

function split(text: string, unit: "words" | "chars"): Word[] {
    let counter = 0;
    return text
        .split(/\s+/)
        .filter(Boolean)
        .map((word, wordKey) => {
            const pieces =
                unit === "words" ? [word] : Array.from(graphemes.segment(word), (s) => s.segment);
            return {
                key: wordKey,
                parts: pieces.map((piece, key) => ({ key, text: piece, index: counter++ })),
            };
        });
}

/**
 * Per-word (or per-grapheme) slide-up inside a clip mask.
 * Accessibility: the real text is in the DOM once as a visually hidden copy, the split
 * copy is aria-hidden, so screen readers never hear "H. E. L. L. O.".
 */
export function SplitText({
    text,
    as: Tag = "h2",
    unit = "words",
    trigger = "load",
    className,
}: SplitTextProps) {
    const words = split(text, unit);
    const classes = className ? `${styles.root} ${className}` : styles.root;

    return (
        <Tag className={classes} data-trigger={trigger}>
            <span className={styles.sr}>{text}</span>
            <span aria-hidden="true">
                {words.map((word) => (
                    <Fragment key={word.key}>
                        <span className={styles.mask}>
                            {word.parts.map((part) => (
                                <span
                                    key={part.key}
                                    className={styles.unit}
                                    style={{ "--i": part.index } as CSSProperties}
                                >
                                    {part.text}
                                </span>
                            ))}
                        </span>{" "}
                    </Fragment>
                ))}
            </span>
        </Tag>
    );
}
