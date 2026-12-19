import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { projects } from "../../constants";

const filters = ["All work", "Systems", "Infrastructure", "AI / ML", "Full stack"];

const ProjectArtwork = ({ project, index }) => (
  <div className={"project-art project-art--" + project.visual}>
    <div className="art-topline">
      <span>DEV / PROJECT {String(index + 1).padStart(2, "0")}</span>
      <span className="art-status">Selected work</span>
    </div>
    <div className="art-center">
      <span className="art-mark">{project.mark}</span>
      <div className="art-diagram" aria-hidden="true">
        <span className="art-node">IN</span>
        <span className="art-link" />
        <span className="art-node">SYS</span>
        <span className="art-link" />
        <span className="art-node">OUT</span>
      </div>
    </div>
    <div className="art-bottomline">
      <span>{project.visualLabel}</span>
      <span>{project.visualFoot}</span>
    </div>
  </div>
);

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-header">
          <div>
            <span className="section-index">{project.category} / PROJECT DETAILS</span>
            <h3 id="project-modal-title">{project.title}</h3>
            {project.subtitle && <p className="project-meta">{project.subtitle}</p>}
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close project details">
            <X size={18} />
          </button>
        </div>

        <div className="modal-content">
          <p className="modal-description">{project.description}</p>

          <h4>Engineering highlights</h4>
          <ul className="highlight-list">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>

          {project.scopeNote && <div className="scope-note">{project.scopeNote}</div>}

          <h4>Technology</h4>
          <div className="tag-list">
            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>

          <div className="modal-actions">
            {project.github && (
              <a className="button-primary" href={project.github} target="_blank" rel="noreferrer">
                <Github size={15} /> View source <ArrowUpRight size={14} />
              </a>
            )}
            {project.demo && (
              <a className="button-secondary" href={project.demo} target="_blank" rel="noreferrer">
                <ExternalLink size={14} /> {project.demoLabel || "Project guide"}
              </a>
            )}
            {!project.github && project.linkNote && (
              <span className="button-secondary">{project.linkNote}</span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export const Work = () => {
  const [activeFilter, setActiveFilter] = useState("All work");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = projects.filter((project) => (
    activeFilter === "All work" || project.category === activeFilter
  ));

  return (
    <section id="projects" className="section">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="section-index">01 / SELECTED WORK</span>
            <h2 className="section-title">Projects built to solve real problems.</h2>
            <p className="section-lead">
              A selection of systems, infrastructure and applications — with an emphasis
              on the engineering decisions behind the result.
            </p>
          </div>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button
              className={"filter-button" + (activeFilter === filter ? " active" : "")}
              type="button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <ProjectArtwork project={project} index={index} />
              <div className="project-body">
                <div className="project-meta">
                  <span>{project.category}</span>
                  {project.featured && <span className="featured-label">Featured</span>}
                </div>
                <h3 className="project-title">{project.title}</h3>
                {project.subtitle && <div className="project-meta">{project.subtitle}</div>}
                <p className="project-description">{project.description}</p>
                <div className="tag-list">
                  {project.tags.slice(0, 5).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <div className="project-actions">
                  {project.github ? (
                    <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                      <Github size={15} /> Source code <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="project-link disabled">{project.linkNote}</span>
                  )}
                  <button className="details-button" type="button" onClick={() => setSelectedProject(project)}>
                    Details <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
