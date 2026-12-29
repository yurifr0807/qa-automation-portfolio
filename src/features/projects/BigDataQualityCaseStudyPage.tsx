import { Link } from "react-router-dom";
import { bigDataQualityCaseStudy } from "../../content/caseStudies/bigDataQuality";
import ptCopy from "../../i18n/case-study-big-data-quality-pt.json";
import enCopy from "../../i18n/case-study-big-data-quality-en.json";

type Locale = "pt" | "en";
type Copy = typeof ptCopy;

export function BigDataQualityCaseStudyPage({ locale }: { locale: Locale }) {
  const copy: Copy = locale === "pt" ? ptCopy : enCopy;
  const labels = copy.labels;

  return (
    <article className="case-study-page section-wrap" aria-labelledby="big-data-quality-title">
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {copy.back}
      </Link>
      <header className="case-study-header">
        <p className="eyebrow">// case-study / data quality engineering</p>
        <p className="case-study-badge">{copy.badge}</p>
        <h1 id="big-data-quality-title">{copy.title}</h1>
        <p className="hero-copy">{copy.summary}</p>
      </header>

      <section className="case-study-section" aria-labelledby="big-data-executive-title">
        <p className="section-index">01 /</p>
        <h2 id="big-data-executive-title">{labels.executive}</h2>
        <p>{copy.executive}</p>
        <div className="case-study-indicators" aria-label={labels.evidence}>
          <div>
            <strong>{bigDataQualityCaseStudy.historicalTests}</strong>
            <span>{labels.historical}</span>
          </div>
          <div>
            <strong>{bigDataQualityCaseStudy.localTests}</strong>
            <span>{labels.local}</span>
          </div>
          <div>
            <strong>{bigDataQualityCaseStudy.localPython}</strong>
            <span>Python</span>
          </div>
          <div>
            <strong>{bigDataQualityCaseStudy.localPytest}</strong>
            <span>pytest</span>
          </div>
        </div>
        <p className="private-note">{labels.notProduction}</p>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="big-data-context-title">
          <p className="section-index">02 /</p>
          <h2 id="big-data-context-title">{labels.context}</h2>
          <p>{copy.context}</p>
        </section>
        <section className="case-study-section" aria-labelledby="big-data-architecture-title">
          <p className="section-index">03 /</p>
          <h2 id="big-data-architecture-title">{labels.architecture}</h2>
          <p>{copy.architecture}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="big-data-pipeline-title">
        <p className="section-index">04 /</p>
        <h2 id="big-data-pipeline-title">{labels.pipeline}</h2>
        <div className="etl-pipeline" aria-label={labels.pipeline}>
          {bigDataQualityCaseStudy.pipeline.map((step, index) => (
            <div className="etl-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="big-data-quality-title-section">
        <p className="section-index">05 /</p>
        <h2 id="big-data-quality-title-section">{labels.quality}</h2>
        <p>{copy.quality}</p>
        <div className="case-study-table-wrap" tabIndex={0}>
          <table className="case-study-table">
            <caption className="sr-only">{labels.matrix}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.status}</th>
                <th scope="col">{labels.scope}</th>
                <th scope="col">{labels.value}</th>
              </tr>
            </thead>
            <tbody>
              {bigDataQualityCaseStudy.risks.map(([area, scope, status]) => (
                <tr key={area}>
                  <td>{area}</td>
                  <td>{scope}</td>
                  <td>{status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="big-data-snippets-title">
          <p className="section-index">06 /</p>
          <h2 id="big-data-snippets-title">{labels.snippets}</h2>
          <div className="case-study-code-grid">
            {copy.snippets.map((snippet) => (
              <pre key={snippet.title} aria-label={snippet.title} tabIndex={0}>
                <code>{snippet.code}</code>
              </pre>
            ))}
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="big-data-sql-title">
          <p className="section-index">07 /</p>
          <h2 id="big-data-sql-title">{labels.sql}</h2>
          <p>{copy.sql}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="big-data-evidence-title">
        <p className="section-index">08 /</p>
        <h2 id="big-data-evidence-title">{labels.evidence}</h2>
        <div className="case-study-list">
          {copy.evidence.map((item) => (
            <div className="case-study-list-item" key={item.label}>
              <span className="verification-tag verification-confirmed">{item.label}</span>
              <h3>{item.value}</h3>
              <p>{item.scope}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="case-study-highlight-grid">
        <section className="case-study-highlight" aria-labelledby="big-data-limitations-title">
          <p className="section-index">09 /</p>
          <h2 id="big-data-limitations-title">{labels.limitations}</h2>
          <p>{copy.limitations}</p>
        </section>
        <section className="case-study-highlight" aria-labelledby="big-data-lessons-title">
          <p className="section-index">10 /</p>
          <h2 id="big-data-lessons-title">{labels.lessons}</h2>
          <p>{copy.lessons}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="big-data-source-title">
        <p className="section-index">11 /</p>
        <h2 id="big-data-source-title">{labels.source}</h2>
        <p>{copy.source}</p>
      </section>
    </article>
  );
}
