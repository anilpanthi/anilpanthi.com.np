"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import styles from "./MultiSelectDropdown.module.css";

export interface MultiSelectOption {
    value: string;
    label: string;
}

export interface MultiSelectDropdownProps {
    id: string;
    labelId: string;
    options: readonly MultiSelectOption[];
    selected: string[];
    onChange: (nextSelected: string[]) => void;
    placeholder?: string;
    required?: boolean;
    hasError?: boolean;
    describedBy?: string;
    buttonRef?: React.MutableRefObject<HTMLButtonElement | null>;
}

export default function MultiSelectDropdown({
    id,
    labelId,
    options,
    selected,
    onChange,
    placeholder = "Select what you're looking to build",
    required = false,
    hasError = false,
    describedBy,
    buttonRef,
}: MultiSelectDropdownProps) {
    const panelId = useId();
    const anchorName = `--ms-${panelId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const controlRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (buttonRef) {
            buttonRef.current = triggerRef.current;
        }
    }, [buttonRef]);

    useEffect(() => {
        const panel = panelRef.current;
        const control = controlRef.current;
        if (!panel || !control) return;

        const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
        if (!supportsPopover) return;

        const positionFallback = () => {
            if (CSS.supports("position-area", "block-end")) return;
            const rect = control.getBoundingClientRect();
            const panelHeight = panel.offsetHeight || 280;
            const spaceBelow = window.innerHeight - rect.bottom - 12;
            const openAbove = spaceBelow < panelHeight && rect.top > panelHeight + 12;

            panel.style.width = `${rect.width}px`;
            panel.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8))}px`;
            panel.style.top = openAbove
                ? `${Math.max(8, rect.top - panelHeight - 6)}px`
                : `${rect.bottom + 6}px`;
        };

        const handleToggle = (event: ToggleEvent) => {
            const nextOpen = event.newState === "open";
            setIsOpen(nextOpen);
            if (nextOpen) {
                requestAnimationFrame(positionFallback);
            }
        };

        const handleReposition = () => {
            if (panel.matches(":popover-open")) {
                positionFallback();
            }
        };

        panel.addEventListener("toggle", handleToggle);
        window.addEventListener("resize", handleReposition);
        window.addEventListener("scroll", handleReposition, { passive: true });

        return () => {
            panel.removeEventListener("toggle", handleToggle);
            window.removeEventListener("resize", handleReposition);
            window.removeEventListener("scroll", handleReposition);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const panel = panelRef.current;
        if (!panel || Object.hasOwn(HTMLElement.prototype, "popover")) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                triggerRef.current?.focus();
            }
        };

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as Node | null;
            if (!target) return;
            if (!panel.contains(target) && !controlRef.current?.contains(target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("pointerdown", handlePointerDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("pointerdown", handlePointerDown);
        };
    }, [isOpen]);

    const handleTriggerClick = () => {
        if (Object.hasOwn(HTMLElement.prototype, "popover")) return;
        setIsOpen((prev) => !prev);
    };

    const handleControlClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest("button")) return;
        triggerRef.current?.click();
    };

    const closePanel = () => {
        const panel = panelRef.current;
        if (panel && Object.hasOwn(HTMLElement.prototype, "popover")) {
            try {
                if (panel.matches(":popover-open")) {
                    panel.hidePopover();
                }
            } catch {
                // Ignore if already closed
            }
        }
        setIsOpen(false);
        triggerRef.current?.focus();
    };

    const toggleOption = (value: string) => {
        if (selected.includes(value)) {
            onChange(selected.filter((item) => item !== value));
        } else {
            onChange([...selected, value]);
        }
    };

    const removeOption = (value: string) => {
        onChange(selected.filter((item) => item !== value));
        triggerRef.current?.focus();
    };

    const selectedOptions = options.filter((opt) => selected.includes(opt.value));

    return (
        <div className={styles.wrapper}>
            <div
                ref={controlRef}
                className={styles.control}
                data-open={isOpen ? "true" : undefined}
                data-invalid={hasError ? "true" : undefined}
                style={{ anchorName } as React.CSSProperties}
                onClick={handleControlClick}
            >
                <div className={styles.valueArea}>
                    {selectedOptions.length === 0 ? (
                        <span className={styles.placeholder}>{placeholder}</span>
                    ) : (
                        <div className={styles.chips}>
                            {selectedOptions.map((opt) => (
                                <span key={opt.value} className={styles.chip}>
                                    <span className={styles.chipLabel}>{opt.label}</span>
                                    <button
                                        type="button"
                                        className={styles.chipRemove}
                                        aria-label={`Remove ${opt.label}`}
                                        title={`Remove ${opt.label}`}
                                        onClick={() => removeOption(opt.value)}
                                    >
                                        <X size={12} strokeWidth={2.4} aria-hidden="true" />
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <button
                    ref={triggerRef}
                    id={id}
                    type="button"
                    className={styles.triggerBtn}
                    aria-labelledby={labelId}
                    aria-describedby={describedBy}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    popoverTarget={panelId}
                    popoverTargetAction="toggle"
                    onClick={handleTriggerClick}
                >
                    <ChevronDown
                        size={17}
                        aria-hidden="true"
                        className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                    />
                </button>
            </div>

            <div
                ref={panelRef}
                id={panelId}
                popover="auto"
                style={{ positionAnchor: anchorName } as React.CSSProperties}
                className={`${styles.panel} ${isOpen ? styles.panelFallbackOpen : ""}`}
            >
                <div className={styles.panelHeader}>
                    <span className={styles.selectionCount}>
                        {selected.length === 0
                            ? "Choose one or more"
                            : `${selected.length} selected`}
                    </span>
                    <div className={styles.panelActions}>
                        {selected.length > 0 && (
                            <button
                                type="button"
                                className={styles.clearBtn}
                                onClick={() => onChange([])}
                            >
                                Clear
                            </button>
                        )}
                        <button
                            type="button"
                            className={styles.doneBtn}
                            onClick={closePanel}
                        >
                            Done
                        </button>
                    </div>
                </div>

                <fieldset className={styles.fieldset}>
                    <legend className={styles.srOnly}>
                        What are you trying to build{required ? " (required)" : ""}
                    </legend>
                    <ul className={styles.optionList}>
                        {options.map((option) => {
                            const checked = selected.includes(option.value);
                            const optionId = `${panelId}-${option.value}`;
                            return (
                                <li key={option.value}>
                                    <label
                                        htmlFor={optionId}
                                        className={`${styles.optionLabel} ${
                                            checked ? styles.optionChecked : ""
                                        }`}
                                    >
                                        <input
                                            id={optionId}
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleOption(option.value)}
                                            className={styles.nativeCheckbox}
                                        />
                                        <span className={styles.checkboxBox} aria-hidden="true">
                                            {checked && <Check size={13} strokeWidth={2.6} />}
                                        </span>
                                        <span className={styles.optionText}>{option.label}</span>
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                </fieldset>
            </div>
        </div>
    );
}
