import { useId, type CSSProperties, type ReactNode } from "react";
import styles from "./stampSeal.module.css";

// Three server components for a "paper trail" identity: a dotted seal mark,
// a row of rubber stamps for order or process steps, and a label sheet of facts.
// No client code. Colors, fonts and motion come from CSS custom properties.

type Point = readonly [number, number];

export type SealStroke = {
    from: Point;
    to: Point;
    /** Number of gaps along the stroke. Start included, end excluded unless endCap is set. */
    dots: number;
    endCap?: boolean;
};

/** A "V" pricked on a 48 x 48 grid, 9 dots. Pass your own strokes for another letter or sign. */
export const veeStrokes: readonly SealStroke[] = [
    { from: [15, 15], to: [24, 32], dots: 4 },
    { from: [24, 32], to: [33, 15], dots: 4, endCap: true },
];

// `dots` is the number of gaps along the stroke: dots 4 gives 4 points (end excluded), 5 with endCap.
function strokeDots(stroke: SealStroke): Point[] {
    const count = stroke.endCap ? stroke.dots + 1 : stroke.dots;
    return Array.from({ length: count }, (_, i): Point => {
        const t = i / stroke.dots;
        return [
            stroke.from[0] + (stroke.to[0] - stroke.from[0]) * t,
            stroke.from[1] + (stroke.to[1] - stroke.from[1]) * t,
        ];
    });
}

type SealProps = {
    size?: number;
    /** Accessible name. Without it the seal is decorative and hidden from assistive tech. */
    label?: string;
    ringDots?: number;
    ringRadius?: number;
    strokes?: readonly SealStroke[];
};

export function Seal({ size = 40, label, ringDots = 24, ringRadius = 19, strokes = veeStrokes }: SealProps) {
    const ring: Point[] = Array.from({ length: ringDots }, (_, i) => {
        const angle = (i / ringDots) * Math.PI * 2;
        return [24 + Math.cos(angle) * ringRadius, 24 + Math.sin(angle) * ringRadius];
    });
    const glyph = strokes.flatMap(strokeDots);
    return (
        <svg
            className={styles.seal}
            width={size}
            height={size}
            viewBox="0 0 48 48"
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            fill="currentColor"
        >
            {ring.map(([x, y], i) => (
                <circle key={`r${i}`} cx={x} cy={y} r={1.25} />
            ))}
            {glyph.map(([x, y], i) => (
                <circle key={`g${i}`} cx={x} cy={y} r={1.5} />
            ))}
        </svg>
    );
}

export type StampStep = {
    key: string;
    /** Short word on the stamp, e.g. "Received". */
    label: string;
    /** Display date, already formatted by the caller. Absent means not reached yet. */
    at?: string;
    /** Sentence for screen readers when reached, e.g. "Parcel posted on 12 May". */
    doneText?: string;
};

type StampTrailProps = {
    steps: readonly StampStep[];
    /** Accessible name of the list. */
    label: string;
    /** Degrees, applied by index and repeated. Keep within -6..6. */
    tilts?: readonly number[];
    pendingText?: string;
};

const defaultTilts = [-4, 3, -2, 5] as const;

export function StampTrail({ steps, label, tilts = defaultTilts, pendingText = "Not yet" }: StampTrailProps) {
    return (
        <ol className={styles.trail} aria-label={label}>
            {steps.map((step, index) => {
                const done = step.at !== undefined;
                const style = {
                    "--stamp-tilt": `${tilts[index % tilts.length]}deg`,
                    "--stamp-index": index,
                } as CSSProperties;
                return (
                    <li key={step.key} className={done ? `${styles.stamp} ${styles.done}` : styles.stamp} style={style}>
                        <span className={styles.face} aria-hidden="true">
                            <span className={styles.stampLabel}>{step.label}</span>
                            {done ? <span className={styles.stampDate}>{step.at}</span> : null}
                        </span>
                        <span className={styles.srOnly}>{done ? (step.doneText ?? `${step.label}, ${step.at}`) : pendingText}</span>
                    </li>
                );
            })}
        </ol>
    );
}

export type LabelRow = { term: string; value: string | null | undefined };

type LabelSheetProps = {
    title: string;
    rows: readonly LabelRow[];
    /** Rendered at the right of the title row, usually a Seal. */
    mark?: ReactNode;
    note?: string;
    /** Below this many filled rows the sheet renders nothing: a label of one line proves nothing. */
    minRows?: number;
};

export function LabelSheet({ title, rows, mark, note, minRows = 2 }: LabelSheetProps) {
    const titleId = useId();
    const filled = rows.filter((row) => (row.value ?? "").trim() !== "");
    if (filled.length < minRows) return null;
    return (
        <section className={styles.sheet} aria-labelledby={titleId}>
            <div className={styles.sheetHead}>
                <span id={titleId}>{title}</span>
                {mark}
            </div>
            <dl className={styles.rows}>
                {filled.map((row) => (
                    <div key={row.term}>
                        <dt>{row.term}</dt>
                        <dd>{row.value}</dd>
                    </div>
                ))}
            </dl>
            {note ? <p className={styles.note}>{note}</p> : null}
        </section>
    );
}
