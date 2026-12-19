
import { cacheLife } from "next/cache";
import About from "@/components/AboutMe/About";
import styles from "./page.module.css";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/Services/Services";
import ToolSets from "@/components/ToolSets/ToolSets";
import Works from "@/components/Works/Works";
import Contact from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
// import Hero from "@/components/sections/Hero";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://anilpanthi.com.np/#website",
      url: "https://anilpanthi.com.np",
      name: "Anil Panthi",
      description:
        "Personal portfolio of Anil Panthi — Full Stack Developer. Explore projects, technical skills, experience, and contact details.",
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://anilpanthi.com.np/#person",
      name: "Anil Panthi",
      url: "https://anilpanthi.com.np",
      image: "https://anilpanthi.com.np/imgs/profile.jpg",
      jobTitle: "Full Stack Developer",
      description:
        "Full-stack developer and UI/UX engineer based in Nepal building modern web products with Next.js, React, and TypeScript.",
      address: {
        "@type": "PostalAddress",
        addressCountry: "NP",
      },
      sameAs: [
        "https://www.linkedin.com/in/anil-panthi-045b80b8/",
        "https://twitter.com/im__an1l",
        "https://www.facebook.com/profile.php?id=61594033029421",
      ],
    },
  ],
};

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <div className="page-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className={`${styles.main} full-bleed`}>
        <Hero />
        <About />
        <Services />
        <ToolSets />
        <Works />
        <Contact />
        <Footer year={year} />
      </main>
    </div>
  );
}
