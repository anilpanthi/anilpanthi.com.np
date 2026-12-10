"use client";
import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/Ui/Buttons/Button';
import { Tagline } from '@/components/Ui/Taglines/Tagline';
import { Title } from '@/components/Ui/Titles/Title';
import { Description } from '@/components/Ui/Descriptions/Description';
import { scrollToHashTarget } from '@/components/Ui/scrollToHash';

import HeroStyle from './Hero.module.css';

export default function Hero() {
    return (
        <section className={`${HeroStyle.heroSection} full-bleed`}>
            <div className={HeroStyle.ambientAura} aria-hidden="true" />

            <div className={HeroStyle.hero}>
                <Tagline style={{ marginBottom: 'var(--space-sm)' }}>Anil Panthi</Tagline>
                <Title as="h1" style={{ marginBottom: 'var(--space-md)' }}>
                    Building Modern Web
                    Products People{' '}
                    <span className={HeroStyle.titleAccent}>Admire</span>.
                </Title>
                <Description style={{ marginBottom: 'var(--space-lg)' }}>
                    I love taking a rough idea and shaping it into something fast, thoughtful, and genuinely enjoyable to use. Whether it&apos;s a clean website or a full web app, I care about the small details that make it feel effortless.
                </Description>

                <div className={HeroStyle.ctalinks}>
                    <Button
                        href="#contact"
                        appearance="primary"
                        size="md"
                        iconRight={<ArrowRight size={17} aria-hidden="true" />}
                        className={HeroStyle.ctaPrimary}
                    >
                        Hire Me
                    </Button>
                    <Button
                        href="#works"
                        appearance="outline"
                        size="md"
                        iconRight={<ArrowRight size={17} aria-hidden="true" />}
                        className={HeroStyle.ctaOutline}
                    >
                        View My Works
                    </Button>
                </div>

                <a
                    href="#about"
                    className={HeroStyle.scrollExplore}
                    onClick={(e) => scrollToHashTarget('#about', e)}
                >
                    <span className={HeroStyle.scrollPill} aria-hidden="true">
                        <ArrowDown size={14} />
                    </span>
                    <span className={HeroStyle.scrollLabel}>Scroll to explore</span>
                    <span className={HeroStyle.scrollLine} aria-hidden="true" />
                </a>
            </div>

            <div className={HeroStyle.heroVisual} aria-hidden="true">
                <div className={HeroStyle.collageStage}>
                    <div className={HeroStyle.stageGlow} />

                    {/* Centerpiece: Minimal Product / Component Showcase Card */}
                    <div className={HeroStyle.mainCard}>
                        <div className={HeroStyle.mainCardHeader}>
                            <span className={HeroStyle.mainCardEyebrow}>
                                <Sparkles size={13} />
                                UI &amp; Engineering
                            </span>
                            <div className={HeroStyle.swatchRow}>
                                <span className={HeroStyle.swatchPrimary} />
                                <span className={HeroStyle.swatchAccent} />
                                <span className={HeroStyle.swatchInk} />
                            </div>
                        </div>

                        <div className={HeroStyle.previewCanvas}>
                            <div className={HeroStyle.previewOrb} />
                            <div className={HeroStyle.previewContent}>
                                <span className={HeroStyle.previewKicker}>Design System</span>
                                <span className={HeroStyle.previewHeadline}>
                                    Fast, accessible interfaces built to last.
                                </span>
                            </div>
                            <span className={HeroStyle.previewAction}>
                                <ArrowUpRight size={15} />
                            </span>
                        </div>

                        <div className={HeroStyle.componentStrip}>
                            <div className={HeroStyle.miniMetric}>
                                <span className={HeroStyle.miniLabel}>Architecture</span>
                                <span className={HeroStyle.miniValue}>Next.js · TS</span>
                            </div>
                            <div className={HeroStyle.miniDivider} />
                            <div className={HeroStyle.miniMetric}>
                                <span className={HeroStyle.miniLabel}>Experience</span>
                                <span className={HeroStyle.miniValue}>End-to-End</span>
                            </div>
                        </div>
                    </div>

                    {/* Floating Top-Right: Core Web Vitals 100 Ring */}
                    <div className={HeroStyle.vitalsCard}>
                        <div className={HeroStyle.ringWrap}>
                            <svg
                                className={HeroStyle.ringSvg}
                                viewBox="0 0 80 80"
                                fill="none"
                            >
                                <defs>
                                    <linearGradient
                                        id="hero-vitals-grad"
                                        x1="0%"
                                        y1="0%"
                                        x2="100%"
                                        y2="100%"
                                    >
                                        <stop offset="0%" stopColor="var(--primary)" />
                                        <stop offset="100%" stopColor="var(--accent)" />
                                    </linearGradient>
                                </defs>
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="33"
                                    className={HeroStyle.ringTrack}
                                />
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="33"
                                    stroke="url(#hero-vitals-grad)"
                                    className={HeroStyle.ringProgress}
                                />
                            </svg>
                            <span className={HeroStyle.ringScore}>100</span>
                        </div>
                        <div className={HeroStyle.vitalsMeta}>
                            <span className={HeroStyle.vitalsTitle}>Performance</span>
                            <span className={HeroStyle.vitalsSub}>Core Web Vitals</span>
                        </div>
                    </div>

                    {/* Floating Bottom-Left: Availability Pill with Avatar */}
                    <div className={HeroStyle.availabilityCard}>
                        <div className={HeroStyle.avatarWrap}>
                            <Image
                                src="/imgs/profile.jpg"
                                alt=""
                                width={40}
                                height={40}
                                className={HeroStyle.avatarImage}
                            />
                            <span className={HeroStyle.statusDot} />
                        </div>
                        <div className={HeroStyle.availabilityText}>
                            <span className={HeroStyle.availabilityTitle}>
                                Available for projects
                            </span>
                            <span className={HeroStyle.availabilitySub}>
                                Full-Stack · UI/UX · Consulting
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}