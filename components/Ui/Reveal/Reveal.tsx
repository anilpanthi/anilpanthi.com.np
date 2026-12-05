"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

export type RevealDirection = "up" | "left" | "right" | "scale";

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    direction?: RevealDirection;
    delay?: number;
    className?: string;
}

export function Reveal({
    children,
    direction = "up",
    delay = 0,
    className = "",
    style,
    ...rest
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        let raf2: number | undefined;
        let observer: IntersectionObserver | undefined;

        const raf1 = window.requestAnimationFrame(() => {
            setState("hidden");

            raf2 = window.requestAnimationFrame(() => {
                observer = new IntersectionObserver(
                    (entries) => {
                        if (entries[0]?.isIntersecting) {
                            setState("visible");
                            observer?.disconnect();
                        }
                    },
                    { threshold: 0.16, rootMargin: "0px 0px -36px 0px" }
                );

                observer.observe(node);
            });
        });

        return () => {
            window.cancelAnimationFrame(raf1);
            if (raf2) window.cancelAnimationFrame(raf2);
            observer?.disconnect();
        };
    }, []);

    const classes = [
        styles.reveal,
        styles[direction],
        state === "hidden" ? styles.hidden : "",
        state === "visible" ? styles.visible : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const mergedStyle: React.CSSProperties = {
        ...style,
        ...(delay > 0 ? { transitionDelay: `${delay}ms` } : {}),
    };

    return (
        <div ref={ref} className={classes} style={mergedStyle} {...rest}>
            {children}
        </div>
    );
}

export default Reveal;
