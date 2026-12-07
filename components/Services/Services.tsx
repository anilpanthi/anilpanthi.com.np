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
                        From First Sketch to Launch
                    </Title>
                    <Description>
                        From the screens people tap on to the server code humming quietly in the background, I handle the whole build with care—keeping things speedy, dependable, and easy for your team to grow with.
                    </Description>
                </Reveal>
                <Reveal direction="scale" delay={120}>
                    <ServiceCarousel />
                </Reveal>
            </div>
        </section>
    );
}
