import { ArrowUpRight, GraduationCap, Languages } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES } from "../../data/portfolioData";
import { CONTACT_LINKS } from "../../data/contactLinks";
import SectionHeading from "../../components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="portfolio-section about-section">
      <div className="about-grid">
        <div className="about-biography">
          <SectionHeading
            number="02"
            label="A little about me"
            title="Curious by nature. Developer by craft."
          />
          <p className="about-copy">{PERSONAL_INFO.aboutMe}</p>
          <a
            href={CONTACT_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            More about me on LinkedIn <ArrowUpRight size={17} />
          </a>
          <div className="education-panel">
            <h3>
              <GraduationCap size={19} /> Education
            </h3>
            {PERSONAL_INFO.education.map((education) => (
              <div key={education.degree} className="education-item">
                <span>{education.duration}</span>
                <h4>{education.degree}</h4>
                <p>{education.institution}</p>
              </div>
            ))}
          </div>
          <div className="language-panel">
            <h3>
              <Languages size={19} /> Languages
            </h3>
            <p>
              {PERSONAL_INFO.languages
                .map((language) => `${language.name} (${language.proficiency})`)
                .join(" · ")}
            </p>
          </div>
        </div>
        <div id="experience" className="experience-column">
          <SectionHeading
            number="03"
            label="Experience"
            title="The journey so far."
          />
          <div className="experience-timeline">
            {EXPERIENCES.map((experience) => (
              <article key={experience.id} className="experience-item">
                <div className="experience-date">
                  {experience.duration}
                  <span>{experience.location}</span>
                </div>
                <h3>{experience.role}</h3>
                <p className="experience-company">{experience.company}</p>
                <ul>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="project-tags">
                  {experience.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
