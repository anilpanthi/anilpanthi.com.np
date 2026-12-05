"use client";

import Description from "../Ui/Descriptions/Description";
import Reveal from "../Ui/Reveal/Reveal";
import Tagline from "../Ui/Taglines/Tagline";
import Title from "../Ui/Titles/Title";
import ServiceCarousel from "./ServiceCarousel";
import servicesStyle from "./Services.module.css";

export default function Services() {
    return (
        <section
            id="services"
            className={`full-bleed ${servicesStyle.section}`}
            aria-labelledby="services-heading"
        >
            <div className={servicesStyle.inner}>
                <Reveal direction="up" className={servicesStyle.header}>
                    <Tagline style={{ marginBottom: "var(--space-sm)" }}>What I do</Tagline>
                    <Title id="services-heading" style={{ marginBottom: "var(--space-sm)" }}>
                        Full Stack, Fully Covered
                    </Title>
                    <Description>
                        From clean, intuitive interfaces to scalable backend systems, I build end-to-end web solutions tailored to your goals—focused on speed, reliability, and long-term maintainability.
                    </Description>
                </Reveal>
                <Reveal direction="scale" delay={120}>
                    <ServiceCarousel />
                </Reveal>
            </div>
        </section>
    );
}
