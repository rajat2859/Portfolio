import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers,
  Database,
  MapPin,
} from "lucide-react";
import { motion } from "motion/react";
import { CONTACT_LINKS } from "../../data/contactLinks";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-topline">
        <span className="eyebrow">
          Independent thinking. Thoughtful execution.
        </span>
        <span className="availability">
          <i /> Open to opportunities
        </span>
      </div>
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <p className="hero-intro">
            Hi, I'm Rajat Verma <span aria-hidden="true">↗</span>
          </p>
          <h1>
            Design-minded.
            <br />
            <span>Built to perform.</span>
          </h1>
          <p className="hero-description">
            I build fast, intuitive websites and full-stack applications. From
            the first interface to the final API, I bring the details together.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowDown size={17} />
            </a>
            <a href={CONTACT_LINKS.inquiry} className="button button-secondary">
              Let's talk <ArrowUpRight size={17} />
            </a>
          </div>
          <p className="hero-location">
            <MapPin size={15} /> Gurgaon, India <span>·</span> Available
            worldwide
          </p>
        </motion.div>
        <div
          className="craft-card"
          aria-label="Connecting thoughtful interfaces, clean code, and reliable systems"
        >
          <div className="craft-top">
            <span>THE WAY I BUILD</span>
            <span className="craft-dot" />
          </div>
          <div className="craft-orbit" aria-hidden="true">
            <div className="orbit-ring" />
            <span className="craft-monogram">
              rv<span>.</span>
            </span>
            <span className="orbit-label">DESIGN MEETS DEVELOPMENT</span>
          </div>
          <div className="craft-layers">
            <div>
              <span className="craft-icon">
                <Layers size={18} />
              </span>
              <span>
                Thoughtful interfaces<small>Designed around people</small>
              </span>
              <span className="craft-index">01</span>
            </div>
            <div>
              <span className="craft-icon">
                <Code2 size={18} />
              </span>
              <span>
                Clean, purposeful code<small>Built for the long term</small>
              </span>
              <span className="craft-index">02</span>
            </div>
            <div>
              <span className="craft-icon">
                <Database size={18} />
              </span>
              <span>
                Connected systems<small>Everything working together</small>
              </span>
              <span className="craft-index">03</span>
            </div>
          </div>
          <div className="craft-bottom">
            From idea to something real.
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>
      <div className="hero-foundation">
        <p>
          Currently building at
          <br />
          <strong>Digital Web Solutions</strong>
        </p>
        <div className="stack-list">
          <span>React</span>
          <span>Next.js</span>
          <span>PHP</span>
          <span>Python</span>
          <span>PostgreSQL</span>
        </div>
      </div>
    </section>
  );
}
