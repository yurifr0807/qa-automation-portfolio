import { Link } from "react-router-dom";
import type { Project } from "../../content/schema";
import { CodeBlock } from "../../components/CodeBlock";
import { DemoBadge } from "../../components/DemoBadge";
import { ErrorState } from "../../components/ErrorState";
import { MetricList } from "../../components/MetricList";

type PageCopy = Record<string, string | Record<string, string>> & {
  sectionLabels: Record<string, string>;
};

export function ProjectPage({
  project,
  copy,
  locale,
}: {
  project: Project;
  copy: PageCopy;
  locale: string;
}) {
  const isPending = project.status === "pending";
  const text = (key: string) => String(copy[key]);
  const title = text(project.titleKey);
  const summary = text(project.summaryKey);
  return (
    <section className="project-page section-wrap">
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {text("back")}
      </Link>
      <div className="project-heading">
        <p className="eyebrow">// case-study</p>
        <h1>{title}</h1>
        <p className="hero-copy">{isPending ? text("pending") : summary}</p>
        {project.status === "demo" && <DemoBadge label={text("demo")} />}
      </div>
      <div className="project-meta">
        <div className="stack-list">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {project.repoVisibility === "private" && (
          <span className="private-note">Private repository · URL omitted</span>
        )}
      </div>
      {isPending ? (
        <ErrorState title={text("pendingTitle")} text={text("pendingText")} />
      ) : (
        <>
          <div className="case-sections">
            {Object.entries(project.sections).map(([key, section]) => (
              <section className="case-section" key={key}>
                <p className="section-index">{copy.sectionLabels[key] ?? key}</p>
                <p>{copy.sectionLabels[section.i18nKey] ?? section.i18nKey}</p>
              </section>
            ))}
          </div>
          <MetricList metrics={project.metrics} pendingText={text("metricPending")} />
          <div className="snippet-grid">
            {project.snippets.map((snippet) => (
              <CodeBlock key={snippet.language} {...snippet} demoLabel={text("demo")} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
