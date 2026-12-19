import React from "react";
import { ArrowUpRight } from "lucide-react";

const highlights = [
  {
    number: "01",
    project: "SvcGuard · Linux service supervisor",
    problem: "How do you recover a failed worker without restarting a service an operator deliberately stopped?",
    approach: "Built explicit monitoring and restart policies for foreground Linux processes, with graceful termination and escalation when required.",
    evidence: "342,732 deterministic lifecycle traces verified, alongside watchdog-boundary, operator-command and recovery tests.",
    href: "https://github.com/Devkumar-web/svcguard",
    link: "Inspect recovery tests",
  },
  {
    number: "02",
    project: "LedgerForge · Durable transaction engine",
    problem: "How do you prevent a client retry from applying the same transaction twice after an uncertain response?",
    approach: "Persisted request identity and outcomes, used a write-ahead journal for prepared transactions, and applied ordered account locking for transfers.",
    evidence: "29 test suites passing in Debug, Release and Sanitize configurations; leak detection was disabled in the documented sanitizer run.",
    href: "https://github.com/Devkumar-web/fault-tolerant-banking-engine",
    link: "Inspect transaction engine",
  },
  {
    number: "03",
    project: "Replicated Build Cache · Bazel infrastructure",
    problem: "How do you keep cached build artifacts usable when a storage copy is missing or corrupted?",
    approach: "Designed a metadata gateway with three storage nodes, two verified copies per artifact, corruption detection and replica repair.",
    evidence: "The offline demo exercises volume replacement, replica corruption, gateway restart and storage pressure while checking shared output correctness.",
    href: "https://github.com/Devkumar-web/Replicated-Build-Cache-for-Bazel",
    link: "Inspect recovery workflow",
  },
  {
    number: "04",
    project: "Deadline-Aware Embedding Server · Inference",
    problem: "How do you evaluate batching when requests have deadlines, not just a throughput target?",
    approach: "Separated Python HTTP ingress from a C++ scheduling and ONNX inference worker, then measured each request using an open-loop client.",
    evidence: "Reproducible benchmark, holdout and batch-cap sensitivity workflows capture per-request timing from scheduled arrival to final response byte.",
    href: "https://github.com/Devkumar-web/deadline-aware-embedding-server",
    link: "Inspect experiments",
  },
];

export const EngineeringHighlights = () => (
  <section id="engineering-highlights" className="section engineering-highlights">
    <div className="page-width">
      <div className="section-heading">
        <div>
          <span className="section-index">02 / ENGINEERING HIGHLIGHTS</span>
          <h2 className="section-title">Hard problems. Concrete evidence.</h2>
          <p className="section-lead">
            A closer look at the engineering decisions behind selected projects —
            and the tests or workflows used to validate them.
          </p>
        </div>
      </div>
      <div className="engineering-highlight-list">
        {highlights.map((item) => (
          <article className="engineering-highlight" key={item.number}>
            <div className="engineering-highlight-number">{item.number}</div>
            <div className="engineering-highlight-content">
              <div className="engineering-highlight-project">{item.project}</div>
              <h3>{item.problem}</h3>
              <p>{item.approach}</p>
              <div className="engineering-evidence">
                <span>VALIDATION</span>
                <p>{item.evidence}</p>
              </div>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.link} <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
