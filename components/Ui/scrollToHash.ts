import type React from "react";

/**
 * Smoothly scrolls to an in-page `#id` target on every click, even when
 * `window.location.hash` already matches `href`.
 */
export function scrollToHashTarget(
    href: string,
    event: React.MouseEvent<HTMLAnchorElement>
): void {
    if (event.defaultPrevented) return;
    if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }
    if (!href.startsWith("#")) return;

    const rawId = href.slice(1);
    let id = rawId;
    try {
        id = decodeURIComponent(rawId);
    } catch {
        // Keep raw fragment if malformed percent-encoding is passed
    }

    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    event.preventDefault();

    if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
    });
}
