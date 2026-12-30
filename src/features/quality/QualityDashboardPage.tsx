import { Link } from "react-router-dom";
import enCopy from "../../i18n/quality-dashboard-en.json";
import ptCopy from "../../i18n/quality-dashboard-pt.json";
import {
  qualityEvidence,
  qualityPipelineSteps,
  qualityProjects,
  ci22RunUrl,
  type EvidenceStatus,
} from "../../content/qualityDashboard";

type Locale = "pt" | "en";
type DashboardCopy = typeof ptCopy;

const caseStudyPaths: Record<string, string> = {
  "playwright-webkit-ci-cd": "playwright-webkit-ci-cd",
  "qa-automation-performance": "qa-automation-performance",
  "santiago-trip-2026": "santiago-trip-2026",
  "big-data-quality": "big-data-quality",
  "olist-api": "olist-api",
};

const projectNames: Record<string, { pt: string; en: string }> = {
  "playwright-webkit-ci-cd": { pt: "Playwright, WebKit & CI/CD", en: "Playwright, WebKit & CI/CD" },
  "qa-automation-performance": {
    pt: "QA Automation & Performance",
    en: "QA Automation & Performance",
  },
  "santiago-trip-2026": { pt: "Santiago Trip 2026", en: "Santiago Trip 2026" },
  "big-data-quality": { pt: "Big Data & Data Quality", en: "Big Data & Data Quality" },
  "olist-api": { pt: "Olist API", en: "Olist API" },
};

