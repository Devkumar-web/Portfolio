import React from "react";
import { ArrowUp, Code, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div>
          <div className="footer-brand">DEV KUMAR</div>
          <div className="footer-copy">© {currentYear} · Built with care and curiosity.</div>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <a href="https://github.com/Devkumar-web" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/in/here-is-dev007/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href="https://codolio.com/profile/devkumar_" target="_blank" rel="noreferrer" aria-label="Codolio coding profile">
            <Code size={16} />
          </a>
          <a href="#about" aria-label="Back to top"><ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
};
