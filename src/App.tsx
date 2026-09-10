import HashScroll from "./components/layout/HashScroll";
import Header from "./features/layout/Header";
import Footer from "./features/layout/Footer";
import Hero from "./features/introduction/Hero";
import About from "./features/about/About";
import Skills from "./features/skills/Skills";
import Projects from "./features/projects/Projects";
import Contact from "./features/contact/Contact";

export default function App() {
  return (
    <div className="portfolio-shell">
      <HashScroll />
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
