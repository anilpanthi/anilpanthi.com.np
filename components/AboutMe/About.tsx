"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Eye, Globe } from "lucide-react";
import { Button } from '../Ui/Buttons/Button';
import Tagline from '../Ui/Taglines/Tagline';
import Title from '../Ui/Titles/Title';
import Description from '../Ui/Descriptions/Description';
import AbtStyle from './About.module.css';

interface ProfilePhoto {
    id: string;
    src: string;
    alt: string;
    caption: string;
}

const PHOTOS: ProfilePhoto[] = [
    {
        id: "portrait-studio",
        src: "/imgs/profile.jpg",
        alt: "Anil Panthi — Software Engineer and Full Stack Developer",
        caption: "Nepal · Remote Worldwide",
    },
    {
        id: "portrait-workspace",
        src: "/imgs/profile-2.jpg",
        alt: "Anil Panthi working at his desk",
        caption: "In the Workspace",
    },
    {
        id: "portrait-outdoors",
        src: "/imgs/profile-3.jpg",
        alt: "Anil Panthi sketching ideas at a sunlit café",
        caption: "Ideas & Coffee",
    },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [revealPhase, setRevealPhase] = useState<"idle" | "pending" | "entering" | "settled">("idle");
    const touchStartX = useRef<number | null>(null);
    const total = PHOTOS.length;

    useEffect(() => {
        const node = sectionRef.current;
        if (!node) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        let raf2: number | undefined;
        let settleTimer: number | undefined;
        let observer: IntersectionObserver | undefined;

        const raf1 = window.requestAnimationFrame(() => {
            setRevealPhase("pending");

            raf2 = window.requestAnimationFrame(() => {
                observer = new IntersectionObserver(
                    (entries) => {
                        if (entries[0]?.isIntersecting) {
                            setRevealPhase("entering");
                            observer?.disconnect();
                            settleTimer = window.setTimeout(() => {
                                setRevealPhase("settled");
                            }, 1000);
                        }
                    },
                    { threshold: 0.28 }
                );

                observer.observe(node);
            });
        });

        return () => {
            window.cancelAnimationFrame(raf1);
            if (raf2) window.cancelAnimationFrame(raf2);
            if (settleTimer) window.clearTimeout(settleTimer);
            observer?.disconnect();
        };
    }, []);

    const goNext = () => {
        if (revealPhase === "entering") setRevealPhase("settled");
        setActiveIndex((prev) => (prev + 1) % total);
    };

    const goPrev = () => {
        if (revealPhase === "entering") setRevealPhase("settled");
        setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
        }
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        if (touchStartX.current === null) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (deltaX < -40) goNext();
        else if (deltaX > 40) goPrev();
    };

    const sectionMotionClass =
        revealPhase === "pending"
            ? AbtStyle.phasePending
            : revealPhase === "entering"
                ? AbtStyle.phaseEntering
                : "";

    return (
        <section
            ref={sectionRef}
            id="about"
            className={`${AbtStyle.abtSection} ${sectionMotionClass} full-bleed`}
            aria-labelledby="about-heading"
        >
            <div className={AbtStyle.abtLeft}>
                <div
                    className={AbtStyle.stackWrapper}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Anil Panthi photo gallery"
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <div className={AbtStyle.portraitGlow} aria-hidden="true" />

                    <div className={AbtStyle.stackStage}>
                        {PHOTOS.map((photo, index) => {
                            const offset = (index - activeIndex + total) % total;
                            const isFront = offset === 0;
                            const isNext = offset === 1;

                            const stackClass = isFront
                                ? AbtStyle.cardFront
                                : isNext
                                    ? AbtStyle.cardBack
                                    : AbtStyle.cardDeep;

                            return (
                                <div
                                    key={photo.id}
                                    className={`${AbtStyle.stackCard} ${stackClass}`}
                                    aria-hidden={!isFront}
                                    onClick={!isFront ? (isNext ? goNext : goPrev) : undefined}
                                    title={
                                        !isFront
                                            ? isNext
                                                ? "Click to view next photo"
                                                : "Click to view previous photo"
                                            : undefined
                                    }
                                >
                                    <div className={AbtStyle.photoViewport}>
                                        <Image
                                            src={photo.src}
                                            alt={photo.alt}
                                            fill
                                            sizes="(max-width: 960px) 100vw, 42rem"
                                            className={AbtStyle.portraitImage}
                                            priority={index === 0}
                                        />
                                    </div>

                                    <div className={AbtStyle.frameFooter}>
                                        <span className={AbtStyle.frameCaption}>
                                            <Globe size={13} aria-hidden="true" />
                                            <span>{photo.caption}</span>
                                        </span>

                                        {isFront ? (
                                            <div className={AbtStyle.stackControls}>
                                                <button
                                                    type="button"
                                                    onClick={goPrev}
                                                    className={AbtStyle.stackBtn}
                                                    aria-label="Previous photo"
                                                >
                                                    <ChevronLeft size={15} aria-hidden="true" />
                                                </button>
                                                <span className={AbtStyle.stackCounter} aria-live="polite">
                                                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                                                    {String(total).padStart(2, "0")}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={goNext}
                                                    className={AbtStyle.stackBtn}
                                                    aria-label="Next photo"
                                                >
                                                    <ChevronRight size={15} aria-hidden="true" />
                                                </button>
                                            </div>
                                        ) : (
                                            <span className={AbtStyle.frameIndex}>
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className={AbtStyle.abtRight}>
                <div className={AbtStyle.abtRightInner}>
                    <Tagline style={{ marginBottom: 'var(--space-sm)' }}>About me</Tagline>
                    <Title id="about-heading" style={{ marginBottom: 'var(--space-sm)' }}>
                        Building with purpose
                    </Title>
                    <Description style={{ marginBottom: 'var(--space-lg)' }}>
                        I&apos;m a full-stack developer based in Nepal who genuinely loves building things for the web. I like keeping things straightforward—listening closely, sorting out the messy parts behind the scenes, and crafting work I&apos;m proud to put my name on.
                    </Description>

                    <Button
                        href="https://docs.google.com/document/d/1K7x86GqWHPuqiI149oG1Uhp1_X0fZ4lz77ju_zgXhSU/edit?usp=sharing"
                        target="_blank"
                        appearance="primary"
                        size="lg"
                        iconLeft={<Eye size={17} aria-hidden="true" />}
                        className={AbtStyle.btn}
                    >
                        Preview Resume
                    </Button>
                </div>
            </div>
        </section>
    );
}