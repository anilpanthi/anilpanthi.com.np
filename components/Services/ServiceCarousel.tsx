"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { scrollToHashTarget } from "../Ui/scrollToHash";
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Code2,
    Gauge,
    Lightbulb,
    Palette,
    Pause,
    Play,
    ShieldCheck,
} from "lucide-react";
import styles from "./ServiceCarousel.module.css";

export interface ServiceItem {
    id: string;
    number: string;
    title: string;
    description: string;
    tags: string[];
    icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
    {
        id: "ui-ux-design",
        number: "01",
        title: "UI/UX Design",
        description:
            "Clean, intuitive interfaces designed around user clarity, accessibility, and modern visual hierarchy.",
        tags: ["Design Systems", "Prototyping", "Responsive UI"],
        icon: <Palette size={38} strokeWidth={1.5} aria-hidden="true" />,
    },
    {
        id: "maintenance-support",
        number: "02",
        title: "Maintenance & Support",
        description:
            "Ongoing updates, performance monitoring, and reliable support to keep your web applications running smoothly.",
        tags: ["Monitoring", "Bug Fixes", "Upgrades"],
        icon: <ShieldCheck size={38} strokeWidth={1.5} aria-hidden="true" />,
    },
    {
        id: "technical-consulting",
        number: "03",
        title: "Technical Consulting",
        description:
            "Architecture reviews, tech stack guidance, and practical strategies to turn complex ideas into reality.",
        tags: ["Architecture", "Code Audits", "Roadmaps"],
        icon: <Lightbulb size={38} strokeWidth={1.5} aria-hidden="true" />,
    },
    {
        id: "full-stack-development",
        number: "04",
        title: "Full-Stack Development",
        description:
            "End-to-end web applications built with modern frameworks, clean architecture, and scalable backend APIs.",
        tags: ["Next.js", "REST & GraphQL", "Databases"],
        icon: <Code2 size={38} strokeWidth={1.5} aria-hidden="true" />,
    },
    {
        id: "performance-seo",
        number: "05",
        title: "Performance & SEO",
        description:
            "Fast load times, Core Web Vitals optimization, and semantic markup built for speed and search visibility.",
        tags: ["Core Web Vitals", "Caching", "Technical SEO"],
        icon: <Gauge size={38} strokeWidth={1.5} aria-hidden="true" />,
    },
];

const AUTOPLAY_INTERVAL_MS = 5500;

export default function ServiceCarousel() {
    const [activeIndex, setActiveIndex] = useState(1);
    const [direction, setDirection] = useState<"next" | "prev">("next");
    const [isPaused, setIsPaused] = useState(false);
    const [isManuallyPaused, setIsManuallyPaused] = useState(false);
    const touchStartX = useRef<number | null>(null);
    const total = SERVICES.length;

    const goPrev = useCallback(() => {
        setDirection("prev");
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    const goNext = useCallback(() => {
        setDirection("next");
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    const goToIndex = (targetIndex: number) => {
        if (targetIndex === activeIndex) return;
        const forwardSteps = (targetIndex - activeIndex + total) % total;
        const backwardSteps = (activeIndex - targetIndex + total) % total;
        setDirection(forwardSteps <= backwardSteps ? "next" : "prev");
        setActiveIndex(targetIndex);
    };

    useEffect(() => {
        if (isPaused || isManuallyPaused) return;
        if (
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const timer = window.setInterval(goNext, AUTOPLAY_INTERVAL_MS);
        return () => window.clearInterval(timer);
    }, [isPaused, isManuallyPaused, goNext]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
        }
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        if (touchStartX.current === null) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;

        if (deltaX > 45) {
            goPrev();
        } else if (deltaX < -45) {
            goNext();
        }
    };

    const slideMotionClass =
        direction === "next" ? styles.slideFromRight : styles.slideFromLeft;

    return (
        <div
            className={styles.carousel}
            role="region"
            aria-roledescription="carousel"
            aria-label="Services showcase"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setIsPaused(false);
                }
            }}
        >
            <div className={styles.viewport}>
                <button
                    type="button"
                    onClick={goPrev}
                    className={styles.navButton}
                    aria-label="Previous service"
                >
                    <ChevronLeft size={20} aria-hidden="true" />
                </button>

                <div className={styles.stage}>
                    {SERVICES.map((service, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <article
                                key={isActive ? `${service.id}-active` : service.id}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${index + 1} of ${total}`}
                                aria-hidden={!isActive}
                                inert={!isActive}
                                className={`${styles.card} ${styles.cardActive} ${
                                    isActive ? slideMotionClass : styles.cardHidden
                                }`}
                                aria-current={isActive ? "true" : undefined}
                            >
                                <span className={styles.cardNumber}>{service.number}</span>
                                <div className={styles.iconCircle}>{service.icon}</div>
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardDescription}>{service.description}</p>

                                <ul className={styles.tagList} aria-label="Included capabilities">
                                    {service.tags.map((tag) => (
                                        <li key={tag} className={styles.tag}>
                                            {tag}
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="#contact"
                                    className={styles.cardLink}
                                    tabIndex={isActive ? undefined : -1}
                                    onClick={(e) => scrollToHashTarget("#contact", e)}
                                >
                                    <span>Discuss this service</span>
                                    <ArrowRight size={15} aria-hidden="true" />
                                </a>
                            </article>
                        );
                    })}
                </div>

                <button
                    type="button"
                    onClick={goNext}
                    className={styles.navButton}
                    aria-label="Next service"
                >
                    <ChevronRight size={20} aria-hidden="true" />
                </button>
            </div>

            <div className={styles.controlsRow}>
                <div className={styles.dots} role="tablist" aria-label="Choose a service">
                    {SERVICES.map((service, index) => {
                        const isSelected = index === activeIndex;
                        return (
                            <button
                                key={service.id}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                aria-label={`Show ${service.title}`}
                                onClick={() => goToIndex(index)}
                                className={`${styles.dot} ${isSelected ? styles.dotActive : ""}`}
                            />
                        );
                    })}
                </div>

                <button
                    type="button"
                    className={styles.pauseButton}
                    onClick={() => setIsManuallyPaused((prev) => !prev)}
                    aria-label={isManuallyPaused ? "Play service slideshow" : "Pause service slideshow"}
                    title={isManuallyPaused ? "Play" : "Pause"}
                >
                    {isManuallyPaused ? (
                        <Play size={13} aria-hidden="true" />
                    ) : (
                        <Pause size={13} aria-hidden="true" />
                    )}
                </button>
            </div>
        </div>
    );
}
