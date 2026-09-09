import { Code2, Database, Gauge, Workflow } from "lucide-react";
import { SKILL_CATEGORIES } from "../../data/portfolioData";
import SectionHeading from "../../components/ui/SectionHeading";

const icons = [Code2, Database, Gauge, Workflow];
export default function Skills() {
  return (
    <section id="skills" className="portfolio-section skills-section">
      <SectionHeading
        number="04"
        label="My toolkit"
        title="The right tools. A considered approach."
      >
        From responsive interfaces to backend integrations, these are the
        technologies I work with to turn an idea into a dependable product.
      </SectionHeading>
      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category, index) => {
          const Icon = icons[index % icons.length];
          return (
            <article key={category.title} className="skill-card">
              <div className="skill-card-top">
                <Icon size={24} />
                <span>0{index + 1}</span>
              </div>
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
