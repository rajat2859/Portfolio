import Header from "./features/layout/Header";
import Footer from "./features/layout/Footer";
import Hero from "./features/introduction/Hero";
import About from "./features/about/About";
import Skills from "./features/skills/Skills";
import Projects from "./features/projects/Projects";
import Contact from "./features/contact/Contact";

export default function App() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-zinc-50 font-sans text-zinc-800 selection:bg-zinc-900 selection:text-zinc-50 relative">
      <Header />
      <div id="main-content-scroll" className="flex-grow flex flex-col lg:h-screen lg:overflow-y-auto">
        <main className="flex-grow">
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
