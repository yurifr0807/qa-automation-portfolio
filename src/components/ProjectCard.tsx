import { Link } from "react-router-dom";
import type { Project } from "../content/schema";
import { DemoBadge } from "./DemoBadge";

type ProjectCopy = Record<string, string | Record<string, string>>;

export function ProjectCard({
  project,
  copy,
  locale,
}: {
  project: Project;
  copy: ProjectCopy;
  locale: string;
}) {
  const isPending = project.status === "pending";
  const title = String(copy[project.titleKey]);
  const summary = String(copy[project.summaryKey]);
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="section-index">{project.featured ? "01" : "—"}</span>
        {project.status === "demo" && <DemoBadge label={String(copy.demo)} />}
      </div>
      <h3>{title}</h3>
      <p>{isPending ? String(copy.pending) : summary}</p>
      <div className="stack-list">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <Link className="text-link" to={`/${locale}/projects/${project.slug}`}>
        {String(copy.view)} <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
