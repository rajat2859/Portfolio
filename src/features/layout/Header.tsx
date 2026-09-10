"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import SocialLinks from "../../components/ui/SocialLinks";
import { PERSONAL_INFO } from "../../data/portfolioData";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const mobileHeaderRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { name: "Projects", href: "#projects", num: "01" },
    { name: "About", href: "#about", num: "02" },
    { name: "Experience", href: "#experience", num: "03" },
    { name: "Skills", href: "#skills", num: "04" },
    { name: "Contact", href: "#contact", num: "05" },
  ];

  useEffect(() => {
    const sectionIds = [
      "hero",
      "projects",
      "about",
      "experience",
      "skills",
      "contact",
    ];
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const marker = window.innerWidth >= 1024 ? 100 : 120;
      const sections = sectionIds.flatMap((id) => {
        const element = document.getElementById(id);
        return element
          ? [{ id, top: element.getBoundingClientRect().top }]
          : [];
      });
      const passed = sections.filter((section) => section.top <= marker);
      const latestTop = Math.max(...passed.map((section) => section.top));
      // About and Experience share a row on desktop. Keep the selected link
      // while both headings occupy the same position.
      const current = passed.filter(
        (section) => Math.abs(section.top - latestTop) < 2,
      );
      setActiveSection((previous) =>
        current.some((section) => section.id === previous)
          ? previous
          : (current[0]?.id ?? "hero"),
      );
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.getElementById("main-content")!);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateActiveSection();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!mobileHeaderRef.current?.contains(event.target as Node))
        setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setActiveSection(href.slice(1));
  };

  const renderLinks = () =>
    navItems.map((item) => (
      <a
        key={item.href}
        href={item.href}
        onClick={() => handleNavClick(item.href)}
        aria-current={
          activeSection === item.href.slice(1) ? "location" : undefined
        }
        className="nav-link"
      >
        <span className="nav-number">{item.num}</span>
        <span>{item.name}</span>
        <ArrowUpRight size={15} />
      </a>
    ));

  return (
    <>
      <aside className="desktop-sidebar">
        <a
          href="#hero"
          className="brand"
          aria-label="Rajat Verma, back to home"
          onClick={() => handleNavClick("#hero")}
        >
          <span className="brand-mark">
            rv<span>.</span>
          </span>
          <span className="brand-name">
            {PERSONAL_INFO.name}
            <small>{PERSONAL_INFO.shortTitle}</small>
          </span>
        </a>
        <nav aria-label="Primary navigation" className="desktop-navigation">
          <p className="nav-caption">Explore</p>
          {renderLinks()}
        </nav>
        <div className="sidebar-bottom">
          <a
            href="#contact"
            className="availability-card"
            onClick={() => handleNavClick("#contact")}
          >
            <span className="availability">
              <i /> Available for work
            </span>
            <span>
              Have something in mind?
              <ArrowUpRight size={16} />
            </span>
          </a>
          <SocialLinks />
          <p className="sidebar-location">
            Based in Gurgaon, India
            <br />
            Working with teams everywhere.
          </p>
        </div>
      </aside>
      <header
        ref={mobileHeaderRef}
        className="mobile-header"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setIsOpen(false);
        }}
      >
        <div className="mobile-header-inner">
          <a
            href="#hero"
            className="brand"
            onClick={() => handleNavClick("#hero")}
          >
            <span className="brand-mark">
              rv<span>.</span>
            </span>
            <span className="brand-name">
              {PERSONAL_INFO.name}
              <small>{PERSONAL_INFO.shortTitle}</small>
            </span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-navigation"
          >
            {renderLinks()}
            <SocialLinks labels />
          </nav>
        )}
      </header>
    </>
  );
}
