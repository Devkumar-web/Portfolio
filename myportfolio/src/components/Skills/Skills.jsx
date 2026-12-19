import React from "react";
import { Code2 } from "lucide-react";
import { SkillsInfo } from "../../constants";

export const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="section-index">02 / TOOLKIT</span>
            <h2 className="section-title">Tools I use to build and understand systems.</h2>
            <p className="section-lead">
              Grouped by the kind of engineering work they support, rather than
              as a long list of disconnected logos.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {SkillsInfo.map((group) => (
            <article className="skill-group" key={group.title}>
              <div className="eyebrow"><Code2 size={14} /> TECHNICAL TOOLKIT</div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-items">
                {group.skills.map((skill) => <span className="skill-item" key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