export function QualityDashboardPage({ locale }: { locale: Locale }) {
  const copy: DashboardCopy = locale === "pt" ? ptCopy : enCopy;
  const statusLabel = (status: EvidenceStatus) => copy.status[status];
  const evidenceFor = (ids: string[]) => qualityEvidence.filter((item) => ids.includes(item.id));

  return (
    <article className="quality-dashboard section-wrap" aria-labelledby="quality-dashboard-title">
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {copy.back}
      </Link>
      <header className="case-study-header">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1 id="quality-dashboard-title">{copy.title}</h1>
        <p className="hero-copy">{copy.summary}</p>
        <p className="quality-snapshot-note">{copy.notRuntime}</p>
      </header>

      <section className="quality-section" aria-labelledby="quality-overview-title">
        <p className="section-index">01 /</p>
        <h2 id="quality-overview-title">{copy.sections.overview}</h2>
        <p>{copy.overviewText}</p>
        <div className="quality-overview-grid">
          <div className="quality-highlight">
            <strong>5</strong>
            <span>{locale === "pt" ? "estudos de caso" : "case studies"}</span>
          </div>
          <div className="quality-highlight">
            <strong>10</strong>
            <span>{locale === "pt" ? "testes unitários" : "unit tests"}</span>
          </div>
          <div className="quality-highlight">
            <strong>14</strong>
            <span>{locale === "pt" ? "cenários E2E lógicos" : "logical E2E scenarios"}</span>
          </div>
          <div className="quality-highlight">
            <strong>42</strong>
            <span>
              {locale === "pt" ? "execuções nos 3 navegadores" : "executions across 3 browsers"}
            </span>
          </div>
        </div>
        <div className="quality-evidence-grid">
          {qualityEvidence.slice(0, 4).map((item) => (
            <article className="quality-evidence-card" key={item.id}>
              <div className="quality-card-heading">
                <span className={`verification-tag verification-${item.status}`}>
                  {statusLabel(item.status)}
                </span>
                <span>{item.project}</span>
              </div>
              <strong>{item.value}</strong>
              <h3>{item.metric}</h3>
              <p>{item.unit}</p>
              <small>
                {copy.verifiedOn}: {item.asOf} · {item.version}
              </small>
            </article>
          ))}
        </div>
      </section>

      <section className="quality-section" aria-labelledby="quality-cross-browser-title">
        <p className="section-index">02 /</p>
        <h2 id="quality-cross-browser-title">{copy.sections.crossBrowser}</h2>
        <p>{copy.crossBrowserText}</p>
        <div className="browser-status-grid" aria-label={copy.sections.crossBrowser}>
          {[
            ["Chromium", "14/14"],
            ["Firefox", "14/14"],
            ["WebKit", "14/14"],
          ].map(([browser, result]) => (
            <div className="browser-status" key={browser}>
              <span>{browser}</span>
              <strong>{result}</strong>
              <small>{copy.browserResults}</small>
            </div>
          ))}
        </div>
        <p className="quality-source-note">
          {copy.lastCi}: {copy.ciValue} · {copy.ciDate} · {copy.ciCommit}{" "}
          <a href={ci22RunUrl} target="_blank" rel="noreferrer">
            {copy.ciSource}
          </a>
        </p>
      </section>

      <section className="quality-section" aria-labelledby="quality-api-title">
        <p className="section-index">03 /</p>
        <h2 id="quality-api-title">{copy.sections.api}</h2>
        <p>{copy.apiText}</p>
        <div className="quality-performance-grid">
          {evidenceFor(["k6-smoke", "k6-load", "api-tests"]).map((item) => (
            <article className="quality-performance-card" key={item.id}>
              <span className={`verification-tag verification-${item.status}`}>
                {statusLabel(item.status)}
              </span>
              <h3>{item.metric}</h3>
              <strong>{item.value}</strong>
              <p>{item.unit}</p>
              <small>{item.scope}</small>
              <small>{item.limitation}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="quality-section" aria-labelledby="quality-software-title">
        <p className="section-index">04 /</p>
        <h2 id="quality-software-title">{copy.sections.software}</h2>
        <p>{copy.softwareText}</p>
        <div className="quality-evidence-grid">
          {evidenceFor(["bundle"]).map((item) => (
            <article className="quality-evidence-card" key={item.id}>
              <span className={`verification-tag verification-${item.status}`}>
                {statusLabel(item.status)}
              </span>
              <strong>
                {item.value} {item.unit}
              </strong>
              <h3>{item.metric}</h3>
              <p>{item.scope}</p>
              <small>{item.source}</small>
              <small>{item.limitation}</small>
            </article>
          ))}
          <article className="quality-evidence-card">
            <span className="verification-tag verification-historical">
              {statusLabel("historical")}
            </span>
            <strong>99 / 100</strong>
            <h3>Lighthouse PT / EN</h3>
            <p>
              {locale === "pt"
                ? "Performance / acessibilidade no F4"
                : "Performance / accessibility in F4"}
            </p>
            <small>
              {locale === "pt"
                ? "Fonte: roadmap, execução Lighthouse do F4"
                : "Source: roadmap, F4 Lighthouse execution"}
            </small>
            <small>{copy.softwareText}</small>
          </article>
        </div>
      </section>

      <section className="quality-section" aria-labelledby="quality-matrix-title">
        <p className="section-index">05 /</p>
        <h2 id="quality-matrix-title">{copy.sections.matrix}</h2>
        <p>{copy.matrixText}</p>
        <div className="case-study-table-wrap">
          <table className="case-study-table quality-matrix-table">
            <caption className="sr-only">{copy.sections.matrix}</caption>
            <thead>
              <tr>
                <th scope="col">{copy.labels.project}</th>
                <th scope="col">{copy.labels.technologies}</th>
                <th scope="col">{copy.labels.tests}</th>
                <th scope="col">{copy.labels.evidence}</th>
                <th scope="col">{copy.labels.result}</th>
                <th scope="col">{copy.labels.limitation}</th>
              </tr>
            </thead>
            <tbody>
              {qualityProjects.map((project) => (
                <tr key={project.slug}>
                  <th scope="row">
                    <Link to={`/${locale}/projects/${caseStudyPaths[project.slug]}`}>
                      {projectNames[project.slug][locale]}
                    </Link>
                  </th>
                  <td>{project.technologies.join(" · ")}</td>
                  <td>{project.testTypes.join(" · ")}</td>
                  <td>{project.evidence}</td>
                  <td>{project.result}</td>
                  <td>{project.limitation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="quality-section" aria-labelledby="quality-pipeline-title">
        <p className="section-index">06 /</p>
        <h2 id="quality-pipeline-title">{copy.sections.pipeline}</h2>
        <p>{copy.pipelineText}</p>
        <ol className="quality-pipeline" aria-label={copy.sections.pipeline}>
          {qualityPipelineSteps.map((step, index) => (
            <li key={step}>
              <span className="quality-pipeline-number">0{index + 1}</span>
              <strong>{step}</strong>
              <span>{copy.pipelineGates[index]}</span>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
