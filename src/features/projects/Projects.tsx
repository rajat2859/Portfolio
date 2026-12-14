"use client";

import { useState } from "react";
import { PROJECTS } from "../../data/portfolioData";
import SectionHeading from "../../components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = [
    "All",
    "WordPress",
    "React.js",
    "Next.js",
    "PHP",
    "Node.js",
    "SEO",
    "E-Commerce",
  ];
  const projects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(activeFilter));
  return (
    <section id="projects" className="portfolio-section projects-section">
      <div className="section-title-row">
        <SectionHeading
          number="01"
          label="Selected work"
          title="Ideas, brought to life."
        >
          A selection of websites and applications I've built, with a focus on
          usability, performance, and the details that matter.
        </SectionHeading>
        <span className="section-side-note">
          {PROJECTS.length.toString().padStart(2, "0")} featured projects
        </span>
      </div>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by technology"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={PROJECTS.indexOf(project)}
          />
        ))}
      </div>
      {projects.length === 0 && (
        <p className="empty-projects">No projects match this technology yet.</p>
      )}
    </section>
  );
}
