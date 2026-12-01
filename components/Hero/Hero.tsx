"use client";
import { Button } from '@/components/Ui/Utils/Buttons/Button';
import GlassCubes from './GlassCubes';
import HeroStyle from './Hero.module.css';

const ArrowRightIcon = (
    <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
    </svg>
);

const ArrowDownIcon = (
    <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
    </svg>
);

export default function Hero() {
    return (
        <section className={`fullwidthsubgrid ${HeroStyle.heroSection}`}>
            <div className={HeroStyle.leftAura} aria-hidden="true" />

            <div className={HeroStyle.hero}>
                <span className={HeroStyle.tagline}>Anil Panthi</span>
                <h1 className={HeroStyle.heroTitle}>
                    I Build Digital
                    <br />
                    Experiences That
                    <br />
                    Make an <span className={HeroStyle.titleAccent}>Impact</span>.
                </h1>
                <p className={HeroStyle.heroDescription}>
                    I design and develop web applications that are fast, reliable, and easy to use. My goal is to turn complex ideas into practical, well-built solutions that make a real difference.
                </p>

                <div className={HeroStyle.ctalinks}>
                    <Button
                        href="/portfolio"
                        appearance="outline"
                        size="lg"
                        shape="pill"
                        iconRight={ArrowRightIcon}
                        className={HeroStyle.ctaOutline}
                    >
                        View My Works
                    </Button>
                    <Button
                        href="/contact"
                        appearance="primary"
                        size="lg"
                        shape="pill"
                        iconRight={ArrowRightIcon}
                        className={HeroStyle.ctaPrimary}
                    >
                        Hire Me
                    </Button>
                </div>

                <a href="#explore" className={HeroStyle.scrollExplore}>
                    <span className={HeroStyle.scrollPill}>{ArrowDownIcon}</span>
                    <span className={HeroStyle.scrollLabel}>Scroll to explore</span>
                    <span className={HeroStyle.scrollLine} aria-hidden="true" />
                </a>
            </div>

            <div className={HeroStyle.heroVisual}>
                {/* <GlassCubes /> */}
            </div>
        </section>
    );
}
