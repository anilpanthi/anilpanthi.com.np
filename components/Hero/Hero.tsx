"use client";
import HeroStyle from './Hero.module.css';
export default function Hero() {

    return <section className="fullwidthsubgrid">
        <div className={HeroStyle.hero}>
            <span className={HeroStyle.tagline}>Anil Panthi</span>
            <h1 className={HeroStyle.heroTitle}>I Build Digital Experiences That Make an Impact.</h1>
            <p className={HeroStyle.heroDescription}>
                I design and develop web applications that are fast, reliable, and easy to use. My goal is to turn complex ideas into practical, well-built solutions that make a real difference.
            </p>

            <div className={HeroStyle.ctalinks}>
                <a href="#features" className="ctaButton">Explore My Work</a>
                <a href="#features" className="ctaButton">Hire Me</a>
            </div>

        </div>
        <div className={HeroStyle.heroVisual}>
        </div>
    </section>

}