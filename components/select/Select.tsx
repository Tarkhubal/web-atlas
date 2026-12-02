"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import styles from "./Select.module.css";

export interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps {
    id: string;
    options: SelectOption[];
    name?: string;
    /** Uncontrolled start value; use value + onChange to control it. */
    defaultValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    required?: boolean;
    /** Shown while the value is "", never listed. */
    placeholder?: string;
}

const noop = () => () => {};

/**
 * Select-only combobox (WAI-ARIA APG pattern): focus stays on the button, the active option is
 * announced through aria-activedescendant. Before hydration it renders a native select with the
 * same look, so forms keep working without JavaScript.
 */
export function Select({ id, options, name, defaultValue = "", value, onChange, required, placeholder }: SelectProps) {
    const hydrated = useSyncExternalStore(noop, () => true, () => false);
    const [inner, setInner] = useState(defaultValue);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const button = useRef<HTMLButtonElement>(null);
    const list = useRef<HTMLUListElement>(null);
    const listId = useId();
    const current = value ?? inner;
    const selectedIndex = options.findIndex((o) => o.value === current);
    const label = selectedIndex >= 0 ? options[selectedIndex].label : (placeholder ?? "");

    useEffect(() => {
        if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
    }, [open, active]);

    if (!hydrated) {
        return (
            <select id={id} name={name} className={`input ${styles.native}`} defaultValue={current} required={required}>
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((o) => (
                    <option key={o.value} value={o.value}>
                        {o.label}
                    </option>
                ))}
            </select>
        );
    }

    function show() {
        setActive(Math.max(selectedIndex, 0));
        setOpen(true);
    }

    function choose(index: number) {
        const next = options[index];
        setOpen(false);
        if (!next || next.value === current) return;
        if (value === undefined) setInner(next.value);
        onChange?.(next.value);
    }

    /** Type-ahead: the next option whose label starts with the typed letter. */
    function match(key: string, from: number): number {
        const k = key.toLocaleLowerCase();
        for (let step = 1; step <= options.length; step++) {
            const i = (from + step) % options.length;
            if (options[i].label.toLocaleLowerCase().startsWith(k)) return i;
        }
        return -1;
    }

    function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
        const last = options.length - 1;
        if (!open) {
            if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
                e.preventDefault();
                show();
            } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                const i = match(e.key, selectedIndex);
                if (i >= 0) choose(i);
            }
            return;
        }
        const moves: Record<string, number> = {
            ArrowDown: Math.min(active + 1, last),
            ArrowUp: Math.max(active - 1, 0),
            Home: 0,
            End: last,
            PageDown: Math.min(active + 10, last),
            PageUp: Math.max(active - 10, 0),
        };
        if (e.key in moves) {
            e.preventDefault();
            setActive(moves[e.key]);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            choose(active);
        } else if (e.key === "Escape") {
            e.preventDefault();
            setOpen(false);
        } else if (e.key === "Tab") {
            setOpen(false);
        } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const i = match(e.key, active);
            if (i >= 0) setActive(i);
        }
    }

    return (
        <div className={styles.root}>
            <button
                ref={button}
                type="button"
                id={id}
                className={`input ${styles.trigger}`}
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                aria-activedescendant={open ? `${listId}-${active}` : undefined}
                aria-required={required || undefined}
                data-placeholder={selectedIndex < 0 || undefined}
                onClick={() => (open ? setOpen(false) : show())}
                onKeyDown={onKeyDown}
                onBlur={() => setOpen(false)}
            >
                <span className={styles.label}>{label}</span>
                <span className={styles.chevron} aria-hidden="true" />
            </button>
            {/* Carries the value into FormData and native required validation. */}
            <input
                className={styles.proxy}
                name={name}
                value={current}
                required={required}
                onChange={() => {}}
                onInvalid={() => button.current?.focus()}
                tabIndex={-1}
                aria-hidden="true"
            />
            <ul
                ref={list}
                id={listId}
                role="listbox"
                className={styles.list}
                data-open={open || undefined}
                // Keeps focus on the button while an option is clicked.
                onMouseDown={(e) => e.preventDefault()}
            >
                {options.map((o, i) => (
                    <li
                        key={o.value}
                        id={`${listId}-${i}`}
                        role="option"
                        aria-selected={i === selectedIndex}
                        className={styles.option}
                        data-active={(open && i === active) || undefined}
                        onClick={() => choose(i)}
                        onMouseMove={() => setActive(i)}
                    >
                        {o.label}
                    </li>
                ))}
            </ul>
        </div>
    );
}
