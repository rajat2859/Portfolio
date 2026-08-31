import { useState, useEffect, MouseEvent } from "react";
import { Menu, X, ArrowUpRight, Github, Mail, Phone, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PERSONAL_INFO } from "../../data/portfolioData";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { name: "Projects", href: "#projects", num: "01" },
    { name: "Experience", href: "#experience", num: "02" },
    { name: "Skills", href: "#skills", num: "03" },
    { name: "About", href: "#about", num: "04" },
    { name: "Contact", href: "#contact", num: "05" },
  ];

  useEffect(() => {
    const sectionIds = ["hero", "projects", "experience", "skills", "about", "contact"];
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const activeEntry = entries.find(entry => entry.isIntersecting);
      if (activeEntry) {
        setActiveSection(activeEntry.target.id);
      }
    };

    const scrollContainer = document.getElementById("main-content-scroll");
    const isDesktop = window.innerWidth >= 1024;

    const observer = new IntersectionObserver(observerCallback, {
      root: isDesktop && scrollContainer ? scrollContainer : null,
      rootMargin: "-15% 0px -65% 0px",
      threshold: 0.1
    });

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    setIsOpen(false);
    setActiveSection(targetId);

    const isDesktop = window.innerWidth >= 1024;
    const scrollContainer = document.getElementById("main-content-scroll");

    if (targetId === "hero") {
      if (isDesktop && scrollContainer) {
        scrollContainer.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    // Use requestAnimationFrame / timeout so menu collapse doesn't disrupt scroll destination
    setTimeout(() => {
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      if (isDesktop && scrollContainer) {
        const containerRect = scrollContainer.getBoundingClientRect();
        const targetRect = targetElement.getBoundingClientRect();
        const relativeTop = targetRect.top - containerRect.top + scrollContainer.scrollTop;
        scrollContainer.scrollTo({ top: relativeTop, behavior: "smooth" });
      } else {
        // Mobile header height is 64px, give 12px extra breathing margin
        const headerOffset = 76;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: "smooth"
        });
      }
    }, 60);
  };

  return (
    <>
      {/* Permanent Desktop Sidebar: Visible only on lg (1024px) screen sizes and larger */}
      <aside className="hidden lg:flex w-80 shrink-0 border-r border-zinc-200 bg-white flex-col p-10 h-screen sticky top-0 justify-between select-none">
        <div>
          <div className="w-12 h-12 bg-zinc-900 rounded-md mb-6 flex items-center justify-center text-white font-display font-black text-lg shadow-sm">
            RV
          </div>
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 font-display">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-indigo-600 mt-1 font-mono text-[11px] uppercase tracking-wider font-bold">
            {PERSONAL_INFO.shortTitle}
          </p>
          <p className="text-zinc-400 text-[10px] uppercase font-mono mt-0.5 tracking-widest">
            Digital Web Solutions
          </p>
        </div>

        <nav className="my-8 flex-grow flex flex-col justify-center space-y-6">
          {navItems.map((item) => {
            const normalizedHref = item.href.replace("#", "");
            const isCurrent = activeSection === normalizedHref;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`flex items-center text-xs uppercase tracking-wider transition-all duration-150 group ${
                  isCurrent
                    ? "text-zinc-950 font-bold"
                    : "text-zinc-400 hover:text-zinc-900 font-medium"
                }`}
              >
                <span
                  className={`transition-all duration-150 mr-4 ${
                    isCurrent
                      ? "w-8 h-[2px] bg-zinc-950"
                      : "w-4 h-[1px] bg-zinc-200 group-hover:w-8 group-hover:h-[2px] group-hover:bg-zinc-950"
                  }`}
                />
                <span className="font-mono text-[10px] mr-2 text-zinc-300 group-hover:text-zinc-500">
                  {item.num}
                </span>
                {item.name}
              </a>
            );
          })}
        </nav>

        <div>
          <div className="flex space-x-2.5 mb-6">
            <a
              href={PERSONAL_INFO.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-xs font-mono font-bold"
              title="GitHub Profile"
            >
              GH
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="w-8 h-8 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-xs font-mono font-bold"
              title="Direct Mail"
            >
              ML
            </a>
            <a
              href={`tel:${PERSONAL_INFO.contact.phone.replace(/\s+/g, '')}`}
              className="w-8 h-8 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-xs font-mono font-bold"
              title="Call"
            >
              PH
            </a>
          </div>
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest leading-relaxed font-mono">
            © {new Date().getFullYear()} / Built with Precision
          </p>
        </div>
      </aside>

      {/* Mobile & Tablet Header: Sticky top header with action drawer */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-md w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")} className="flex items-center gap-3">
              <div className="w-9 h-9 bg-zinc-900 rounded-md flex items-center justify-center text-white font-display font-bold text-sm">
                RV
              </div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-extrabold tracking-tight text-zinc-900 uppercase">
                  {PERSONAL_INFO.name}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-indigo-600 uppercase font-bold">
                  {PERSONAL_INFO.shortTitle}
                </span>
              </div>
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md p-2 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 36 }}
              style={{ overflow: "hidden" }}
              className="border-b border-zinc-200 bg-white"
            >
              <div className="space-y-1 px-4 pt-3 pb-6 border-t border-zinc-100">
                {navItems.map((item) => {
                  const normalizedHref = item.href.replace("#", "");
                  const isCurrent = activeSection === normalizedHref;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-semibold transition-colors ${
                        isCurrent
                          ? "bg-zinc-900 text-white shadow-xs"
                          : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 active:bg-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-xs ${isCurrent ? "text-zinc-300" : "text-zinc-400"}`}>
                          {item.num}
                        </span>
                        <span>{item.name}</span>
                      </div>
                      <ArrowUpRight className={`h-4 w-4 ${isCurrent ? "text-zinc-300" : "text-zinc-400"}`} />
                    </a>
                  );
                })}
                <div className="pt-4 mt-4 border-t border-zinc-100 px-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">CONNECT DIRECT</span>
                  <div className="flex space-x-2">
                    <a
                      href={PERSONAL_INFO.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
                      aria-label="GitHub profile"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${PERSONAL_INFO.contact.email}`}
                      className="w-9 h-9 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
                      aria-label="Send email"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

