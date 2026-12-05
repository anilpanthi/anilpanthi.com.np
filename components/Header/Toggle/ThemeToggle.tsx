"use client";

import { useEffect } from "react";
import styles from "./ThemeToggle.module.css";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function getMetaElement(): HTMLMetaElement | null {
    return document.querySelector('meta[name="color-scheme"]');
}

function applyScheme(scheme: "light" | "dark" | "light dark") {
    const meta = getMetaElement();
    if (meta) {
        meta.setAttribute("content", scheme);
    }
}

export default function ThemeToggle() {
    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key !== STORAGE_KEY) return;
            const next = event.newValue;
            applyScheme(next === "light" || next === "dark" ? next : "light dark");
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const handleToggle = () => {
        const metaContent = getMetaElement()?.getAttribute("content");
        const system = getSystemScheme();
        const currentRendered =
            metaContent === "light" || metaContent === "dark" ? metaContent : system;
        const target = currentRendered === "dark" ? "light" : "dark";

        try {
            if (target === system) {
                localStorage.removeItem(STORAGE_KEY);
                applyScheme("light dark");
            } else {
                localStorage.setItem(STORAGE_KEY, target);
                applyScheme(target);
            }
        } catch {
            applyScheme(target);
        }
    };

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={handleToggle}
            title="Toggle color theme"
        >
            <span className={styles.whenLight}>
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="4" fill="currentColor" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                </svg>
                <span className={styles.srOnly}>Switch to dark theme</span>
            </span>

            <span className={styles.whenDark}>
                <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
                <span className={styles.srOnly}>Switch to light theme</span>
            </span>
        </button>
    );
}
