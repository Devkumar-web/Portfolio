import React from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import profileImg from "../../assets/profile.png";

export const About = () => {
  return (
    <section id="about" className="hero-section">
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            M.Tech Computer Science · IIIT Bangalore
          </div>

          <h1 className="hero-title">
            I build software that works <span className="accent">beyond the happy path.</span>
          </h1>

          <p className="hero-description">
            I’m Dev Kumar, a computer science postgraduate focused on backend
            engineering, systems programming and dependable software. I enjoy
            understanding how systems behave under load, failure and real-world
            constraints — then turning that understanding into working software.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore selected work <ArrowDown size={15} />
            </a>
            <a
              className="button-secondary"
              href="https://drive.google.com/file/d/1d8ScDqzSv-joCi2B8kQjPQaN6mziuvBy/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              Download resume <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="hero-meta">
            <span><strong>Focus</strong> Backend · Systems · Infrastructure</span>
            <span><strong>Based in</strong> Bengaluru, India</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <img src={profileImg} alt="Portrait of Dev Kumar" loading="eager" decoding="async" />
          </div>
          <div className="portrait-note">
            <small>Currently building</small>
            <strong>Reliable systems & useful software</strong>
          </div>
        </div>
      </div>
    </section>
  );
};
