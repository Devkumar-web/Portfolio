import React, { useId, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { projects } from "../../constants";

const filters = ["All work", "Systems", "Infrastructure", "AI / ML", "Full stack"];

const architectureLayouts = {
  "build-cache": {
    label: "Bazel client sends actions to a metadata gateway, which coordinates three artifact storage nodes.",
    nodes: [
      { x: 8, y: 40, w: 55, h: 30, label: "BAZEL" },
      { x: 86, y: 40, w: 75, h: 30, label: "GATEWAY" },
      { x: 215, y: 8, w: 75, h: 24, label: "STORE A" },
      { x: 215, y: 44, w: 75, h: 24, label: "STORE B" },
      { x: 215, y: 80, w: 75, h: 24, label: "STORE C" },
    ],
    edges: ["M63 55 H84", "M161 55 H185 V20 H213", "M161 55 H213", "M161 55 H185 V92 H213"],
  },
  "embedding-server": {
    label: "HTTP requests pass through a Python gateway to a C++ scheduler and ONNX inference runtime.",
    nodes: [
      { x: 5, y: 42, w: 52, h: 30, label: "HTTP" },
      { x: 75, y: 42, w: 70, h: 30, label: "PYTHON" },
      { x: 164, y: 42, w: 55, h: 30, label: "C++" },
      { x: 239, y: 42, w: 55, h: 30, label: "ONNX" },
    ],
    edges: ["M57 57 H73", "M145 57 H162", "M219 57 H237"],
  },
  svcguard: {
    label: "SvcGuard supervises worker processes through watchdog monitoring and recovery policy.",
    nodes: [
      { x: 8, y: 41, w: 68, h: 30, label: "GUARD" },
      { x: 115, y: 10, w: 72, h: 26, label: "WATCH" },
      { x: 115, y: 75, w: 72, h: 26, label: "POLICY" },
      { x: 225, y: 10, w: 66, h: 26, label: "WORKER 1" },
      { x: 225, y: 43, w: 66, h: 26, label: "WORKER 2" },
      { x: 225, y: 76, w: 66, h: 26, label: "WORKER 3" },
    ],
    edges: [
      "M76 56 H94 V23 H113",
      "M76 56 H94 V88 H113",
      "M187 23 H207 V23 H223",
      "M187 23 H207 V56 H223",
      "M187 88 H207 V89 H223",
    ],
  },
  ledgerforge: {
    label: "LedgerForge processes socket requests through idempotency checks, a write-ahead journal and durable account state.",
    nodes: [
      { x: 7, y: 42, w: 54, h: 30, label: "SOCKET" },
      { x: 78, y: 42, w: 66, h: 30, label: "IDEMP." },
      { x: 161, y: 42, w: 52, h: 30, label: "WAL" },
      { x: 230, y: 42, w: 60, h: 30, label: "STATE" },
    ],
    edges: ["M61 57 H76", "M144 57 H159", "M213 57 H228"],
  },
};

const ArchitectureDiagram = ({ type, projectId }) => {
  const layout = architectureLayouts[type];
  if (!layout) return null;
  const arrowId = "diagram-arrow-" + projectId + "-" + useId().replace(/:/g, "");

  return (
    <svg
      className="architecture-diagram"
      viewBox="0 0 300 112"
      role="img"
      aria-label={layout.label}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <marker
          id={arrowId}
          markerWidth="5"
          markerHeight="5"
          refX="4"
          refY="2.5"
          orient="auto"
        >
          <path d="M0 0 L5 2.5 L0 5 Z" className="diagram-arrowhead" />
        </marker>
      </defs>
      {layout.edges.map((edge, index) => (
        <path
          key={index}
          d={edge}
          className="diagram-edge"
          markerEnd={`url(#${arrowId})`}
        />
      ))}
      {layout.nodes.map((node, index) => (
        <g key={node.label + index}>
          <rect
            x={node.x}
            y={node.y}
            width={node.w}
            height={node.h}
            rx="6"
            className={index === 0 ? "diagram-node-bg diagram-node-primary" : "diagram-node-bg"}
          />
          <text
            x={node.x + node.w / 2}
            y={node.y + node.h / 2 + 3}
            textAnchor="middle"
            className="diagram-node-label"
          >
            {node.label}
          </text>
        </g>
      ))}
      {type === "ledgerforge" && (
        <text x="187" y="91" textAnchor="middle" className="diagram-footnote">REPLAY ON RECOVERY</text>
      )}
      {type === "embedding-server" && (
        <text x="182" y="91" textAnchor="middle" className="diagram-footnote">CPU BATCHED INFERENCE</text>
      )}
    </svg>
  );
};

const ProjectArtwork = ({ project, index }) => (
  <div className={"project-art project-art--" + project.visual}>
    <div className="art-topline">
      <span>DEV / PROJECT {String(index + 1).padStart(2, "0")}</span>
      <span className="art-status">Selected work</span>
    </div>
    <div className="art-center">
      <span className="art-mark">{project.mark}</span>
      {project.diagram ? (
        <ArchitectureDiagram type={project.diagram} projectId={project.id} />
      ) : (
        <div className="art-diagram" aria-hidden="true">
          <span className="art-node">APP</span>
          <span className="art-link" />
          <span className="art-node">WEB</span>
        </div>
      )}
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

          {project.caseStudy ? (
            <div className="case-study">
              <div className="case-study-kicker">ENGINEERING CASE STUDY</div>

              <div className="case-study-architecture">
                <ArchitectureDiagram type={project.diagram} projectId={project.id} />
                <span className="case-study-caption">System flow · simplified view</span>
              </div>

              <section className="case-study-section case-study-problem">
                <h4>Problem</h4>
                <p>{project.caseStudy.problem}</p>
              </section>

              <section className="case-study-section case-study-architecture-copy">
                <h4>Architecture</h4>
                <ul className="case-study-list">
                  {project.caseStudy.architecture.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>

              <div className="case-study-grid">
                <section className="case-study-section">
                  <h4>Engineering decisions</h4>
                  <ul className="case-study-list">
                    {project.caseStudy.decisions.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>

                <section className="case-study-section">
                  <h4>Validation</h4>
                  <ul className="case-study-list">
                    {project.caseStudy.validation.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              </div>

              <div className="case-study-tradeoffs">
                <h4>Trade-offs & scope</h4>
                <p>{project.caseStudy.tradeoffs}</p>
              </div>
            </div>
          ) : (
            <>
              <h4>Implementation highlights</h4>
              <ul className="highlight-list">
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              {project.scopeNote && <div className="scope-note">{project.scopeNote}</div>}
            </>
          )}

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
