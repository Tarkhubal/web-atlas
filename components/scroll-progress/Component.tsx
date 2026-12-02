import styles from "./component.module.css";

/** Page reading progress. Pure CSS (scroll() timeline): server component, no listener. */
export function ScrollProgress() {
    return <div className={styles.bar} aria-hidden="true" />;
}
