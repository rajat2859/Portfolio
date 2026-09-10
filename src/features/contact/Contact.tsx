"use client";

import { useState, useRef, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  MessageCircle,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "../../components/ui/SectionHeading";
import { CONTACT_LINKS } from "../../data/contactLinks";
import { PERSONAL_INFO } from "../../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState({ email: false, phone: false });
  const [copyMessage, setCopyMessage] = useState("");
  const timers = useRef<
    Partial<Record<"email" | "phone", ReturnType<typeof setTimeout>>>
  >({});

  useEffect(
    () => () => {
      Object.values(timers.current).forEach(clearTimeout);
    },
    [],
  );

  const handleCopy = async (kind: "email" | "phone") => {
    const label = kind === "email" ? "Email address" : "Phone number";
    clearTimeout(timers.current[kind]);
    setCopied((previous) => ({ ...previous, [kind]: false }));
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact[kind]);
      setCopied((previous) => ({ ...previous, [kind]: true }));
      setCopyMessage(`${label} copied to clipboard.`);
      timers.current[kind] = setTimeout(() => {
        setCopied((previous) => ({ ...previous, [kind]: false }));
      }, 2000);
    } catch {
      setCopyMessage(
        `Could not copy ${label.toLowerCase()}. Please select and copy it manually, or use the direct contact link.`,
      );
    }
  };

  return (
    <section id="contact" className="portfolio-section contact-section">
      <div className="contact-heading">
        <SectionHeading
          number="05"
          label="Let's connect"
          title="Good work starts with a conversation."
        >
          Have a project in mind, a role to discuss, or an interesting idea? I'd
          love to hear about it.
        </SectionHeading>
        <span className="availability">
          <i /> Available for opportunities
        </span>
      </div>
      <div className="contact-grid">
        <article className="contact-card contact-email">
          <div className="contact-icon">
            <Mail size={23} />
          </div>
          <span className="contact-kicker">For projects & opportunities</span>
          <h3>Email me</h3>
          <p className="contact-value">{PERSONAL_INFO.contact.email}</p>
          <p className="contact-description">
            Tell me a little about what you're building and how I can help.
          </p>
          <div className="contact-actions">
            <a href={CONTACT_LINKS.inquiry} className="button button-primary">
              Send an email <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              onClick={() => handleCopy("email")}
              aria-label="Copy email address"
              className="copy-button"
            >
              {copied.email ? <Check size={16} /> : <Copy size={16} />}
              {copied.email ? "Copied" : "Copy"}
            </button>
          </div>
          <a
            href={CONTACT_LINKS.gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-alternative"
          >
            Prefer webmail? Open Gmail <ArrowUpRight size={14} />
          </a>
        </article>
        <article className="contact-card">
          <div className="contact-icon">
            <MessageCircle size={23} />
          </div>
          <span className="contact-kicker">For a direct conversation</span>
          <h3>Call or WhatsApp</h3>
          <p className="contact-value">{PERSONAL_INFO.contact.phone}</p>
          <p className="contact-description">
            Based in India (IST, UTC+5:30). Send a message and we can find a
            time to talk.
          </p>
          <div className="contact-actions">
            <a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              WhatsApp <ArrowUpRight size={16} />
            </a>
            <a href={CONTACT_LINKS.phone} className="button button-secondary">
              <Phone size={16} /> Call
            </a>
            <button
              type="button"
              onClick={() => handleCopy("phone")}
              aria-label="Copy phone number"
              className="copy-button"
            >
              {copied.phone ? <Check size={16} /> : <Copy size={16} />}
              {copied.phone ? "Copied" : "Copy"}
            </button>
          </div>
        </article>
        <article className="contact-card">
          <div className="contact-icon">
            <Linkedin size={23} />
          </div>
          <span className="contact-kicker">For professional connections</span>
          <h3>Find me on LinkedIn</h3>
          <p className="contact-value">Rajat Verma</p>
          <p className="contact-description">
            Explore my professional background, connect, or start a
            conversation.
          </p>
          <div className="contact-actions">
            <a
              href={CONTACT_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              View LinkedIn profile <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
        <article className="contact-card">
          <div className="contact-icon">
            <Github size={23} />
          </div>
          <span className="contact-kicker">For code & collaboration</span>
          <h3>Explore my GitHub</h3>
          <p className="contact-value">@rajat2859</p>
          <p className="contact-description">
            Take a look at my repositories, side projects, and the things I'm
            working on.
          </p>
          <div className="contact-actions">
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              View GitHub profile <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      </div>
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="copy-status"
      >
        {copyMessage}
      </p>
      <div className="contact-note">
        <MapPin size={16} />
        <p>
          Gurgaon, Haryana, India <span>·</span> Open to remote collaboration
          worldwide.
        </p>
      </div>
    </section>
  );
}
