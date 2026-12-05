import { forwardRef, useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiGithub,
  FiLink,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import {
  minorProjects,
  projectFromPath,
  projectPath,
  projects,
  type Project,
  type ProjectCategory,
} from "../../data/projects";
import { renderIcon } from "../../utils/icons";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import LazyVideo from "../ui/LazyVideo";
import { trackPointer } from "./Skills";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", "Robotics & AI", "Software"];

function ProjectMedia({ project }: { project: Project }) {
  if (project.media.type === "video") {
    return <LazyVideo sources={project.media.sources} playbackRate={project.media.playbackRate} />;
  }
  return <img src={project.media.src} alt={project.title} loading="lazy" />;
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.paper && (
        <a className="btn btn--primary btn--sm" href={project.paper} target="_blank" rel="noopener noreferrer">
          <FiFileText /> Paper
        </a>
      )}
      {project.live && (
        <a className="btn btn--primary btn--sm" href={project.live} target="_blank" rel="noopener noreferrer">
          <FiExternalLink /> Live
        </a>
      )}
      {project.github && (
        <a className="btn btn--ghost btn--sm" href={project.github} target="_blank" rel="noopener noreferrer">
          <FiGithub /> Code
        </a>
      )}
    </div>
  );
}

function ProjectMetrics({ project }: { project: Project }) {
  if (!project.metrics?.length) return null;
  return (
    <dl className="metrics">
      {project.metrics.map((m) => (
        <div
          key={m.label}
          className={`metric ${import.meta.env.DEV && m.sample ? "metric--sample" : ""}`}
          title={import.meta.env.DEV && m.sample ? "Sample number: replace with the real result" : undefined}
        >
          <dt className="metric__value">{m.value}</dt>
          <dd className="metric__label">{m.label}</dd>
        </div>
      ))}
    </dl>
  );
}

interface CardProps {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}

const ProjectCard = forwardRef<HTMLElement, CardProps>(function ProjectCard({ project, featured, onOpen }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`project-card card glow ${featured ? "project-card--featured" : ""}`}
      onMouseMove={trackPointer}
    >
      <div className="project-card__media" onClick={onOpen}>
        <ProjectMedia project={project} />
        <button
          className="project-card__expand"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          aria-label={`Open details for ${project.title}`}
        >
          <FiMaximize2 /> Details
        </button>
      </div>

      <div className="project-card__body">
        <div className="project-card__tags">
          <span className="tag">{project.category}</span>
          {project.status && <span className="tag tag--warm">{project.status}</span>}
          {featured && <span className="tag tag--accent">Latest</span>}
        </div>
        <h3 className="project-card__title">
          <button onClick={onOpen}>{project.title}</button>
        </h3>
        <p className="project-card__summary">{project.summary}</p>
        <ProjectMetrics project={project} />
        <ul className="chip-list chip-list--sm">
          {project.usage.map((u) => (
            <li key={u.title} className="chip chip--sm">
              <span className="chip__icon">{renderIcon(u.icon, "0.85rem")}</span>
              {u.title}
            </li>
          ))}
        </ul>
        <div className="project-card__footer">
          <ProjectLinks project={project} />
          <button className="text-btn" onClick={onOpen}>
            Read more <FiArrowUpRight />
          </button>
        </div>
      </div>
    </motion.article>
  );
});

function CopyLinkButton({ project }: { project: Project }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + projectPath(project));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the URL bar still has the link.
    }
  };
  return (
    <button className="btn btn--ghost btn--sm" onClick={copy}>
      {copied ? <FiCheck /> : <FiLink />} {copied ? "Copied" : "Copy link"}
    </button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        className="modal__panel"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <FiX />
        </button>
        <div className="modal__media">
          <ProjectMedia project={project} />
        </div>
        <div className="modal__body">
          <div className="project-card__tags">
            <span className="tag">{project.category}</span>
            {project.status && <span className="tag tag--warm">{project.status}</span>}
          </div>
          <h3 className="modal__title">{project.title}</h3>
          <ProjectMetrics project={project} />
          <p className="modal__desc">{project.description.replace(/\s+/g, " ")}</p>

          <h4 className="modal__subheading">How it's built</h4>
          <ul className="built-list">
            {project.usage.map((u) => (
              <li key={u.title}>
                <span className="icon-badge icon-badge--sm">{renderIcon(u.icon, "1rem")}</span>
                <div>
                  <strong>{u.title}</strong>
                  <p>{u.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="modal__actions">
            <ProjectLinks project={project} />
            <CopyLinkButton project={project} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  // A deep link like /projects/hockey-robot opens that project's popup on load.
  const [selected, setSelected] = useState<Project | null>(() => projectFromPath(window.location.pathname) ?? null);

  // Mirror the open project in the URL so it can be copied and shared.
  const open = useCallback((p: Project) => {
    setSelected(p);
    window.history.replaceState(null, "", projectPath(p));
  }, []);
  const close = useCallback(() => {
    setSelected(null);
    window.history.replaceState(null, "", "/projects");
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          index="04"
          label="projects"
          title="Things I've built"
          subtitle="Robot arms that learn, mobile robots that navigate, and products people use. Click any project for the full story."
        />

        <Reveal className="filters" role="tablist" aria-label="Filter projects">
          <LayoutGroup id="project-filters">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`filters__btn ${filter === f ? "is-active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {filter === f && <motion.span layoutId="filter-pill" className="filters__pill" />}
                <span className="filters__label">
                  {f}
                  <span className="filters__count">
                    {f === "All" ? projects.length : projects.filter((p) => p.category === f).length}
                  </span>
                </span>
              </button>
            ))}
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard
                key={p.title}
                project={p}
                featured={i === 0 && p === projects[0]}
                onOpen={() => open(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="more-projects">
          <h3 className="subheading">More projects over the years</h3>
        </Reveal>
        <div className="mini-grid">
          {minorProjects.map((p, i) => (
            <Reveal key={p.title} delay={0.04 * i} className="mini-card card glow" onMouseMove={trackPointer}>
              <div className="mini-card__top">
                <FiFolder className="mini-card__folder" />
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
                    <FiGithub />
                  </a>
                )}
              </div>
              <h4 className="mini-card__title">{p.title}</h4>
              <p className="mini-card__desc">{p.description}</p>
              <div className="mini-card__tools">
                {p.tools.map((t) => (
                  <span key={t} title={t}>
                    {renderIcon(t, "1rem")}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selected && <ProjectModal project={selected} onClose={close} />}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}

export default Projects;
