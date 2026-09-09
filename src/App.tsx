import { useEffect } from "react";
import Header from "./features/layout/Header";
import Footer from "./features/layout/Footer";
import Hero from "./features/introduction/Hero";
import About from "./features/about/About";
import Skills from "./features/skills/Skills";
import Projects from "./features/projects/Projects";
import Contact from "./features/contact/Contact";

export default function App() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    let cancelled = false;
    // The initial fragment can be processed before React mounts its target.
    // Wait for fonts as well so the heading's final position is available.
    void document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === hash) {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <div className="portfolio-main">
        <main id="main-content" tabIndex={-1} className="flex-grow">
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
