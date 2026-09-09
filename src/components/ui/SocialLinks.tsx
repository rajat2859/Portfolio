import { Github, Linkedin, Mail } from "lucide-react";
import { CONTACT_LINKS } from "../../data/contactLinks";

export default function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className={`social-links ${labels ? "with-labels" : ""}`}>
      <a
        href={CONTACT_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
      >
        <Github size={18} />
        {labels && <span>GitHub</span>}
      </a>
      <a
        href={CONTACT_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
      >
        <Linkedin size={18} />
        {labels && <span>LinkedIn</span>}
      </a>
      <a href={CONTACT_LINKS.email} aria-label="Send email">
        <Mail size={18} />
        {labels && <span>Email</span>}
      </a>
    </div>
  );
}
