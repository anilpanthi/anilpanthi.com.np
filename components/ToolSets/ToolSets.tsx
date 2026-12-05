"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Description from "../Ui/Descriptions/Description";
import Reveal from "../Ui/Reveal/Reveal";
import Tagline from "../Ui/Taglines/Tagline";
import Title from "../Ui/Titles/Title";
import {
    ChatGPTLogo,
    ClaudeLogo,
    CopilotLogo,
    CursorLogo,
    ExpressLogo,
    HtmlCssLogo,
    JavaScriptLogo,
    NextJsLogo,
    NodeJsLogo,
    PrismaLogo,
    ReactLogo,
    SanityLogo,
    StrapiLogo,
    TailwindLogo,
    TypeScriptLogo,
    WordPressLogo,
} from "./ToolLogos";
import styles from "./ToolSets.module.css";

interface ToolCategory {
    id: string;
    category: string;
    tools: {
        name: string;
        logo: React.ReactNode;
    }[];
}

const TOOL_CATEGORIES: ToolCategory[] = [
    {
        id: "ai-tools",
        category: "AI tools and agents",
        tools: [
            { name: "Claude", logo: <ClaudeLogo /> },
            { name: "Cursor", logo: <CursorLogo /> },
            { name: "GitHub Copilot", logo: <CopilotLogo /> },
            { name: "ChatGPT", logo: <ChatGPTLogo /> },
        ],
    },
    {
        id: "languages",
        category: "Languages",
        tools: [
            { name: "TypeScript", logo: <TypeScriptLogo /> },
            { name: "JavaScript", logo: <JavaScriptLogo /> },
        ],
    },
    {
        id: "frontend",
        category: "Frontend",
        tools: [
            { name: "React", logo: <ReactLogo /> },
            { name: "HTML5 & CSS3", logo: <HtmlCssLogo /> },
            { name: "Tailwind CSS", logo: <TailwindLogo /> },
        ],
    },
    {
        id: "frameworks",
        category: "Frameworks",
        tools: [
            { name: "Next.js", logo: <NextJsLogo /> },
            { name: "Node.js", logo: <NodeJsLogo /> },
            { name: "Express", logo: <ExpressLogo /> },
            { name: "Prisma", logo: <PrismaLogo /> },
        ],
    },
    {
        id: "cms",
        category: "Content management systems",
        tools: [
            { name: "Sanity", logo: <SanityLogo /> },
            { name: "Strapi", logo: <StrapiLogo /> },
            { name: "WordPress", logo: <WordPressLogo /> },
        ],
    },
];

export default function ToolSets() {
    const [openId, setOpenId] = useState<string | null>(TOOL_CATEGORIES[0].id);

    const toggleCategory = (id: string) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section className={`full-bleed ${styles.section}`} aria-labelledby="toolsets-heading">
            <div className={styles.inner}>
                <Reveal direction="up" className={styles.accordion}>
                    {TOOL_CATEGORIES.map(({ id, category, tools }) => {
                        const isOpen = openId === id;
                        const panelId = `toolset-panel-${id}`;
                        const triggerId = `toolset-trigger-${id}`;

                        return (
                            <div
                                key={id}
                                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                            >
                                <h3 className={styles.itemHeading}>
                                    <button
                                        id={triggerId}
                                        type="button"
                                        className={styles.trigger}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => toggleCategory(id)}
                                    >
                                        <span className={styles.category}>{category}</span>
                                        <span className={styles.triggerMeta}>
                                            <span className={styles.count}>
                                                {String(tools.length).padStart(2, "0")}
                                            </span>
                                            <ChevronDown
                                                size={18}
                                                aria-hidden="true"
                                                className={styles.chevron}
                                            />
                                        </span>
                                    </button>
                                </h3>

                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={triggerId}
                                    className={styles.panel}
                                >
                                    <div className={styles.panelInner}>
                                        <ul className={styles.toolsGrid}>
                                            {tools.map((tool) => (
                                                <li key={tool.name} className={styles.toolCard}>
                                                    <span
                                                        className={styles.toolLogo}
                                                        aria-hidden="true"
                                                    >
                                                        {tool.logo}
                                                    </span>
                                                    <span className={styles.toolName}>
                                                        {tool.name}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </Reveal>

                <Reveal direction="right" delay={120} className={styles.header}>
                    <Tagline style={{ marginBottom: "var(--space-sm)" }}>
                        Preferred Toolsets
                    </Tagline>
                    <Title id="toolsets-heading" style={{ marginBottom: "var(--space-sm)" }}>
                        What I build with
                    </Title>
                    <Description>
                        A focused stack of modern languages, frameworks, CMS platforms, and AI workflows I rely on to ship fast, dependable web applications.
                    </Description>
                </Reveal>
            </div>
        </section>
    );
}
