import { ArrowUp, Github, Mail } from "lucide-react";
import { PERSONAL_INFO } from "../../data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    const scrollContainer = document.getElementById("main-content-scroll");
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-200 bg-white py-10 sm:py-12 px-4 sm:px-8 lg:px-12">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-display text-xs sm:text-sm font-extrabold tracking-wider text-zinc-900 uppercase">
              {PERSONAL_INFO.name}
            </span>
            <span className="font-sans text-[11px] sm:text-xs text-zinc-400 mt-1 font-medium">
              &copy; {currentYear} &bull; Architected with Precision in React & Tailwind CSS.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href={PERSONAL_INFO.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] font-bold text-zinc-600 hover:text-zinc-950 uppercase inline-flex items-center gap-1.5 tracking-wider transition-colors"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="font-mono text-[10px] font-bold text-zinc-600 hover:text-zinc-950 uppercase inline-flex items-center gap-1.5 tracking-wider transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-indigo-600" /> Email
            </a>
            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 bg-zinc-50/80 text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all cursor-pointer text-xs font-bold uppercase tracking-wider shadow-2xs active:scale-95"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
