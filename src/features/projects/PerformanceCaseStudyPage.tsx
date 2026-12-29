import { Link } from "react-router-dom";
import { performanceCaseStudy } from "../../content/caseStudies/performance";
import ptCopy from "../../i18n/case-study-performance-pt.json";
import enCopy from "../../i18n/case-study-performance-en.json";

type Locale = "pt" | "en";
type Copy = typeof ptCopy;

export function PerformanceCaseStudyPage({ locale }: { locale: Locale }) {
  const copy: Copy = locale === "pt" ? ptCopy : enCopy;
  const rows = performanceCaseStudy.matrix;
  const labels = copy.labels;

  return (
    <article
      className="case-study-page section-wrap"
      aria-labelledby="performance-case-study-title"
    >
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {copy.back}
      </Link>
      <header className="case-study-header">
        <p className="eyebrow">// case-study / synthetic lab</p>
        <p className="case-study-badge">{copy.demo}</p>
        <h1 id="performance-case-study-title">{copy.title}</h1>
        <p className="hero-copy">{copy.summary}</p>
      </header>

      <section className="case-study-section" aria-labelledby="performance-executive-title">
        <p className="section-index">01 /</p>
        <h2 id="performance-executive-title">{labels.executive}</h2>
        <p>{copy.executive}</p>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="performance-context-title">
          <p className="section-index">02 /</p>
          <h2 id="performance-context-title">{labels.context}</h2>
          <p>{copy.context}</p>
        </section>
        <section className="case-study-section" aria-labelledby="performance-architecture-title">
          <p className="section-index">03 /</p>
          <h2 id="performance-architecture-title">{labels.architecture}</h2>
          <p>{copy.architecture}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="performance-strategy-title">
        <p className="section-index">04 /</p>
        <h2 id="performance-strategy-title">{labels.strategy}</h2>
        <p>{copy.strategy}</p>
        <div className="case-study-indicators" aria-label={labels.performance}>
          <div>
            <strong>7</strong>
            <span>{locale === "pt" ? "cenários Playwright" : "Playwright scenarios"}</span>
          </div>
          <div>
            <strong>2</strong>
            <span>{locale === "pt" ? "scripts k6" : "k6 scripts"}</span>
          </div>
          <div>
            <strong>0</strong>
            <span>{locale === "pt" ? "hosts externos" : "external hosts"}</span>
          </div>
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="performance-matrix-title">
        <p className="section-index">05 /</p>
        <h2 id="performance-matrix-title">{labels.matrix}</h2>
        <div className="case-study-table-wrap" tabIndex={0}>
          <table className="case-study-table">
            <thead>
              <tr>
                <th scope="col">{labels.environment}</th>
                <th scope="col">{labels.tool}</th>
                <th scope="col">{labels.scope}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  <td>{copy.matrix[row.key].environment}</td>
                  <td>{copy.matrix[row.key].tool}</td>
                  <td>{copy.matrix[row.key].scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="performance-scenarios-title">
        <p className="section-index">06 /</p>
        <h2 id="performance-scenarios-title">{labels.matrix}</h2>
        <div className="case-study-list">
          {performanceCaseStudy.scenarios.map((key) => (
            <div className="case-study-list-item" key={key}>
              <span className="verification-tag verification-confirmed">{labels.status}</span>
              <h3>{copy.scenarios[key].name}</h3>
              <p>{copy.scenarios[key].result}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="performance-data-title">
          <p className="section-index">07 /</p>
          <h2 id="performance-data-title">{labels.data}</h2>
          <p>{copy.data}</p>
        </section>
        <section className="case-study-section" aria-labelledby="performance-load-title">
          <p className="section-index">08 /</p>
          <h2 id="performance-load-title">{labels.performance}</h2>
          <p>{copy.performance}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="performance-code-title">
        <p className="section-index">09 /</p>
        <h2 id="performance-code-title">{labels.code}</h2>
        <div className="case-study-code-grid">
          {performanceCaseStudy.snippets.map((snippet) => (
            <figure className="code-block" key={snippet.key}>
              <figcaption className="code-header">{copy.snippets[snippet.key]}</figcaption>
              <pre tabIndex={0}>
                <code>{snippet.code}</code>
              </pre>
            </figure>
          ))}
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="performance-evidence-title">
        <p className="section-index">10 /</p>
        <h2 id="performance-evidence-title">{labels.evidence}</h2>
        <p>{copy.evidence}</p>
        <div className="case-study-indicators" aria-label={labels.goal}>
          <div>
            <strong>{copy.goalValue}</strong>
            <span>{labels.goal}</span>
          </div>
          <div>
            <strong>—</strong>
            <span>{copy.measuredValue}</span>
          </div>
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="performance-limitations-title">
          <p className="section-index">11 /</p>
          <h2 id="performance-limitations-title">{labels.limitations}</h2>
          <p>{copy.limitations}</p>
        </section>
        <section className="case-study-section" aria-labelledby="performance-lessons-title">
          <p className="section-index">12 /</p>
          <h2 id="performance-lessons-title">{labels.lessons}</h2>
          <p>{copy.lessons}</p>
        </section>
      </div>
    </article>
  );
}
