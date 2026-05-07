import type { FC, MouseEvent } from "react";
import { projects } from "../data/portfolio";

const handleMove = (event: MouseEvent<HTMLElement>) => {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  target.style.setProperty("--x", `${x}px`);
  target.style.setProperty("--y", `${y}px`);
};

const ProjectScanner: FC = () => {
  return (
    <section className="section">
      <h2 className="section-title title-with-icon">
        <svg className="icon-md" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M14 3 5 14h6l-1 7 9-11h-6l1-7Z"/>
        </svg>
        Projects
      </h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.name} className="project-card" onMouseMove={handleMove}>
            <div className="project-overlay" />
            <span className="confidence">GitHub stars {project.stars}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="chips">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            <p style={{ marginTop: "0.8rem", marginBottom: 0 }}>
              <a href={project.link} target="_blank" rel="noreferrer">
                Open repository
              </a>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectScanner;
