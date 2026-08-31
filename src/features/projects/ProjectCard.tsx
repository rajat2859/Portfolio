import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Github, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Project } from "../../types";

interface ProjectCardProps {
  project: Project;
  index: number;
  key?: string;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  // Dynamically assign theme styles from Professional Polish selected works template
  // Card 1 (index 0): Slate-100, bold dark badge, dark text
  // Card 2 (index 1): White, high contrast indigo accent badge
  // Card 3 (index 2): Slate-900 dark theme, high contrast white badge
  const isDark = index % 3 === 2;
  const isLightGray = index % 3 === 0;

  let cardStyle = "";
  let badgeStyle = "";
  let titleStyle = "";
  let descStyle = "";
  let borderStyle = "";
  let buttonStyle = "";

  if (isDark) {
    cardStyle = "bg-zinc-950 border border-zinc-800 text-zinc-50 p-5 sm:p-7 md:p-8 flex flex-col justify-between";
    badgeStyle = "bg-zinc-100 text-zinc-900 font-mono font-bold border border-zinc-200/20";
    titleStyle = "text-lg sm:text-xl font-bold font-display tracking-tight text-zinc-100";
    descStyle = "text-xs sm:text-sm text-zinc-400 mt-2 line-clamp-3 leading-relaxed";
    borderStyle = "border-zinc-800";
    buttonStyle = "border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 hover:text-white";
  } else if (isLightGray) {
    cardStyle = "bg-zinc-50 border border-zinc-200 text-zinc-900 p-5 sm:p-7 md:p-8 flex flex-col justify-between";
    badgeStyle = "bg-zinc-900 text-zinc-50 font-mono font-bold";
    titleStyle = "text-lg sm:text-xl font-bold font-display tracking-tight text-zinc-900";
    descStyle = "text-xs sm:text-sm text-zinc-500 mt-2 line-clamp-3 leading-relaxed";
    borderStyle = "border-zinc-200";
    buttonStyle = "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50";
  } else {
    cardStyle = "bg-white border border-zinc-200 text-zinc-900 p-5 sm:p-7 md:p-8 flex flex-col justify-between";
    badgeStyle = "bg-indigo-600 text-white font-mono font-bold";
    titleStyle = "text-lg sm:text-xl font-bold font-display tracking-tight text-zinc-900";
    descStyle = "text-xs sm:text-sm text-zinc-500 mt-2 line-clamp-3 leading-relaxed";
    borderStyle = "border-zinc-200";
    buttonStyle = "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50";
  }

