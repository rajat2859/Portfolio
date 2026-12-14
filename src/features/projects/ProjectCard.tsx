"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Github } from "lucide-react";
import type { Project } from "../../types";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // A server-rendered image can fail before React attaches its error handler.
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setImageFailed(true);
  }, []);

  const title = project.title.split(" - ")[0];
  const liveLinkRel =
    project.id === "top-grade-movers"
      ? "nofollow noopener noreferrer"
      : "noopener noreferrer";
  return (
    <article className="project-card">
      <a
        href={project.liveUrl}
        target="_blank"
        rel={liveLinkRel}
        className={`project-preview preview-${project.id}`}
        aria-label={`Preview ${title} website`}
      >
        <div className="preview-browser">
          <span />
          <span />
          <span />
          <p>
            {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </p>
          <ArrowUpRight size={13} />
        </div>
        {imageFailed ? (
          <div className="preview-fallback">
            {title}
            <ArrowUpRight size={32} />
          </div>
        ) : (
          <img
            ref={imageRef}
            src={`/projects/${project.id}.png`}
            alt={`${title} website homepage`}
            width={1440}
            height={1000}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
        <span className="preview-cta">
          Explore website <ArrowUpRight size={16} />
        </span>
      </a>
      <div className="project-content">
        <div className="project-meta">
          <span>
            0{index + 1} /{" "}
            {project.id === "top-grade-movers"
              ? "Business website"
              : "E-commerce"}
          </span>
          <span
            className={`project-status ${project.id === "shubham-threads" ? "in-progress" : ""}`}
          >
            <i />
            {project.id === "top-grade-movers"
              ? "Live project"
              : "In development"}
          </span>
        </div>
        <h3>{title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button
          type="button"
          className="details-toggle"
          aria-expanded={showDetails}
          aria-controls={`details-${project.id}`}
          onClick={() => setShowDetails((open) => !open)}
        >
          {showDetails ? "Hide Technical Details" : "View Technical Details"}
          {showDetails ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </button>
        <div
          id={`details-${project.id}`}
          hidden={!showDetails}
          className="project-details"
        >
          <h4>Implemented Features</h4>
          <p className="project-role">{project.role}</p>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <div className="project-links">
          <a href={project.liveUrl} target="_blank" rel={liveLinkRel}>
            Visit website <ArrowUpRight size={17} />
          </a>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-link"
            >
              <Github size={16} /> GitHub profile
            </a>
          ) : (
            <span>Client project</span>
          )}
        </div>
      </div>
    </article>
  );
}
