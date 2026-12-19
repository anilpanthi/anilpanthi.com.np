import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "../Ui/Buttons/Button";
import Description from "../Ui/Descriptions/Description";
import Reveal from "../Ui/Reveal/Reveal";
import Tagline from "../Ui/Taglines/Tagline";
import Title from "../Ui/Titles/Title";
import styles from "./Works.module.css";

interface ProjectItem {
    id: string;
    number: string;
    category: string;
    domain: string;
    title: string;
    description: string;
    tags: string[];
    href: string;
    image?: string;
    imageAlt?: string;
}

const PROJECTS: ProjectItem[] = [
    {
        id: "colleagues-travel-and-tours",
        number: "01",
        category: "Travel & Hospitality",
        domain: "colleaguestravel.com",
        title: "Colleagues Travel And Tours",
        description:
            "A full-featured travel and tour discovery platform built for fast browsing, curated itineraries, and effortless content updates powered by a headless CMS.",
        tags: ["Next.js", "TypeScript", "React", "Payload CMS"],
        href: "https://colleaguestravel.com",
        image: "/colleagues-travel-tours.png",
        imageAlt: "Colleagues Travel And Tours website preview",
    },
    {
        id: "revive-educare-network",
        number: "02",
        category: "Education Platform",
        domain: "reviveeducare.com",
        title: "Revive Educare Network",
        description:
            "An educational consultancy platform helping students explore study destinations, programs, and guidance services with a structured Strapi CMS backend.",
        tags: ["React.js", "TypeScript", "Strapi CMS"],
        href: "/portfolio/revive-educare-network",
        image: "/coming-soon.png",
        imageAlt: "Revive Educare Network preview coming soon",
    },
    {
        id: "antiqcode",
        number: "03",
        category: "Digital Agency",
        domain: "antiqcode.com",
        title: "AntiqCode",
        description:
            "A modern software studio and digital agency showcase featuring crisp visual storytelling, reusable component architecture, and responsive performance.",
        tags: ["React.js", "TypeScript", "Strapi CMS", "Figma"],
        href: "/portfolio/antiqcode",
        image: "/coming-soon.png",
        imageAlt: "AntiqCode preview coming soon",
    },
];

export default function Works() {
    return (
        <section id="works" className={`full-bleed ${styles.section}`} aria-labelledby="works-heading">
            <div className={styles.inner}>
                <Reveal direction="up" className={styles.header}>
                    <Tagline style={{ marginBottom: "var(--space-sm)" }}>My Works</Tagline>
                    <Title id="works-heading" style={{ marginBottom: "var(--space-sm)" }}>
                        Things I&apos;ve Built
                    </Title>
                    <Description>
                        A few real-world websites and platforms I&apos;ve helped bring to life.
                    </Description>
                </Reveal>

                <div className={styles.projectsList}>
                    {PROJECTS.map((project, index) => {
                        const isReversed = index % 2 === 1;

                        return (
                            <article
                                key={project.id}
                                className={`${styles.projectRow} ${
                                    isReversed ? styles.projectRowReverse : ""
                                }`}
                            >
                                <Reveal
                                    direction={isReversed ? "right" : "left"}
                                    className={styles.media}
                                    aria-hidden={project.image ? undefined : true}
                                >
                                    <div className={styles.browserFrame}>
                                        <div className={styles.browserBar} aria-hidden="true">
                                            <div className={styles.browserDots}>
                                                <span />
                                                <span />
                                                <span />
                                            </div>
                                            <span className={styles.browserUrl}>{project.domain}</span>
                                            <span className={styles.mediaNumber}>{project.number}</span>
                                        </div>

                                        {project.image ? (
                                            <div className={styles.browserImageWrap}>
                                                <Image
                                                    src={project.image}
                                                    alt={project.imageAlt ?? `${project.title} preview`}
                                                    fill
                                                    sizes="(max-width: 900px) 100vw, 45vw"
                                                    className={styles.projectImage}
                                                />
                                            </div>
                                        ) : (
                                            <div className={styles.browserCanvas} aria-hidden="true">
                                                <div className={styles.canvasBadge}>{project.category}</div>
                                                <div className={styles.canvasTitle}>{project.title}</div>
                                                <div className={styles.canvasBlocks}>
                                                    <span className={styles.canvasBlockWide} />
                                                    <span className={styles.canvasBlock} />
                                                    <span className={styles.canvasBlock} />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </Reveal>

                                <Reveal
                                    direction={isReversed ? "left" : "right"}
                                    delay={120}
                                    className={styles.content}
                                >
                                    <span className={styles.projectMeta}>
                                        {project.number} · {project.category}
                                    </span>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <p className={styles.projectDescription}>
                                        {project.description}
                                    </p>

                                    <ul className={styles.tagList} aria-label="Technologies used">
                                        {project.tags.map((tag) => (
                                            <li key={tag} className={styles.tag}>
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>

                                    <Button
                                        href={project.href}
                                        prefetch={false}
                                        appearance="primary"
                                        size="md"
                                        target="_blank"
                                        rel="noopener"
                                        iconRight={<ArrowRight size={16} aria-hidden="true" />}
                                        className={styles.detailsButton}
                                    >
                                        More Details
                                    </Button>
                                </Reveal>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