  return (
    <div className={`rounded-lg shadow-sm border transition-all duration-150 hover:shadow-md hover:border-zinc-300 ${cardStyle}`}>
      <div className="flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[10px] px-2.5 py-1 tracking-wider uppercase rounded-md ${badgeStyle}`}>
            {project.role.split(" ")[0].toUpperCase()}
          </span>
          <span className={`font-mono text-[10px] ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
            {project.duration}
          </span>
        </div>

        <h3 className={titleStyle}>
          {project.title}
        </h3>

        <p className={descStyle}>
          {project.description}
        </p>

        {project.client && (
          <div className={`mt-4 flex items-center justify-between border-t border-b py-2.5 ${borderStyle}`}>
            <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Context</span>
            <span className={`font-sans text-xs font-semibold ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
              {project.client}
            </span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wide uppercase border ${
                isDark 
                  ? "bg-zinc-800/50 text-zinc-300 border-zinc-700/60" 
                  : "bg-zinc-50 text-zinc-600 border-zinc-200"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Dynamic Architect Metrics & Tech Stack Insight */}
        {project.id === "top-grade-movers" && (
          <div className="space-y-3 mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div className={`p-2.5 rounded-lg border ${isDark ? "bg-zinc-800 border-zinc-800" : "bg-white border-zinc-200/80 shadow-2xs"}`}>
                <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-400">Mobile Speed & UX</div>
                <div className={`text-xs sm:text-sm font-black font-display mt-0.5 ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>98% Score</div>
              </div>
              <div className={`p-2.5 rounded-lg border ${isDark ? "bg-zinc-800 border-zinc-800" : "bg-white border-zinc-200/80 shadow-2xs"}`}>
                <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-400">Local SEO Coverage</div>
                <div className="text-xs sm:text-sm font-black font-display mt-0.5 text-emerald-500">Auckland & North Island</div>
              </div>
            </div>
            <div className={`p-3 rounded-lg border text-xs leading-relaxed ${isDark ? "bg-zinc-900/50 border-zinc-800 text-zinc-400" : "bg-zinc-100/70 border-zinc-200 text-zinc-600"}`}>
              <span className="font-bold text-zinc-900 dark:text-zinc-200">Tech Stack: </span>
              WordPress Engine, PHP 8.x, Custom Responsive Theme, MySQL, REST API / SMTP Mailer, Yoast SEO JSON-LD Schema.
            </div>
          </div>
        )}

        {project.id === "shubham-threads" && (
          <div className="space-y-3 mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div className={`p-2.5 rounded-lg border ${isDark ? "bg-zinc-800 border-zinc-800" : "bg-white border-zinc-200/80 shadow-2xs"}`}>
                <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-400">Frontend Engine</div>
                <div className={`text-xs sm:text-sm font-black font-display mt-0.5 ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>React.js (SPA)</div>
              </div>
              <div className={`p-2.5 rounded-lg border ${isDark ? "bg-zinc-800 border-zinc-800" : "bg-white border-zinc-200/80 shadow-2xs"}`}>
                <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-400">Backend System</div>
                <div className="text-xs sm:text-sm font-black font-display mt-0.5 text-emerald-500">Node.js / REST API</div>
              </div>
            </div>
            <div className={`p-3 rounded-lg border text-xs leading-relaxed ${isDark ? "bg-zinc-900/50 border-zinc-800 text-zinc-400" : "bg-zinc-100/70 border-zinc-200 text-zinc-600"}`}>
              <span className="font-bold text-zinc-900 dark:text-zinc-200">Tech Stack: </span>
              React.js, JavaScript (ES6+), Tailwind CSS, Node.js / Express API Backend, Cart State Manager, Netlify CI/CD.
            </div>
          </div>
        )}

        <button
          onClick={() => setShowDetails(!showDetails)}
          className={`mt-6 flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold select-none cursor-pointer transition-colors ${buttonStyle}`}
        >
          {showDetails ? (
            <>
              Hide Technical Details <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              View Technical Details <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>

        <AnimatePresence initial={false}>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              style={{ overflow: "hidden" }}
              className={`mt-4 rounded-lg border p-4 ${
                isDark 
                  ? "bg-zinc-900/60 border-zinc-800" 
                  : "bg-zinc-50/50 border-zinc-200"
              }`}
            >
              <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-display mb-3 ${
                isDark ? "text-white" : "text-zinc-900"
              }`}>
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                <span>Implemented Features</span>
              </div>
              <ul className="space-y-2">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-2 text-xs leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                    <span className={isDark ? "text-zinc-300" : "text-zinc-600"}>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={`mt-6 flex items-center justify-between border-t pt-5 ${borderStyle}`}>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 font-sans text-xs font-bold transition-colors ${
                isDark ? "text-zinc-200 hover:text-white" : "text-zinc-700 hover:text-zinc-900"
              }`}
            >
              <Github className="h-4 w-4" /> Code Source
            </a>
          ) : (
            <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Client Proprietary
            </span>
          )}

          {project.liveUrl && project.liveUrl !== "#" ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold font-mono transition-all duration-150 ${
                project.id === "shubham-threads"
                  ? isDark
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 hover:text-white"
                    : "bg-amber-50 text-amber-800 border border-amber-200/80 hover:bg-amber-100 hover:text-amber-900"
                  : isDark 
                    ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 hover:text-white" 
                    : "bg-indigo-50 text-indigo-700 border border-indigo-200/80 hover:bg-indigo-100 hover:text-indigo-900"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  project.id === "shubham-threads" ? "bg-amber-400" : "bg-emerald-400"
                }`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${
                  project.id === "shubham-threads" ? "bg-amber-500" : "bg-emerald-500"
                }`}></span>
              </span>
              <span>{project.id === "top-grade-movers" ? "Live Website" : "Under Development"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest">Doc Only</span>
          )}
        </div>
      </div>
    </div>
  );
}
