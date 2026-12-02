import type { CSSProperties, ReactNode } from "react";
import styles from "./component.module.css";

type MarqueeProps = {
    children: ReactNode;
    /** Seconds for one full loop. Scale it with content width to keep the speed constant. */
    duration?: number;
    reverse?: boolean;
    /** Set when the content is meaningful (a list of clients): it becomes a named group. */
    label?: string;
};

/** CSS-only marquee. Server component: no JS ships, no hydration. */
export function Marquee({ children, duration = 40, reverse = false, label }: MarqueeProps) {
    const style = { "--marquee-duration": `${duration}s` } as CSSProperties;

    return (
        <div
            className={styles.root}
            style={style}
            data-reverse={reverse ? "" : undefined}
            role={label ? "group" : undefined}
            aria-label={label}
        >
            <div className={styles.track}>
                <div className={styles.group}>{children}</div>
                {/* Second copy fills the loop; hidden from AT and removed from the tab order. */}
                <div className={`${styles.group} ${styles.clone}`} aria-hidden="true" inert>
                    {children}
                </div>
            </div>
        </div>
    );
}
