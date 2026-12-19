import React, { useEffect, useState } from "react";
import { Code, Github, Linkedin, Menu, X } from "lucide-react";

const menuItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={"top-nav" + (isScrolled ? " is-scrolled" : "")}>
      <nav className="nav-inner" aria-label="Main navigation">
        <a className="brand" href="#about" onClick={closeMenu} aria-label="Dev Kumar home">
          <span className="brand-mark">DK</span>
          <span className="brand-name">DEV KUMAR <span>/ SOFTWARE ENGINEER</span></span>
        </a>

        <ul className="nav-links">
          {menuItems.map((item) => (
            <li key={item.id}>
              <a href={"#" + item.id}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            className="icon-link"
            href="https://github.com/Devkumar-web"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={17} />
          </a>
          <a
            className="icon-link"
            href="https://codolio.com/profile/devkumar_"
            target="_blank"
            rel="noreferrer"
            aria-label="Codolio coding profile"
            title="Codolio coding profile"
          >
            <Code size={17} />
          </a>
          <a
            className="icon-link"
            href="https://www.linkedin.com/in/here-is-dev007/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={17} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="mobile-menu">
          {menuItems.map((item) => (
            <a key={item.id} href={"#" + item.id} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a href="https://github.com/Devkumar-web" target="_blank" rel="noreferrer" onClick={closeMenu}>
            GitHub profile
          </a>
          <a href="https://codolio.com/profile/devkumar_" target="_blank" rel="noreferrer" onClick={closeMenu}>
            Codolio coding profile
          </a>
          <a href="https://www.linkedin.com/in/here-is-dev007/" target="_blank" rel="noreferrer" onClick={closeMenu}>
            LinkedIn profile
          </a>
        </div>
      )}
    </header>
  );
};
