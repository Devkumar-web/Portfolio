import React from "react";
import { GraduationCap } from "lucide-react";
import { education } from "../../constants";

export const Education = () => {
  return (
    <section id="education" className="section">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="section-index">04 / EDUCATION</span>
            <h2 className="section-title">Academic foundation.</h2>
            <p className="section-lead">
              Formal study in computer science, supported by a national-level
              engineering entrance examination result.
            </p>
          </div>
        </div>

        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.id}>
              <div className="education-top">
                <div className="education-logo">
                  {item.img ? <img src={item.img} alt="" /> : <GraduationCap size={22} />}
                </div>
                <span className="education-date">{item.date}</span>
              </div>
              <h3 className="education-degree">{item.degree}</h3>
              <p className="education-school">{item.school}</p>
              <span className="education-grade">{item.grade}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
