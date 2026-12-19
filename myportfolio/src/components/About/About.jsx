import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import profileImg from "../../assets/profile.png";

const proofPoints = [
  { value: "342,732", label: "SvcGuard lifecycle traces verified" },
  { value: "29 / 29", label: "LedgerForge test suites passing" },
  { value: "2 of 3", label: "Verified artifact replicas per cache object" },
];

export const About = () => {
  return (
    <section id="about" className="hero-section">
      <div className="page-width">
        <div className="hero-layout">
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
                href="https://drive.google.com/file/d/12iyX98qthmGT-vf0R3WulWh8KXZa9qT-/view?usp=sharing"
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
              <small>Engineering interest</small>
              <strong>Reliable systems & useful software</strong>
            </div>
          </div>
        </div>

        <div className="proof-strip" aria-label="Selected engineering evidence">
          <div className="proof-intro">
            <span className="section-index">SELECTED EVIDENCE</span>
            <p>Measured work, not just a list of tools.</p>
          </div>
          {proofPoints.map((point) => (
            <div className="proof-point" key={point.label}>
              <strong>{point.value}</strong>
              <span>{point.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
