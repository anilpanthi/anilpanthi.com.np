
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

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <div className="page-grid">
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
