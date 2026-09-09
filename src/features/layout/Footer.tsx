import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "../../data/portfolioData";
import SocialLinks from "../../components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-name">
          {PERSONAL_INFO.name}
          <span>.</span>
        </p>
        <p>© {new Date().getFullYear()} · Made with care, built with React.</p>
      </div>
      <SocialLinks labels />
      <a href="#hero" className="back-to-top" aria-label="Back to top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
