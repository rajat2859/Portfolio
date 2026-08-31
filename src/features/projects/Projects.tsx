import { useState } from "react";
import { PROJECTS } from "../../data/portfolioData";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "WordPress", "React.js", "PHP", "Node.js", "SEO", "E-Commerce"];

  const filteredProjects = activeFilter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(activeFilter) || p.tags.some(t => t.toLowerCase() === activeFilter.toLowerCase()));

  return (
    <section id="projects" className="border-b border-zinc-200 bg-zinc-50/30 py-14 sm:py-20 px-4 sm:px-8 lg:px-12">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6">
          <div className="max-w-2xl">
            <header className="flex justify-between items-end mb-3">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">01 / Selected Works</h2>
              <div className="text-xs text-zinc-400 italic font-medium">{PROJECTS.length} Live Deployments</div>
            </header>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
              Live Projects & Production Work
            </h2>
            <p className="mt-3 sm:mt-4 text-zinc-500 leading-relaxed text-xs sm:text-sm font-medium">
              Explore live production platforms and active web applications built with custom WordPress architectures, modern React frontends, and robust backend integrations.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-1.5 sm:gap-2 select-none">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-md border px-2.5 sm:px-3.5 py-1.5 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors select-none cursor-pointer ${
                  activeFilter === filter
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 shadow-xs"
                    : "border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 shadow-2xs"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-12 text-center rounded-lg border border-zinc-200 bg-white p-12 shadow-2xs">
            <p className="font-sans text-sm text-zinc-500 font-semibold">No results found for active filter tag.</p>
          </div>
        )}
      </div>
    </section>
  );
}
